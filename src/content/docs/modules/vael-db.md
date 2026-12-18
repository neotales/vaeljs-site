---
title: "vael:db"
description: "Zero-ORM fluent SQL query builder, safe tagged templates, savepoints, rich SQL types, and strict JSON configuration for `vael:db`."
---

Zero-ORM fluent SQL query builder, safe tagged templates, savepoints, rich
SQL types, and strict JSON configuration for `vael:db`.

Available in the `vjs` (`vaeljs`) runtime by default and in `vaeljs-lite-core` /
`vjs-lite` via the opt-in `vael-db`..`vael-db-all` Cargo features (not
available on `wasm32`).
Provides async SQLite queries by default, plus optional feature-gated
PostgreSQL (`vael-db-postgres`), MySQL (`vael-db-mysql`), MariaDB
(`vael-db-mariadb`), and Microsoft SQL Server (`vael-db-mssql`) providers
with parameterized execution, bounded row limits, and automatic
`COMMIT`/`ROLLBACK`/`SAVEPOINT` handling.

<div class="vael-api-header-card">
  <div class="vael-api-header-row">
    <span class="vael-api-spec"><code>import ... from "vael:db"</code></span>
    <div class="vael-api-pills"><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span> <span class="vael-pill vael-pill-v8">vjs (V8)</span></div>
  </div>
  <div class="vael-api-feature"><strong>Cargo feature:</strong> <code>vael-db</code> (SQLite enabled by default in <code>vaeljs-core</code>; opt-in network drivers <code>vael-db-postgres</code>, <code>vael-db-mysql</code>, <code>vael-db-mariadb</code>, <code>vael-db-mssql</code>, <code>vael-db-all</code>; off-by-default opt-in <code>vael-db</code>..<code>vael-db-all</code> + <code>tokio-reactor</code> in <code>vaeljs-lite-core</code> / <code>vjs-lite</code>)</div>
  <div class="vael-api-note">Enabled by default in <code>vjs</code> (<code>vaeljs-core</code>) and available in <code>vjs-lite</code> / <code>vaeljs-lite-core</code> via opt-in <code>vael-db</code>..<code>vael-db-all</code> Cargo features (with <code>tokio-reactor</code> / <code>RuntimeOptions::with_tokio_handle</code>); not available on <code>wasm32</code>.</div>
</div>

## Example

```ts
import { openSqlite, sql } from "vael:db";

await using db = await openSqlite(":memory:");
await db.execute("CREATE TABLE users (id INTEGER PRIMARY KEY, name TEXT NOT NULL)");
await db.insertInto("users").values({ name: "Ada" }).execute();
const users = await db.from("users").select("id", "name").all();
const one = await db.sql`SELECT id, name FROM users WHERE name = ${"Ada"}`.first();
const byId = await db.sql`SELECT * FROM users WHERE id = ${1}`.first();
const frag = sql`SELECT * FROM users WHERE id = ${1}`;
console.log(frag.toSql("postgres")); // SELECT * FROM users WHERE id = $1
```

Driver-specific connection `options` and vanilla-JS custom providers:

```ts
import { defineDbProvider, open, registerDbProvider } from "vael:db";

const d1 = defineDbProvider<{ accountId: string; databaseId: string; apiToken: string }>({
  name: "cloudflare-d1",
  dialect: "sqlite",
  open: async (config) => ({
    query: (sqlText, params) => fetchD1Query(config.options, sqlText, params),
    execute: (sqlText, params) => fetchD1Execute(config.options, sqlText, params),
  }),
});
registerDbProvider(d1);
await using db = await open({
  driver: "cloudflare-d1",
  options: { accountId: "acc", databaseId: "db", apiToken: "secret" },
});
const rows = await db.sql`SELECT * FROM users WHERE id = ${1}`.all();
```

<div class="vael-api-toc">
<div class="vael-api-toc-title">API Symbols</div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Functions (12)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#table"><div class="vael-api-toc-name"><code>table</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Construct a schema-qualified or aliased table reference.</div></a>
<a class="vael-api-toc-item" href="#col"><div class="vael-api-toc-name"><code>col</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Construct an explicit SQL column reference (<code>col(&quot;id&quot;)</code> or <code>col(&quot;u&quot;, &quot;id&quot;)</code>).</div></a>
<a class="vael-api-toc-item" href="#select"><div class="vael-api-toc-name"><code>select</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Construct an unbound <code>SELECT</code> query builder.</div></a>
<a class="vael-api-toc-item" href="#insertinto"><div class="vael-api-toc-name"><code>insertInto</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Construct an unbound <code>INSERT INTO</code> query builder.</div></a>
<a class="vael-api-toc-item" href="#update"><div class="vael-api-toc-name"><code>update</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Construct an unbound <code>UPDATE</code> query builder.</div></a>
<a class="vael-api-toc-item" href="#deletefrom"><div class="vael-api-toc-name"><code>deleteFrom</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Construct an unbound <code>DELETE FROM</code> query builder.</div></a>
<a class="vael-api-toc-item" href="#open"><div class="vael-api-toc-name"><code>open</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Open a database from a strict configuration object or JSON configuration string.</div></a>
<a class="vael-api-toc-item" href="#definedbprovider"><div class="vael-api-toc-name"><code>defineDbProvider</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.24</span></span></div><div class="vael-api-toc-desc">Define a vanilla-JS custom database provider and return its branded, frozen <code>DbProvider</code> handle.</div></a>
<a class="vael-api-toc-item" href="#registerdbprovider"><div class="vael-api-toc-name"><code>registerDbProvider</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.24</span></span></div><div class="vael-api-toc-desc">Register a custom provider (branded handle or plain spec) under its <code>name</code> so it can be opened by driver name...</div></a>
<a class="vael-api-toc-item" href="#unregisterdbprovider"><div class="vael-api-toc-name"><code>unregisterDbProvider</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.24</span></span></div><div class="vael-api-toc-desc">Remove a registered custom provider by name.</div></a>
<a class="vael-api-toc-item" href="#listdbproviders"><div class="vael-api-toc-name"><code>listDbProviders</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.24</span></span></div><div class="vael-api-toc-desc">Return a frozen snapshot of the registered custom provider names, in registration order.</div></a>
<a class="vael-api-toc-item" href="#opensqlite"><div class="vael-api-toc-name"><code>openSqlite</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Open a SQLite database (defaults to <code>&quot;:memory:&quot;</code>).</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Classes (1)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#dberror"><div class="vael-api-toc-name"><code>DbError</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Redacted database API error with a stable <code>code</code>.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Interfaces (32)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#sqlitedbconfig"><div class="vael-api-toc-name"><code>SqliteDbConfig</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Strict SQLite database configuration.</div></a>
<a class="vael-api-toc-item" href="#sqlitedboptions"><div class="vael-api-toc-name"><code>SqliteDbOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.24</span></span></div><div class="vael-api-toc-desc">Built-in SQLite driver-specific <code>options</code> for <code>open({ driver: &quot;sqlite&quot;, options })</code>.</div></a>
<a class="vael-api-toc-item" href="#networkdboptions"><div class="vael-api-toc-name"><code>NetworkDbOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.24</span></span></div><div class="vael-api-toc-desc">Built-in network driver-specific <code>options</code> for <code>open({ driver: &quot;postgres&quot; | &quot;mysql&quot; | &quot;mariadb&quot; | &quot;mssql&quot;, options })</code>.</div></a>
<a class="vael-api-toc-item" href="#networkdbconfig"><div class="vael-api-toc-name"><code>NetworkDbConfig</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Network database configuration for feature-gated PostgreSQL, MySQL, MariaDB, and Microsoft SQL Server providers.</div></a>
<a class="vael-api-toc-item" href="#transactionoptions"><div class="vael-api-toc-name"><code>TransactionOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.24</span></span></div><div class="vael-api-toc-desc">Opaque options bag forwarded to a custom provider's <code>transaction()</code> or <code>begin()</code> implementation. Keys are driver-specific; native drivers...</div></a>
<a class="vael-api-toc-item" href="#dbproviderexecuteresult"><div class="vael-api-toc-name"><code>DbProviderExecuteResult</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.24</span></span></div><div class="vael-api-toc-desc">Result optionally returned by a custom provider <code>execute()</code>.</div></a>
<a class="vael-api-toc-item" href="#dbprovidertxconnection"><div class="vael-api-toc-name"><code>DbProviderTxConnection</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.24</span></span></div><div class="vael-api-toc-desc">Transaction connection passed to a custom provider's <code>transaction(fn)</code> callback, or returned by its <code>begin()</code>.</div></a>
<a class="vael-api-toc-item" href="#dbproviderconnection"><div class="vael-api-toc-name"><code>DbProviderConnection</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.24</span></span></div><div class="vael-api-toc-desc">Connection contract for a vanilla-JS custom database provider.</div></a>
<a class="vael-api-toc-item" href="#customdbconfig"><div class="vael-api-toc-name"><code>CustomDbConfig</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.24</span></span></div><div class="vael-api-toc-desc">Configuration passed to a custom provider's <code>open()</code> and accepted by <code>vael:db</code>'s <code>open()</code> for custom providers.</div></a>
<a class="vael-api-toc-item" href="#dbproviderspec"><div class="vael-api-toc-name"><code>DbProviderSpec</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.24</span></span></div><div class="vael-api-toc-desc">Specification accepted by <code>defineDbProvider()</code> / <code>registerDbProvider()</code>.</div></a>
<a class="vael-api-toc-item" href="#dbprovider"><div class="vael-api-toc-name"><code>DbProvider</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.24</span></span></div><div class="vael-api-toc-desc">Branded, frozen custom provider returned by <code>defineDbProvider()</code> and <code>registerDbProvider()</code>. Only genuine branded providers (or plain spe...</div></a>
<a class="vael-api-toc-item" href="#dbtypedparam"><div class="vael-api-toc-name"><code>DbTypedParam</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Typed SQL parameter wrapper created by <code>sql.uuid</code>, <code>sql.date</code>, <code>sql.timestamp</code>, <code>sql.timestampTz</code>, <code>sql.decimal</code>, or <code>sql.json</code>.</div></a>
<a class="vael-api-toc-item" href="#dbqueryoptions"><div class="vael-api-toc-name"><code>DbQueryOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Per-query execution bounds (<code>maxRows</code> &lt;= 100,000, <code>maxBytes</code> &lt;= 32 MiB, <code>timeoutMs</code> &lt;= 300,000).</div></a>
<a class="vael-api-toc-item" href="#dbstreamoptions"><div class="vael-api-toc-name"><code>DbStreamOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.23</span></span></div><div class="vael-api-toc-desc">Options for <code>stream()</code> iterators.</div></a>
<a class="vael-api-toc-item" href="#dbexecuteresult"><div class="vael-api-toc-name"><code>DbExecuteResult</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Result returned by <code>execute()</code>.</div></a>
<a class="vael-api-toc-item" href="#dbtableref"><div class="vael-api-toc-name"><code>DbTableRef</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Qualified or aliased SQL table reference.</div></a>
<a class="vael-api-toc-item" href="#dbcolumnref"><div class="vael-api-toc-name"><code>DbColumnRef</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Explicit SQL column or identifier reference (<code>col(...)</code> / <code>sql.ident(...)</code>).</div></a>
<a class="vael-api-toc-item" href="#dbexpr"><div class="vael-api-toc-name"><code>DbExpr</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Composable AST expression node built by <code>ExprBuilder</code> or <code>func()</code>.</div></a>
<a class="vael-api-toc-item" href="#sqlfragment"><div class="vael-api-toc-name"><code>SqlFragment</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Parameterized SQL fragment returned by the <code>sql</code> tagged template or <code>sql.raw</code> / <code>sql.join</code>.</div></a>
<a class="vael-api-toc-item" href="#renderedsql"><div class="vael-api-toc-name"><code>RenderedSql</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Dialect-specific rendered SQL text paired with its ordered bound parameters.</div></a>
<a class="vael-api-toc-item" href="#anyselectbuilder"><div class="vael-api-toc-name"><code>AnySelectBuilder</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Covariant read-only query shape satisfied by any <code>SelectBuilder</code>, regardless of schema <code>&lt;DB&gt;</code>, table <code>&lt;T&gt;</code>, or source <code>TableRow</code>.</div></a>
<a class="vael-api-toc-item" href="#anymutationbuilder"><div class="vael-api-toc-name"><code>AnyMutationBuilder</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Covariant mutation query shape satisfied by any <code>InsertBuilder</code>, <code>UpdateBuilder</code>, or <code>DeleteBuilder</code>, regardless of <code>&lt;DB&gt;</code>, <code>&lt;T&gt;</code>, or...</div></a>
<a class="vael-api-toc-item" href="#exprbuilder"><div class="vael-api-toc-name"><code>ExprBuilder</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Expression builder passed to <code>.where((eb) =&gt; ...)</code>, <code>.orWhere(...)</code>, <code>.having(...)</code>, and <code>.join(table, (eb) =&gt; ...)</code>.</div></a>
<a class="vael-api-toc-item" href="#selectbuilder"><div class="vael-api-toc-name"><code>SelectBuilder</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Immutable fluent <code>SELECT</code> query builder.</div></a>
<a class="vael-api-toc-item" href="#insertbuilder"><div class="vael-api-toc-name"><code>InsertBuilder</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Immutable fluent <code>INSERT</code> query builder.</div></a>
<a class="vael-api-toc-item" href="#updatebuilder"><div class="vael-api-toc-name"><code>UpdateBuilder</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Immutable fluent <code>UPDATE</code> query builder (requires <code>.where(...)</code> or <code>.unfiltered()</code> to prevent accidental full-table updates).</div></a>
<a class="vael-api-toc-item" href="#deletebuilder"><div class="vael-api-toc-name"><code>DeleteBuilder</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Immutable fluent <code>DELETE</code> query builder (requires <code>.where(...)</code> or <code>.unfiltered()</code> to prevent accidental full-table deletes).</div></a>
<a class="vael-api-toc-item" href="#boundsqlrunner"><div class="vael-api-toc-name"><code>BoundSqlRunner</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Executable tagged-template query runner returned by <code>db.sql\</code>...\<code></code> and <code>tx.sql\</code>...\<code></code>.</div></a>
<a class="vael-api-toc-item" href="#sqltag"><div class="vael-api-toc-name"><code>SqlTag</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Safe SQL tagged-template helper and rich-type parameter constructors.</div></a>
<a class="vael-api-toc-item" href="#databasehandle"><div class="vael-api-toc-name"><code>DatabaseHandle</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Shared query-building and execution surface implemented by both <code>Database&lt;DB&gt;</code> and <code>Transaction&lt;DB&gt;</code>.</div></a>
<a class="vael-api-toc-item" href="#transaction"><div class="vael-api-toc-name"><code>Transaction</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Active single-connection database transaction with nested savepoint support.</div></a>
<a class="vael-api-toc-item" href="#database"><div class="vael-api-toc-name"><code>Database</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Handle to an open database pool.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Type Aliases (9)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#dbdialect"><div class="vael-api-toc-name"><code>DbDialect</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">SQL dialect identifier exposed on <code>Database.dialect</code> and <code>Transaction.dialect</code>.</div></a>
<a class="vael-api-toc-item" href="#dbrow"><div class="vael-api-toc-name"><code>DbRow</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Plain database result row record.</div></a>
<a class="vael-api-toc-item" href="#dbschema"><div class="vael-api-toc-name"><code>DbSchema</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Optional schema map (<code>{ tableName: { colName: colType } }</code>) for generic autocomplete and row inference on <code>open&lt;DB&gt;()</code> / <code>openSqlite&lt;DB&gt;()</code>.</div></a>
<a class="vael-api-toc-item" href="#dberrorcode"><div class="vael-api-toc-name"><code>DbErrorCode</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Stable screaming-snake-case error codes reported on <code>DbError.code</code>.</div></a>
<a class="vael-api-toc-item" href="#dbconstraintkind"><div class="vael-api-toc-name"><code>DbConstraintKind</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Static constraint classification reported on <code>DbError.constraintKind</code>.</div></a>
<a class="vael-api-toc-item" href="#dbconfig"><div class="vael-api-toc-name"><code>DbConfig</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Strict JSON configuration accepted by <code>open(config)</code>.</div></a>
<a class="vael-api-toc-item" href="#dbparamvalue"><div class="vael-api-toc-name"><code>DbParamValue</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Single scalar, binary, or typed SQL parameter value.</div></a>
<a class="vael-api-toc-item" href="#dbparams"><div class="vael-api-toc-name"><code>DbParams</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Positional (<code>?</code>) or named (<code>@name</code>) parameters for a SQL statement.</div></a>
<a class="vael-api-toc-item" href="#compareop"><div class="vael-api-toc-name"><code>CompareOp</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Supported binary comparison operators for fluent <code>where()</code> / <code>orWhere()</code> calls.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Constants (2)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#sql"><div class="vael-api-toc-name"><code>sql</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Safe SQL tagged template and parameter/identifier helpers.</div></a>
<a class="vael-api-toc-item" href="#func"><div class="vael-api-toc-name"><code>func</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Construct a validated SQL function call expression (<code>func(&quot;COUNT&quot;, &quot;*&quot;)</code>).</div></a>
</div></div>
</div>

## Functions

### table

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> table&lt;Name <span class="vael-tok-kw">extends</span> <span class="vael-tok-kw">string</span>, Alias <span class="vael-tok-kw">extends</span> <span class="vael-tok-kw">string</span> = Name&gt;(
  name: Name,
  opts?: { <span class="vael-tok-kw">readonly</span> schema?: <span class="vael-tok-kw">string</span>; <span class="vael-tok-kw">readonly</span> as?: Alias },
): <a class="vael-type-link" href="#dbtableref">DbTableRef</a>&lt;Name, Alias&gt;;</code></pre>

Construct a schema-qualified or aliased table reference.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline">Name</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>opts</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">{ <span class="vael-tok-kw">readonly</span> schema?: <span class="vael-tok-kw">string</span>; <span class="vael-tok-kw">readonly</span> as?: Alias }</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#dbtableref">DbTableRef</a>&lt;Name, Alias&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>DbError</code> — (<code>&quot;INVALID_PARAM&quot;</code>) on invalid identifier, table reference, or argument type.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { select, table } from "vael:db";

const q = select(table("users", { schema: "public", as: "u" })).select("id", "email");
console.log(q.toSql("postgres"));
```

### col

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> col&lt;T <span class="vael-tok-kw">extends</span> <span class="vael-tok-kw">string</span>, C <span class="vael-tok-kw">extends</span> <span class="vael-tok-kw">string</span>&gt;(table: T, column: C): <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a>&lt;T, C&gt;;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> col&lt;C <span class="vael-tok-kw">extends</span> <span class="vael-tok-kw">string</span>&gt;(column: C): <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a>&lt;<span class="vael-tok-kw">string</span>, C&gt;;</code></pre>

Construct an explicit SQL column reference (`col("id")` or `col("u", "id")`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>col(table, column)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>table</code></td><td><code class="vael-type-inline">T</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>column</code></td><td><code class="vael-type-inline">C</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a>&lt;T, C&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>col(column)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>column</code></td><td><code class="vael-type-inline">C</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a>&lt;<span class="vael-tok-kw">string</span>, C&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>DbError</code> — (<code>&quot;INVALID_PARAM&quot;</code>) on invalid identifier, table reference, or argument type.</li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { col, select } from "vael:db";

const q = select("users").join("orders", col("users", "id"), col("orders", "user_id"));
console.log(q.toSql("sqlite"));
```

```ts
import { col, select } from "vael:db";

const q = select("users").where(col("active"), "=", true);
console.log(q.toSql("sqlite"));
```

### select

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> select&lt;DB = <a class="vael-type-link" href="#dbschema">DbSchema</a>&gt;(): <a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, <span class="vael-tok-kw">string</span>, <a class="vael-type-link" href="#dbrow">DbRow</a>, <a class="vael-type-link" href="#dbrow">DbRow</a>&gt;;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> select&lt;
  DB = <a class="vael-type-link" href="#dbschema">DbSchema</a>,
  T <span class="vael-tok-kw">extends</span> (<span class="vael-tok-kw">keyof</span> DB &amp; <span class="vael-tok-kw">string</span>) | (<span class="vael-tok-kw">string</span> &amp; {}) | <a class="vael-type-link" href="#dbtableref">DbTableRef</a> = <span class="vael-tok-kw">string</span>,
&gt;(table: T): <a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, TableNameOf&lt;T&gt;, ResolveTableRow&lt;DB, T&gt;, ResolveTableRow&lt;DB, T&gt;&gt;;</code></pre>

Construct an unbound `SELECT` query builder.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>table</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">T</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><ul class="vael-api-throws"><li><code class="vael-type-inline"><a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, <span class="vael-tok-kw">string</span>, <a class="vael-type-link" href="#dbrow">DbRow</a>, <a class="vael-type-link" href="#dbrow">DbRow</a>&gt;</code></li><li><code class="vael-type-inline"><a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, TableNameOf&lt;T&gt;, ResolveTableRow&lt;DB, T&gt;, ResolveTableRow&lt;DB, T&gt;&gt;</code></li></ul></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>DbError</code> — (<code>&quot;INVALID_PARAM&quot;</code>) on invalid identifier, table reference, or argument type.</li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { openSqlite, select } from "vael:db";

await using db = await openSqlite(":memory:");
const q = select("users").select("id", "name").where("active", true);
const rows = await db.run(q);
console.log(rows);
```

```ts
import { select } from "vael:db";

const cte = select("orders").select("user_id").where("paid", true);
const q = select().with("paid_orders", cte).from("paid_orders").select("user_id");
console.log(q.toSql("postgres"));
```

### insertInto

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> insertInto&lt;
  DB = <a class="vael-type-link" href="#dbschema">DbSchema</a>,
  T <span class="vael-tok-kw">extends</span> (<span class="vael-tok-kw">keyof</span> DB &amp; <span class="vael-tok-kw">string</span>) | <a class="vael-type-link" href="#dbtableref">DbTableRef</a> = <span class="vael-tok-kw">keyof</span> DB &amp; <span class="vael-tok-kw">string</span>,
&gt;(table: T): <a class="vael-type-link" href="#insertbuilder">InsertBuilder</a>&lt;DB, TableNameOf&lt;T&gt;, ResolveTableRow&lt;DB, T&gt;&gt;;</code></pre>

Construct an unbound `INSERT INTO` query builder.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>table</code></td><td><code class="vael-type-inline">T</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#insertbuilder">InsertBuilder</a>&lt;DB, TableNameOf&lt;T&gt;, ResolveTableRow&lt;DB, T&gt;&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>DbError</code> — (<code>&quot;INVALID_PARAM&quot;</code>) on invalid identifier, table reference, or argument type.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { insertInto, openSqlite } from "vael:db";

await using db = await openSqlite(":memory:");
const q = insertInto("users").values({ name: "Ada" });
const res = await db.run(q);
console.log(res.rowsAffected);
```

### update

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> update&lt;
  DB = <a class="vael-type-link" href="#dbschema">DbSchema</a>,
  T <span class="vael-tok-kw">extends</span> (<span class="vael-tok-kw">keyof</span> DB &amp; <span class="vael-tok-kw">string</span>) | <a class="vael-type-link" href="#dbtableref">DbTableRef</a> = <span class="vael-tok-kw">keyof</span> DB &amp; <span class="vael-tok-kw">string</span>,
&gt;(table: T): <a class="vael-type-link" href="#updatebuilder">UpdateBuilder</a>&lt;DB, TableNameOf&lt;T&gt;, ResolveTableRow&lt;DB, T&gt;&gt;;</code></pre>

Construct an unbound `UPDATE` query builder.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>table</code></td><td><code class="vael-type-inline">T</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#updatebuilder">UpdateBuilder</a>&lt;DB, TableNameOf&lt;T&gt;, ResolveTableRow&lt;DB, T&gt;&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>DbError</code> — (<code>&quot;INVALID_PARAM&quot;</code>) on invalid identifier, table reference, or argument type.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { openSqlite, update } from "vael:db";

await using db = await openSqlite(":memory:");
const q = update("users").set("active", false).where("id", 1);
const res = await db.run(q);
console.log(res.rowsAffected);
```

### deleteFrom

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> deleteFrom&lt;
  DB = <a class="vael-type-link" href="#dbschema">DbSchema</a>,
  T <span class="vael-tok-kw">extends</span> (<span class="vael-tok-kw">keyof</span> DB &amp; <span class="vael-tok-kw">string</span>) | <a class="vael-type-link" href="#dbtableref">DbTableRef</a> = <span class="vael-tok-kw">keyof</span> DB &amp; <span class="vael-tok-kw">string</span>,
&gt;(table: T): <a class="vael-type-link" href="#deletebuilder">DeleteBuilder</a>&lt;DB, TableNameOf&lt;T&gt;, ResolveTableRow&lt;DB, T&gt;&gt;;</code></pre>

Construct an unbound `DELETE FROM` query builder.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>table</code></td><td><code class="vael-type-inline">T</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#deletebuilder">DeleteBuilder</a>&lt;DB, TableNameOf&lt;T&gt;, ResolveTableRow&lt;DB, T&gt;&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>DbError</code> — (<code>&quot;INVALID_PARAM&quot;</code>) on invalid identifier, table reference, or argument type.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { deleteFrom, openSqlite } from "vael:db";

await using db = await openSqlite(":memory:");
const q = deleteFrom("sessions").where("expired", true);
const res = await db.run(q);
console.log(res.rowsAffected);
```

### open

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> open&lt;DB = <a class="vael-type-link" href="#dbschema">DbSchema</a>&gt;(
  config: <a class="vael-type-link" href="#dbconfig">DbConfig</a> | <span class="vael-tok-kw">string</span>,
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#database">Database</a>&lt;DB&gt;&gt;;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> open&lt;DB = <a class="vael-type-link" href="#dbschema">DbSchema</a>, TOptions = <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;&gt;(
  config: <a class="vael-type-link" href="#customdbconfig">CustomDbConfig</a>&lt;TOptions&gt;,
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#database">Database</a>&lt;DB&gt;&gt;;</code></pre>

Open a database from a strict configuration object or JSON configuration string.

A `string` argument here is always JSON, never a DSN (DB-13): DSN
strings are accepted only as `vael:db/migrate` targets. Passing one
(for example `"sqlite::memory:"`) rejects with `CONFIG` saying so —
use `openSqlite(path)` / `openSqlite(":memory:")` for SQLite files.

Open a database from a vanilla-JS custom provider, either by
registered driver name or with an inline `provider`.

The returned handle is a genuine `Database` with the identical
surface as a native handle (`dialect`, `close()`, `[Symbol.asyncDispose]`,
`from()`, `insertInto()`, `update()`, `deleteFrom()`, `sql` templates,
`query()`/`queryOne()`/`execute()`/`run()`, `transaction()`, `stream()`,
and builder `.options(...)`), compiled for the provider's dialect by
the shared Rust compiler. The same handle (or this config object) is
accepted directly by every `vael:db/migrate` operation.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>config</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#dbconfig">DbConfig</a> | <span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#customdbconfig">CustomDbConfig</a>&lt;TOptions&gt;</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#database">Database</a>&lt;DB&gt;&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>DbError</code> — (<code>&quot;CONFIG&quot;</code>, <code>&quot;DRIVER_UNAVAILABLE&quot;</code>, <code>&quot;DATABASE&quot;</code>) on invalid configuration, disabled driver feature, or connection failure.<br><br>(<code>&quot;CONFIG&quot;</code>, <code>&quot;DATABASE&quot;</code>) on an unregistered driver name, an invalid <code>options</code> object, an invalid provider connection, or a provider <code>open()</code> failure.</li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { open } from "vael:db";

await using db = await open({
  driver: "sqlite",
  database: "./app.db",
  busy_timeout_ms: 5_000,
});
console.log(db.dialect);
```

```ts
import { open } from "vael:db";

type AppSchema = { users: { id: number; email: string } };
await using db = await open<AppSchema>({
  driver: "postgres",
  host: "127.0.0.1",
  port: 5432,
  database: "app",
  user: "app_user",
  password: "secret",
  tlsMode: "verifyFull",
});
const users = await db.from("users").select("id", "email").all();
console.log(users);
```

```ts
import { defineDbProvider, open, registerDbProvider } from "vael:db";

const turso = defineDbProvider<{ url: string; authToken: string }>({
  name: "turso",
  dialect: "sqlite",
  open: async (config) => ({
    query: (sqlText, params) => tursoQuery(config.options, sqlText, params),
    execute: (sqlText, params) => tursoExecute(config.options, sqlText, params),
  }),
});
registerDbProvider(turso);
await using byName = await open({ driver: "turso", options: { url: "libsql://x", authToken: "t" } });
await using inline = await open({ provider: turso, options: { url: "libsql://x", authToken: "t" } });
const user = await byName.sql`SELECT * FROM users WHERE id = ${1}`.first();
```

### defineDbProvider

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.24</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> defineDbProvider&lt;TOptions = <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;&gt;(
  spec: <a class="vael-type-link" href="#dbproviderspec">DbProviderSpec</a>&lt;TOptions&gt;,
): <a class="vael-type-link" href="#dbprovider">DbProvider</a>&lt;TOptions&gt;;</code></pre>

Define a vanilla-JS custom database provider and return its branded,
frozen `DbProvider` handle.

The spec must be a plain non-Proxy object with a lowercase slug
`name` (`[a-z][a-z0-9._-]{0,63}`) that does not collide with a
built-in driver name (`"sqlite"`, `"postgres"`, `"mysql"`,
`"mariadb"`, `"mssql"`), an optional `dialect` (default `"sqlite"`),
and an `open(config)` factory. Defining a provider does not register
it globally; pass it inline via `open({ provider })` or register it
with `registerDbProvider()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>spec</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#dbproviderspec">DbProviderSpec</a>&lt;TOptions&gt;</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#dbprovider">DbProvider</a>&lt;TOptions&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>DbError</code> — (<code>&quot;CONFIG&quot;</code>) on an invalid spec, name, dialect, or a built-in driver name collision.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { defineDbProvider } from "vael:db";

const d1 = defineDbProvider({
  name: "cloudflare-d1",
  dialect: "sqlite",
  open: async (config) => ({
    query: (sqlText, params) => d1Query(config.options, sqlText, params),
    execute: (sqlText, params) => d1Execute(config.options, sqlText, params),
  }),
});
```

### registerDbProvider

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.24</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> registerDbProvider&lt;TOptions = <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;&gt;(
  provider: <a class="vael-type-link" href="#dbprovider">DbProvider</a>&lt;TOptions&gt; | <a class="vael-type-link" href="#dbproviderspec">DbProviderSpec</a>&lt;TOptions&gt;,
  opts?: { <span class="vael-tok-kw">readonly</span> replace?: <span class="vael-tok-kw">boolean</span> },
): <a class="vael-type-link" href="#dbprovider">DbProvider</a>&lt;TOptions&gt;;</code></pre>

Register a custom provider (branded handle or plain spec) under its
`name` so it can be opened by driver name:
`open({ driver: "turso", options: { ... } })`.

The registry is bounded to 64 providers. Registering a duplicate
name rejects unless `{ replace: true }` is passed. Built-in driver
names can never be registered.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>provider</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#dbprovider">DbProvider</a>&lt;TOptions&gt; | <a class="vael-type-link" href="#dbproviderspec">DbProviderSpec</a>&lt;TOptions&gt;</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>opts</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">{ <span class="vael-tok-kw">readonly</span> replace?: <span class="vael-tok-kw">boolean</span> }</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#dbprovider">DbProvider</a>&lt;TOptions&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>DbError</code> — (<code>&quot;CONFIG&quot;</code>) on an invalid provider, a duplicate name without <code>replace</code>, or a full registry.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { defineDbProvider, open, registerDbProvider } from "vael:db";

const turso = defineDbProvider({ name: "turso", open: async () => tursoConn() });
registerDbProvider(turso);
await using db = await open({ driver: "turso", options: { url: "libsql://x" } });
```

### unregisterDbProvider

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.24</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> unregisterDbProvider(name: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">boolean</span>;</code></pre>

Remove a registered custom provider by name.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code> — <code>true</code> when a provider was removed, <code>false</code> otherwise.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { unregisterDbProvider } from "vael:db";

console.log(unregisterDbProvider("turso"));
```

### listDbProviders

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.24</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> listDbProviders(): <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[];</code></pre>

Return a frozen snapshot of the registered custom provider names,
in registration order.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[]</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { listDbProviders } from "vael:db";

console.log(listDbProviders());
```

### openSqlite

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> openSqlite&lt;DB = <a class="vael-type-link" href="#dbschema">DbSchema</a>&gt;(
  database?: <span class="vael-tok-kw">string</span>,
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#database">Database</a>&lt;DB&gt;&gt;;</code></pre>

Open a SQLite database (defaults to `":memory:"`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>database</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#database">Database</a>&lt;DB&gt;&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>DbError</code> — (<code>&quot;CONFIG&quot;</code>, <code>&quot;DATABASE&quot;</code>) on invalid path/config or SQLite open failure.</li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { openSqlite } from "vael:db";

await using db = await openSqlite();
await db.execute("CREATE TABLE items (id INTEGER PRIMARY KEY, name TEXT NOT NULL)");
```

```ts
import { openSqlite } from "vael:db";

type Schema = { users: { id: number; name: string } };
await using db = await openSqlite<Schema>("./data/app.db");
const users = await db.from("users").select("id", "name").all();
console.log(users);
```

## Classes

### DbError

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> DbError <span class="vael-tok-kw">extends</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> {
  <span class="vael-tok-kw">override</span> name: <span class="vael-tok-str">&quot;DbError&quot;</span>;
  code: <a class="vael-type-link" href="#dberrorcode">DbErrorCode</a>;
  <span class="vael-tok-kw">readonly</span> databaseKind?: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> reason?: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> constraintKind?: <a class="vael-type-link" href="#dbconstraintkind">DbConstraintKind</a> | <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">constructor</span>(
      code: <a class="vael-type-link" href="#dberrorcode">DbErrorCode</a>,
      message: <span class="vael-tok-kw">string</span>,
      databaseKind?: <span class="vael-tok-kw">string</span>,
      reason?: <span class="vael-tok-kw">string</span>,
      constraintKind?: <span class="vael-tok-kw">string</span>,
    );
}</code></pre>

Redacted database API error with a stable `code`.

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code><span class="vael-tok-kw">constructor</span>(
  code: <a class="vael-type-link" href="#dberrorcode">DbErrorCode</a>,
  message: <span class="vael-tok-kw">string</span>,
  databaseKind?: <span class="vael-tok-kw">string</span>,
  reason?: <span class="vael-tok-kw">string</span>,
  constraintKind?: <span class="vael-tok-kw">string</span>,
);</code></pre>

Construct a `DbError`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>code</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#dberrorcode">DbErrorCode</a></code></td><td>Machine-readable <code>DbErrorCode</code>.</td></tr><tr><td><code>message</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Human-readable redacted error message.</td></tr><tr><td><code>databaseKind</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Optional provider error category.</td></tr><tr><td><code>reason</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Optional static invalid-argument reason.</td></tr><tr><td><code>constraintKind</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Optional static constraint classification.</td></tr></tbody></table></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { DbError } from "vael:db";

const err = new DbError("CARDINALITY", "Expected 1 row", "NoRows");
console.log(err.code, err.databaseKind);
```

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>name</code> </td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;DbError&quot;</span></code></td><td>Error name (<code>&quot;DbError&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>code</code> </td><td><code class="vael-type-inline"><a class="vael-type-link" href="#dberrorcode">DbErrorCode</a></code></td><td>Machine-readable database error code.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>databaseKind</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Optional underlying provider error category (for example <code>&quot;Overflow&quot;</code>, <code>&quot;Constraint&quot;</code>, <code>&quot;NoRows&quot;</code>, <code>&quot;TooManyRows&quot;</code>, or <code>&quot;Unsupported&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>reason</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Optional static invalid-argument reason (for example <code>&quot;MissingWhereClause&quot;</code>). Also carries <code>&quot;RowLimitExceeded&quot;</code> (result exceeded <code>maxRows</code>/<code>maxBytes</code>; page with <code>limit</code>/<code>offset</code>, <code>stream()</code>, or raise the limits), <code>&quot;InsertArityLimit&quot;</code> (multi-row insert exceeds the single-statement budget; use <code>values(rows, { chunk })</code>), <code>&quot;TransactionPoisoned&quot;</code>, and <code>&quot;ReentrantPoolAccess&quot;</code> (single-connection pool held by a transaction).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>constraintKind</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#dbconstraintkind">DbConstraintKind</a> | <span class="vael-tok-kw">string</span></code></td><td>Optional static constraint classification (<code>&quot;Unique&quot; | &quot;ForeignKey&quot; | &quot;NotNull&quot; | &quot;Check&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

## Interfaces

### SqliteDbConfig

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> SqliteDbConfig {
  driver: <span class="vael-tok-str">&quot;sqlite&quot;</span>;
  database: <span class="vael-tok-kw">string</span>;
  busy_timeout_ms?: <span class="vael-tok-kw">number</span>;
  max_connections?: <span class="vael-tok-kw">number</span>;
  options?: <a class="vael-type-link" href="#sqlitedboptions">SqliteDbOptions</a>;
}</code></pre>

Strict SQLite database configuration.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>driver</code> </td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;sqlite&quot;</span></code></td><td>Driver identifier (<code>&quot;sqlite&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>database</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>File path or <code>&quot;:memory:&quot;</code> for an in-memory SQLite database.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>busy_timeout_ms</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>SQLite busy timeout in milliseconds.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>max_connections</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Maximum connection pool size (defaults to <code>1</code> for <code>&quot;:memory:&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#sqlitedboptions">SqliteDbOptions</a></code></td><td>Driver-specific SQLite connection options, applied as validated connection pragmas at pool setup. Only the documented keys are accepted; values are matched against fixed allowlists before any SQL is constructed, and option values are never echoed in errors.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.24</span></td></tr></tbody></table></div>

### SqliteDbOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.24</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> SqliteDbOptions {
  journalMode?: <span class="vael-tok-str">&quot;WAL&quot;</span> | <span class="vael-tok-str">&quot;DELETE&quot;</span> | <span class="vael-tok-str">&quot;TRUNCATE&quot;</span> | <span class="vael-tok-str">&quot;PERSIST&quot;</span> | <span class="vael-tok-str">&quot;MEMORY&quot;</span> | <span class="vael-tok-str">&quot;OFF&quot;</span>;
  foreignKeys?: <span class="vael-tok-kw">boolean</span>;
  synchronous?: <span class="vael-tok-str">&quot;OFF&quot;</span> | <span class="vael-tok-str">&quot;NORMAL&quot;</span> | <span class="vael-tok-str">&quot;FULL&quot;</span> | <span class="vael-tok-str">&quot;EXTRA&quot;</span>;
  busyTimeoutMs?: <span class="vael-tok-kw">number</span>;
  cacheSize?: <span class="vael-tok-kw">number</span>;
}</code></pre>

Built-in SQLite driver-specific `options` for `open({ driver: "sqlite", options })`.

All fields are optional. Unknown keys, wrong types, and out-of-range
values reject with `DbError` (`code === "CONFIG"`). The object itself
must be a plain non-Proxy object with at most 64 keys and at most
16 KiB of plain data. Option values may be sensitive and are
never echoed in error messages or `Debug` output.

Session-scoped pragmas (`foreignKeys`, `synchronous`, `cacheSize`,
and `journalMode: "MEMORY" | "OFF"`) exist only on the physical
connection that applies them. On file-backed databases they
therefore need `max_connections: 1` (or `:memory:`) and reject
with `CONFIG` on multi-connection pools rather than silently
applying to one pooled connection only. Database-persistent
journal modes and `busyTimeoutMs` work on any pool size.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>journalMode</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;WAL&quot;</span> | <span class="vael-tok-str">&quot;DELETE&quot;</span> | <span class="vael-tok-str">&quot;TRUNCATE&quot;</span> | <span class="vael-tok-str">&quot;PERSIST&quot;</span> | <span class="vael-tok-str">&quot;MEMORY&quot;</span> | <span class="vael-tok-str">&quot;OFF&quot;</span></code></td><td>SQLite journal mode pragma (<code>&quot;WAL&quot;</code> is the usual choice for file databases).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.24</span></td></tr><tr><td><code>foreignKeys</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Enable SQLite foreign-key enforcement (<code>PRAGMA foreign_keys</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.24</span></td></tr><tr><td><code>synchronous</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;OFF&quot;</span> | <span class="vael-tok-str">&quot;NORMAL&quot;</span> | <span class="vael-tok-str">&quot;FULL&quot;</span> | <span class="vael-tok-str">&quot;EXTRA&quot;</span></code></td><td>SQLite synchronous level pragma.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.24</span></td></tr><tr><td><code>busyTimeoutMs</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>SQLite busy timeout in milliseconds (<code>1..=2147483647</code>); equivalent to <code>busy_timeout_ms</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.24</span></td></tr><tr><td><code>cacheSize</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>SQLite <code>cache_size</code> page count (<code>-64000..=-1</code> KiB, or <code>1..=10000</code> pages).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.24</span></td></tr></tbody></table></div>

### NetworkDbOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.24</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> NetworkDbOptions {
  applicationName?: <span class="vael-tok-kw">string</span>;
  connectTimeoutMs?: <span class="vael-tok-kw">number</span>;
  statementTimeoutMs?: <span class="vael-tok-kw">number</span>;
  trustServerCertificate?: <span class="vael-tok-kw">boolean</span>;
  searchPath?: <span class="vael-tok-kw">string</span>;
}</code></pre>

Built-in network driver-specific `options` for
`open({ driver: "postgres" | "mysql" | "mariadb" | "mssql", options })`.

Only genuinely wired keys are accepted, per driver:

- every network driver: `connectTimeoutMs`, `trustServerCertificate`;
- PostgreSQL only: `applicationName`, `statementTimeoutMs`,
  `searchPath`.

Any other key — including `charset`, which no built-in network
driver configuration exposes — is rejected with a `CONFIG`
`DbError` instead of being silently accepted and discarded.
(Custom providers registered with `defineDbProvider` still accept
arbitrary plain-object `options`.) Option values may hold
credentials and are never echoed in errors.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>applicationName</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Client application name reported to the server (PostgreSQL only; 1..=63 printable ASCII bytes without control characters).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.24</span></td></tr><tr><td><code>connectTimeoutMs</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Connect/acquire timeout in milliseconds (<code>1..=300000</code>); equivalent to <code>connect_timeout_ms</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.24</span></td></tr><tr><td><code>statementTimeoutMs</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Per-statement timeout in milliseconds (PostgreSQL only, <code>0..=300000</code>; <code>0</code> disables it).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.24</span></td></tr><tr><td><code>trustServerCertificate</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Trust the server certificate without chain verification (<code>true</code> selects encrypted-but-unverified TLS, <code>false</code> selects verified TLS; conflicts with plaintext mode).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.24</span></td></tr><tr><td><code>searchPath</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Schema search path (PostgreSQL only; comma-separated SQL identifiers, e.g. <code>&quot;app, public&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.24</span></td></tr></tbody></table></div>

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
  tlsMode?: <span class="vael-tok-str">&quot;verifyFull&quot;</span> | <span class="vael-tok-str">&quot;insecure&quot;</span> | <span class="vael-tok-str">&quot;plaintext&quot;</span>;
  caFile?: <span class="vael-tok-kw">string</span>;
  max_connections?: <span class="vael-tok-kw">number</span>;
  connect_timeout_ms?: <span class="vael-tok-kw">number</span>;
  options?: <a class="vael-type-link" href="#networkdboptions">NetworkDbOptions</a>;
}</code></pre>

Network database configuration for feature-gated PostgreSQL, MySQL, MariaDB,
and Microsoft SQL Server providers.

When the build does not enable the requested driver feature (`vael-db-postgres`,
`vael-db-mysql`, `vael-db-mariadb`, `vael-db-mssql`, or `vael-db-all`),
`open()` validates the configuration strictly and rejects with
`DbError` (`code === "DRIVER_UNAVAILABLE"`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>driver</code> </td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;postgres&quot;</span> | <span class="vael-tok-str">&quot;mysql&quot;</span> | <span class="vael-tok-str">&quot;mariadb&quot;</span> | <span class="vael-tok-str">&quot;mssql&quot;</span></code></td><td>Network SQL driver name.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>host</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Database server hostname or IP address.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>port</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Database server TCP port (defaults to <code>5432</code>, <code>3306</code>, <code>3306</code>, or <code>1433</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>database</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Database or catalog name.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>user</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Username for authentication.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>password</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Optional password credential.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>tls</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether to enable fail-closed TLS verification for the connection (defaults to <code>true</code> / <code>&quot;verifyFull&quot;</code>; pass <code>tls: false</code> or <code>tlsMode: &quot;plaintext&quot;</code> to opt into cleartext).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>tlsMode</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;verifyFull&quot;</span> | <span class="vael-tok-str">&quot;insecure&quot;</span> | <span class="vael-tok-str">&quot;plaintext&quot;</span></code></td><td>Explicit transport security mode (<code>&quot;verifyFull&quot; | &quot;insecure&quot; | &quot;plaintext&quot;</code>, defaults to <code>&quot;verifyFull&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>caFile</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Explicit PEM CA certificate bundle path for <code>&quot;verifyFull&quot;</code> TLS mode.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>max_connections</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Maximum connection pool size (<code>1..=1024</code>, defaults to <code>5</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>connect_timeout_ms</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Connect/acquire timeout in milliseconds (<code>1..=300000</code>, defaults to <code>15000</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#networkdboptions">NetworkDbOptions</a></code></td><td>Driver-specific network connection options. Only genuinely wired keys are accepted (<code>connectTimeoutMs</code> and <code>trustServerCertificate</code> on every network driver; <code>applicationName</code>, <code>statementTimeoutMs</code>, and <code>searchPath</code> on PostgreSQL only); any other key is rejected with a <code>CONFIG</code> error. The object must be a plain non-Proxy object with at most 64 keys and at most 16 KiB of plain data.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.24</span></td></tr></tbody></table></div>

### TransactionOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.24</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> TransactionOptions {
  <span class="vael-tok-kw">readonly</span> [key: <span class="vael-tok-kw">string</span>]: <span class="vael-tok-kw">unknown</span>;
}</code></pre>

Opaque options bag forwarded to a custom provider's `transaction()`
or `begin()` implementation. Keys are driver-specific; native
drivers ignore this object. Providers receive a plain-object clone.

### DbProviderExecuteResult

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.24</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> DbProviderExecuteResult {
  rowsAffected: <span class="vael-tok-kw">number</span>;
  lastInsertId?: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">bigint</span> | <span class="vael-tok-kw">null</span>;
}</code></pre>

Result optionally returned by a custom provider `execute()`.

`Database.execute()` surfaces only `rowsAffected` (matching native
`DbExecuteResult`); `lastInsertId` is available to provider-internal
callers and migrations that read the raw connection result.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>rowsAffected</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Number of rows inserted, updated, or deleted.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.24</span></td></tr><tr><td><code>lastInsertId</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">bigint</span> | <span class="vael-tok-kw">null</span></code></td><td>Last inserted row id, when the provider reports one.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.24</span></td></tr></tbody></table></div>

### DbProviderTxConnection

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.24</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> DbProviderTxConnection {
  query(
      sql: <span class="vael-tok-kw">string</span>,
      params: <span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#dbparamvalue">DbParamValue</a>[],
      opts?: <a class="vael-type-link" href="#dbqueryoptions">DbQueryOptions</a>,
    ): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#dbrow">DbRow</a>[] | { rows: <a class="vael-type-link" href="#dbrow">DbRow</a>[] }&gt; | <a class="vael-type-link" href="#dbrow">DbRow</a>[] | { rows: <a class="vael-type-link" href="#dbrow">DbRow</a>[] };
  execute(
      sql: <span class="vael-tok-kw">string</span>,
      params: <span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#dbparamvalue">DbParamValue</a>[],
      opts?: <a class="vael-type-link" href="#dbqueryoptions">DbQueryOptions</a>,
    ): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#dbproviderexecuteresult">DbProviderExecuteResult</a>&gt; | <a class="vael-type-link" href="#dbproviderexecuteresult">DbProviderExecuteResult</a>;
  commit?(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt; | <span class="vael-tok-kw">void</span>;
  rollback?(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt; | <span class="vael-tok-kw">void</span>;
  savepoint?(name: <span class="vael-tok-kw">string</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt; | <span class="vael-tok-kw">void</span>;
  releaseSavepoint?(name: <span class="vael-tok-kw">string</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt; | <span class="vael-tok-kw">void</span>;
  rollbackToSavepoint?(name: <span class="vael-tok-kw">string</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt; | <span class="vael-tok-kw">void</span>;
  close?(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt; | <span class="vael-tok-kw">void</span>;
}</code></pre>

Transaction connection passed to a custom provider's
`transaction(fn)` callback, or returned by its `begin()`.

`query`/`execute` receive dialect-compiled SQL and positional
parameters exactly like `DbProviderConnection`. Callback-style
transaction connections additionally expose
`savepoint(name, fn)`; begin-style connections expose
`commit()`/`rollback()` and optional one-shot savepoint primitives.
When neither `transaction` nor `begin` exists on the pool
connection, `Database.transaction()` rejects with
`DbError` (`code === "DATABASE"`, `databaseKind === "Unsupported"`).

<div class="vael-api-sublabel">Methods</div>

#### DbProviderTxConnection.query

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.24</span></div>
<pre class="vael-sig"><code>query(
  sql: <span class="vael-tok-kw">string</span>,
  params: <span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#dbparamvalue">DbParamValue</a>[],
  opts?: <a class="vael-type-link" href="#dbqueryoptions">DbQueryOptions</a>,
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#dbrow">DbRow</a>[] | { rows: <a class="vael-type-link" href="#dbrow">DbRow</a>[] }&gt; | <a class="vael-type-link" href="#dbrow">DbRow</a>[] | { rows: <a class="vael-type-link" href="#dbrow">DbRow</a>[] };</code></pre>

Run a dialect-compiled query and return rows (or `{ rows }`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>sql</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Dialect SQL with positional placeholders for <code>params</code>.</td></tr><tr><td><code>params</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#dbparamvalue">DbParamValue</a>[]</code></td><td>Ordered bound parameter values.</td></tr><tr><td><code>opts</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#dbqueryoptions">DbQueryOptions</a></code></td><td>Per-query bounds (<code>maxRows</code>/<code>maxBytes</code>/<code>timeoutMs</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#dbrow">DbRow</a>[] | { rows: <a class="vael-type-link" href="#dbrow">DbRow</a>[] }&gt; | <a class="vael-type-link" href="#dbrow">DbRow</a>[] | { rows: <a class="vael-type-link" href="#dbrow">DbRow</a>[] }</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
const rows = await tx.query("SELECT * FROM users WHERE id = ?", [1]);
```

#### DbProviderTxConnection.execute

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.24</span></div>
<pre class="vael-sig"><code>execute(
  sql: <span class="vael-tok-kw">string</span>,
  params: <span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#dbparamvalue">DbParamValue</a>[],
  opts?: <a class="vael-type-link" href="#dbqueryoptions">DbQueryOptions</a>,
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#dbproviderexecuteresult">DbProviderExecuteResult</a>&gt; | <a class="vael-type-link" href="#dbproviderexecuteresult">DbProviderExecuteResult</a>;</code></pre>

Run a dialect-compiled write and report affected rows.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>sql</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Dialect SQL with positional placeholders for <code>params</code>.</td></tr><tr><td><code>params</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#dbparamvalue">DbParamValue</a>[]</code></td><td>Ordered bound parameter values.</td></tr><tr><td><code>opts</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#dbqueryoptions">DbQueryOptions</a></code></td><td>Per-query bounds (<code>timeoutMs</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#dbproviderexecuteresult">DbProviderExecuteResult</a>&gt; | <a class="vael-type-link" href="#dbproviderexecuteresult">DbProviderExecuteResult</a></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
const res = await tx.execute("UPDATE users SET active = ? WHERE id = ?", [true, 1]);
```

#### DbProviderTxConnection.commit

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.24</span></div>
<pre class="vael-sig"><code>commit?(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt; | <span class="vael-tok-kw">void</span>;</code></pre>

Commit a begin-style transaction.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt; | <span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
await tx.commit?.();
```

#### DbProviderTxConnection.rollback

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.24</span></div>
<pre class="vael-sig"><code>rollback?(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt; | <span class="vael-tok-kw">void</span>;</code></pre>

Roll back a begin-style transaction.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt; | <span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
await tx.rollback?.();
```

#### DbProviderTxConnection.savepoint

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.24</span></div>
<pre class="vael-sig"><code>savepoint?(name: <span class="vael-tok-kw">string</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt; | <span class="vael-tok-kw">void</span>;</code></pre>

Enter a named savepoint (begin-style one-shot primitive).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt; | <span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
await tx.savepoint?.("before_seed");
```

#### DbProviderTxConnection.releaseSavepoint

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.24</span></div>
<pre class="vael-sig"><code>releaseSavepoint?(name: <span class="vael-tok-kw">string</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt; | <span class="vael-tok-kw">void</span>;</code></pre>

Release a named savepoint (begin-style one-shot primitive).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt; | <span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
await tx.releaseSavepoint?.("before_seed");
```

#### DbProviderTxConnection.rollbackToSavepoint

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.24</span></div>
<pre class="vael-sig"><code>rollbackToSavepoint?(name: <span class="vael-tok-kw">string</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt; | <span class="vael-tok-kw">void</span>;</code></pre>

Roll back to a named savepoint (begin-style one-shot primitive).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt; | <span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
await tx.rollbackToSavepoint?.("before_seed");
```

#### DbProviderTxConnection.close

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.24</span></div>
<pre class="vael-sig"><code>close?(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt; | <span class="vael-tok-kw">void</span>;</code></pre>

Close the underlying connection, if owned by this handle.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt; | <span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
await tx.close?.();
```

### DbProviderConnection

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.24</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> DbProviderConnection {
  query(
      sql: <span class="vael-tok-kw">string</span>,
      params: <span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#dbparamvalue">DbParamValue</a>[],
      opts?: <a class="vael-type-link" href="#dbqueryoptions">DbQueryOptions</a>,
    ): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#dbrow">DbRow</a>[] | { rows: <a class="vael-type-link" href="#dbrow">DbRow</a>[] }&gt; | <a class="vael-type-link" href="#dbrow">DbRow</a>[] | { rows: <a class="vael-type-link" href="#dbrow">DbRow</a>[] };
  execute(
      sql: <span class="vael-tok-kw">string</span>,
      params: <span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#dbparamvalue">DbParamValue</a>[],
      opts?: <a class="vael-type-link" href="#dbqueryoptions">DbQueryOptions</a>,
    ): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#dbproviderexecuteresult">DbProviderExecuteResult</a>&gt; | <a class="vael-type-link" href="#dbproviderexecuteresult">DbProviderExecuteResult</a>;
  transaction?&lt;T&gt;(
      fn: (tx: <a class="vael-type-link" href="#dbprovidertxconnection">DbProviderTxConnection</a>) =&gt; <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;T&gt; | T,
      opts?: <a class="vael-type-link" href="#transactionoptions">TransactionOptions</a>,
    ): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;T&gt;;
  begin?(opts?: <a class="vael-type-link" href="#transactionoptions">TransactionOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#dbprovidertxconnection">DbProviderTxConnection</a>&gt; | <a class="vael-type-link" href="#dbprovidertxconnection">DbProviderTxConnection</a>;
  batch?(
      statements: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" target="_blank" rel="noopener">ReadonlyArray</a>&lt;{ sql: <span class="vael-tok-kw">string</span>; params: <span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#dbparamvalue">DbParamValue</a>[] }&gt;,
    ): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <span class="vael-tok-kw">unknown</span>;
  close?(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt; | <span class="vael-tok-kw">void</span>;
}</code></pre>

Connection contract for a vanilla-JS custom database provider.

Every statement reaching `query`/`execute` has already been compiled
for the provider's `dialect` by the shared Rust SQL compiler
(`op_vael_db_compile`): fluent builders, `db.sql` fragments,
standalone `sql` fragments, and raw portable SQL all arrive as
dialect SQL plus ordered positional parameters, with native
placeholder numbering (`?`, `$1`, `@p1`), identifier quoting, and
injection guards applied. Providers therefore contain zero SQL
compiler logic — only transport (HTTP, embedded, WASM, ...).

Results are normalized and bounded by `vael:db` itself: rows are
cloned into plain objects, `maxRows`/`maxBytes` overflow rejects
with `DbError` (`"DATABASE"` / `"Overflow"` / `"RowLimitExceeded"`),
and provider errors are sanitized unless they are already
`DbError`s. A provider with neither `transaction` nor `begin`
rejects `Database.transaction()` cleanly as unsupported.

<div class="vael-api-sublabel">Example</div>

```ts
import { defineDbProvider, open } from "vael:db";

const turso = defineDbProvider<{ url: string; authToken: string }>({
  name: "turso",
  dialect: "sqlite",
  open: async (config) => ({
    // libSQL/Hrana-style HTTP transport: POST { sql, params } to the
    // replica endpoint and map the JSON reply back to rows.
    query: (sqlText, params) => tursoQuery(config.options, sqlText, params),
    execute: (sqlText, params) => tursoExecute(config.options, sqlText, params),
    batch: (statements) => tursoBatch(config.options, statements),
  }),
});
await using db = await open({ provider: turso, options: { url: "libsql://x", authToken: "t" } });
const rows = await db.sql`SELECT * FROM users WHERE id = ${1}`.all();
```

<div class="vael-api-sublabel">Methods</div>

#### DbProviderConnection.query

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.24</span></div>
<pre class="vael-sig"><code>query(
  sql: <span class="vael-tok-kw">string</span>,
  params: <span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#dbparamvalue">DbParamValue</a>[],
  opts?: <a class="vael-type-link" href="#dbqueryoptions">DbQueryOptions</a>,
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#dbrow">DbRow</a>[] | { rows: <a class="vael-type-link" href="#dbrow">DbRow</a>[] }&gt; | <a class="vael-type-link" href="#dbrow">DbRow</a>[] | { rows: <a class="vael-type-link" href="#dbrow">DbRow</a>[] };</code></pre>

Execute a dialect-compiled read and return its rows.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>sql</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Dialect SQL with positional placeholders for <code>params</code>.</td></tr><tr><td><code>params</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#dbparamvalue">DbParamValue</a>[]</code></td><td>Ordered bound parameter values.</td></tr><tr><td><code>opts</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#dbqueryoptions">DbQueryOptions</a></code></td><td>Effective per-query bounds (<code>maxRows</code>, <code>maxBytes</code>, <code>timeoutMs</code>, <code>unusedParams</code>); providers may honor or ignore them — <code>vael:db</code> enforces row/byte bounds on the returned result either way.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#dbrow">DbRow</a>[] | { rows: <a class="vael-type-link" href="#dbrow">DbRow</a>[] }&gt; | <a class="vael-type-link" href="#dbrow">DbRow</a>[] | { rows: <a class="vael-type-link" href="#dbrow">DbRow</a>[] }</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
const rows = await conn.query("SELECT * FROM users WHERE id = ?", [1], { maxRows: 10 });
```

#### DbProviderConnection.execute

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.24</span></div>
<pre class="vael-sig"><code>execute(
  sql: <span class="vael-tok-kw">string</span>,
  params: <span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#dbparamvalue">DbParamValue</a>[],
  opts?: <a class="vael-type-link" href="#dbqueryoptions">DbQueryOptions</a>,
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#dbproviderexecuteresult">DbProviderExecuteResult</a>&gt; | <a class="vael-type-link" href="#dbproviderexecuteresult">DbProviderExecuteResult</a>;</code></pre>

Execute a dialect-compiled write.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>sql</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Dialect SQL with positional placeholders for <code>params</code>.</td></tr><tr><td><code>params</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#dbparamvalue">DbParamValue</a>[]</code></td><td>Ordered bound parameter values.</td></tr><tr><td><code>opts</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#dbqueryoptions">DbQueryOptions</a></code></td><td>Per-query options (<code>timeoutMs</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#dbproviderexecuteresult">DbProviderExecuteResult</a>&gt; | <a class="vael-type-link" href="#dbproviderexecuteresult">DbProviderExecuteResult</a></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
const res = await conn.execute("INSERT INTO users (name) VALUES (?)", ["Ada"]);
console.log(res.rowsAffected);
```

#### DbProviderConnection.transaction

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.24</span></div>
<pre class="vael-sig"><code>transaction?&lt;T&gt;(
  fn: (tx: <a class="vael-type-link" href="#dbprovidertxconnection">DbProviderTxConnection</a>) =&gt; <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;T&gt; | T,
  opts?: <a class="vael-type-link" href="#transactionoptions">TransactionOptions</a>,
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;T&gt;;</code></pre>

Run `fn` inside a provider transaction (`COMMIT` on resolve,
`ROLLBACK` on reject). The callback receives a transaction
connection with the same `query`/`execute` contract; it may also
expose `savepoint(name, fn)` for nested savepoints.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>fn</code></td><td><code class="vael-type-inline">(tx: <a class="vael-type-link" href="#dbprovidertxconnection">DbProviderTxConnection</a>) =&gt; <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;T&gt; | T</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>opts</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#transactionoptions">TransactionOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;T&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
await conn.transaction?.(async (tx) => {
  await tx.execute("INSERT INTO users (name) VALUES (?)", ["Ada"]);
});
```

#### DbProviderConnection.begin

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.24</span></div>
<pre class="vael-sig"><code>begin?(opts?: <a class="vael-type-link" href="#transactionoptions">TransactionOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#dbprovidertxconnection">DbProviderTxConnection</a>&gt; | <a class="vael-type-link" href="#dbprovidertxconnection">DbProviderTxConnection</a>;</code></pre>

Begin a provider transaction and return its connection
(`commit()`/`rollback()` on the returned connection).
Alternative to `transaction(fn)`; used when both are absent the
handle rejects transactions as unsupported.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>opts</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#transactionoptions">TransactionOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#dbprovidertxconnection">DbProviderTxConnection</a>&gt; | <a class="vael-type-link" href="#dbprovidertxconnection">DbProviderTxConnection</a></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
const tx = await conn.begin?.();
await tx?.execute("INSERT INTO users (name) VALUES (?)", ["Ada"]);
await tx?.commit?.();
```

#### DbProviderConnection.batch

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.24</span></div>
<pre class="vael-sig"><code>batch?(
  statements: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" target="_blank" rel="noopener">ReadonlyArray</a>&lt;{ sql: <span class="vael-tok-kw">string</span>; params: <span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#dbparamvalue">DbParamValue</a>[] }&gt;,
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <span class="vael-tok-kw">unknown</span>;</code></pre>

Execute several compiled statements as one provider batch
(for example Cloudflare D1 `db.batch()` or a libSQL pipeline).
Optional transport optimization; `vael:db` falls back to
sequential `execute()` calls when absent.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>statements</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" target="_blank" rel="noopener">ReadonlyArray</a>&lt;{ sql: <span class="vael-tok-kw">string</span>; params: <span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#dbparamvalue">DbParamValue</a>[] }&gt;</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <span class="vael-tok-kw">unknown</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
await conn.batch?.([{ sql: "INSERT INTO users (name) VALUES (?)", params: ["Ada"] }]);
```

#### DbProviderConnection.close

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.24</span></div>
<pre class="vael-sig"><code>close?(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt; | <span class="vael-tok-kw">void</span>;</code></pre>

Close the underlying connection. Optional and idempotent by contract.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt; | <span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
const conn = await myProvider.open({ driver: "turso", options: {} });
await conn.close?.();
```

### CustomDbConfig

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.24</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> CustomDbConfig&lt;TOptions = <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;&gt; {
  driver: <span class="vael-tok-kw">string</span>;
  dialect?: <a class="vael-type-link" href="#dbdialect">DbDialect</a>;
  provider?: <a class="vael-type-link" href="#dbprovider">DbProvider</a>&lt;TOptions&gt; | <a class="vael-type-link" href="#dbproviderspec">DbProviderSpec</a>&lt;TOptions&gt;;
  options?: TOptions;
}</code></pre>

Configuration passed to a custom provider's `open()` and accepted
by `vael:db`'s `open()` for custom providers.

In user code, identify the provider either by registered name
(`{ driver: "cloudflare-d1", options: { ... } }`, after
`registerDbProvider`) or inline
(`{ provider: myProvider, options: { ... } }`, no registration
needed). The object handed to the provider's `open()` is a frozen
clone `{ driver, dialect, options }`; `options` is a plain-object
deep clone (at most 64 top-level keys), so providers cannot mutate
the caller's configuration object.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>driver</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Registered provider name, or (inside the provider's own <code>open()</code>) the provider's own name. Built-in driver names (<code>&quot;sqlite&quot;</code>, <code>&quot;postgres&quot;</code>, <code>&quot;mysql&quot;</code>, <code>&quot;mariadb&quot;</code>, <code>&quot;mssql&quot;</code>) always select the native drivers and can never name a custom provider.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.24</span></td></tr><tr><td><code>dialect</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#dbdialect">DbDialect</a></code></td><td>SQL dialect the provider speaks; defaults to the provider's dialect.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.24</span></td></tr><tr><td><code>provider</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#dbprovider">DbProvider</a>&lt;TOptions&gt; | <a class="vael-type-link" href="#dbproviderspec">DbProviderSpec</a>&lt;TOptions&gt;</code></td><td>Inline provider (branded <code>DbProvider</code> or plain spec); alternative to a registered <code>driver</code> name.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.24</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">TOptions</code></td><td>Provider-specific options (plain object, at most 64 top-level keys).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.24</span></td></tr></tbody></table></div>

### DbProviderSpec

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.24</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> DbProviderSpec&lt;TOptions = <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;&gt; {
  name: <span class="vael-tok-kw">string</span>;
  dialect?: <a class="vael-type-link" href="#dbdialect">DbDialect</a>;
  open(
      config: <a class="vael-type-link" href="#customdbconfig">CustomDbConfig</a>&lt;TOptions&gt;,
    ): <a class="vael-type-link" href="#dbproviderconnection">DbProviderConnection</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#dbproviderconnection">DbProviderConnection</a>&gt;;
}</code></pre>

Specification accepted by `defineDbProvider()` / `registerDbProvider()`.

<div class="vael-api-sublabel">Example</div>

```ts
import { defineDbProvider } from "vael:db";

const d1 = defineDbProvider({
  name: "cloudflare-d1",
  dialect: "sqlite",
  open: async (config) => ({
    query: (sqlText, params) => d1Query(config.options, sqlText, params),
    execute: (sqlText, params) => d1Execute(config.options, sqlText, params),
  }),
});
```

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>name</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Lowercase slug (<code>[a-z][a-z0-9._-]{0,63}</code>) identifying the provider. Must not collide with a built-in driver name.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.24</span></td></tr><tr><td><code>dialect</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#dbdialect">DbDialect</a></code></td><td>SQL dialect controlling AST/<code>sql</code> placeholder compilation and identifier quoting for every statement this provider receives (defaults to <code>&quot;sqlite&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.24</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### DbProviderSpec.open

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.24</span></div>
<pre class="vael-sig"><code>open(
  config: <a class="vael-type-link" href="#customdbconfig">CustomDbConfig</a>&lt;TOptions&gt;,
): <a class="vael-type-link" href="#dbproviderconnection">DbProviderConnection</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#dbproviderconnection">DbProviderConnection</a>&gt;;</code></pre>

Open a connection for `config` (a frozen clone whose `options`
carry the user-supplied provider options).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>config</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#customdbconfig">CustomDbConfig</a>&lt;TOptions&gt;</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#dbproviderconnection">DbProviderConnection</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#dbproviderconnection">DbProviderConnection</a>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
const spec: DbProviderSpec = {
  name: "turso",
  open: async (config) => ({
    query: (sqlText, params) => tursoQuery(config.options, sqlText, params),
    execute: (sqlText, params) => tursoExecute(config.options, sqlText, params),
  }),
};
```

### DbProvider

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.24</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> DbProvider&lt;TOptions = <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;&gt; {
  <span class="vael-tok-kw">readonly</span> name: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> dialect: <a class="vael-type-link" href="#dbdialect">DbDialect</a>;
  open(
      config: <a class="vael-type-link" href="#customdbconfig">CustomDbConfig</a>&lt;TOptions&gt;,
    ): <a class="vael-type-link" href="#dbproviderconnection">DbProviderConnection</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#dbproviderconnection">DbProviderConnection</a>&gt;;
}</code></pre>

Branded, frozen custom provider returned by `defineDbProvider()`
and `registerDbProvider()`. Only genuine branded providers (or
plain specs, which are branded on registration) are accepted by
`open({ provider })` and `vael:db/migrate` custom targets.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>name</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Provider slug name.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.24</span></td></tr><tr><td><code>dialect</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#dbdialect">DbDialect</a></code></td><td>SQL dialect this provider speaks.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.24</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### DbProvider.open

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.24</span></div>
<pre class="vael-sig"><code>open(
  config: <a class="vael-type-link" href="#customdbconfig">CustomDbConfig</a>&lt;TOptions&gt;,
): <a class="vael-type-link" href="#dbproviderconnection">DbProviderConnection</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#dbproviderconnection">DbProviderConnection</a>&gt;;</code></pre>

Open a connection (see `DbProviderSpec.open`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>config</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#customdbconfig">CustomDbConfig</a>&lt;TOptions&gt;</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#dbproviderconnection">DbProviderConnection</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#dbproviderconnection">DbProviderConnection</a>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
const conn = await provider.open({ driver: "turso", options: { url: "libsql://x" } });
const rows = await conn.query("SELECT * FROM users", []);
```

### DbTypedParam

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> DbTypedParam&lt;V = <span class="vael-tok-kw">unknown</span>&gt; {
  <span class="vael-tok-kw">readonly</span> __vaelDbKind: <span class="vael-tok-str">&quot;typed_param&quot;</span>;
  <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">type</span>: <span class="vael-tok-str">&quot;uuid&quot;</span> | <span class="vael-tok-str">&quot;date&quot;</span> | <span class="vael-tok-str">&quot;timestamp&quot;</span> | <span class="vael-tok-str">&quot;timestampTz&quot;</span> | <span class="vael-tok-str">&quot;decimal&quot;</span> | <span class="vael-tok-str">&quot;json&quot;</span>;
  <span class="vael-tok-kw">readonly</span> value: <span class="vael-tok-kw">unknown</span>;
  <span class="vael-tok-kw">readonly</span> __type?: V;
}</code></pre>

Typed SQL parameter wrapper created by `sql.uuid`, `sql.date`, `sql.timestamp`,
`sql.timestampTz`, `sql.decimal`, or `sql.json`.

Wrappers snapshot their (possibly mutable) payload at construction
and are cloned again for `SqlFragment.params` previews, so a
detached or out-of-bounds resizable-`ArrayBuffer` `Uint8Array`
view used as a payload throws `TypeError` instead of silently
binding as an empty blob.

Typed parameters MUST be created via the `sql.uuid` / `sql.date` /
`sql.timestamp` / `sql.timestampTz` / `sql.decimal` / `sql.json`
(`param.*`) helpers above: only genuine branded wrappers are
recognized (in O(1)), and plain structural objects that merely
copy this shape (`{ __vaelDbKind: "typed_param", type, value }`)
are rejected with `DbError("INVALID_PARAM")` immediately at
snapshot/fragment construction.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>__vaelDbKind</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;typed_param&quot;</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>type</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;uuid&quot;</span> | <span class="vael-tok-str">&quot;date&quot;</span> | <span class="vael-tok-str">&quot;timestamp&quot;</span> | <span class="vael-tok-str">&quot;timestampTz&quot;</span> | <span class="vael-tok-str">&quot;decimal&quot;</span> | <span class="vael-tok-str">&quot;json&quot;</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>value</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>__type</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">V</code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

### DbQueryOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> DbQueryOptions {
  <span class="vael-tok-kw">readonly</span> timeoutMs?: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> maxRows?: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> maxBytes?: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> unusedParams?: <span class="vael-tok-str">&quot;error&quot;</span> | <span class="vael-tok-str">&quot;ignore&quot;</span>;
}</code></pre>

Per-query execution bounds (`maxRows` <= 100,000, `maxBytes` <= 32 MiB, `timeoutMs` <= 300,000).

Reads are bounded, never silently truncated: exceeding `maxRows` or
`maxBytes` throws `DbError` with `databaseKind: "Overflow"` and
`reason: "RowLimitExceeded"`. Page large results with
`limit()`/`offset()` (add `orderBy()` for stable pages), raise
`maxRows`/`maxBytes`, check `count()` first, or use `stream()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>timeoutMs</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Per-query deadline in milliseconds (<code>1..=300000</code>). Note: SQLite rejects <code>timeoutMs</code> with <code>Unsupported</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>maxRows</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Maximum result rows (<code>1..=100000</code>, defaults to <code>1000</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>maxBytes</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Maximum aggregate result bytes (<code>1..=33554432</code>, defaults to <code>1048576</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>unusedParams</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;error&quot;</span> | <span class="vael-tok-str">&quot;ignore&quot;</span></code></td><td>Whether supplied parameters the statement does not reference are an error (<code>&quot;error&quot;</code>, the default) or ignored (<code>&quot;ignore&quot;</code>). Missing parameters are always an error. Applies to raw string/parameter calls (<code>query</code>/<code>execute</code>/<code>queryOne</code>); builder AST parameters are generated from the query itself.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.23</span></td></tr></tbody></table></div>

### DbStreamOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.23</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> DbStreamOptions {
  <span class="vael-tok-kw">readonly</span> batch?: <span class="vael-tok-kw">number</span>;
}</code></pre>

Options for `stream()` iterators.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>batch</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Rows per paged query (<code>1..=100000</code>, defaults to <code>500</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.23</span></td></tr></tbody></table></div>

### DbExecuteResult

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> DbExecuteResult {
  rowsAffected: <span class="vael-tok-kw">number</span>;
}</code></pre>

Result returned by `execute()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>rowsAffected</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Number of rows inserted, updated, or deleted by the statement.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr></tbody></table></div>

### DbTableRef

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> DbTableRef&lt;Name <span class="vael-tok-kw">extends</span> <span class="vael-tok-kw">string</span> = <span class="vael-tok-kw">string</span>, Alias <span class="vael-tok-kw">extends</span> <span class="vael-tok-kw">string</span> = Name&gt; {
  <span class="vael-tok-kw">readonly</span> name: Name;
  <span class="vael-tok-kw">readonly</span> schema?: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> as?: Alias;
}</code></pre>

Qualified or aliased SQL table reference.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>name</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline">Name</code></td><td>Table name.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>schema</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Optional schema qualifier.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>as</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">Alias</code></td><td>Optional table alias.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

### DbColumnRef

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> DbColumnRef&lt;T <span class="vael-tok-kw">extends</span> <span class="vael-tok-kw">string</span> = <span class="vael-tok-kw">string</span>, C <span class="vael-tok-kw">extends</span> <span class="vael-tok-kw">string</span> = <span class="vael-tok-kw">string</span>&gt; {
  <span class="vael-tok-kw">readonly</span> __vaelDbKind?: <span class="vael-tok-str">&quot;column&quot;</span>;
  <span class="vael-tok-kw">readonly</span> table?: T;
  <span class="vael-tok-kw">readonly</span> column: C;
}</code></pre>

Explicit SQL column or identifier reference (`col(...)` / `sql.ident(...)`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>__vaelDbKind</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;column&quot;</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>table</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">T</code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>column</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline">C</code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

### DbExpr

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> DbExpr&lt;V = <span class="vael-tok-kw">unknown</span>&gt; {
  <span class="vael-tok-kw">readonly</span> __vaelDbKind?: <span class="vael-tok-str">&quot;expr&quot;</span>;
  <span class="vael-tok-kw">readonly</span> __type?: V;
}</code></pre>

Composable AST expression node built by `ExprBuilder` or `func()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>__vaelDbKind</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;expr&quot;</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>__type</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">V</code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

### SqlFragment

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> SqlFragment {
  <span class="vael-tok-kw">readonly</span> __vaelDbKind?: <span class="vael-tok-str">&quot;sql_fragment&quot;</span>;
  <span class="vael-tok-kw">readonly</span> sql: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> params: <span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#dbparamvalue">DbParamValue</a>[];
  toSql(dialect: <a class="vael-type-link" href="#dbdialect">DbDialect</a>): <a class="vael-type-link" href="#renderedsql">RenderedSql</a>;
}</code></pre>

Parameterized SQL fragment returned by the `sql` tagged template or `sql.raw` / `sql.join`.

Fragment bounds are enforced at construction time (including for
fragments composed from other fragments -- counts are
occurrence-inclusive across the whole expanded fragment DAG, so
composing a shared sub-fragment many times cannot amplify them):
at most `4,096` parameters (`MAX_SQL_PARAMS`), at most `16,384`
expanded parts (`MAX_FRAGMENT_PARTS`), and at most `16 MiB`
(`16,777,216` bytes) of total expanded binary parameter bytes
(`MAX_FRAGMENT_BLOB_BYTES`). Exceeding any bound throws `DbError`
with `code: "INVALID_PARAM"` immediately, before the fragment is
frozen or any parameter array is copied for execution.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>__vaelDbKind</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;sql_fragment&quot;</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>sql</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Preview SQL string with <code>?</code> placeholders and double-quoted identifiers.<br><br>This is a preview only; execution re-renders the fragment for the bound handle's dialect. The expanded-fragment bounds documented on <code>SqlFragment</code> apply to the fragment this preview was built from.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>params</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#dbparamvalue">DbParamValue</a>[]</code></td><td>Ordered parameter values bound by this fragment.<br><br>Every read returns a fresh frozen array of detached parameter snapshots: mutable values (<code>Uint8Array</code>, <code>Date</code>, and typed-parameter wrappers such as <code>sql.date(...)</code>) are cloned, so mutating a preview value (for example <code>frag.params[0][0] = 0xff</code>) after submitting <code>tx.execute(frag)</code> cannot mutate the values the runner actually binds, and repeated reads never observe each other's mutations.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### SqlFragment.toSql

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>toSql(dialect: <a class="vael-type-link" href="#dbdialect">DbDialect</a>): <a class="vael-type-link" href="#renderedsql">RenderedSql</a>;</code></pre>

Render this fragment into dialect-specific SQL and parameters.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>dialect</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#dbdialect">DbDialect</a></code></td><td>Target SQL dialect.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#renderedsql">RenderedSql</a></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>DbError</code> — (<code>&quot;INVALID_PARAM&quot;</code> or <code>&quot;SQL&quot;</code>) on invalid SQL or placeholder syntax.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { sql } from "vael:db";

const frag = sql`SELECT * FROM users WHERE id = ${42}`;
console.log(frag.toSql("postgres"));
```

### RenderedSql

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> RenderedSql {
  <span class="vael-tok-kw">readonly</span> sql: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> params: <span class="vael-tok-kw">unknown</span>[];
}</code></pre>

Dialect-specific rendered SQL text paired with its ordered bound parameters.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>sql</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Dialect-specific rendered SQL text.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>params</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span>[]</code></td><td>Ordered bound parameter values.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

### AnySelectBuilder

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> AnySelectBuilder&lt;out SelectedRow = <a class="vael-type-link" href="#dbrow">DbRow</a>&gt; {
  toSql(dialect?: <a class="vael-type-link" href="#dbdialect">DbDialect</a>): <a class="vael-type-link" href="#renderedsql">RenderedSql</a>;
  all(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;SelectedRow[]&gt;;
  stream(opts?: <a class="vael-type-link" href="#dbstreamoptions">DbStreamOptions</a>): AsyncGenerator&lt;SelectedRow&gt;;
  first(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;SelectedRow | <span class="vael-tok-kw">null</span>&gt;;
  one(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;SelectedRow&gt;;
  exists(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;;
  count(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">bigint</span>&gt;;
}</code></pre>

Covariant read-only query shape satisfied by any `SelectBuilder`,
regardless of schema `<DB>`, table `<T>`, or source `TableRow`.

<div class="vael-api-sublabel">Methods</div>

#### AnySelectBuilder.toSql

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>toSql(dialect?: <a class="vael-type-link" href="#dbdialect">DbDialect</a>): <a class="vael-type-link" href="#renderedsql">RenderedSql</a>;</code></pre>

Render this query for `dialect` (or the bound handle's dialect).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>dialect</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#dbdialect">DbDialect</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#renderedsql">RenderedSql</a></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>DbError</code> — (<code>&quot;INVALID_PARAM&quot;</code>, <code>&quot;SQL&quot;</code>, <code>&quot;PARAMETER&quot;</code>) when the query AST is incomplete, dialect is invalid, or compilation fails.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { select } from "vael:db";

const q = select("users").select("id", "name").where("active", true);
console.log(q.toSql("postgres"));
```

#### AnySelectBuilder.all

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>all(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;SelectedRow[]&gt;;</code></pre>

Execute and return all matching rows (bounded by `DbQueryOptions`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;SelectedRow[]&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>DbError</code> — (<code>&quot;CLOSED&quot;</code>, <code>&quot;INVALID_PARAM&quot;</code>, <code>&quot;SQL&quot;</code>, <code>&quot;PARAMETER&quot;</code>, <code>&quot;DATABASE&quot;</code>) on closed handle, invalid SQL/params, limit exceeded, or database error.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { openSqlite } from "vael:db";

await using db = await openSqlite(":memory:");
const rows = await db.from("users").select("id", "name").all();
console.log(rows);
```

#### AnySelectBuilder.stream

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.23</span></div>
<pre class="vael-sig"><code>stream(opts?: <a class="vael-type-link" href="#dbstreamoptions">DbStreamOptions</a>): AsyncGenerator&lt;SelectedRow&gt;;</code></pre>

Stream rows in bounded batches (`{ batch }`, default `500`) via
paged re-execution (`LIMIT`/`OFFSET` per batch), honoring any
`limit()`/`offset()` already set on the builder. Add `orderBy()` for
stable paging. Each batch is independently bounded by
`DbQueryOptions`, so results larger than `maxRows` stream instead of
failing with `RowLimitExceeded`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>opts</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#dbstreamoptions">DbStreamOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">AsyncGenerator&lt;SelectedRow&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>DbError</code> — (<code>&quot;INVALID_PARAM&quot;</code>) on invalid stream options.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { openSqlite } from "vael:db";

await using db = await openSqlite(":memory:");
for await (const row of db.from("users").orderBy("id").stream({ batch: 100 })) {
  console.log(row);
}
```

#### AnySelectBuilder.first

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>first(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;SelectedRow | <span class="vael-tok-kw">null</span>&gt;;</code></pre>

Execute with `LIMIT 1` and return the first row, or `null`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;SelectedRow | <span class="vael-tok-kw">null</span>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>DbError</code> — (<code>&quot;CLOSED&quot;</code>, <code>&quot;INVALID_PARAM&quot;</code>, <code>&quot;SQL&quot;</code>, <code>&quot;PARAMETER&quot;</code>, <code>&quot;DATABASE&quot;</code>) on closed handle, invalid SQL/params, limit exceeded, or database error.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { openSqlite } from "vael:db";

await using db = await openSqlite(":memory:");
const user = await db.from("users").where("email", "ada@example.com").first();
console.log(user);
```

#### AnySelectBuilder.one

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>one(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;SelectedRow&gt;;</code></pre>

Execute with `LIMIT 2` and return the single matching row.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;SelectedRow&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>DbError</code> — (<code>&quot;CARDINALITY&quot;</code> / <code>NoRows</code> or <code>TooManyRows</code>) unless exactly 1 row matches.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { openSqlite } from "vael:db";

await using db = await openSqlite(":memory:");
const user = await db.from("users").where("id", 1).one();
console.log(user);
```

#### AnySelectBuilder.exists

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>exists(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;;</code></pre>

Execute an `EXISTS (...)` check and return whether at least one row matches.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>DbError</code> — (<code>&quot;CLOSED&quot;</code>, <code>&quot;INVALID_PARAM&quot;</code>, <code>&quot;SQL&quot;</code>, <code>&quot;PARAMETER&quot;</code>, <code>&quot;DATABASE&quot;</code>) on closed handle, invalid SQL/params, limit exceeded, or database error.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { openSqlite } from "vael:db";

await using db = await openSqlite(":memory:");
const hasAdmin = await db.from("users").where("role", "admin").exists();
console.log(hasAdmin);
```

#### AnySelectBuilder.count

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>count(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">bigint</span>&gt;;</code></pre>

Execute `SELECT COUNT(*)` and return the row count.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">bigint</span>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>DbError</code> — (<code>&quot;CLOSED&quot;</code>, <code>&quot;INVALID_PARAM&quot;</code>, <code>&quot;SQL&quot;</code>, <code>&quot;PARAMETER&quot;</code>, <code>&quot;DATABASE&quot;</code>) if combined with explicit projection/<code>distinct</code>/CTEs/<code>groupBy</code>/<code>having</code>/<code>orderBy</code>/<code>limit</code>/<code>offset</code>/lock, or on query failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { openSqlite } from "vael:db";

await using db = await openSqlite(":memory:");
const total = await db.from("users").where("active", true).count();
console.log(total);
```

### AnyMutationBuilder

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> AnyMutationBuilder&lt;out ReturningRow = <span class="vael-tok-kw">never</span>&gt; {
  <span class="vael-tok-kw">readonly</span> __vaelReturning?: ReturningRow;
  toSql(dialect?: <a class="vael-type-link" href="#dbdialect">DbDialect</a>): <a class="vael-type-link" href="#renderedsql">RenderedSql</a>;
  execute(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#dbexecuteresult">DbExecuteResult</a>&gt;;
  all(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;ReturningRow[]&gt;;
  first(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;ReturningRow | <span class="vael-tok-kw">null</span>&gt;;
  one(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;ReturningRow&gt;;
}</code></pre>

Covariant mutation query shape satisfied by any `InsertBuilder`,
`UpdateBuilder`, or `DeleteBuilder`, regardless of `<DB>`, `<T>`, or `<Row>`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>__vaelReturning</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">ReturningRow</code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### AnyMutationBuilder.toSql

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>toSql(dialect?: <a class="vael-type-link" href="#dbdialect">DbDialect</a>): <a class="vael-type-link" href="#renderedsql">RenderedSql</a>;</code></pre>

Render this mutation query for `dialect` (or the bound handle's dialect).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>dialect</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#dbdialect">DbDialect</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#renderedsql">RenderedSql</a></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>DbError</code> — (<code>&quot;INVALID_PARAM&quot;</code>, <code>&quot;SQL&quot;</code>, <code>&quot;PARAMETER&quot;</code>) when the query AST is incomplete, dialect is invalid, or compilation fails.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { insertInto } from "vael:db";

const q = insertInto("users").values({ name: "Ada" });
console.log(q.toSql("sqlite"));
```

#### AnyMutationBuilder.execute

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>execute(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#dbexecuteresult">DbExecuteResult</a>&gt;;</code></pre>

Execute the mutation without `RETURNING` rows and return `{ rowsAffected }`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#dbexecuteresult">DbExecuteResult</a>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>DbError</code> — (<code>&quot;CLOSED&quot;</code>, <code>&quot;INVALID_PARAM&quot;</code>, <code>&quot;SQL&quot;</code>, <code>&quot;PARAMETER&quot;</code>, <code>&quot;DATABASE&quot;</code>) on closed handle, invalid SQL/params, or database error.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { openSqlite } from "vael:db";

await using db = await openSqlite(":memory:");
const res = await db.update("users").set("active", false).where("id", 5).execute();
console.log(res.rowsAffected);
```

#### AnyMutationBuilder.all

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>all(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;ReturningRow[]&gt;;</code></pre>

Execute with `RETURNING` and return all affected rows.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;ReturningRow[]&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>DbError</code> — (<code>&quot;CLOSED&quot;</code>, <code>&quot;INVALID_PARAM&quot;</code>, <code>&quot;SQL&quot;</code>, <code>&quot;PARAMETER&quot;</code>, <code>&quot;DATABASE&quot;</code>) on closed handle, invalid SQL/params, limit exceeded, or database error.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { openSqlite } from "vael:db";

await using db = await openSqlite(":memory:");
const rows = await db.insertInto("users").values([{ name: "Ada" }, { name: "Grace" }]).returningAll().all();
console.log(rows);
```

#### AnyMutationBuilder.first

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>first(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;ReturningRow | <span class="vael-tok-kw">null</span>&gt;;</code></pre>

Execute with `RETURNING` and return the first row, or `null`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;ReturningRow | <span class="vael-tok-kw">null</span>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>DbError</code> — (<code>&quot;CLOSED&quot;</code>, <code>&quot;INVALID_PARAM&quot;</code>, <code>&quot;SQL&quot;</code>, <code>&quot;PARAMETER&quot;</code>, <code>&quot;DATABASE&quot;</code>) on closed handle, invalid SQL/params, limit exceeded, or database error.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { openSqlite } from "vael:db";

await using db = await openSqlite(":memory:");
const row = await db.update("users").set("name", "Ada Lovelace").where("id", 1).returningAll().first();
console.log(row);
```

#### AnyMutationBuilder.one

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>one(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;ReturningRow&gt;;</code></pre>

Execute with `RETURNING` and expect exactly one affected row.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;ReturningRow&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>DbError</code> — (<code>&quot;CARDINALITY&quot;</code> / <code>NoRows</code> or <code>TooManyRows</code>) unless exactly 1 row is returned.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { openSqlite } from "vael:db";

await using db = await openSqlite(":memory:");
const created = await db.insertInto("users").values({ name: "Ada" }).returning("id").one();
console.log(created.id);
```

### ExprBuilder

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> ExprBuilder&lt;Row = <a class="vael-type-link" href="#dbrow">DbRow</a>&gt; {
  col&lt;K <span class="vael-tok-kw">extends</span> <span class="vael-tok-kw">keyof</span> Row &amp; <span class="vael-tok-kw">string</span>&gt;(column: K): <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;Row[K]&gt;;
  col(table: <span class="vael-tok-kw">string</span>, column: <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;;
  lit&lt;V <span class="vael-tok-kw">extends</span> <a class="vael-type-link" href="#dbparamvalue">DbParamValue</a>&gt;(value: V): <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;V&gt;;
  val&lt;V <span class="vael-tok-kw">extends</span> <a class="vael-type-link" href="#dbparamvalue">DbParamValue</a>&gt;(value: V): <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;V&gt;;
  <span class="vael-tok-kw">null</span>(): <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">null</span>&gt;;
  excluded(column: <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;;
  eq&lt;K <span class="vael-tok-kw">extends</span> <span class="vael-tok-kw">keyof</span> Row &amp; <span class="vael-tok-kw">string</span>&gt;(
      column: K,
      value: Row[K] | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;Row[K]&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#dbtypedparam">DbTypedParam</a>,
    ): <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;;
  eq(
      lhs: <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a> | <span class="vael-tok-kw">string</span>,
      rhs: <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a> | <a class="vael-type-link" href="#dbparamvalue">DbParamValue</a>,
    ): <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;;
  ne&lt;K <span class="vael-tok-kw">extends</span> <span class="vael-tok-kw">keyof</span> Row &amp; <span class="vael-tok-kw">string</span>&gt;(
      column: K,
      value: Row[K] | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;Row[K]&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#dbtypedparam">DbTypedParam</a>,
    ): <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;;
  ne(
      lhs: <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a> | <span class="vael-tok-kw">string</span>,
      rhs: <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a> | <a class="vael-type-link" href="#dbparamvalue">DbParamValue</a>,
    ): <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;;
  lt&lt;K <span class="vael-tok-kw">extends</span> <span class="vael-tok-kw">keyof</span> Row &amp; <span class="vael-tok-kw">string</span>&gt;(
      column: K,
      value: Row[K] | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;Row[K]&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#dbtypedparam">DbTypedParam</a>,
    ): <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;;
  lt(
      lhs: <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a> | <span class="vael-tok-kw">string</span>,
      rhs: <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a> | <a class="vael-type-link" href="#dbparamvalue">DbParamValue</a>,
    ): <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;;
  lte&lt;K <span class="vael-tok-kw">extends</span> <span class="vael-tok-kw">keyof</span> Row &amp; <span class="vael-tok-kw">string</span>&gt;(
      column: K,
      value: Row[K] | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;Row[K]&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#dbtypedparam">DbTypedParam</a>,
    ): <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;;
  lte(
      lhs: <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a> | <span class="vael-tok-kw">string</span>,
      rhs: <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a> | <a class="vael-type-link" href="#dbparamvalue">DbParamValue</a>,
    ): <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;;
  le(
      lhs: <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a> | <span class="vael-tok-kw">string</span>,
      rhs: <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a> | <a class="vael-type-link" href="#dbparamvalue">DbParamValue</a>,
    ): <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;;
  gt&lt;K <span class="vael-tok-kw">extends</span> <span class="vael-tok-kw">keyof</span> Row &amp; <span class="vael-tok-kw">string</span>&gt;(
      column: K,
      value: Row[K] | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;Row[K]&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#dbtypedparam">DbTypedParam</a>,
    ): <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;;
  gt(
      lhs: <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a> | <span class="vael-tok-kw">string</span>,
      rhs: <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a> | <a class="vael-type-link" href="#dbparamvalue">DbParamValue</a>,
    ): <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;;
  gte&lt;K <span class="vael-tok-kw">extends</span> <span class="vael-tok-kw">keyof</span> Row &amp; <span class="vael-tok-kw">string</span>&gt;(
      column: K,
      value: Row[K] | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;Row[K]&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#dbtypedparam">DbTypedParam</a>,
    ): <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;;
  gte(
      lhs: <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a> | <span class="vael-tok-kw">string</span>,
      rhs: <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a> | <a class="vael-type-link" href="#dbparamvalue">DbParamValue</a>,
    ): <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;;
  ge(
      lhs: <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a> | <span class="vael-tok-kw">string</span>,
      rhs: <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a> | <a class="vael-type-link" href="#dbparamvalue">DbParamValue</a>,
    ): <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;;
  like&lt;K <span class="vael-tok-kw">extends</span> <span class="vael-tok-kw">keyof</span> Row &amp; <span class="vael-tok-kw">string</span>&gt;(column: K, pattern: <span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">string</span>&gt;): <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;;
  like(lhs: <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <span class="vael-tok-kw">string</span>, pattern: <span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">string</span>&gt;): <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;;
  notLike(lhs: <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <span class="vael-tok-kw">string</span>, pattern: <span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">string</span>&gt;): <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;;
  iLike&lt;K <span class="vael-tok-kw">extends</span> <span class="vael-tok-kw">keyof</span> Row &amp; <span class="vael-tok-kw">string</span>&gt;(column: K, pattern: <span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">string</span>&gt;): <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;;
  iLike(lhs: <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <span class="vael-tok-kw">string</span>, pattern: <span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">string</span>&gt;): <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;;
  ilike(lhs: <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <span class="vael-tok-kw">string</span>, pattern: <span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">string</span>&gt;): <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;;
  notILike(lhs: <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <span class="vael-tok-kw">string</span>, pattern: <span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">string</span>&gt;): <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;;
  notIlike(lhs: <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <span class="vael-tok-kw">string</span>, pattern: <span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">string</span>&gt;): <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;;
  inList&lt;K <span class="vael-tok-kw">extends</span> <span class="vael-tok-kw">keyof</span> Row &amp; <span class="vael-tok-kw">string</span>&gt;(
      column: K,
      values: <span class="vael-tok-kw">readonly</span> (Row[K] | <a class="vael-type-link" href="#dbtypedparam">DbTypedParam</a>)[] | <a class="vael-type-link" href="#anyselectbuilder">AnySelectBuilder</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;,
    ): <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;;
  inList(
      lhs: <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <span class="vael-tok-kw">string</span>,
      values: <span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#dbparamvalue">DbParamValue</a>[] | <a class="vael-type-link" href="#anyselectbuilder">AnySelectBuilder</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;,
    ): <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;;
  in(
      lhs: <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <span class="vael-tok-kw">string</span>,
      values: <span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#dbparamvalue">DbParamValue</a>[] | <a class="vael-type-link" href="#anyselectbuilder">AnySelectBuilder</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;,
    ): <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;;
  notInList&lt;K <span class="vael-tok-kw">extends</span> <span class="vael-tok-kw">keyof</span> Row &amp; <span class="vael-tok-kw">string</span>&gt;(
      column: K,
      values: <span class="vael-tok-kw">readonly</span> (Row[K] | <a class="vael-type-link" href="#dbtypedparam">DbTypedParam</a>)[] | <a class="vael-type-link" href="#anyselectbuilder">AnySelectBuilder</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;,
    ): <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;;
  notInList(
      lhs: <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <span class="vael-tok-kw">string</span>,
      values: <span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#dbparamvalue">DbParamValue</a>[] | <a class="vael-type-link" href="#anyselectbuilder">AnySelectBuilder</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;,
    ): <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;;
  notIn(
      lhs: <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <span class="vael-tok-kw">string</span>,
      values: <span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#dbparamvalue">DbParamValue</a>[] | <a class="vael-type-link" href="#anyselectbuilder">AnySelectBuilder</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;,
    ): <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;;
  isNull(column: (<span class="vael-tok-kw">keyof</span> Row &amp; <span class="vael-tok-kw">string</span>) | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a>): <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;;
  isNotNull(column: (<span class="vael-tok-kw">keyof</span> Row &amp; <span class="vael-tok-kw">string</span>) | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a>): <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;;
  between&lt;K <span class="vael-tok-kw">extends</span> <span class="vael-tok-kw">keyof</span> Row &amp; <span class="vael-tok-kw">string</span>&gt;(
      column: K,
      low: Row[K] | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;Row[K]&gt; | <a class="vael-type-link" href="#dbtypedparam">DbTypedParam</a>,
      high: Row[K] | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;Row[K]&gt; | <a class="vael-type-link" href="#dbtypedparam">DbTypedParam</a>,
    ): <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;;
  between(
      lhs: <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <span class="vael-tok-kw">string</span>,
      low: <a class="vael-type-link" href="#dbparamvalue">DbParamValue</a> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;,
      high: <a class="vael-type-link" href="#dbparamvalue">DbParamValue</a> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;,
    ): <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;;
  notBetween(
      lhs: <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <span class="vael-tok-kw">string</span>,
      low: <a class="vael-type-link" href="#dbparamvalue">DbParamValue</a> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;,
      high: <a class="vael-type-link" href="#dbparamvalue">DbParamValue</a> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;,
    ): <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;;
  and(...predicates: <span class="vael-tok-kw">readonly</span> (<a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt; | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a>)[]): <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;;
  or(...predicates: <span class="vael-tok-kw">readonly</span> (<a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt; | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a>)[]): <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;;
  not(predicate: <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt; | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a>): <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;;
  add(lhs: <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#dbparamvalue">DbParamValue</a>, rhs: <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#dbparamvalue">DbParamValue</a>): <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">number</span>&gt;;
  sub(lhs: <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#dbparamvalue">DbParamValue</a>, rhs: <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#dbparamvalue">DbParamValue</a>): <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">number</span>&gt;;
  mul(lhs: <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#dbparamvalue">DbParamValue</a>, rhs: <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#dbparamvalue">DbParamValue</a>): <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">number</span>&gt;;
  div(lhs: <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#dbparamvalue">DbParamValue</a>, rhs: <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#dbparamvalue">DbParamValue</a>): <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">number</span>&gt;;
  neg(expr: <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#dbparamvalue">DbParamValue</a>): <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">number</span>&gt;;
  func&lt;V = <span class="vael-tok-kw">unknown</span>&gt;(name: <span class="vael-tok-kw">string</span>, ...args: <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">unknown</span>[]): <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;V&gt;;
  countAll(): <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">bigint</span>&gt;;
  count(expr?: <span class="vael-tok-kw">unknown</span>): <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">bigint</span>&gt;;
  sum(expr: <span class="vael-tok-kw">unknown</span>): <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">bigint</span> | <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>&gt;;
  avg(expr: <span class="vael-tok-kw">unknown</span>): <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span>&gt;;
  min&lt;V = <span class="vael-tok-kw">unknown</span>&gt;(expr: <span class="vael-tok-kw">unknown</span>): <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;V | <span class="vael-tok-kw">null</span>&gt;;
  max&lt;V = <span class="vael-tok-kw">unknown</span>&gt;(expr: <span class="vael-tok-kw">unknown</span>): <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;V | <span class="vael-tok-kw">null</span>&gt;;
  coalesce&lt;V = <span class="vael-tok-kw">unknown</span>&gt;(...args: <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">unknown</span>[]): <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;V&gt;;
  caseWhen&lt;V = <span class="vael-tok-kw">unknown</span>&gt;(
      arms: <span class="vael-tok-kw">readonly</span> (<span class="vael-tok-kw">readonly</span> [<a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt; | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a>, <span class="vael-tok-kw">unknown</span>] | { <span class="vael-tok-kw">readonly</span> when: <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt; | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a>; <span class="vael-tok-kw">readonly</span> then: <span class="vael-tok-kw">unknown</span> })[],
      elseExpr?: <span class="vael-tok-kw">unknown</span>,
    ): <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;V&gt;;
  exists(subquery: <a class="vael-type-link" href="#anyselectbuilder">AnySelectBuilder</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;): <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;;
  subquery&lt;V = <span class="vael-tok-kw">unknown</span>&gt;(subquery: <a class="vael-type-link" href="#anyselectbuilder">AnySelectBuilder</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;): <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;V&gt;;
  raw(fragment: <a class="vael-type-link" href="#sqlfragment">SqlFragment</a> | <span class="vael-tok-kw">string</span>, params?: <span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#dbparamvalue">DbParamValue</a>[]): <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;;
  byDialect&lt;V = <span class="vael-tok-kw">unknown</span>&gt;(
      defaultExpr: <span class="vael-tok-kw">unknown</span>,
      overrides: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#partialtype" target="_blank" rel="noopener">Partial</a>&lt;<a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<a class="vael-type-link" href="#dbdialect">DbDialect</a>, <span class="vael-tok-kw">unknown</span>&gt;&gt;,
    ): <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;V&gt;;
}</code></pre>

Expression builder passed to `.where((eb) => ...)`, `.orWhere(...)`,
`.having(...)`, and `.join(table, (eb) => ...)`.

<div class="vael-api-sublabel">Methods</div>

#### ExprBuilder.col

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>col&lt;K <span class="vael-tok-kw">extends</span> <span class="vael-tok-kw">keyof</span> Row &amp; <span class="vael-tok-kw">string</span>&gt;(column: K): <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;Row[K]&gt;;
col(table: <span class="vael-tok-kw">string</span>, column: <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;;</code></pre>

Reference an unqualified column in `Row`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>col(column)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>column</code></td><td><code class="vael-type-inline">K</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;Row[K]&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>col(table, column)</code></div><p>Reference a table-qualified column (<code>table.column</code>).</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>table</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>column</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>DbError</code> — (<code>&quot;INVALID_PARAM&quot;</code>) on invalid identifier, table reference, or argument type.</li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { select } from "vael:db";

const q = select("users").where((eb) => eb.gt(eb.col("age"), 18));
console.log(q.toSql("sqlite"));
```

```ts
import { select } from "vael:db";

const q = select("users").join("orders", (eb) =>
  eb.eq(eb.col("users", "id"), eb.col("orders", "user_id")),
);
console.log(q.toSql("sqlite"));
```

#### ExprBuilder.lit

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>lit&lt;V <span class="vael-tok-kw">extends</span> <a class="vael-type-link" href="#dbparamvalue">DbParamValue</a>&gt;(value: V): <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;V&gt;;</code></pre>

Bind a literal scalar, binary, or typed parameter value.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline">V</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;V&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { select } from "vael:db";

const q = select("users").where((eb) => eb.gt(eb.lit(100), eb.col("score")));
console.log(q.toSql("sqlite"));
```

#### ExprBuilder.val

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>val&lt;V <span class="vael-tok-kw">extends</span> <a class="vael-type-link" href="#dbparamvalue">DbParamValue</a>&gt;(value: V): <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;V&gt;;</code></pre>

Alias for `lit(value)`: bind a parameter value.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline">V</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;V&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { select } from "vael:db";

const q = select("users").where((eb) => eb.eq("role", eb.val("admin")));
console.log(q.toSql("sqlite"));
```

#### ExprBuilder.null

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">null</span>(): <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">null</span>&gt;;</code></pre>

Emit a SQL `NULL` literal expression.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">null</span>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { update } from "vael:db";

const q = update("users").set("name", "anon").where((eb) => eb.ne("name", eb.null()));
console.log(q.toSql("sqlite"));
```

#### ExprBuilder.excluded

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>excluded(column: <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;;</code></pre>

Reference `EXCLUDED.<column>` (or `VALUES(<column>)` on MySQL/MariaDB) in conflict updates.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>column</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>DbError</code> — (<code>&quot;INVALID_PARAM&quot;</code>) on invalid identifier, expression, Proxy object, or option.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { select } from "vael:db";

const q = select("counters").where((eb) => eb.gt(eb.excluded("total"), 0));
console.log(q.toSql("postgres"));
```

#### ExprBuilder.eq

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>eq&lt;K <span class="vael-tok-kw">extends</span> <span class="vael-tok-kw">keyof</span> Row &amp; <span class="vael-tok-kw">string</span>&gt;(
  column: K,
  value: Row[K] | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;Row[K]&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#dbtypedparam">DbTypedParam</a>,
): <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;;
eq(
  lhs: <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a> | <span class="vael-tok-kw">string</span>,
  rhs: <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a> | <a class="vael-type-link" href="#dbparamvalue">DbParamValue</a>,
): <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;;</code></pre>

Build `lhs = rhs`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>eq(column, value)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>column</code></td><td><code class="vael-type-inline">K</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>value</code></td><td><code class="vael-type-inline">Row[K] | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;Row[K]&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#dbtypedparam">DbTypedParam</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>eq(lhs, rhs)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>lhs</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a> | <span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>rhs</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a> | <a class="vael-type-link" href="#dbparamvalue">DbParamValue</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>DbError</code> — (<code>&quot;INVALID_PARAM&quot;</code>) on invalid identifier, expression, Proxy object, or option.</li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { select } from "vael:db";

const q = select("users").where((eb) => eb.eq("status", "active"));
console.log(q.toSql("sqlite"));
```

```ts
import { select } from "vael:db";

const q = select("users").where((eb) => eb.eq(eb.col("users", "id"), eb.lit(7)));
console.log(q.toSql("sqlite"));
```

#### ExprBuilder.ne

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>ne&lt;K <span class="vael-tok-kw">extends</span> <span class="vael-tok-kw">keyof</span> Row &amp; <span class="vael-tok-kw">string</span>&gt;(
  column: K,
  value: Row[K] | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;Row[K]&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#dbtypedparam">DbTypedParam</a>,
): <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;;
ne(
  lhs: <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a> | <span class="vael-tok-kw">string</span>,
  rhs: <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a> | <a class="vael-type-link" href="#dbparamvalue">DbParamValue</a>,
): <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;;</code></pre>

Build `lhs <> rhs`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>ne(column, value)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>column</code></td><td><code class="vael-type-inline">K</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>value</code></td><td><code class="vael-type-inline">Row[K] | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;Row[K]&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#dbtypedparam">DbTypedParam</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>ne(lhs, rhs)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>lhs</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a> | <span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>rhs</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a> | <a class="vael-type-link" href="#dbparamvalue">DbParamValue</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>DbError</code> — (<code>&quot;INVALID_PARAM&quot;</code>) on invalid identifier, expression, Proxy object, or option.</li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { select } from "vael:db";

const q = select("users").where((eb) => eb.ne("role", "guest"));
console.log(q.toSql("sqlite"));
```

```ts
import { select } from "vael:db";

const q = select("users").where((eb) => eb.ne(eb.col("users", "status"), "deleted"));
console.log(q.toSql("sqlite"));
```

#### ExprBuilder.lt

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>lt&lt;K <span class="vael-tok-kw">extends</span> <span class="vael-tok-kw">keyof</span> Row &amp; <span class="vael-tok-kw">string</span>&gt;(
  column: K,
  value: Row[K] | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;Row[K]&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#dbtypedparam">DbTypedParam</a>,
): <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;;
lt(
  lhs: <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a> | <span class="vael-tok-kw">string</span>,
  rhs: <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a> | <a class="vael-type-link" href="#dbparamvalue">DbParamValue</a>,
): <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;;</code></pre>

Build `lhs < rhs`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>lt(column, value)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>column</code></td><td><code class="vael-type-inline">K</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>value</code></td><td><code class="vael-type-inline">Row[K] | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;Row[K]&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#dbtypedparam">DbTypedParam</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>lt(lhs, rhs)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>lhs</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a> | <span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>rhs</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a> | <a class="vael-type-link" href="#dbparamvalue">DbParamValue</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>DbError</code> — (<code>&quot;INVALID_PARAM&quot;</code>) on invalid identifier, expression, Proxy object, or option.</li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { select } from "vael:db";

const q = select("orders").where((eb) => eb.lt("total", 100));
console.log(q.toSql("sqlite"));
```

```ts
import { select } from "vael:db";

const q = select("orders").where((eb) => eb.lt(eb.col("paid"), eb.col("total")));
console.log(q.toSql("sqlite"));
```

#### ExprBuilder.lte

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>lte&lt;K <span class="vael-tok-kw">extends</span> <span class="vael-tok-kw">keyof</span> Row &amp; <span class="vael-tok-kw">string</span>&gt;(
  column: K,
  value: Row[K] | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;Row[K]&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#dbtypedparam">DbTypedParam</a>,
): <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;;
lte(
  lhs: <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a> | <span class="vael-tok-kw">string</span>,
  rhs: <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a> | <a class="vael-type-link" href="#dbparamvalue">DbParamValue</a>,
): <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;;</code></pre>

Build `lhs <= rhs`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>lte(column, value)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>column</code></td><td><code class="vael-type-inline">K</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>value</code></td><td><code class="vael-type-inline">Row[K] | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;Row[K]&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#dbtypedparam">DbTypedParam</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>lte(lhs, rhs)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>lhs</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a> | <span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>rhs</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a> | <a class="vael-type-link" href="#dbparamvalue">DbParamValue</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>DbError</code> — (<code>&quot;INVALID_PARAM&quot;</code>) on invalid identifier, expression, Proxy object, or option.</li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { select } from "vael:db";

const q = select("orders").where((eb) => eb.lte("retries", 3));
console.log(q.toSql("sqlite"));
```

```ts
import { select } from "vael:db";

const q = select("orders").where((eb) => eb.lte(eb.col("discount"), eb.col("subtotal")));
console.log(q.toSql("sqlite"));
```

#### ExprBuilder.le

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>le(
  lhs: <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a> | <span class="vael-tok-kw">string</span>,
  rhs: <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a> | <a class="vael-type-link" href="#dbparamvalue">DbParamValue</a>,
): <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;;</code></pre>

Alias for `lte(lhs, rhs)`: build `lhs <= rhs`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>lhs</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a> | <span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>rhs</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a> | <a class="vael-type-link" href="#dbparamvalue">DbParamValue</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>DbError</code> — (<code>&quot;INVALID_PARAM&quot;</code>) on invalid identifier, expression, Proxy object, or option.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { select } from "vael:db";

const q = select("orders").where((eb) => eb.le("retries", 3));
console.log(q.toSql("sqlite"));
```

#### ExprBuilder.gt

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>gt&lt;K <span class="vael-tok-kw">extends</span> <span class="vael-tok-kw">keyof</span> Row &amp; <span class="vael-tok-kw">string</span>&gt;(
  column: K,
  value: Row[K] | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;Row[K]&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#dbtypedparam">DbTypedParam</a>,
): <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;;
gt(
  lhs: <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a> | <span class="vael-tok-kw">string</span>,
  rhs: <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a> | <a class="vael-type-link" href="#dbparamvalue">DbParamValue</a>,
): <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;;</code></pre>

Build `lhs > rhs`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>gt(column, value)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>column</code></td><td><code class="vael-type-inline">K</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>value</code></td><td><code class="vael-type-inline">Row[K] | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;Row[K]&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#dbtypedparam">DbTypedParam</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>gt(lhs, rhs)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>lhs</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a> | <span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>rhs</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a> | <a class="vael-type-link" href="#dbparamvalue">DbParamValue</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>DbError</code> — (<code>&quot;INVALID_PARAM&quot;</code>) on invalid identifier, expression, Proxy object, or option.</li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { select } from "vael:db";

const q = select("users").where((eb) => eb.gt("age", 21));
console.log(q.toSql("sqlite"));
```

```ts
import { select } from "vael:db";

const q = select("users").where((eb) => eb.gt(eb.func("LENGTH", eb.col("name")), 3));
console.log(q.toSql("sqlite"));
```

#### ExprBuilder.gte

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>gte&lt;K <span class="vael-tok-kw">extends</span> <span class="vael-tok-kw">keyof</span> Row &amp; <span class="vael-tok-kw">string</span>&gt;(
  column: K,
  value: Row[K] | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;Row[K]&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#dbtypedparam">DbTypedParam</a>,
): <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;;
gte(
  lhs: <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a> | <span class="vael-tok-kw">string</span>,
  rhs: <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a> | <a class="vael-type-link" href="#dbparamvalue">DbParamValue</a>,
): <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;;</code></pre>

Build `lhs >= rhs`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>gte(column, value)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>column</code></td><td><code class="vael-type-inline">K</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>value</code></td><td><code class="vael-type-inline">Row[K] | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;Row[K]&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#dbtypedparam">DbTypedParam</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>gte(lhs, rhs)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>lhs</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a> | <span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>rhs</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a> | <a class="vael-type-link" href="#dbparamvalue">DbParamValue</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>DbError</code> — (<code>&quot;INVALID_PARAM&quot;</code>) on invalid identifier, expression, Proxy object, or option.</li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { select } from "vael:db";

const q = select("users").where((eb) => eb.gte("score", 10));
console.log(q.toSql("sqlite"));
```

```ts
import { select } from "vael:db";

const q = select("orders").having((eb) => eb.gte(eb.countAll(), 5));
console.log(q.toSql("sqlite"));
```

#### ExprBuilder.ge

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>ge(
  lhs: <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a> | <span class="vael-tok-kw">string</span>,
  rhs: <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a> | <a class="vael-type-link" href="#dbparamvalue">DbParamValue</a>,
): <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;;</code></pre>

Alias for `gte(lhs, rhs)`: build `lhs >= rhs`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>lhs</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a> | <span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>rhs</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a> | <a class="vael-type-link" href="#dbparamvalue">DbParamValue</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>DbError</code> — (<code>&quot;INVALID_PARAM&quot;</code>) on invalid identifier, expression, Proxy object, or option.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { select } from "vael:db";

const q = select("users").where((eb) => eb.ge("score", 10));
console.log(q.toSql("sqlite"));
```

#### ExprBuilder.like

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>like&lt;K <span class="vael-tok-kw">extends</span> <span class="vael-tok-kw">keyof</span> Row &amp; <span class="vael-tok-kw">string</span>&gt;(column: K, pattern: <span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">string</span>&gt;): <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;;
like(lhs: <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <span class="vael-tok-kw">string</span>, pattern: <span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">string</span>&gt;): <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;;</code></pre>

Build `lhs LIKE pattern`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>like(column, pattern)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>column</code></td><td><code class="vael-type-inline">K</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>pattern</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">string</span>&gt;</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>like(lhs, pattern)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>lhs</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>pattern</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">string</span>&gt;</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>DbError</code> — (<code>&quot;INVALID_PARAM&quot;</code>) on invalid identifier, expression, Proxy object, or option.</li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { select } from "vael:db";

const q = select("users").where((eb) => eb.like("email", "%@example.com"));
console.log(q.toSql("sqlite"));
```

```ts
import { select } from "vael:db";

const q = select("users").where((eb) => eb.like(eb.col("users", "name"), "Ada%"));
console.log(q.toSql("sqlite"));
```

#### ExprBuilder.notLike

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>notLike(lhs: <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <span class="vael-tok-kw">string</span>, pattern: <span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">string</span>&gt;): <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;;</code></pre>

Build `lhs NOT LIKE pattern`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>lhs</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>pattern</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">string</span>&gt;</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>DbError</code> — (<code>&quot;INVALID_PARAM&quot;</code>) on invalid identifier, expression, Proxy object, or option.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { select } from "vael:db";

const q = select("users").where((eb) => eb.notLike("email", "%@spam.test"));
console.log(q.toSql("sqlite"));
```

#### ExprBuilder.iLike

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>iLike&lt;K <span class="vael-tok-kw">extends</span> <span class="vael-tok-kw">keyof</span> Row &amp; <span class="vael-tok-kw">string</span>&gt;(column: K, pattern: <span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">string</span>&gt;): <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;;
iLike(lhs: <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <span class="vael-tok-kw">string</span>, pattern: <span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">string</span>&gt;): <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;;</code></pre>

Build dialect-portable case-insensitive `ILIKE` (`ILIKE` on PostgreSQL, `LOWER(...) LIKE LOWER(...)` elsewhere).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>iLike(column, pattern)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>column</code></td><td><code class="vael-type-inline">K</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>pattern</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">string</span>&gt;</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>iLike(lhs, pattern)</code></div><p>Build dialect-portable case-insensitive <code>ILIKE</code>.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>lhs</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>pattern</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">string</span>&gt;</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>DbError</code> — (<code>&quot;INVALID_PARAM&quot;</code>) on invalid identifier, expression, Proxy object, or option.</li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { select } from "vael:db";

const q = select("users").where((eb) => eb.iLike("name", "%ada%"));
console.log(q.toSql("postgres"));
```

```ts
import { select } from "vael:db";

const q = select("users").where((eb) => eb.iLike(eb.col("users", "email"), "%@EXAMPLE.COM"));
console.log(q.toSql("sqlite"));
```

#### ExprBuilder.ilike

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>ilike(lhs: <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <span class="vael-tok-kw">string</span>, pattern: <span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">string</span>&gt;): <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;;</code></pre>

Alias for `iLike`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>lhs</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>pattern</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">string</span>&gt;</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>DbError</code> — (<code>&quot;INVALID_PARAM&quot;</code>) on invalid identifier, expression, Proxy object, or option.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { select } from "vael:db";

const q = select("users").where((eb) => eb.ilike("name", "ada%"));
console.log(q.toSql("postgres"));
```

#### ExprBuilder.notILike

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>notILike(lhs: <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <span class="vael-tok-kw">string</span>, pattern: <span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">string</span>&gt;): <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;;</code></pre>

Build negated case-insensitive `NOT (lhs ILIKE pattern)`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>lhs</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>pattern</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">string</span>&gt;</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>DbError</code> — (<code>&quot;INVALID_PARAM&quot;</code>) on invalid identifier, expression, Proxy object, or option.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { select } from "vael:db";

const q = select("users").where((eb) => eb.notILike("email", "%@blocked.org"));
console.log(q.toSql("postgres"));
```

#### ExprBuilder.notIlike

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>notIlike(lhs: <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <span class="vael-tok-kw">string</span>, pattern: <span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">string</span>&gt;): <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;;</code></pre>

Alias for `notILike`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>lhs</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>pattern</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">string</span>&gt;</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>DbError</code> — (<code>&quot;INVALID_PARAM&quot;</code>) on invalid identifier, expression, Proxy object, or option.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { select } from "vael:db";

const q = select("users").where((eb) => eb.notIlike("email", "%@blocked.org"));
console.log(q.toSql("sqlite"));
```

#### ExprBuilder.inList

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>inList&lt;K <span class="vael-tok-kw">extends</span> <span class="vael-tok-kw">keyof</span> Row &amp; <span class="vael-tok-kw">string</span>&gt;(
  column: K,
  values: <span class="vael-tok-kw">readonly</span> (Row[K] | <a class="vael-type-link" href="#dbtypedparam">DbTypedParam</a>)[] | <a class="vael-type-link" href="#anyselectbuilder">AnySelectBuilder</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;,
): <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;;
inList(
  lhs: <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <span class="vael-tok-kw">string</span>,
  values: <span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#dbparamvalue">DbParamValue</a>[] | <a class="vael-type-link" href="#anyselectbuilder">AnySelectBuilder</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;,
): <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;;</code></pre>

Build `column IN (...)` from a value list or scalar subquery.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>inList(column, values)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>column</code></td><td><code class="vael-type-inline">K</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>values</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> (Row[K] | <a class="vael-type-link" href="#dbtypedparam">DbTypedParam</a>)[] | <a class="vael-type-link" href="#anyselectbuilder">AnySelectBuilder</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>inList(lhs, values)</code></div><p>Build <code>lhs IN (...)</code> from a value list or scalar subquery.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>lhs</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>values</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#dbparamvalue">DbParamValue</a>[] | <a class="vael-type-link" href="#anyselectbuilder">AnySelectBuilder</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>DbError</code> — (<code>&quot;INVALID_PARAM&quot;</code>) on invalid identifier, expression, Proxy object, or option.</li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { select } from "vael:db";

const q = select("users").where((eb) => eb.inList("role", ["admin", "editor"]));
console.log(q.toSql("sqlite"));
```

```ts
import { select } from "vael:db";

const activeIds = select("memberships").select("user_id").where("active", true);
const q = select("users").where((eb) => eb.inList(eb.col("users", "id"), activeIds));
console.log(q.toSql("sqlite"));
```

#### ExprBuilder.in

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>in(
  lhs: <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <span class="vael-tok-kw">string</span>,
  values: <span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#dbparamvalue">DbParamValue</a>[] | <a class="vael-type-link" href="#anyselectbuilder">AnySelectBuilder</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;,
): <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;;</code></pre>

Alias for `inList`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>lhs</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>values</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#dbparamvalue">DbParamValue</a>[] | <a class="vael-type-link" href="#anyselectbuilder">AnySelectBuilder</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>DbError</code> — (<code>&quot;INVALID_PARAM&quot;</code>) on invalid identifier, expression, Proxy object, or option.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { select } from "vael:db";

const q = select("users").where((eb) => eb.in("status", ["open", "pending"]));
console.log(q.toSql("sqlite"));
```

#### ExprBuilder.notInList

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>notInList&lt;K <span class="vael-tok-kw">extends</span> <span class="vael-tok-kw">keyof</span> Row &amp; <span class="vael-tok-kw">string</span>&gt;(
  column: K,
  values: <span class="vael-tok-kw">readonly</span> (Row[K] | <a class="vael-type-link" href="#dbtypedparam">DbTypedParam</a>)[] | <a class="vael-type-link" href="#anyselectbuilder">AnySelectBuilder</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;,
): <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;;
notInList(
  lhs: <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <span class="vael-tok-kw">string</span>,
  values: <span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#dbparamvalue">DbParamValue</a>[] | <a class="vael-type-link" href="#anyselectbuilder">AnySelectBuilder</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;,
): <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;;</code></pre>

Build `column NOT IN (...)` from a value list or scalar subquery.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>notInList(column, values)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>column</code></td><td><code class="vael-type-inline">K</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>values</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> (Row[K] | <a class="vael-type-link" href="#dbtypedparam">DbTypedParam</a>)[] | <a class="vael-type-link" href="#anyselectbuilder">AnySelectBuilder</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>notInList(lhs, values)</code></div><p>Build <code>lhs NOT IN (...)</code> from a value list or scalar subquery.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>lhs</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>values</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#dbparamvalue">DbParamValue</a>[] | <a class="vael-type-link" href="#anyselectbuilder">AnySelectBuilder</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>DbError</code> — (<code>&quot;INVALID_PARAM&quot;</code>) on invalid identifier, expression, Proxy object, or option.</li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { select } from "vael:db";

const q = select("users").where((eb) => eb.notInList("status", ["banned", "deleted"]));
console.log(q.toSql("sqlite"));
```

```ts
import { select } from "vael:db";

const blocked = select("blocked_users").select("user_id");
const q = select("users").where((eb) => eb.notInList(eb.col("id"), blocked));
console.log(q.toSql("sqlite"));
```

#### ExprBuilder.notIn

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>notIn(
  lhs: <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <span class="vael-tok-kw">string</span>,
  values: <span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#dbparamvalue">DbParamValue</a>[] | <a class="vael-type-link" href="#anyselectbuilder">AnySelectBuilder</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;,
): <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;;</code></pre>

Alias for `notInList`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>lhs</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>values</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#dbparamvalue">DbParamValue</a>[] | <a class="vael-type-link" href="#anyselectbuilder">AnySelectBuilder</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>DbError</code> — (<code>&quot;INVALID_PARAM&quot;</code>) on invalid identifier, expression, Proxy object, or option.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { select } from "vael:db";

const q = select("users").where((eb) => eb.notIn("role", ["guest"]));
console.log(q.toSql("sqlite"));
```

#### ExprBuilder.isNull

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>isNull(column: (<span class="vael-tok-kw">keyof</span> Row &amp; <span class="vael-tok-kw">string</span>) | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a>): <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;;</code></pre>

Build `column IS NULL`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>column</code></td><td><code class="vael-type-inline">(<span class="vael-tok-kw">keyof</span> Row &amp; <span class="vael-tok-kw">string</span>) | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>DbError</code> — (<code>&quot;INVALID_PARAM&quot;</code>) on invalid identifier, expression, Proxy object, or option.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { select } from "vael:db";

const q = select("users").where((eb) => eb.isNull("deleted_at"));
console.log(q.toSql("sqlite"));
```

#### ExprBuilder.isNotNull

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>isNotNull(column: (<span class="vael-tok-kw">keyof</span> Row &amp; <span class="vael-tok-kw">string</span>) | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a>): <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;;</code></pre>

Build `column IS NOT NULL`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>column</code></td><td><code class="vael-type-inline">(<span class="vael-tok-kw">keyof</span> Row &amp; <span class="vael-tok-kw">string</span>) | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>DbError</code> — (<code>&quot;INVALID_PARAM&quot;</code>) on invalid identifier, expression, Proxy object, or option.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { select } from "vael:db";

const q = select("users").where((eb) => eb.isNotNull("verified_at"));
console.log(q.toSql("sqlite"));
```

#### ExprBuilder.between

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>between&lt;K <span class="vael-tok-kw">extends</span> <span class="vael-tok-kw">keyof</span> Row &amp; <span class="vael-tok-kw">string</span>&gt;(
  column: K,
  low: Row[K] | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;Row[K]&gt; | <a class="vael-type-link" href="#dbtypedparam">DbTypedParam</a>,
  high: Row[K] | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;Row[K]&gt; | <a class="vael-type-link" href="#dbtypedparam">DbTypedParam</a>,
): <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;;
between(
  lhs: <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <span class="vael-tok-kw">string</span>,
  low: <a class="vael-type-link" href="#dbparamvalue">DbParamValue</a> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;,
  high: <a class="vael-type-link" href="#dbparamvalue">DbParamValue</a> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;,
): <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;;</code></pre>

Build `column BETWEEN low AND high`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>between(column, low, high)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>column</code></td><td><code class="vael-type-inline">K</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>low</code></td><td><code class="vael-type-inline">Row[K] | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;Row[K]&gt; | <a class="vael-type-link" href="#dbtypedparam">DbTypedParam</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>high</code></td><td><code class="vael-type-inline">Row[K] | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;Row[K]&gt; | <a class="vael-type-link" href="#dbtypedparam">DbTypedParam</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>between(lhs, low, high)</code></div><p>Build <code>lhs BETWEEN low AND high</code>.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>lhs</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>low</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#dbparamvalue">DbParamValue</a> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>high</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#dbparamvalue">DbParamValue</a> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>DbError</code> — (<code>&quot;INVALID_PARAM&quot;</code>) on invalid identifier, expression, Proxy object, or option.</li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { select } from "vael:db";

const q = select("orders").where((eb) => eb.between("total", 10, 100));
console.log(q.toSql("sqlite"));
```

```ts
import { select } from "vael:db";

const q = select("orders").where((eb) => eb.between(eb.col("orders", "age"), 18, 65));
console.log(q.toSql("sqlite"));
```

#### ExprBuilder.notBetween

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>notBetween(
  lhs: <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <span class="vael-tok-kw">string</span>,
  low: <a class="vael-type-link" href="#dbparamvalue">DbParamValue</a> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;,
  high: <a class="vael-type-link" href="#dbparamvalue">DbParamValue</a> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;,
): <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;;</code></pre>

Build `lhs NOT BETWEEN low AND high`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>lhs</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>low</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#dbparamvalue">DbParamValue</a> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>high</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#dbparamvalue">DbParamValue</a> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>DbError</code> — (<code>&quot;INVALID_PARAM&quot;</code>) on invalid identifier, expression, Proxy object, or option.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { select } from "vael:db";

const q = select("events").where((eb) => eb.notBetween("priority", 1, 3));
console.log(q.toSql("sqlite"));
```

#### ExprBuilder.and

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>and(...predicates: <span class="vael-tok-kw">readonly</span> (<a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt; | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a>)[]): <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;;</code></pre>

Combine predicates with logical `AND`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>...predicates</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> (<a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt; | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a>)[]</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>DbError</code> — (<code>&quot;INVALID_PARAM&quot;</code>) on invalid identifier, expression, Proxy object, or option.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { select } from "vael:db";

const q = select("users").where((eb) =>
  eb.and(eb.eq("active", true), eb.gte("age", 18)),
);
console.log(q.toSql("sqlite"));
```

#### ExprBuilder.or

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>or(...predicates: <span class="vael-tok-kw">readonly</span> (<a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt; | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a>)[]): <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;;</code></pre>

Combine predicates with logical `OR`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>...predicates</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> (<a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt; | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a>)[]</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>DbError</code> — (<code>&quot;INVALID_PARAM&quot;</code>) on invalid identifier, expression, Proxy object, or option.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { select } from "vael:db";

const q = select("users").where((eb) =>
  eb.or(eb.eq("role", "admin"), eb.eq("role", "owner")),
);
console.log(q.toSql("sqlite"));
```

#### ExprBuilder.not

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>not(predicate: <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt; | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a>): <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;;</code></pre>

Negate a predicate with `NOT (...)`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>predicate</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt; | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>DbError</code> — (<code>&quot;INVALID_PARAM&quot;</code>) on invalid identifier, expression, Proxy object, or option.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { select } from "vael:db";

const q = select("users").where((eb) => eb.not(eb.eq("archived", true)));
console.log(q.toSql("sqlite"));
```

#### ExprBuilder.add

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>add(lhs: <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#dbparamvalue">DbParamValue</a>, rhs: <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#dbparamvalue">DbParamValue</a>): <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">number</span>&gt;;</code></pre>

Build arithmetic addition `(lhs + rhs)`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>lhs</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#dbparamvalue">DbParamValue</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>rhs</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#dbparamvalue">DbParamValue</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">number</span>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>DbError</code> — (<code>&quot;INVALID_PARAM&quot;</code>) on invalid identifier, expression, Proxy object, or option.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { select } from "vael:db";

const q = select("items").where((eb) => eb.gt(eb.add(eb.col("price"), eb.col("tax")), 100));
console.log(q.toSql("sqlite"));
```

#### ExprBuilder.sub

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>sub(lhs: <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#dbparamvalue">DbParamValue</a>, rhs: <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#dbparamvalue">DbParamValue</a>): <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">number</span>&gt;;</code></pre>

Build arithmetic subtraction `(lhs - rhs)`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>lhs</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#dbparamvalue">DbParamValue</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>rhs</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#dbparamvalue">DbParamValue</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">number</span>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>DbError</code> — (<code>&quot;INVALID_PARAM&quot;</code>) on invalid identifier, expression, Proxy object, or option.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { select } from "vael:db";

const q = select("accounts").where((eb) => eb.gte(eb.sub(eb.col("balance"), eb.col("hold")), 0));
console.log(q.toSql("sqlite"));
```

#### ExprBuilder.mul

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>mul(lhs: <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#dbparamvalue">DbParamValue</a>, rhs: <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#dbparamvalue">DbParamValue</a>): <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">number</span>&gt;;</code></pre>

Build arithmetic multiplication `(lhs * rhs)`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>lhs</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#dbparamvalue">DbParamValue</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>rhs</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#dbparamvalue">DbParamValue</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">number</span>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>DbError</code> — (<code>&quot;INVALID_PARAM&quot;</code>) on invalid identifier, expression, Proxy object, or option.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { select } from "vael:db";

const q = select("line_items").where((eb) => eb.gt(eb.mul(eb.col("qty"), eb.col("price")), 50));
console.log(q.toSql("sqlite"));
```

#### ExprBuilder.div

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>div(lhs: <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#dbparamvalue">DbParamValue</a>, rhs: <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#dbparamvalue">DbParamValue</a>): <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">number</span>&gt;;</code></pre>

Build arithmetic division `(lhs / rhs)`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>lhs</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#dbparamvalue">DbParamValue</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>rhs</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#dbparamvalue">DbParamValue</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">number</span>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>DbError</code> — (<code>&quot;INVALID_PARAM&quot;</code>) on invalid identifier, expression, Proxy object, or option.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { select } from "vael:db";

const q = select("stats").where((eb) => eb.gt(eb.div(eb.col("hits"), eb.col("visits")), 0.5));
console.log(q.toSql("sqlite"));
```

#### ExprBuilder.neg

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>neg(expr: <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#dbparamvalue">DbParamValue</a>): <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">number</span>&gt;;</code></pre>

Build arithmetic negation `(-expr)`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>expr</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#dbparamvalue">DbParamValue</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">number</span>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>DbError</code> — (<code>&quot;INVALID_PARAM&quot;</code>) on invalid identifier, expression, Proxy object, or option.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { select } from "vael:db";

const q = select("ledger").where((eb) => eb.lt(eb.neg(eb.col("delta")), 0));
console.log(q.toSql("sqlite"));
```

#### ExprBuilder.func

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>func&lt;V = <span class="vael-tok-kw">unknown</span>&gt;(name: <span class="vael-tok-kw">string</span>, ...args: <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">unknown</span>[]): <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;V&gt;;</code></pre>

Build a validated SQL function call `name(...args)`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>...args</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">unknown</span>[]</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;V&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>DbError</code> — (<code>&quot;INVALID_PARAM&quot;</code>) on invalid identifier, expression, Proxy object, or option.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { select } from "vael:db";

const q = select("users").where((eb) => eb.eq(eb.func("LOWER", eb.col("email")), "ada@example.com"));
console.log(q.toSql("sqlite"));
```

#### ExprBuilder.countAll

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>countAll(): <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">bigint</span>&gt;;</code></pre>

Build `COUNT(*)`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">bigint</span>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { select } from "vael:db";

const q = select("orders").groupBy("user_id").having((eb) => eb.gt(eb.countAll(), 3));
console.log(q.toSql("sqlite"));
```

#### ExprBuilder.count

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>count(expr?: <span class="vael-tok-kw">unknown</span>): <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">bigint</span>&gt;;</code></pre>

Build `COUNT(*)` or `COUNT(expr)`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>expr</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">bigint</span>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>DbError</code> — (<code>&quot;CLOSED&quot;</code>, <code>&quot;INVALID_PARAM&quot;</code>, <code>&quot;SQL&quot;</code>, <code>&quot;PARAMETER&quot;</code>, <code>&quot;DATABASE&quot;</code>) if combined with explicit projection/<code>distinct</code>/CTEs/<code>groupBy</code>/<code>having</code>/<code>orderBy</code>/<code>limit</code>/<code>offset</code>/lock, or on query failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { select } from "vael:db";

const q = select("orders").groupBy("user_id").having((eb) => eb.gte(eb.count(eb.col("id")), 1));
console.log(q.toSql("sqlite"));
```

#### ExprBuilder.sum

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>sum(expr: <span class="vael-tok-kw">unknown</span>): <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">bigint</span> | <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>&gt;;</code></pre>

Build `SUM(expr)`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>expr</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">bigint</span> | <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>DbError</code> — (<code>&quot;INVALID_PARAM&quot;</code>) on invalid identifier, expression, Proxy object, or option.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { select } from "vael:db";

const q = select("orders").groupBy("user_id").having((eb) => eb.gt(eb.sum(eb.col("total")), 1000));
console.log(q.toSql("sqlite"));
```

#### ExprBuilder.avg

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>avg(expr: <span class="vael-tok-kw">unknown</span>): <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span>&gt;;</code></pre>

Build `AVG(expr)`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>expr</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>DbError</code> — (<code>&quot;INVALID_PARAM&quot;</code>) on invalid identifier, expression, Proxy object, or option.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { select } from "vael:db";

const q = select("reviews").groupBy("product_id").having((eb) => eb.gte(eb.avg(eb.col("rating")), 4));
console.log(q.toSql("sqlite"));
```

#### ExprBuilder.min

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>min&lt;V = <span class="vael-tok-kw">unknown</span>&gt;(expr: <span class="vael-tok-kw">unknown</span>): <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;V | <span class="vael-tok-kw">null</span>&gt;;</code></pre>

Build `MIN(expr)`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>expr</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;V | <span class="vael-tok-kw">null</span>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>DbError</code> — (<code>&quot;INVALID_PARAM&quot;</code>) on invalid identifier, expression, Proxy object, or option.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { select } from "vael:db";

const q = select("prices").groupBy("sku").having((eb) => eb.lt(eb.min(eb.col("cents")), 500));
console.log(q.toSql("sqlite"));
```

#### ExprBuilder.max

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>max&lt;V = <span class="vael-tok-kw">unknown</span>&gt;(expr: <span class="vael-tok-kw">unknown</span>): <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;V | <span class="vael-tok-kw">null</span>&gt;;</code></pre>

Build `MAX(expr)`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>expr</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;V | <span class="vael-tok-kw">null</span>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>DbError</code> — (<code>&quot;INVALID_PARAM&quot;</code>) on invalid identifier, expression, Proxy object, or option.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { select } from "vael:db";

const q = select("prices").groupBy("sku").having((eb) => eb.gt(eb.max(eb.col("cents")), 5000));
console.log(q.toSql("sqlite"));
```

#### ExprBuilder.coalesce

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>coalesce&lt;V = <span class="vael-tok-kw">unknown</span>&gt;(...args: <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">unknown</span>[]): <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;V&gt;;</code></pre>

Build `COALESCE(...args)`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>...args</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">unknown</span>[]</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;V&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>DbError</code> — (<code>&quot;INVALID_PARAM&quot;</code>) on invalid identifier, expression, Proxy object, or option.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { select } from "vael:db";

const q = select("users").where((eb) => eb.eq(eb.coalesce(eb.col("nickname"), eb.col("name")), "Ada"));
console.log(q.toSql("sqlite"));
```

#### ExprBuilder.caseWhen

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>caseWhen&lt;V = <span class="vael-tok-kw">unknown</span>&gt;(
  arms: <span class="vael-tok-kw">readonly</span> (<span class="vael-tok-kw">readonly</span> [<a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt; | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a>, <span class="vael-tok-kw">unknown</span>] | { <span class="vael-tok-kw">readonly</span> when: <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt; | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a>; <span class="vael-tok-kw">readonly</span> then: <span class="vael-tok-kw">unknown</span> })[],
  elseExpr?: <span class="vael-tok-kw">unknown</span>,
): <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;V&gt;;</code></pre>

Build a searched `CASE WHEN ... THEN ... [ELSE ...] END` expression.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>arms</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> (<span class="vael-tok-kw">readonly</span> [<a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt; | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a>, <span class="vael-tok-kw">unknown</span>] | { <span class="vael-tok-kw">readonly</span> when: <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt; | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a>; <span class="vael-tok-kw">readonly</span> then: <span class="vael-tok-kw">unknown</span> })[]</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>elseExpr</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;V&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>DbError</code> — (<code>&quot;INVALID_PARAM&quot;</code>) on invalid identifier, expression, Proxy object, or option.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { select } from "vael:db";

const q = select("users").where((eb) =>
  eb.eq(
    eb.caseWhen([[eb.gte("score", 90), "A"]], "B"),
    "A",
  ),
);
console.log(q.toSql("sqlite"));
```

#### ExprBuilder.exists

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>exists(subquery: <a class="vael-type-link" href="#anyselectbuilder">AnySelectBuilder</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;): <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;;</code></pre>

Build an `EXISTS (SELECT ...)` predicate.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>subquery</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#anyselectbuilder">AnySelectBuilder</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>DbError</code> — (<code>&quot;CLOSED&quot;</code>, <code>&quot;INVALID_PARAM&quot;</code>, <code>&quot;SQL&quot;</code>, <code>&quot;PARAMETER&quot;</code>, <code>&quot;DATABASE&quot;</code>) on closed handle, invalid SQL/params, limit exceeded, or database error.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { select } from "vael:db";

const sub = select("orders").select("id").where("status", "paid");
const q = select("users").where((eb) => eb.exists(sub));
console.log(q.toSql("sqlite"));
```

#### ExprBuilder.subquery

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>subquery&lt;V = <span class="vael-tok-kw">unknown</span>&gt;(subquery: <a class="vael-type-link" href="#anyselectbuilder">AnySelectBuilder</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;): <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;V&gt;;</code></pre>

Embed a scalar `SelectBuilder` as a parenthesized subquery expression.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>subquery</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#anyselectbuilder">AnySelectBuilder</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;V&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>DbError</code> — (<code>&quot;INVALID_PARAM&quot;</code>) on invalid identifier, expression, Proxy object, or option.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { func, select } from "vael:db";

const maxScore = select("scores").select({ m: func("MAX", "points") });
const q = select("scores").where((eb) => eb.eq("points", eb.subquery(maxScore)));
console.log(q.toSql("sqlite"));
```

#### ExprBuilder.raw

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>raw(fragment: <a class="vael-type-link" href="#sqlfragment">SqlFragment</a> | <span class="vael-tok-kw">string</span>, params?: <span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#dbparamvalue">DbParamValue</a>[]): <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;;</code></pre>

Embed a validated raw SQL expression fragment (`sql.raw` semantics).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>fragment</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#sqlfragment">SqlFragment</a> | <span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>params</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#dbparamvalue">DbParamValue</a>[]</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>DbError</code> — (<code>&quot;INVALID_PARAM&quot;</code>, <code>&quot;PARAMETER&quot;</code>) on invalid input, Proxy value, or out-of-range typed parameter.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { select } from "vael:db";

const q = select("events").where((eb) => eb.eq(eb.raw("strftime('%Y', created_at)"), "2026"));
console.log(q.toSql("sqlite"));
```

#### ExprBuilder.byDialect

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>byDialect&lt;V = <span class="vael-tok-kw">unknown</span>&gt;(
  defaultExpr: <span class="vael-tok-kw">unknown</span>,
  overrides: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#partialtype" target="_blank" rel="noopener">Partial</a>&lt;<a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<a class="vael-type-link" href="#dbdialect">DbDialect</a>, <span class="vael-tok-kw">unknown</span>&gt;&gt;,
): <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;V&gt;;</code></pre>

Select a dialect-specific expression with an optional default fallback.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>defaultExpr</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>overrides</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#partialtype" target="_blank" rel="noopener">Partial</a>&lt;<a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<a class="vael-type-link" href="#dbdialect">DbDialect</a>, <span class="vael-tok-kw">unknown</span>&gt;&gt;</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;V&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>DbError</code> — (<code>&quot;INVALID_PARAM&quot;</code>) on invalid identifier, expression, Proxy object, or option.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { select, sql } from "vael:db";

const q = select("users").where((eb) =>
  eb.eq("created_day", eb.byDialect(sql.raw("CURRENT_DATE"), { postgres: sql.raw("CURRENT_DATE") })),
);
console.log(q.toSql("postgres"));
```

### SelectBuilder

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> SelectBuilder&lt;
    DB = <a class="vael-type-link" href="#dbschema">DbSchema</a>,
    T <span class="vael-tok-kw">extends</span> <span class="vael-tok-kw">string</span> = <span class="vael-tok-kw">string</span>,
    TableRow = DbRowFor&lt;DB, T&gt;,
    SelectedRow = TableRow,
  &gt; <span class="vael-tok-kw">extends</span> <a class="vael-type-link" href="#anyselectbuilder">AnySelectBuilder</a>&lt;SelectedRow&gt; {
  from&lt;NextT <span class="vael-tok-kw">extends</span> (<span class="vael-tok-kw">keyof</span> DB &amp; <span class="vael-tok-kw">string</span>) | (<span class="vael-tok-kw">string</span> &amp; {}) | <a class="vael-type-link" href="#dbtableref">DbTableRef</a>&gt;(
      table: NextT,
    ): <a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, TableNameOf&lt;NextT&gt;, ResolveTableRow&lt;DB, NextT&gt;, ResolveTableRow&lt;DB, NextT&gt;&gt;;
  with(name: <span class="vael-tok-kw">string</span>, cte: <a class="vael-type-link" href="#anyselectbuilder">AnySelectBuilder</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;): <a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, TableRow, SelectedRow&gt;;
  withRecursive(name: <span class="vael-tok-kw">string</span>, cte: <a class="vael-type-link" href="#anyselectbuilder">AnySelectBuilder</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;): <a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, TableRow, SelectedRow&gt;;
  distinct(): <a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, TableRow, SelectedRow&gt;;
  select&lt;K <span class="vael-tok-kw">extends</span> <span class="vael-tok-kw">keyof</span> TableRow &amp; <span class="vael-tok-kw">string</span>&gt;(
      first: K,
      ...rest: <span class="vael-tok-kw">readonly</span> K[]
    ): <a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, TableRow, MergeSelected&lt;TableRow, SelectedRow, <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#picktype-keys" target="_blank" rel="noopener">Pick</a>&lt;TableRow, K&gt;&gt;&gt;;
  select&lt;K <span class="vael-tok-kw">extends</span> <span class="vael-tok-kw">keyof</span> TableRow &amp; <span class="vael-tok-kw">string</span>&gt;(
      columns: <span class="vael-tok-kw">readonly</span> [K, ...K[]],
    ): <a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, TableRow, MergeSelected&lt;TableRow, SelectedRow, <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#picktype-keys" target="_blank" rel="noopener">Pick</a>&lt;TableRow, K&gt;&gt;&gt;;
  select&lt;M <span class="vael-tok-kw">extends</span> <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, (<span class="vael-tok-kw">keyof</span> TableRow &amp; <span class="vael-tok-kw">string</span>) | <a class="vael-type-link" href="#dbexpr">DbExpr</a> | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a>&gt;&gt;(
      projection: M,
    ): <a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;
      DB,
      T,
      TableRow,
      MergeSelected&lt;
        TableRow,
        SelectedRow,
        { [P in <span class="vael-tok-kw">keyof</span> M]: M[P] <span class="vael-tok-kw">extends</span> <span class="vael-tok-kw">keyof</span> TableRow ? TableRow[M[P]] : M[P] <span class="vael-tok-kw">extends</span> <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">infer</span> V&gt; ? V : <span class="vael-tok-kw">unknown</span> }
      &gt;
    &gt;;
  select(
      first: (<span class="vael-tok-kw">keyof</span> TableRow &amp; <span class="vael-tok-kw">string</span>) | <a class="vael-type-link" href="#dbexpr">DbExpr</a> | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a>,
      ...rest: <span class="vael-tok-kw">readonly</span> ((<span class="vael-tok-kw">keyof</span> TableRow &amp; <span class="vael-tok-kw">string</span>) | <a class="vael-type-link" href="#dbexpr">DbExpr</a> | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a>)[]
    ): <a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, TableRow, <a class="vael-type-link" href="#dbrow">DbRow</a>&gt;;
  selectAll(): <a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, TableRow, TableRow&gt;;
  selectTableAll(table: <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, TableRow, <a class="vael-type-link" href="#dbrow">DbRow</a>&gt;;
  where&lt;K <span class="vael-tok-kw">extends</span> <span class="vael-tok-kw">keyof</span> TableRow &amp; <span class="vael-tok-kw">string</span>&gt;(
      column: K,
      value: TableRow[K] | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;TableRow[K]&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a> | <a class="vael-type-link" href="#dbtypedparam">DbTypedParam</a>,
    ): <a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, TableRow, SelectedRow&gt;;
  where&lt;K <span class="vael-tok-kw">extends</span> <span class="vael-tok-kw">keyof</span> TableRow &amp; <span class="vael-tok-kw">string</span>&gt;(
      column: K,
      op: <a class="vael-type-link" href="#compareop">CompareOp</a>,
      value: TableRow[K] | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;TableRow[K]&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a> | <a class="vael-type-link" href="#dbtypedparam">DbTypedParam</a>,
    ): <a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, TableRow, SelectedRow&gt;;
  where(criteria: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#partialtype" target="_blank" rel="noopener">Partial</a>&lt;{ [K in <span class="vael-tok-kw">keyof</span> TableRow]: TableRow[K] | <span class="vael-tok-kw">undefined</span> }&gt;): <a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, TableRow, SelectedRow&gt;;
  where(fn: (eb: <a class="vael-type-link" href="#exprbuilder">ExprBuilder</a>&lt;TableRow&gt;) =&gt; <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt; | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a>): <a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, TableRow, SelectedRow&gt;;
  where(predicate: <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt; | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a>): <a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, TableRow, SelectedRow&gt;;
  where(
      lhs: <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;,
      opOrVal: <a class="vael-type-link" href="#compareop">CompareOp</a> | <a class="vael-type-link" href="#dbparamvalue">DbParamValue</a> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a>,
      maybeVal?: <a class="vael-type-link" href="#dbparamvalue">DbParamValue</a> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a>,
    ): <a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, TableRow, SelectedRow&gt;;
  orWhere&lt;K <span class="vael-tok-kw">extends</span> <span class="vael-tok-kw">keyof</span> TableRow &amp; <span class="vael-tok-kw">string</span>&gt;(
      column: K,
      value: TableRow[K] | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;TableRow[K]&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a> | <a class="vael-type-link" href="#dbtypedparam">DbTypedParam</a>,
    ): <a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, TableRow, SelectedRow&gt;;
  orWhere&lt;K <span class="vael-tok-kw">extends</span> <span class="vael-tok-kw">keyof</span> TableRow &amp; <span class="vael-tok-kw">string</span>&gt;(
      column: K,
      op: <a class="vael-type-link" href="#compareop">CompareOp</a>,
      value: TableRow[K] | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;TableRow[K]&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a> | <a class="vael-type-link" href="#dbtypedparam">DbTypedParam</a>,
    ): <a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, TableRow, SelectedRow&gt;;
  orWhere(criteria: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#partialtype" target="_blank" rel="noopener">Partial</a>&lt;{ [K in <span class="vael-tok-kw">keyof</span> TableRow]: TableRow[K] | <span class="vael-tok-kw">undefined</span> }&gt;): <a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, TableRow, SelectedRow&gt;;
  orWhere(fn: (eb: <a class="vael-type-link" href="#exprbuilder">ExprBuilder</a>&lt;TableRow&gt;) =&gt; <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt; | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a>): <a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, TableRow, SelectedRow&gt;;
  orWhere(predicate: <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt; | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a>): <a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, TableRow, SelectedRow&gt;;
  orWhere(
      lhs: <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;,
      opOrVal: <a class="vael-type-link" href="#compareop">CompareOp</a> | <a class="vael-type-link" href="#dbparamvalue">DbParamValue</a> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a>,
      maybeVal?: <a class="vael-type-link" href="#dbparamvalue">DbParamValue</a> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a>,
    ): <a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, TableRow, SelectedRow&gt;;
  whereGroup(fn: (eb: <a class="vael-type-link" href="#exprbuilder">ExprBuilder</a>&lt;TableRow&gt;) =&gt; <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;): <a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, TableRow, SelectedRow&gt;;
  orWhereGroup(fn: (eb: <a class="vael-type-link" href="#exprbuilder">ExprBuilder</a>&lt;TableRow&gt;) =&gt; <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;): <a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, TableRow, SelectedRow&gt;;
  whereIn&lt;K <span class="vael-tok-kw">extends</span> <span class="vael-tok-kw">keyof</span> TableRow &amp; <span class="vael-tok-kw">string</span>&gt;(
      column: K,
      values: <span class="vael-tok-kw">readonly</span> (TableRow[K] | <a class="vael-type-link" href="#dbtypedparam">DbTypedParam</a>)[] | <a class="vael-type-link" href="#anyselectbuilder">AnySelectBuilder</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;,
    ): <a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, TableRow, SelectedRow&gt;;
  whereIn(
      column: <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;,
      values: <span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#dbparamvalue">DbParamValue</a>[] | <a class="vael-type-link" href="#anyselectbuilder">AnySelectBuilder</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;,
    ): <a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, TableRow, SelectedRow&gt;;
  whereNotIn&lt;K <span class="vael-tok-kw">extends</span> <span class="vael-tok-kw">keyof</span> TableRow &amp; <span class="vael-tok-kw">string</span>&gt;(
      column: K,
      values: <span class="vael-tok-kw">readonly</span> (TableRow[K] | <a class="vael-type-link" href="#dbtypedparam">DbTypedParam</a>)[] | <a class="vael-type-link" href="#anyselectbuilder">AnySelectBuilder</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;,
    ): <a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, TableRow, SelectedRow&gt;;
  whereNotIn(
      column: <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;,
      values: <span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#dbparamvalue">DbParamValue</a>[] | <a class="vael-type-link" href="#anyselectbuilder">AnySelectBuilder</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;,
    ): <a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, TableRow, SelectedRow&gt;;
  whereNull(column: (<span class="vael-tok-kw">keyof</span> TableRow &amp; <span class="vael-tok-kw">string</span>) | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;): <a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, TableRow, SelectedRow&gt;;
  whereNotNull(column: (<span class="vael-tok-kw">keyof</span> TableRow &amp; <span class="vael-tok-kw">string</span>) | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;): <a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, TableRow, SelectedRow&gt;;
  whereBetween&lt;K <span class="vael-tok-kw">extends</span> <span class="vael-tok-kw">keyof</span> TableRow &amp; <span class="vael-tok-kw">string</span>&gt;(
      column: K,
      low: TableRow[K] | <a class="vael-type-link" href="#dbtypedparam">DbTypedParam</a>,
      high: TableRow[K] | <a class="vael-type-link" href="#dbtypedparam">DbTypedParam</a>,
    ): <a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, TableRow, SelectedRow&gt;;
  whereBetween(
      column: <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;,
      low: <a class="vael-type-link" href="#dbparamvalue">DbParamValue</a> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;,
      high: <a class="vael-type-link" href="#dbparamvalue">DbParamValue</a> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;,
    ): <a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, TableRow, SelectedRow&gt;;
  whereNotBetween&lt;K <span class="vael-tok-kw">extends</span> <span class="vael-tok-kw">keyof</span> TableRow &amp; <span class="vael-tok-kw">string</span>&gt;(
      column: K,
      low: TableRow[K] | <a class="vael-type-link" href="#dbtypedparam">DbTypedParam</a>,
      high: TableRow[K] | <a class="vael-type-link" href="#dbtypedparam">DbTypedParam</a>,
    ): <a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, TableRow, SelectedRow&gt;;
  whereNotBetween(
      column: <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;,
      low: <a class="vael-type-link" href="#dbparamvalue">DbParamValue</a> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;,
      high: <a class="vael-type-link" href="#dbparamvalue">DbParamValue</a> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;,
    ): <a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, TableRow, SelectedRow&gt;;
  whereLike&lt;K <span class="vael-tok-kw">extends</span> <span class="vael-tok-kw">keyof</span> TableRow &amp; <span class="vael-tok-kw">string</span>&gt;(column: K, pattern: <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, TableRow, SelectedRow&gt;;
  whereLike(column: <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;, pattern: <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, TableRow, SelectedRow&gt;;
  whereILike&lt;K <span class="vael-tok-kw">extends</span> <span class="vael-tok-kw">keyof</span> TableRow &amp; <span class="vael-tok-kw">string</span>&gt;(column: K, pattern: <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, TableRow, SelectedRow&gt;;
  whereILike(column: <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;, pattern: <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, TableRow, SelectedRow&gt;;
  whereExists(subquery: <a class="vael-type-link" href="#anyselectbuilder">AnySelectBuilder</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;): <a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, TableRow, SelectedRow&gt;;
  when&lt;NextSelectedRow = SelectedRow&gt;(
      condition: <span class="vael-tok-kw">unknown</span>,
      apply: (q: <a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, TableRow, SelectedRow&gt;) =&gt; <a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, TableRow, NextSelectedRow&gt;,
    ): <a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, TableRow, NextSelectedRow&gt;;
  join(
      table: <span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#dbtableref">DbTableRef</a>,
      on: <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt; | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a> | ((eb: <a class="vael-type-link" href="#exprbuilder">ExprBuilder</a>&lt;<a class="vael-type-link" href="#dbrow">DbRow</a>&gt;) =&gt; <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt; | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a>),
    ): <a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, <a class="vael-type-link" href="#dbrow">DbRow</a>, JoinSelectedRow&lt;TableRow, SelectedRow&gt;&gt;;
  join(
      table: <span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#dbtableref">DbTableRef</a>,
      lhs: <span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a>,
      rhs: <span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a>,
    ): <a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, <a class="vael-type-link" href="#dbrow">DbRow</a>, JoinSelectedRow&lt;TableRow, SelectedRow&gt;&gt;;
  innerJoin(
      table: <span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#dbtableref">DbTableRef</a>,
      on: <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt; | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a> | ((eb: <a class="vael-type-link" href="#exprbuilder">ExprBuilder</a>&lt;<a class="vael-type-link" href="#dbrow">DbRow</a>&gt;) =&gt; <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt; | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a>),
    ): <a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, <a class="vael-type-link" href="#dbrow">DbRow</a>, JoinSelectedRow&lt;TableRow, SelectedRow&gt;&gt;;
  innerJoin(
      table: <span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#dbtableref">DbTableRef</a>,
      lhs: <span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a>,
      rhs: <span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a>,
    ): <a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, <a class="vael-type-link" href="#dbrow">DbRow</a>, JoinSelectedRow&lt;TableRow, SelectedRow&gt;&gt;;
  leftJoin(
      table: <span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#dbtableref">DbTableRef</a>,
      on: <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt; | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a> | ((eb: <a class="vael-type-link" href="#exprbuilder">ExprBuilder</a>&lt;<a class="vael-type-link" href="#dbrow">DbRow</a>&gt;) =&gt; <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt; | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a>),
    ): <a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, <a class="vael-type-link" href="#dbrow">DbRow</a>, JoinSelectedRow&lt;TableRow, SelectedRow&gt;&gt;;
  leftJoin(
      table: <span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#dbtableref">DbTableRef</a>,
      lhs: <span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a>,
      rhs: <span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a>,
    ): <a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, <a class="vael-type-link" href="#dbrow">DbRow</a>, JoinSelectedRow&lt;TableRow, SelectedRow&gt;&gt;;
  rightJoin(
      table: <span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#dbtableref">DbTableRef</a>,
      on: <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt; | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a> | ((eb: <a class="vael-type-link" href="#exprbuilder">ExprBuilder</a>&lt;<a class="vael-type-link" href="#dbrow">DbRow</a>&gt;) =&gt; <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt; | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a>),
    ): <a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, <a class="vael-type-link" href="#dbrow">DbRow</a>, JoinSelectedRow&lt;TableRow, SelectedRow&gt;&gt;;
  rightJoin(
      table: <span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#dbtableref">DbTableRef</a>,
      lhs: <span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a>,
      rhs: <span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a>,
    ): <a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, <a class="vael-type-link" href="#dbrow">DbRow</a>, JoinSelectedRow&lt;TableRow, SelectedRow&gt;&gt;;
  fullJoin(
      table: <span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#dbtableref">DbTableRef</a>,
      on: <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt; | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a> | ((eb: <a class="vael-type-link" href="#exprbuilder">ExprBuilder</a>&lt;<a class="vael-type-link" href="#dbrow">DbRow</a>&gt;) =&gt; <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt; | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a>),
    ): <a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, <a class="vael-type-link" href="#dbrow">DbRow</a>, JoinSelectedRow&lt;TableRow, SelectedRow&gt;&gt;;
  fullJoin(
      table: <span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#dbtableref">DbTableRef</a>,
      lhs: <span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a>,
      rhs: <span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a>,
    ): <a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, <a class="vael-type-link" href="#dbrow">DbRow</a>, JoinSelectedRow&lt;TableRow, SelectedRow&gt;&gt;;
  crossJoin(table: <span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#dbtableref">DbTableRef</a>): <a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, <a class="vael-type-link" href="#dbrow">DbRow</a>, JoinSelectedRow&lt;TableRow, SelectedRow&gt;&gt;;
  groupBy(
      ...columns: <span class="vael-tok-kw">readonly</span> ((<span class="vael-tok-kw">keyof</span> TableRow &amp; <span class="vael-tok-kw">string</span>) | <a class="vael-type-link" href="#dbexpr">DbExpr</a> | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a>)[]
    ): <a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, TableRow, SelectedRow&gt;;
  groupBy(
      columns: <span class="vael-tok-kw">readonly</span> ((<span class="vael-tok-kw">keyof</span> TableRow &amp; <span class="vael-tok-kw">string</span>) | <a class="vael-type-link" href="#dbexpr">DbExpr</a> | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a>)[],
    ): <a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, TableRow, SelectedRow&gt;;
  having(
      predicate: <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt; | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a> | ((eb: <a class="vael-type-link" href="#exprbuilder">ExprBuilder</a>&lt;TableRow&gt;) =&gt; <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt; | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a>),
    ): <a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, TableRow, SelectedRow&gt;;
  orderBy(
      column: (<span class="vael-tok-kw">keyof</span> TableRow &amp; <span class="vael-tok-kw">string</span>) | <a class="vael-type-link" href="#dbexpr">DbExpr</a> | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a>,
      dir?: <span class="vael-tok-str">&quot;asc&quot;</span> | <span class="vael-tok-str">&quot;desc&quot;</span>,
      opts?: { <span class="vael-tok-kw">readonly</span> nulls?: <span class="vael-tok-str">&quot;first&quot;</span> | <span class="vael-tok-str">&quot;last&quot;</span> },
    ): <a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, TableRow, SelectedRow&gt;;
  orderBy(
      column: (<span class="vael-tok-kw">keyof</span> TableRow &amp; <span class="vael-tok-kw">string</span>) | <a class="vael-type-link" href="#dbexpr">DbExpr</a> | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a>,
      opts: { <span class="vael-tok-kw">readonly</span> dir?: <span class="vael-tok-str">&quot;asc&quot;</span> | <span class="vael-tok-str">&quot;desc&quot;</span>; <span class="vael-tok-kw">readonly</span> nulls?: <span class="vael-tok-str">&quot;first&quot;</span> | <span class="vael-tok-str">&quot;last&quot;</span> },
    ): <a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, TableRow, SelectedRow&gt;;
  orderAsc(
      column: (<span class="vael-tok-kw">keyof</span> TableRow &amp; <span class="vael-tok-kw">string</span>) | <a class="vael-type-link" href="#dbexpr">DbExpr</a> | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a>,
      opts?: { <span class="vael-tok-kw">readonly</span> nulls?: <span class="vael-tok-str">&quot;first&quot;</span> | <span class="vael-tok-str">&quot;last&quot;</span> },
    ): <a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, TableRow, SelectedRow&gt;;
  orderDesc(
      column: (<span class="vael-tok-kw">keyof</span> TableRow &amp; <span class="vael-tok-kw">string</span>) | <a class="vael-type-link" href="#dbexpr">DbExpr</a> | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a>,
      opts?: { <span class="vael-tok-kw">readonly</span> nulls?: <span class="vael-tok-str">&quot;first&quot;</span> | <span class="vael-tok-str">&quot;last&quot;</span> },
    ): <a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, TableRow, SelectedRow&gt;;
  limit(count: <span class="vael-tok-kw">number</span>): <a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, TableRow, SelectedRow&gt;;
  offset(count: <span class="vael-tok-kw">number</span>): <a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, TableRow, SelectedRow&gt;;
  page(limit: <span class="vael-tok-kw">number</span>, offset: <span class="vael-tok-kw">number</span>): <a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, TableRow, SelectedRow&gt;;
  forUpdate(mode?: <span class="vael-tok-str">&quot;update&quot;</span> | <span class="vael-tok-str">&quot;skipLocked&quot;</span> | <span class="vael-tok-str">&quot;nowait&quot;</span>): <a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, TableRow, SelectedRow&gt;;
  forShare(): <a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, TableRow, SelectedRow&gt;;
  union(other: <a class="vael-type-link" href="#anyselectbuilder">AnySelectBuilder</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;): <a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, TableRow, SelectedRow&gt;;
  unionAll(other: <a class="vael-type-link" href="#anyselectbuilder">AnySelectBuilder</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;): <a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, TableRow, SelectedRow&gt;;
  intersect(other: <a class="vael-type-link" href="#anyselectbuilder">AnySelectBuilder</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;): <a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, TableRow, SelectedRow&gt;;
  except(other: <a class="vael-type-link" href="#anyselectbuilder">AnySelectBuilder</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;): <a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, TableRow, SelectedRow&gt;;
  options(opts: <a class="vael-type-link" href="#dbqueryoptions">DbQueryOptions</a>): <a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, TableRow, SelectedRow&gt;;
  value&lt;K <span class="vael-tok-kw">extends</span> <span class="vael-tok-kw">keyof</span> SelectedRow &amp; <span class="vael-tok-kw">string</span>&gt;(column: K): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;SelectedRow[K] | <span class="vael-tok-kw">null</span>&gt;;
  value(column: <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;;
  pluck&lt;K <span class="vael-tok-kw">extends</span> <span class="vael-tok-kw">keyof</span> SelectedRow &amp; <span class="vael-tok-kw">string</span>&gt;(column: K): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;SelectedRow[K][]&gt;;
  pluck(column: <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">unknown</span>[]&gt;;
}</code></pre>

Immutable fluent `SELECT` query builder.

`TableRow` tracks the source table's columns for `.where()`, `.groupBy()`,
`.orderBy()`, and chained `.select()`, while `SelectedRow` tracks the
projected result row shape returned by `.all()`, `.first()`, `.one()`,
`.value()`, and `.pluck()`.

<div class="vael-api-sublabel">Methods</div>

#### SelectBuilder.from

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>from&lt;NextT <span class="vael-tok-kw">extends</span> (<span class="vael-tok-kw">keyof</span> DB &amp; <span class="vael-tok-kw">string</span>) | (<span class="vael-tok-kw">string</span> &amp; {}) | <a class="vael-type-link" href="#dbtableref">DbTableRef</a>&gt;(
  table: NextT,
): <a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, TableNameOf&lt;NextT&gt;, ResolveTableRow&lt;DB, NextT&gt;, ResolveTableRow&lt;DB, NextT&gt;&gt;;</code></pre>

Set or replace the `FROM` table or CTE name.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>table</code></td><td><code class="vael-type-inline">NextT</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, TableNameOf&lt;NextT&gt;, ResolveTableRow&lt;DB, NextT&gt;, ResolveTableRow&lt;DB, NextT&gt;&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>DbError</code> — (<code>&quot;INVALID_PARAM&quot;</code>) on invalid identifier, expression, Proxy object, or option.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { select } from "vael:db";

const recent = select("events").select("id", "kind").limit(10);
const q = select().with("recent", recent).from("recent").select("kind");
console.log(q.toSql("sqlite"));
```

#### SelectBuilder.with

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>with(name: <span class="vael-tok-kw">string</span>, cte: <a class="vael-type-link" href="#anyselectbuilder">AnySelectBuilder</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;): <a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, TableRow, SelectedRow&gt;;</code></pre>

Attach a non-recursive Common Table Expression (`WITH name AS (...)`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>cte</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#anyselectbuilder">AnySelectBuilder</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, TableRow, SelectedRow&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>DbError</code> — (<code>&quot;INVALID_PARAM&quot;</code>) on invalid identifier, expression, Proxy object, or option.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { select } from "vael:db";

const activeUsers = select("users").select("id", "name").where("active", true);
const q = select().with("active_users", activeUsers).from("active_users").select("id", "name");
console.log(q.toSql("postgres"));
```

#### SelectBuilder.withRecursive

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>withRecursive(name: <span class="vael-tok-kw">string</span>, cte: <a class="vael-type-link" href="#anyselectbuilder">AnySelectBuilder</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;): <a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, TableRow, SelectedRow&gt;;</code></pre>

Attach a recursive Common Table Expression (`WITH RECURSIVE name AS (...)`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>cte</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#anyselectbuilder">AnySelectBuilder</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, TableRow, SelectedRow&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>DbError</code> — (<code>&quot;INVALID_PARAM&quot;</code>) on invalid identifier, expression, Proxy object, or option.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { select, sql } from "vael:db";

const tree = select("categories").whereNull("parent_id").unionAll(
  select("categories").join("tree", "categories.parent_id", "tree.id"),
);
const q = select().withRecursive("tree", tree).from("tree").select("id", "name");
console.log(q.toSql("postgres"));
```

#### SelectBuilder.distinct

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>distinct(): <a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, TableRow, SelectedRow&gt;;</code></pre>

Emit `SELECT DISTINCT`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, TableRow, SelectedRow&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { select } from "vael:db";

const q = select("users").select("country").distinct();
console.log(q.toSql("sqlite"));
```

#### SelectBuilder.select

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>select&lt;K <span class="vael-tok-kw">extends</span> <span class="vael-tok-kw">keyof</span> TableRow &amp; <span class="vael-tok-kw">string</span>&gt;(
  first: K,
  ...rest: <span class="vael-tok-kw">readonly</span> K[]
): <a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, TableRow, MergeSelected&lt;TableRow, SelectedRow, <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#picktype-keys" target="_blank" rel="noopener">Pick</a>&lt;TableRow, K&gt;&gt;&gt;;
select&lt;K <span class="vael-tok-kw">extends</span> <span class="vael-tok-kw">keyof</span> TableRow &amp; <span class="vael-tok-kw">string</span>&gt;(
  columns: <span class="vael-tok-kw">readonly</span> [K, ...K[]],
): <a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, TableRow, MergeSelected&lt;TableRow, SelectedRow, <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#picktype-keys" target="_blank" rel="noopener">Pick</a>&lt;TableRow, K&gt;&gt;&gt;;
select&lt;M <span class="vael-tok-kw">extends</span> <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, (<span class="vael-tok-kw">keyof</span> TableRow &amp; <span class="vael-tok-kw">string</span>) | <a class="vael-type-link" href="#dbexpr">DbExpr</a> | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a>&gt;&gt;(
  projection: M,
): <a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;
  DB,
  T,
  TableRow,
  MergeSelected&lt;
    TableRow,
    SelectedRow,
    { [P in <span class="vael-tok-kw">keyof</span> M]: M[P] <span class="vael-tok-kw">extends</span> <span class="vael-tok-kw">keyof</span> TableRow ? TableRow[M[P]] : M[P] <span class="vael-tok-kw">extends</span> <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">infer</span> V&gt; ? V : <span class="vael-tok-kw">unknown</span> }
  &gt;
&gt;;
select(
  first: (<span class="vael-tok-kw">keyof</span> TableRow &amp; <span class="vael-tok-kw">string</span>) | <a class="vael-type-link" href="#dbexpr">DbExpr</a> | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a>,
  ...rest: <span class="vael-tok-kw">readonly</span> ((<span class="vael-tok-kw">keyof</span> TableRow &amp; <span class="vael-tok-kw">string</span>) | <a class="vael-type-link" href="#dbexpr">DbExpr</a> | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a>)[]
): <a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, TableRow, <a class="vael-type-link" href="#dbrow">DbRow</a>&gt;;</code></pre>

Project one or more columns from `TableRow`. Chained `.select()` calls append items.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>select(first, ...rest)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>first</code></td><td><code class="vael-type-inline">K</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>...rest</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> K[]</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, TableRow, MergeSelected&lt;TableRow, SelectedRow, <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#picktype-keys" target="_blank" rel="noopener">Pick</a>&lt;TableRow, K&gt;&gt;&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>select(columns)</code></div><p>Project a non-empty array of column names from <code>TableRow</code>.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>columns</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> [K, ...K[]]</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, TableRow, MergeSelected&lt;TableRow, SelectedRow, <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#picktype-keys" target="_blank" rel="noopener">Pick</a>&lt;TableRow, K&gt;&gt;&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 3 — <code>select(projection)</code></div><p>Project an alias map <code>{ alias: columnOrExpr }</code>.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>projection</code></td><td><code class="vael-type-inline">M</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;
      DB,
      T,
      TableRow,
      MergeSelected&lt;
        TableRow,
        SelectedRow,
        { [P in <span class="vael-tok-kw">keyof</span> M]: M[P] <span class="vael-tok-kw">extends</span> <span class="vael-tok-kw">keyof</span> TableRow ? TableRow[M[P]] : M[P] <span class="vael-tok-kw">extends</span> <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">infer</span> V&gt; ? V : <span class="vael-tok-kw">unknown</span> }
      &gt;
    &gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 4 — <code>select(first, ...rest)</code></div><p>Project one or more columns, expressions, <code>DbColumnRef</code>s, or <code>SqlFragment</code>s.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>first</code></td><td><code class="vael-type-inline">(<span class="vael-tok-kw">keyof</span> TableRow &amp; <span class="vael-tok-kw">string</span>) | <a class="vael-type-link" href="#dbexpr">DbExpr</a> | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>...rest</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> ((<span class="vael-tok-kw">keyof</span> TableRow &amp; <span class="vael-tok-kw">string</span>) | <a class="vael-type-link" href="#dbexpr">DbExpr</a> | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a>)[]</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, TableRow, <a class="vael-type-link" href="#dbrow">DbRow</a>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>DbError</code> — (<code>&quot;INVALID_PARAM&quot;</code>) on invalid identifier, table reference, or argument type.</li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { select } from "vael:db";

const q = select("users").select("id", "email");
console.log(q.toSql("sqlite"));
```

```ts
import { select } from "vael:db";

const q = select("users").select(["id", "name"]);
console.log(q.toSql("sqlite"));
```

```ts
import { func, select } from "vael:db";

const q = select("orders").select({
  userId: "user_id",
  orderCount: func("COUNT", "*"),
}).groupBy("user_id");
console.log(q.toSql("sqlite"));
```

```ts
import { col, select, sql } from "vael:db";

const q = select("users").select(col("users", "id"), sql`LOWER(email) AS email_lc`);
console.log(q.toSql("sqlite"));
```

#### SelectBuilder.selectAll

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>selectAll(): <a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, TableRow, TableRow&gt;;</code></pre>

Append `*` to the projection list.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, TableRow, TableRow&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { select } from "vael:db";

const q = select("users").selectAll().where("active", true);
console.log(q.toSql("sqlite"));
```

#### SelectBuilder.selectTableAll

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>selectTableAll(table: <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, TableRow, <a class="vael-type-link" href="#dbrow">DbRow</a>&gt;;</code></pre>

Append `table.*` to the projection list.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>table</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, TableRow, <a class="vael-type-link" href="#dbrow">DbRow</a>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>DbError</code> — (<code>&quot;INVALID_PARAM&quot;</code>) on invalid identifier, expression, Proxy object, or option.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { select } from "vael:db";

const q = select("users").join("profiles", "users.id", "profiles.user_id").selectTableAll("users");
console.log(q.toSql("sqlite"));
```

#### SelectBuilder.where

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>where&lt;K <span class="vael-tok-kw">extends</span> <span class="vael-tok-kw">keyof</span> TableRow &amp; <span class="vael-tok-kw">string</span>&gt;(
  column: K,
  value: TableRow[K] | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;TableRow[K]&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a> | <a class="vael-type-link" href="#dbtypedparam">DbTypedParam</a>,
): <a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, TableRow, SelectedRow&gt;;
where&lt;K <span class="vael-tok-kw">extends</span> <span class="vael-tok-kw">keyof</span> TableRow &amp; <span class="vael-tok-kw">string</span>&gt;(
  column: K,
  op: <a class="vael-type-link" href="#compareop">CompareOp</a>,
  value: TableRow[K] | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;TableRow[K]&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a> | <a class="vael-type-link" href="#dbtypedparam">DbTypedParam</a>,
): <a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, TableRow, SelectedRow&gt;;
where(criteria: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#partialtype" target="_blank" rel="noopener">Partial</a>&lt;{ [K in <span class="vael-tok-kw">keyof</span> TableRow]: TableRow[K] | <span class="vael-tok-kw">undefined</span> }&gt;): <a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, TableRow, SelectedRow&gt;;
where(fn: (eb: <a class="vael-type-link" href="#exprbuilder">ExprBuilder</a>&lt;TableRow&gt;) =&gt; <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt; | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a>): <a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, TableRow, SelectedRow&gt;;
where(predicate: <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt; | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a>): <a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, TableRow, SelectedRow&gt;;
where(
  lhs: <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;,
  opOrVal: <a class="vael-type-link" href="#compareop">CompareOp</a> | <a class="vael-type-link" href="#dbparamvalue">DbParamValue</a> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a>,
  maybeVal?: <a class="vael-type-link" href="#dbparamvalue">DbParamValue</a> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a>,
): <a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, TableRow, SelectedRow&gt;;</code></pre>

Add an `AND` equality condition (`column = value`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>where(column, value)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>column</code></td><td><code class="vael-type-inline">K</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>value</code></td><td><code class="vael-type-inline">TableRow[K] | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;TableRow[K]&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a> | <a class="vael-type-link" href="#dbtypedparam">DbTypedParam</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, TableRow, SelectedRow&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>where(column, op, value)</code></div><p>Add an <code>AND</code> comparison condition (<code>column op value</code>).</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>column</code></td><td><code class="vael-type-inline">K</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>op</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#compareop">CompareOp</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>value</code></td><td><code class="vael-type-inline">TableRow[K] | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;TableRow[K]&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a> | <a class="vael-type-link" href="#dbtypedparam">DbTypedParam</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, TableRow, SelectedRow&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 3 — <code>where(criteria)</code></div><p>Add <code>AND</code> equality conditions for all non-<code>undefined</code> keys in <code>criteria</code>.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>criteria</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#partialtype" target="_blank" rel="noopener">Partial</a>&lt;{ [K in <span class="vael-tok-kw">keyof</span> TableRow]: TableRow[K] | <span class="vael-tok-kw">undefined</span> }&gt;</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, TableRow, SelectedRow&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 4 — <code>where(fn)</code></div><p>Add an <code>AND</code> predicate built via <code>ExprBuilder</code>.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>fn</code></td><td><code class="vael-type-inline">(eb: <a class="vael-type-link" href="#exprbuilder">ExprBuilder</a>&lt;TableRow&gt;) =&gt; <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt; | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, TableRow, SelectedRow&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 5 — <code>where(predicate)</code></div><p>Add an <code>AND</code> predicate expression or <code>SqlFragment</code>.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>predicate</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt; | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, TableRow, SelectedRow&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 6 — <code>where(lhs, opOrVal, maybeVal?)</code></div><p>Add an <code>AND</code> comparison on a <code>DbColumnRef</code> or <code>DbExpr</code>.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>lhs</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>opOrVal</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#compareop">CompareOp</a> | <a class="vael-type-link" href="#dbparamvalue">DbParamValue</a> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>maybeVal</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#dbparamvalue">DbParamValue</a> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, TableRow, SelectedRow&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>DbError</code> — (<code>&quot;INVALID_PARAM&quot;</code>) on invalid identifier, expression, Proxy object, or option.</li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { select } from "vael:db";

const q = select("users").where("role", "admin").where("age", ">=", 18);
console.log(q.toSql("sqlite"));
```

```ts
import { select } from "vael:db";

const q = select("users").where({ role: "member", active: true });
console.log(q.toSql("sqlite"));
```

```ts
import { col, select } from "vael:db";

const q = select("users")
  .where((eb) => eb.or(eb.eq("role", "admin"), eb.eq("role", "owner")))
  .where(col("users", "deleted_at"), "=", null);
console.log(q.toSql("sqlite"));
```

Grouping (DB-18): `where`/`orWhere` conditions combine strictly
left-to-right — a mode change closes the previous group. So
`.where(a).orWhere(b).where(c)` renders `((a OR b) AND c)`, NOT the
SQL-precedence reading `a OR (b AND c)`; and `.where(a).where(b)
.orWhere(c)` renders `((a AND b) OR c)`. Use `whereGroup()` /
`orWhereGroup()` (or `eb.and`/`eb.or` inside a callback) for explicit
parentheses. A literal `null` value with `=`/`!=` compiles to
`IS NULL` / `IS NOT NULL` (never `= NULL`).

#### SelectBuilder.orWhere

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>orWhere&lt;K <span class="vael-tok-kw">extends</span> <span class="vael-tok-kw">keyof</span> TableRow &amp; <span class="vael-tok-kw">string</span>&gt;(
  column: K,
  value: TableRow[K] | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;TableRow[K]&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a> | <a class="vael-type-link" href="#dbtypedparam">DbTypedParam</a>,
): <a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, TableRow, SelectedRow&gt;;
orWhere&lt;K <span class="vael-tok-kw">extends</span> <span class="vael-tok-kw">keyof</span> TableRow &amp; <span class="vael-tok-kw">string</span>&gt;(
  column: K,
  op: <a class="vael-type-link" href="#compareop">CompareOp</a>,
  value: TableRow[K] | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;TableRow[K]&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a> | <a class="vael-type-link" href="#dbtypedparam">DbTypedParam</a>,
): <a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, TableRow, SelectedRow&gt;;
orWhere(criteria: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#partialtype" target="_blank" rel="noopener">Partial</a>&lt;{ [K in <span class="vael-tok-kw">keyof</span> TableRow]: TableRow[K] | <span class="vael-tok-kw">undefined</span> }&gt;): <a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, TableRow, SelectedRow&gt;;
orWhere(fn: (eb: <a class="vael-type-link" href="#exprbuilder">ExprBuilder</a>&lt;TableRow&gt;) =&gt; <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt; | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a>): <a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, TableRow, SelectedRow&gt;;
orWhere(predicate: <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt; | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a>): <a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, TableRow, SelectedRow&gt;;
orWhere(
  lhs: <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;,
  opOrVal: <a class="vael-type-link" href="#compareop">CompareOp</a> | <a class="vael-type-link" href="#dbparamvalue">DbParamValue</a> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a>,
  maybeVal?: <a class="vael-type-link" href="#dbparamvalue">DbParamValue</a> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a>,
): <a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, TableRow, SelectedRow&gt;;</code></pre>

Add an `OR` equality condition (`column = value`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>orWhere(column, value)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>column</code></td><td><code class="vael-type-inline">K</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>value</code></td><td><code class="vael-type-inline">TableRow[K] | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;TableRow[K]&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a> | <a class="vael-type-link" href="#dbtypedparam">DbTypedParam</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, TableRow, SelectedRow&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>orWhere(column, op, value)</code></div><p>Add an <code>OR</code> comparison condition (<code>column op value</code>).</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>column</code></td><td><code class="vael-type-inline">K</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>op</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#compareop">CompareOp</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>value</code></td><td><code class="vael-type-inline">TableRow[K] | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;TableRow[K]&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a> | <a class="vael-type-link" href="#dbtypedparam">DbTypedParam</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, TableRow, SelectedRow&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 3 — <code>orWhere(criteria)</code></div><p>Add <code>OR</code> equality conditions for all non-<code>undefined</code> keys in <code>criteria</code>.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>criteria</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#partialtype" target="_blank" rel="noopener">Partial</a>&lt;{ [K in <span class="vael-tok-kw">keyof</span> TableRow]: TableRow[K] | <span class="vael-tok-kw">undefined</span> }&gt;</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, TableRow, SelectedRow&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 4 — <code>orWhere(fn)</code></div><p>Add an <code>OR</code> predicate built via <code>ExprBuilder</code>.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>fn</code></td><td><code class="vael-type-inline">(eb: <a class="vael-type-link" href="#exprbuilder">ExprBuilder</a>&lt;TableRow&gt;) =&gt; <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt; | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, TableRow, SelectedRow&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 5 — <code>orWhere(predicate)</code></div><p>Add an <code>OR</code> predicate expression or <code>SqlFragment</code>.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>predicate</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt; | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, TableRow, SelectedRow&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 6 — <code>orWhere(lhs, opOrVal, maybeVal?)</code></div><p>Add an <code>OR</code> comparison on a <code>DbColumnRef</code> or <code>DbExpr</code>.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>lhs</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>opOrVal</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#compareop">CompareOp</a> | <a class="vael-type-link" href="#dbparamvalue">DbParamValue</a> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>maybeVal</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#dbparamvalue">DbParamValue</a> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, TableRow, SelectedRow&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>DbError</code> — (<code>&quot;INVALID_PARAM&quot;</code>) on invalid identifier, expression, Proxy object, or option.</li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { select } from "vael:db";

const q = select("users").where("role", "admin").orWhere("role", "owner");
console.log(q.toSql("sqlite"));
```

```ts
import { select } from "vael:db";

const q = select("users")
  .where("active", true)
  .orWhere((eb) => eb.gte("score", 100));
console.log(q.toSql("sqlite"));
```

#### SelectBuilder.whereGroup

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.23</span></div>
<pre class="vael-sig"><code>whereGroup(fn: (eb: <a class="vael-type-link" href="#exprbuilder">ExprBuilder</a>&lt;TableRow&gt;) =&gt; <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;): <a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, TableRow, SelectedRow&gt;;</code></pre>

Add one parenthesized `AND (group)` condition built via `ExprBuilder`
(DB-18). The callback must return an `eb` expression.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>fn</code></td><td><code class="vael-type-inline">(eb: <a class="vael-type-link" href="#exprbuilder">ExprBuilder</a>&lt;TableRow&gt;) =&gt; <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, TableRow, SelectedRow&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { select } from "vael:db";

const q = select("t")
  .where("a", 1)
  .whereGroup((eb) => eb.or(eb.eq("b", 2), eb.eq("c", 3)));
console.log(q.toSql("sqlite"));
```

#### SelectBuilder.orWhereGroup

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.23</span></div>
<pre class="vael-sig"><code>orWhereGroup(fn: (eb: <a class="vael-type-link" href="#exprbuilder">ExprBuilder</a>&lt;TableRow&gt;) =&gt; <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;): <a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, TableRow, SelectedRow&gt;;</code></pre>

Add one parenthesized `OR (group)` condition built via `ExprBuilder` (DB-18).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>fn</code></td><td><code class="vael-type-inline">(eb: <a class="vael-type-link" href="#exprbuilder">ExprBuilder</a>&lt;TableRow&gt;) =&gt; <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, TableRow, SelectedRow&gt;</code></div></div>

#### SelectBuilder.whereIn

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>whereIn&lt;K <span class="vael-tok-kw">extends</span> <span class="vael-tok-kw">keyof</span> TableRow &amp; <span class="vael-tok-kw">string</span>&gt;(
  column: K,
  values: <span class="vael-tok-kw">readonly</span> (TableRow[K] | <a class="vael-type-link" href="#dbtypedparam">DbTypedParam</a>)[] | <a class="vael-type-link" href="#anyselectbuilder">AnySelectBuilder</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;,
): <a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, TableRow, SelectedRow&gt;;
whereIn(
  column: <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;,
  values: <span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#dbparamvalue">DbParamValue</a>[] | <a class="vael-type-link" href="#anyselectbuilder">AnySelectBuilder</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;,
): <a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, TableRow, SelectedRow&gt;;</code></pre>

Add `AND column IN (...)`.

Add `AND lhs IN (...)`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>column</code></td><td><code class="vael-type-inline">K | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>values</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> (TableRow[K] | <a class="vael-type-link" href="#dbtypedparam">DbTypedParam</a>)[] | <a class="vael-type-link" href="#anyselectbuilder">AnySelectBuilder</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#dbparamvalue">DbParamValue</a>[] | <a class="vael-type-link" href="#anyselectbuilder">AnySelectBuilder</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, TableRow, SelectedRow&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>DbError</code> — (<code>&quot;INVALID_PARAM&quot;</code>) on invalid identifier, expression, Proxy object, or option.</li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { select } from "vael:db";

const q = select("users").whereIn("status", ["active", "trial"]);
console.log(q.toSql("sqlite"));
```

```ts
import { col, select } from "vael:db";

const paidUsers = select("orders").select("user_id").where("status", "paid");
const q = select("users").whereIn(col("users", "id"), paidUsers);
console.log(q.toSql("sqlite"));
```

#### SelectBuilder.whereNotIn

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>whereNotIn&lt;K <span class="vael-tok-kw">extends</span> <span class="vael-tok-kw">keyof</span> TableRow &amp; <span class="vael-tok-kw">string</span>&gt;(
  column: K,
  values: <span class="vael-tok-kw">readonly</span> (TableRow[K] | <a class="vael-type-link" href="#dbtypedparam">DbTypedParam</a>)[] | <a class="vael-type-link" href="#anyselectbuilder">AnySelectBuilder</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;,
): <a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, TableRow, SelectedRow&gt;;
whereNotIn(
  column: <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;,
  values: <span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#dbparamvalue">DbParamValue</a>[] | <a class="vael-type-link" href="#anyselectbuilder">AnySelectBuilder</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;,
): <a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, TableRow, SelectedRow&gt;;</code></pre>

Add `AND column NOT IN (...)`.

Add `AND lhs NOT IN (...)`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>column</code></td><td><code class="vael-type-inline">K | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>values</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> (TableRow[K] | <a class="vael-type-link" href="#dbtypedparam">DbTypedParam</a>)[] | <a class="vael-type-link" href="#anyselectbuilder">AnySelectBuilder</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#dbparamvalue">DbParamValue</a>[] | <a class="vael-type-link" href="#anyselectbuilder">AnySelectBuilder</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, TableRow, SelectedRow&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>DbError</code> — (<code>&quot;INVALID_PARAM&quot;</code>) on invalid identifier, expression, Proxy object, or option.</li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { select } from "vael:db";

const q = select("users").whereNotIn("role", ["banned", "deleted"]);
console.log(q.toSql("sqlite"));
```

```ts
import { col, select } from "vael:db";

const suspended = select("suspensions").select("user_id");
const q = select("users").whereNotIn(col("users", "id"), suspended);
console.log(q.toSql("sqlite"));
```

#### SelectBuilder.whereNull

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>whereNull(column: (<span class="vael-tok-kw">keyof</span> TableRow &amp; <span class="vael-tok-kw">string</span>) | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;): <a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, TableRow, SelectedRow&gt;;</code></pre>

Add `AND column IS NULL`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>column</code></td><td><code class="vael-type-inline">(<span class="vael-tok-kw">keyof</span> TableRow &amp; <span class="vael-tok-kw">string</span>) | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, TableRow, SelectedRow&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>DbError</code> — (<code>&quot;INVALID_PARAM&quot;</code>) on invalid identifier, expression, Proxy object, or option.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { select } from "vael:db";

const q = select("users").whereNull("deleted_at");
console.log(q.toSql("sqlite"));
```

#### SelectBuilder.whereNotNull

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>whereNotNull(column: (<span class="vael-tok-kw">keyof</span> TableRow &amp; <span class="vael-tok-kw">string</span>) | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;): <a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, TableRow, SelectedRow&gt;;</code></pre>

Add `AND column IS NOT NULL`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>column</code></td><td><code class="vael-type-inline">(<span class="vael-tok-kw">keyof</span> TableRow &amp; <span class="vael-tok-kw">string</span>) | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, TableRow, SelectedRow&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>DbError</code> — (<code>&quot;INVALID_PARAM&quot;</code>) on invalid identifier, expression, Proxy object, or option.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { select } from "vael:db";

const q = select("users").whereNotNull("email_verified_at");
console.log(q.toSql("sqlite"));
```

#### SelectBuilder.whereBetween

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>whereBetween&lt;K <span class="vael-tok-kw">extends</span> <span class="vael-tok-kw">keyof</span> TableRow &amp; <span class="vael-tok-kw">string</span>&gt;(
  column: K,
  low: TableRow[K] | <a class="vael-type-link" href="#dbtypedparam">DbTypedParam</a>,
  high: TableRow[K] | <a class="vael-type-link" href="#dbtypedparam">DbTypedParam</a>,
): <a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, TableRow, SelectedRow&gt;;
whereBetween(
  column: <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;,
  low: <a class="vael-type-link" href="#dbparamvalue">DbParamValue</a> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;,
  high: <a class="vael-type-link" href="#dbparamvalue">DbParamValue</a> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;,
): <a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, TableRow, SelectedRow&gt;;</code></pre>

Add `AND column BETWEEN low AND high`.

Add `AND lhs BETWEEN low AND high`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>column</code></td><td><code class="vael-type-inline">K | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>low</code></td><td><code class="vael-type-inline">TableRow[K] | <a class="vael-type-link" href="#dbtypedparam">DbTypedParam</a> | <a class="vael-type-link" href="#dbparamvalue">DbParamValue</a> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>high</code></td><td><code class="vael-type-inline">TableRow[K] | <a class="vael-type-link" href="#dbtypedparam">DbTypedParam</a> | <a class="vael-type-link" href="#dbparamvalue">DbParamValue</a> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, TableRow, SelectedRow&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>DbError</code> — (<code>&quot;INVALID_PARAM&quot;</code>) on invalid identifier, expression, Proxy object, or option.</li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { select } from "vael:db";

const q = select("orders").whereBetween("total", 50, 200);
console.log(q.toSql("sqlite"));
```

```ts
import { col, select } from "vael:db";

const q = select("orders").whereBetween(col("orders", "created_day"), "2026-01-01", "2026-12-31");
console.log(q.toSql("sqlite"));
```

#### SelectBuilder.whereNotBetween

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>whereNotBetween&lt;K <span class="vael-tok-kw">extends</span> <span class="vael-tok-kw">keyof</span> TableRow &amp; <span class="vael-tok-kw">string</span>&gt;(
  column: K,
  low: TableRow[K] | <a class="vael-type-link" href="#dbtypedparam">DbTypedParam</a>,
  high: TableRow[K] | <a class="vael-type-link" href="#dbtypedparam">DbTypedParam</a>,
): <a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, TableRow, SelectedRow&gt;;
whereNotBetween(
  column: <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;,
  low: <a class="vael-type-link" href="#dbparamvalue">DbParamValue</a> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;,
  high: <a class="vael-type-link" href="#dbparamvalue">DbParamValue</a> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;,
): <a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, TableRow, SelectedRow&gt;;</code></pre>

Add `AND column NOT BETWEEN low AND high`.

Add `AND lhs NOT BETWEEN low AND high`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>column</code></td><td><code class="vael-type-inline">K | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>low</code></td><td><code class="vael-type-inline">TableRow[K] | <a class="vael-type-link" href="#dbtypedparam">DbTypedParam</a> | <a class="vael-type-link" href="#dbparamvalue">DbParamValue</a> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>high</code></td><td><code class="vael-type-inline">TableRow[K] | <a class="vael-type-link" href="#dbtypedparam">DbTypedParam</a> | <a class="vael-type-link" href="#dbparamvalue">DbParamValue</a> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, TableRow, SelectedRow&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>DbError</code> — (<code>&quot;INVALID_PARAM&quot;</code>) on invalid identifier, expression, Proxy object, or option.</li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { select } from "vael:db";

const q = select("events").whereNotBetween("priority", 1, 2);
console.log(q.toSql("sqlite"));
```

```ts
import { col, select } from "vael:db";

const q = select("events").whereNotBetween(col("events", "score"), 0, 10);
console.log(q.toSql("sqlite"));
```

#### SelectBuilder.whereLike

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>whereLike&lt;K <span class="vael-tok-kw">extends</span> <span class="vael-tok-kw">keyof</span> TableRow &amp; <span class="vael-tok-kw">string</span>&gt;(column: K, pattern: <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, TableRow, SelectedRow&gt;;
whereLike(column: <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;, pattern: <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, TableRow, SelectedRow&gt;;</code></pre>

Add `AND column LIKE pattern`.

Add `AND lhs LIKE pattern`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>column</code></td><td><code class="vael-type-inline">K | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>pattern</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, TableRow, SelectedRow&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>DbError</code> — (<code>&quot;INVALID_PARAM&quot;</code>) on invalid identifier, expression, Proxy object, or option.</li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { select } from "vael:db";

const q = select("users").whereLike("email", "%@example.com");
console.log(q.toSql("sqlite"));
```

```ts
import { col, select } from "vael:db";

const q = select("users").whereLike(col("users", "name"), "Ada%");
console.log(q.toSql("sqlite"));
```

#### SelectBuilder.whereILike

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>whereILike&lt;K <span class="vael-tok-kw">extends</span> <span class="vael-tok-kw">keyof</span> TableRow &amp; <span class="vael-tok-kw">string</span>&gt;(column: K, pattern: <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, TableRow, SelectedRow&gt;;
whereILike(column: <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;, pattern: <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, TableRow, SelectedRow&gt;;</code></pre>

Add dialect-portable case-insensitive `AND column ILIKE pattern`.

Add dialect-portable case-insensitive `AND lhs ILIKE pattern`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>column</code></td><td><code class="vael-type-inline">K | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>pattern</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, TableRow, SelectedRow&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>DbError</code> — (<code>&quot;INVALID_PARAM&quot;</code>) on invalid identifier, expression, Proxy object, or option.</li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { select } from "vael:db";

const q = select("users").whereILike("name", "%ada%");
console.log(q.toSql("postgres"));
```

```ts
import { col, select } from "vael:db";

const q = select("users").whereILike(col("users", "email"), "%@EXAMPLE.COM");
console.log(q.toSql("sqlite"));
```

#### SelectBuilder.whereExists

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>whereExists(subquery: <a class="vael-type-link" href="#anyselectbuilder">AnySelectBuilder</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;): <a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, TableRow, SelectedRow&gt;;</code></pre>

Add `AND EXISTS (subquery)`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>subquery</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#anyselectbuilder">AnySelectBuilder</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, TableRow, SelectedRow&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>DbError</code> — (<code>&quot;INVALID_PARAM&quot;</code>) on invalid identifier, expression, Proxy object, or option.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { select } from "vael:db";

const paid = select("orders").select("id").where("status", "paid");
const q = select("users").whereExists(paid);
console.log(q.toSql("sqlite"));
```

#### SelectBuilder.when

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>when&lt;NextSelectedRow = SelectedRow&gt;(
  condition: <span class="vael-tok-kw">unknown</span>,
  apply: (q: <a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, TableRow, SelectedRow&gt;) =&gt; <a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, TableRow, NextSelectedRow&gt;,
): <a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, TableRow, NextSelectedRow&gt;;</code></pre>

Conditionally transform this builder when `condition` is truthy.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>condition</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>apply</code></td><td><code class="vael-type-inline">(q: <a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, TableRow, SelectedRow&gt;) =&gt; <a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, TableRow, NextSelectedRow&gt;</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, TableRow, NextSelectedRow&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>callback</code> is not a function.</li><li><code>DbError</code> — (<code>&quot;INVALID_PARAM&quot;</code>) when a callback-built clause is invalid.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { select } from "vael:db";

const roleFilter: string | undefined = "admin";
const q = select("users").when(roleFilter, (qb) => qb.where("role", roleFilter!));
console.log(q.toSql("sqlite"));
```

#### SelectBuilder.join

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>join(
  table: <span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#dbtableref">DbTableRef</a>,
  on: <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt; | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a> | ((eb: <a class="vael-type-link" href="#exprbuilder">ExprBuilder</a>&lt;<a class="vael-type-link" href="#dbrow">DbRow</a>&gt;) =&gt; <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt; | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a>),
): <a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, <a class="vael-type-link" href="#dbrow">DbRow</a>, JoinSelectedRow&lt;TableRow, SelectedRow&gt;&gt;;
join(
  table: <span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#dbtableref">DbTableRef</a>,
  lhs: <span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a>,
  rhs: <span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a>,
): <a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, <a class="vael-type-link" href="#dbrow">DbRow</a>, JoinSelectedRow&lt;TableRow, SelectedRow&gt;&gt;;</code></pre>

Add an `INNER JOIN table ON ...` clause.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>join(table, on)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>table</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#dbtableref">DbTableRef</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>on</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt; | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a> | ((eb: <a class="vael-type-link" href="#exprbuilder">ExprBuilder</a>&lt;<a class="vael-type-link" href="#dbrow">DbRow</a>&gt;) =&gt; <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt; | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a>)</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, <a class="vael-type-link" href="#dbrow">DbRow</a>, JoinSelectedRow&lt;TableRow, SelectedRow&gt;&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>join(table, lhs, rhs)</code></div><p>Add an <code>INNER JOIN table ON lhs = rhs</code> clause where both <code>lhs</code> and <code>rhs</code> are column refs/expressions.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>table</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#dbtableref">DbTableRef</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>lhs</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>rhs</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, <a class="vael-type-link" href="#dbrow">DbRow</a>, JoinSelectedRow&lt;TableRow, SelectedRow&gt;&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>DbError</code> — (<code>&quot;INVALID_PARAM&quot;</code>, <code>&quot;PARAMETER&quot;</code>) on invalid input, Proxy value, or out-of-range typed parameter.</li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { select } from "vael:db";

const q = select("users").join("orders", "users.id", "orders.user_id");
console.log(q.toSql("sqlite"));
```

```ts
import { select } from "vael:db";

const q = select("users").join("orders", (eb) =>
  eb.and(eb.eq(eb.col("users", "id"), eb.col("orders", "user_id")), eb.eq(eb.col("orders", "paid"), true)),
);
console.log(q.toSql("sqlite"));
```

#### SelectBuilder.innerJoin

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>innerJoin(
  table: <span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#dbtableref">DbTableRef</a>,
  on: <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt; | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a> | ((eb: <a class="vael-type-link" href="#exprbuilder">ExprBuilder</a>&lt;<a class="vael-type-link" href="#dbrow">DbRow</a>&gt;) =&gt; <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt; | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a>),
): <a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, <a class="vael-type-link" href="#dbrow">DbRow</a>, JoinSelectedRow&lt;TableRow, SelectedRow&gt;&gt;;
innerJoin(
  table: <span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#dbtableref">DbTableRef</a>,
  lhs: <span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a>,
  rhs: <span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a>,
): <a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, <a class="vael-type-link" href="#dbrow">DbRow</a>, JoinSelectedRow&lt;TableRow, SelectedRow&gt;&gt;;</code></pre>

Add an `INNER JOIN table ON ...` clause.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>innerJoin(table, on)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>table</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#dbtableref">DbTableRef</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>on</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt; | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a> | ((eb: <a class="vael-type-link" href="#exprbuilder">ExprBuilder</a>&lt;<a class="vael-type-link" href="#dbrow">DbRow</a>&gt;) =&gt; <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt; | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a>)</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, <a class="vael-type-link" href="#dbrow">DbRow</a>, JoinSelectedRow&lt;TableRow, SelectedRow&gt;&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>innerJoin(table, lhs, rhs)</code></div><p>Add an <code>INNER JOIN table ON lhs = rhs</code> clause where both <code>lhs</code> and <code>rhs</code> are column refs/expressions.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>table</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#dbtableref">DbTableRef</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>lhs</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>rhs</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, <a class="vael-type-link" href="#dbrow">DbRow</a>, JoinSelectedRow&lt;TableRow, SelectedRow&gt;&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>DbError</code> — (<code>&quot;INVALID_PARAM&quot;</code>) on invalid identifier, expression, Proxy object, or option.</li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { select } from "vael:db";

const q = select("users").innerJoin("profiles", "users.id", "profiles.user_id");
console.log(q.toSql("sqlite"));
```

```ts
import { select } from "vael:db";

const q = select("users").innerJoin("profiles", (eb) =>
  eb.eq(eb.col("users", "id"), eb.col("profiles", "user_id")),
);
console.log(q.toSql("sqlite"));
```

#### SelectBuilder.leftJoin

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>leftJoin(
  table: <span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#dbtableref">DbTableRef</a>,
  on: <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt; | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a> | ((eb: <a class="vael-type-link" href="#exprbuilder">ExprBuilder</a>&lt;<a class="vael-type-link" href="#dbrow">DbRow</a>&gt;) =&gt; <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt; | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a>),
): <a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, <a class="vael-type-link" href="#dbrow">DbRow</a>, JoinSelectedRow&lt;TableRow, SelectedRow&gt;&gt;;
leftJoin(
  table: <span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#dbtableref">DbTableRef</a>,
  lhs: <span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a>,
  rhs: <span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a>,
): <a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, <a class="vael-type-link" href="#dbrow">DbRow</a>, JoinSelectedRow&lt;TableRow, SelectedRow&gt;&gt;;</code></pre>

Add a `LEFT JOIN table ON ...` clause.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>leftJoin(table, on)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>table</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#dbtableref">DbTableRef</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>on</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt; | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a> | ((eb: <a class="vael-type-link" href="#exprbuilder">ExprBuilder</a>&lt;<a class="vael-type-link" href="#dbrow">DbRow</a>&gt;) =&gt; <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt; | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a>)</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, <a class="vael-type-link" href="#dbrow">DbRow</a>, JoinSelectedRow&lt;TableRow, SelectedRow&gt;&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>leftJoin(table, lhs, rhs)</code></div><p>Add a <code>LEFT JOIN table ON lhs = rhs</code> clause where both <code>lhs</code> and <code>rhs</code> are column refs/expressions.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>table</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#dbtableref">DbTableRef</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>lhs</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>rhs</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, <a class="vael-type-link" href="#dbrow">DbRow</a>, JoinSelectedRow&lt;TableRow, SelectedRow&gt;&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>DbError</code> — (<code>&quot;INVALID_PARAM&quot;</code>) on invalid identifier, expression, Proxy object, or option.</li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { select } from "vael:db";

const q = select("users").leftJoin("profiles", "users.id", "profiles.user_id");
console.log(q.toSql("sqlite"));
```

```ts
import { select } from "vael:db";

const q = select("users").leftJoin("profiles", (eb) =>
  eb.eq(eb.col("users", "id"), eb.col("profiles", "user_id")),
);
console.log(q.toSql("sqlite"));
```

#### SelectBuilder.rightJoin

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>rightJoin(
  table: <span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#dbtableref">DbTableRef</a>,
  on: <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt; | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a> | ((eb: <a class="vael-type-link" href="#exprbuilder">ExprBuilder</a>&lt;<a class="vael-type-link" href="#dbrow">DbRow</a>&gt;) =&gt; <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt; | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a>),
): <a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, <a class="vael-type-link" href="#dbrow">DbRow</a>, JoinSelectedRow&lt;TableRow, SelectedRow&gt;&gt;;
rightJoin(
  table: <span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#dbtableref">DbTableRef</a>,
  lhs: <span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a>,
  rhs: <span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a>,
): <a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, <a class="vael-type-link" href="#dbrow">DbRow</a>, JoinSelectedRow&lt;TableRow, SelectedRow&gt;&gt;;</code></pre>

Add a `RIGHT JOIN table ON ...` clause.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>rightJoin(table, on)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>table</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#dbtableref">DbTableRef</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>on</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt; | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a> | ((eb: <a class="vael-type-link" href="#exprbuilder">ExprBuilder</a>&lt;<a class="vael-type-link" href="#dbrow">DbRow</a>&gt;) =&gt; <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt; | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a>)</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, <a class="vael-type-link" href="#dbrow">DbRow</a>, JoinSelectedRow&lt;TableRow, SelectedRow&gt;&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>rightJoin(table, lhs, rhs)</code></div><p>Add a <code>RIGHT JOIN table ON lhs = rhs</code> clause where both <code>lhs</code> and <code>rhs</code> are column refs/expressions.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>table</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#dbtableref">DbTableRef</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>lhs</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>rhs</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, <a class="vael-type-link" href="#dbrow">DbRow</a>, JoinSelectedRow&lt;TableRow, SelectedRow&gt;&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>DbError</code> — (<code>&quot;INVALID_PARAM&quot;</code>) on invalid identifier, expression, Proxy object, or option.</li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { select } from "vael:db";

const q = select("orders").rightJoin("users", "orders.user_id", "users.id");
console.log(q.toSql("postgres"));
```

```ts
import { select } from "vael:db";

const q = select("orders").rightJoin("users", (eb) =>
  eb.eq(eb.col("orders", "user_id"), eb.col("users", "id")),
);
console.log(q.toSql("postgres"));
```

#### SelectBuilder.fullJoin

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>fullJoin(
  table: <span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#dbtableref">DbTableRef</a>,
  on: <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt; | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a> | ((eb: <a class="vael-type-link" href="#exprbuilder">ExprBuilder</a>&lt;<a class="vael-type-link" href="#dbrow">DbRow</a>&gt;) =&gt; <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt; | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a>),
): <a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, <a class="vael-type-link" href="#dbrow">DbRow</a>, JoinSelectedRow&lt;TableRow, SelectedRow&gt;&gt;;
fullJoin(
  table: <span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#dbtableref">DbTableRef</a>,
  lhs: <span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a>,
  rhs: <span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a>,
): <a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, <a class="vael-type-link" href="#dbrow">DbRow</a>, JoinSelectedRow&lt;TableRow, SelectedRow&gt;&gt;;</code></pre>

Add a `FULL OUTER JOIN table ON ...` clause (unsupported on SQLite/MySQL/MariaDB).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>fullJoin(table, on)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>table</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#dbtableref">DbTableRef</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>on</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt; | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a> | ((eb: <a class="vael-type-link" href="#exprbuilder">ExprBuilder</a>&lt;<a class="vael-type-link" href="#dbrow">DbRow</a>&gt;) =&gt; <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt; | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a>)</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, <a class="vael-type-link" href="#dbrow">DbRow</a>, JoinSelectedRow&lt;TableRow, SelectedRow&gt;&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>fullJoin(table, lhs, rhs)</code></div><p>Add a <code>FULL OUTER JOIN table ON lhs = rhs</code> clause where both <code>lhs</code> and <code>rhs</code> are column refs/expressions.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>table</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#dbtableref">DbTableRef</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>lhs</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>rhs</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, <a class="vael-type-link" href="#dbrow">DbRow</a>, JoinSelectedRow&lt;TableRow, SelectedRow&gt;&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>DbError</code> — (<code>&quot;INVALID_PARAM&quot;</code>) on invalid identifier, expression, Proxy object, or option.</li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { select } from "vael:db";

const q = select("left_items").fullJoin("right_items", "left_items.key", "right_items.key");
console.log(q.toSql("postgres"));
```

```ts
import { select } from "vael:db";

const q = select("left_items").fullJoin("right_items", (eb) =>
  eb.eq(eb.col("left_items", "key"), eb.col("right_items", "key")),
);
console.log(q.toSql("postgres"));
```

#### SelectBuilder.crossJoin

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>crossJoin(table: <span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#dbtableref">DbTableRef</a>): <a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, <a class="vael-type-link" href="#dbrow">DbRow</a>, JoinSelectedRow&lt;TableRow, SelectedRow&gt;&gt;;</code></pre>

Add a `CROSS JOIN table` clause.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>table</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#dbtableref">DbTableRef</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, <a class="vael-type-link" href="#dbrow">DbRow</a>, JoinSelectedRow&lt;TableRow, SelectedRow&gt;&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>DbError</code> — (<code>&quot;INVALID_PARAM&quot;</code>) on invalid identifier, expression, Proxy object, or option.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { select } from "vael:db";

const q = select("sizes").crossJoin("colors");
console.log(q.toSql("sqlite"));
```

#### SelectBuilder.groupBy

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>groupBy(
  ...columns: <span class="vael-tok-kw">readonly</span> ((<span class="vael-tok-kw">keyof</span> TableRow &amp; <span class="vael-tok-kw">string</span>) | <a class="vael-type-link" href="#dbexpr">DbExpr</a> | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a>)[]
): <a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, TableRow, SelectedRow&gt;;
groupBy(
  columns: <span class="vael-tok-kw">readonly</span> ((<span class="vael-tok-kw">keyof</span> TableRow &amp; <span class="vael-tok-kw">string</span>) | <a class="vael-type-link" href="#dbexpr">DbExpr</a> | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a>)[],
): <a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, TableRow, SelectedRow&gt;;</code></pre>

Append `GROUP BY` columns or expressions.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>groupBy(...columns)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>...columns</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> ((<span class="vael-tok-kw">keyof</span> TableRow &amp; <span class="vael-tok-kw">string</span>) | <a class="vael-type-link" href="#dbexpr">DbExpr</a> | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a>)[]</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, TableRow, SelectedRow&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>groupBy(columns)</code></div><p>Append <code>GROUP BY</code> columns or expressions from an array.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>columns</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> ((<span class="vael-tok-kw">keyof</span> TableRow &amp; <span class="vael-tok-kw">string</span>) | <a class="vael-type-link" href="#dbexpr">DbExpr</a> | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a>)[]</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, TableRow, SelectedRow&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>DbError</code> — (<code>&quot;INVALID_PARAM&quot;</code>) on invalid identifier, expression, Proxy object, or option.</li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { func, select } from "vael:db";

const q = select("orders").select({ user_id: "user_id", total: func("SUM", "cents") }).groupBy("user_id");
console.log(q.toSql("sqlite"));
```

```ts
import { func, select } from "vael:db";

const q = select("orders").select({ n: func("COUNT", "*") }).groupBy(["country", "currency"]);
console.log(q.toSql("sqlite"));
```

#### SelectBuilder.having

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>having(
  predicate: <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt; | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a> | ((eb: <a class="vael-type-link" href="#exprbuilder">ExprBuilder</a>&lt;TableRow&gt;) =&gt; <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt; | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a>),
): <a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, TableRow, SelectedRow&gt;;</code></pre>

Add an `AND` `HAVING` predicate.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>predicate</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt; | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a> | ((eb: <a class="vael-type-link" href="#exprbuilder">ExprBuilder</a>&lt;TableRow&gt;) =&gt; <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt; | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a>)</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, TableRow, SelectedRow&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>DbError</code> — (<code>&quot;INVALID_PARAM&quot;</code>) on invalid identifier, expression, Proxy object, or option.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { select } from "vael:db";

const q = select("orders")
  .select("user_id")
  .groupBy("user_id")
  .having((eb) => eb.gte(eb.countAll(), 5));
console.log(q.toSql("sqlite"));
```

#### SelectBuilder.orderBy

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>orderBy(
  column: (<span class="vael-tok-kw">keyof</span> TableRow &amp; <span class="vael-tok-kw">string</span>) | <a class="vael-type-link" href="#dbexpr">DbExpr</a> | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a>,
  dir?: <span class="vael-tok-str">&quot;asc&quot;</span> | <span class="vael-tok-str">&quot;desc&quot;</span>,
  opts?: { <span class="vael-tok-kw">readonly</span> nulls?: <span class="vael-tok-str">&quot;first&quot;</span> | <span class="vael-tok-str">&quot;last&quot;</span> },
): <a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, TableRow, SelectedRow&gt;;
orderBy(
  column: (<span class="vael-tok-kw">keyof</span> TableRow &amp; <span class="vael-tok-kw">string</span>) | <a class="vael-type-link" href="#dbexpr">DbExpr</a> | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a>,
  opts: { <span class="vael-tok-kw">readonly</span> dir?: <span class="vael-tok-str">&quot;asc&quot;</span> | <span class="vael-tok-str">&quot;desc&quot;</span>; <span class="vael-tok-kw">readonly</span> nulls?: <span class="vael-tok-str">&quot;first&quot;</span> | <span class="vael-tok-str">&quot;last&quot;</span> },
): <a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, TableRow, SelectedRow&gt;;</code></pre>

Append an `ORDER BY` term with optional direction and nulls placement (`SQLite`/`PostgreSQL`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>orderBy(column, dir?, opts?)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>column</code></td><td><code class="vael-type-inline">(<span class="vael-tok-kw">keyof</span> TableRow &amp; <span class="vael-tok-kw">string</span>) | <a class="vael-type-link" href="#dbexpr">DbExpr</a> | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>dir</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;asc&quot;</span> | <span class="vael-tok-str">&quot;desc&quot;</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>opts</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">{ <span class="vael-tok-kw">readonly</span> nulls?: <span class="vael-tok-str">&quot;first&quot;</span> | <span class="vael-tok-str">&quot;last&quot;</span> }</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, TableRow, SelectedRow&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>orderBy(column, opts)</code></div><p>Append an <code>ORDER BY</code> term with an options object (<code>{ dir, nulls }</code>).</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>column</code></td><td><code class="vael-type-inline">(<span class="vael-tok-kw">keyof</span> TableRow &amp; <span class="vael-tok-kw">string</span>) | <a class="vael-type-link" href="#dbexpr">DbExpr</a> | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>opts</code></td><td><code class="vael-type-inline">{ <span class="vael-tok-kw">readonly</span> dir?: <span class="vael-tok-str">&quot;asc&quot;</span> | <span class="vael-tok-str">&quot;desc&quot;</span>; <span class="vael-tok-kw">readonly</span> nulls?: <span class="vael-tok-str">&quot;first&quot;</span> | <span class="vael-tok-str">&quot;last&quot;</span> }</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, TableRow, SelectedRow&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>DbError</code> — (<code>&quot;INVALID_PARAM&quot;</code>) on invalid identifier, expression, Proxy object, or option.</li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { select } from "vael:db";

const q = select("users").orderBy("created_at", "desc");
console.log(q.toSql("sqlite"));
```

```ts
import { select } from "vael:db";

const q = select("users").orderBy("last_login", { dir: "desc", nulls: "last" });
console.log(q.toSql("postgres"));
```

#### SelectBuilder.orderAsc

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>orderAsc(
  column: (<span class="vael-tok-kw">keyof</span> TableRow &amp; <span class="vael-tok-kw">string</span>) | <a class="vael-type-link" href="#dbexpr">DbExpr</a> | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a>,
  opts?: { <span class="vael-tok-kw">readonly</span> nulls?: <span class="vael-tok-str">&quot;first&quot;</span> | <span class="vael-tok-str">&quot;last&quot;</span> },
): <a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, TableRow, SelectedRow&gt;;</code></pre>

Append `ORDER BY column ASC` with optional nulls placement (`SQLite`/`PostgreSQL`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>column</code></td><td><code class="vael-type-inline">(<span class="vael-tok-kw">keyof</span> TableRow &amp; <span class="vael-tok-kw">string</span>) | <a class="vael-type-link" href="#dbexpr">DbExpr</a> | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>opts</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">{ <span class="vael-tok-kw">readonly</span> nulls?: <span class="vael-tok-str">&quot;first&quot;</span> | <span class="vael-tok-str">&quot;last&quot;</span> }</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, TableRow, SelectedRow&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>DbError</code> — (<code>&quot;INVALID_PARAM&quot;</code>) on invalid identifier, expression, Proxy object, or option.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { select } from "vael:db";

const q = select("users").orderAsc("name", { nulls: "last" });
console.log(q.toSql("sqlite"));
```

#### SelectBuilder.orderDesc

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>orderDesc(
  column: (<span class="vael-tok-kw">keyof</span> TableRow &amp; <span class="vael-tok-kw">string</span>) | <a class="vael-type-link" href="#dbexpr">DbExpr</a> | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a>,
  opts?: { <span class="vael-tok-kw">readonly</span> nulls?: <span class="vael-tok-str">&quot;first&quot;</span> | <span class="vael-tok-str">&quot;last&quot;</span> },
): <a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, TableRow, SelectedRow&gt;;</code></pre>

Append `ORDER BY column DESC` with optional nulls placement (`SQLite`/`PostgreSQL`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>column</code></td><td><code class="vael-type-inline">(<span class="vael-tok-kw">keyof</span> TableRow &amp; <span class="vael-tok-kw">string</span>) | <a class="vael-type-link" href="#dbexpr">DbExpr</a> | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>opts</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">{ <span class="vael-tok-kw">readonly</span> nulls?: <span class="vael-tok-str">&quot;first&quot;</span> | <span class="vael-tok-str">&quot;last&quot;</span> }</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, TableRow, SelectedRow&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>DbError</code> — (<code>&quot;INVALID_PARAM&quot;</code>) on invalid identifier, expression, Proxy object, or option.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { select } from "vael:db";

const q = select("posts").orderDesc("published_at", { nulls: "last" });
console.log(q.toSql("postgres"));
```

#### SelectBuilder.limit

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>limit(count: <span class="vael-tok-kw">number</span>): <a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, TableRow, SelectedRow&gt;;</code></pre>

Set `LIMIT count`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>count</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, TableRow, SelectedRow&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { select } from "vael:db";

const q = select("users").orderDesc("id").limit(25);
console.log(q.toSql("sqlite"));
```

#### SelectBuilder.offset

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>offset(count: <span class="vael-tok-kw">number</span>): <a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, TableRow, SelectedRow&gt;;</code></pre>

Set `OFFSET count`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>count</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, TableRow, SelectedRow&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { select } from "vael:db";

const q = select("users").orderAsc("id").limit(20).offset(40);
console.log(q.toSql("sqlite"));
```

#### SelectBuilder.page

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>page(limit: <span class="vael-tok-kw">number</span>, offset: <span class="vael-tok-kw">number</span>): <a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, TableRow, SelectedRow&gt;;</code></pre>

Set both `LIMIT` and `OFFSET` in one call.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>limit</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>offset</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, TableRow, SelectedRow&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { select } from "vael:db";

const q = select("users").orderAsc("id").page(25, 50);
console.log(q.toSql("sqlite"));
```

#### SelectBuilder.forUpdate

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>forUpdate(mode?: <span class="vael-tok-str">&quot;update&quot;</span> | <span class="vael-tok-str">&quot;skipLocked&quot;</span> | <span class="vael-tok-str">&quot;nowait&quot;</span>): <a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, TableRow, SelectedRow&gt;;</code></pre>

Add row-level `FOR UPDATE` locking (`"update" | "skipLocked" | "nowait"`).
Unsupported on SQLite and MSSQL (`DbError` `DATABASE` / `Unsupported`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>mode</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;update&quot;</span> | <span class="vael-tok-str">&quot;skipLocked&quot;</span> | <span class="vael-tok-str">&quot;nowait&quot;</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, TableRow, SelectedRow&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>DbError</code> — (<code>&quot;INVALID_PARAM&quot;</code>) on invalid identifier, expression, Proxy object, or option.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { select } from "vael:db";

const q = select("jobs").where("status", "queued").limit(1).forUpdate("skipLocked");
console.log(q.toSql("postgres"));
```

#### SelectBuilder.forShare

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>forShare(): <a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, TableRow, SelectedRow&gt;;</code></pre>

Add row-level `FOR SHARE` / `LOCK IN SHARE MODE` locking.
Unsupported on SQLite and MSSQL (`DbError` `DATABASE` / `Unsupported`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, TableRow, SelectedRow&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { select } from "vael:db";

const q = select("accounts").where("id", 1).forShare();
console.log(q.toSql("postgres"));
```

#### SelectBuilder.union

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>union(other: <a class="vael-type-link" href="#anyselectbuilder">AnySelectBuilder</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;): <a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, TableRow, SelectedRow&gt;;</code></pre>

Combine with another query using `UNION`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>other</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#anyselectbuilder">AnySelectBuilder</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, TableRow, SelectedRow&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>DbError</code> — (<code>&quot;INVALID_PARAM&quot;</code>) on invalid identifier, expression, Proxy object, or option.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { select } from "vael:db";

const q = select("leads").select("email").union(select("users").select("email"));
console.log(q.toSql("sqlite"));
```

#### SelectBuilder.unionAll

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>unionAll(other: <a class="vael-type-link" href="#anyselectbuilder">AnySelectBuilder</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;): <a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, TableRow, SelectedRow&gt;;</code></pre>

Combine with another query using `UNION ALL`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>other</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#anyselectbuilder">AnySelectBuilder</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, TableRow, SelectedRow&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>DbError</code> — (<code>&quot;INVALID_PARAM&quot;</code>) on invalid identifier, expression, Proxy object, or option.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { select } from "vael:db";

const q = select("events_2025").select("id").unionAll(select("events_2026").select("id"));
console.log(q.toSql("sqlite"));
```

#### SelectBuilder.intersect

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>intersect(other: <a class="vael-type-link" href="#anyselectbuilder">AnySelectBuilder</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;): <a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, TableRow, SelectedRow&gt;;</code></pre>

Combine with another query using `INTERSECT`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>other</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#anyselectbuilder">AnySelectBuilder</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, TableRow, SelectedRow&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>DbError</code> — (<code>&quot;INVALID_PARAM&quot;</code>) on invalid identifier, expression, Proxy object, or option.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { select } from "vael:db";

const q = select("pro_users").select("user_id").intersect(select("beta_users").select("user_id"));
console.log(q.toSql("sqlite"));
```

#### SelectBuilder.except

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>except(other: <a class="vael-type-link" href="#anyselectbuilder">AnySelectBuilder</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;): <a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, TableRow, SelectedRow&gt;;</code></pre>

Combine with another query using `EXCEPT`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>other</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#anyselectbuilder">AnySelectBuilder</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, TableRow, SelectedRow&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>DbError</code> — (<code>&quot;INVALID_PARAM&quot;</code>) on invalid identifier, expression, Proxy object, or option.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { select } from "vael:db";

const q = select("users").select("id").except(select("banned_users").select("user_id"));
console.log(q.toSql("sqlite"));
```

#### SelectBuilder.options

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>options(opts: <a class="vael-type-link" href="#dbqueryoptions">DbQueryOptions</a>): <a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, TableRow, SelectedRow&gt;;</code></pre>

Merge per-query execution options (`maxRows`, `maxBytes`, `timeoutMs`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>opts</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#dbqueryoptions">DbQueryOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, T, TableRow, SelectedRow&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>DbError</code> — (<code>&quot;INVALID_PARAM&quot;</code>) on invalid identifier, expression, Proxy object, or option.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { openSqlite } from "vael:db";

await using db = await openSqlite(":memory:");
const rows = await db.from("events").options({ maxRows: 5000 }).all();
console.log(rows.length);
```

#### SelectBuilder.value

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>value&lt;K <span class="vael-tok-kw">extends</span> <span class="vael-tok-kw">keyof</span> SelectedRow &amp; <span class="vael-tok-kw">string</span>&gt;(column: K): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;SelectedRow[K] | <span class="vael-tok-kw">null</span>&gt;;
value(column: <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;;</code></pre>

Fetch the scalar value of `column` from the first matching row.

Returns `null` both when zero rows matched and when the matched row's
column value is SQL `NULL` (use `.first()` if you need to distinguish the two).

Fetch the scalar value of a `DbColumnRef` from the first matching row
(returns `null` both when zero rows matched and when the value is SQL `NULL`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>column</code></td><td><code class="vael-type-inline">K | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a></code></td><td>Column name or alias present in <code>SelectedRow</code>.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><ul class="vael-api-throws"><li><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;SelectedRow[K] | <span class="vael-tok-kw">null</span>&gt;</code></li><li><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;</code></li></ul></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>DbError</code> — (<code>&quot;CLOSED&quot;</code>, <code>&quot;INVALID_PARAM&quot;</code>, <code>&quot;SQL&quot;</code>, <code>&quot;PARAMETER&quot;</code>, <code>&quot;DATABASE&quot;</code>) on closed handle, invalid SQL/params, limit exceeded, or database error.</li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { openSqlite } from "vael:db";

await using db = await openSqlite(":memory:");
const email = await db.from("users").where("id", 1).value("email");
console.log(email);
```

```ts
import { col, openSqlite } from "vael:db";

await using db = await openSqlite(":memory:");
const name = await db.from("users").where("id", 1).value(col("users", "name"));
console.log(name);
```

#### SelectBuilder.pluck

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>pluck&lt;K <span class="vael-tok-kw">extends</span> <span class="vael-tok-kw">keyof</span> SelectedRow &amp; <span class="vael-tok-kw">string</span>&gt;(column: K): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;SelectedRow[K][]&gt;;
pluck(column: <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">unknown</span>[]&gt;;</code></pre>

Fetch an array of scalar values for `column` across all matching rows.

Fetch an array of scalar values for a `DbColumnRef` across all matching rows.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>column</code></td><td><code class="vael-type-inline">K | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><ul class="vael-api-throws"><li><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;SelectedRow[K][]&gt;</code></li><li><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">unknown</span>[]&gt;</code></li></ul></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>DbError</code> — (<code>&quot;CLOSED&quot;</code>, <code>&quot;INVALID_PARAM&quot;</code>, <code>&quot;SQL&quot;</code>, <code>&quot;PARAMETER&quot;</code>, <code>&quot;DATABASE&quot;</code>) on closed handle, invalid SQL/params, limit exceeded, or database error.</li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { openSqlite } from "vael:db";

await using db = await openSqlite(":memory:");
const ids = await db.from("users").where("active", true).pluck("id");
console.log(ids);
```

```ts
import { col, openSqlite } from "vael:db";

await using db = await openSqlite(":memory:");
const names = await db.from("users").pluck(col("users", "name"));
console.log(names);
```

### InsertBuilder

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> InsertBuilder&lt;
    DB = <a class="vael-type-link" href="#dbschema">DbSchema</a>,
    T <span class="vael-tok-kw">extends</span> <span class="vael-tok-kw">string</span> = <span class="vael-tok-kw">string</span>,
    Row = DbRowFor&lt;DB, T&gt;,
    ReturningRow = <span class="vael-tok-kw">never</span>,
  &gt; <span class="vael-tok-kw">extends</span> <a class="vael-type-link" href="#anymutationbuilder">AnyMutationBuilder</a>&lt;ReturningRow&gt; {
  values(
      rowOrRows:
        | <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#partialtype" target="_blank" rel="noopener">Partial</a>&lt;{ [K in <span class="vael-tok-kw">keyof</span> Row]: Row[K] | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;Row[K]&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a> | <a class="vael-type-link" href="#dbtypedparam">DbTypedParam</a>&lt;Row[K]&gt; | <span class="vael-tok-kw">undefined</span> }&gt;
        | <span class="vael-tok-kw">readonly</span> <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#partialtype" target="_blank" rel="noopener">Partial</a>&lt;{ [K in <span class="vael-tok-kw">keyof</span> Row]: Row[K] | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;Row[K]&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a> | <a class="vael-type-link" href="#dbtypedparam">DbTypedParam</a>&lt;Row[K]&gt; | <span class="vael-tok-kw">undefined</span> }&gt;[],
      opts?: {
        <span class="vael-tok-cmt">/**
         * Split execution into statements of at most `chunk` rows inside one
         * transaction (DB-03). `execute()` is the only chunked path (no
         * `returning()`); a single statement is additionally capped by the
         * AST/parameter budgets, so very wide rows may execute in smaller
         * statements than `chunk`. Without `chunk`, an oversized insert
         * throws `INVALID_PARAM` with `reason: &quot;InsertArityLimit&quot;`.
         * @since 0.0.0-alpha.23
         */</span>
        <span class="vael-tok-kw">readonly</span> chunk?: <span class="vael-tok-kw">number</span>;
      },
    ): <a class="vael-type-link" href="#insertbuilder">InsertBuilder</a>&lt;DB, T, Row, ReturningRow&gt;;
  upsert(
      conflictTarget: <span class="vael-tok-kw">readonly</span> (<span class="vael-tok-kw">keyof</span> Row &amp; <span class="vael-tok-kw">string</span>)[],
      updateColumns: <span class="vael-tok-kw">readonly</span> (<span class="vael-tok-kw">keyof</span> Row &amp; <span class="vael-tok-kw">string</span>)[],
    ): <a class="vael-type-link" href="#insertbuilder">InsertBuilder</a>&lt;DB, T, Row, ReturningRow&gt;;
  onConflict(
      conflictTarget: <span class="vael-tok-kw">readonly</span> (<span class="vael-tok-kw">keyof</span> Row &amp; <span class="vael-tok-kw">string</span>)[],
      config:
        | { <span class="vael-tok-kw">readonly</span> action: <span class="vael-tok-str">&quot;ignore&quot;</span> }
        | {
            <span class="vael-tok-kw">readonly</span> action: <span class="vael-tok-str">&quot;update&quot;</span>;
            <span class="vael-tok-kw">readonly</span> columns?: <span class="vael-tok-kw">readonly</span> (<span class="vael-tok-kw">keyof</span> Row &amp; <span class="vael-tok-kw">string</span>)[];
            <span class="vael-tok-kw">readonly</span> set?:
              | <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#partialtype" target="_blank" rel="noopener">Partial</a>&lt;{ [K in <span class="vael-tok-kw">keyof</span> Row]: Row[K] | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;Row[K]&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a> | <a class="vael-type-link" href="#dbtypedparam">DbTypedParam</a>&lt;Row[K]&gt; | <span class="vael-tok-kw">undefined</span> }&gt;
              | <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <a class="vael-type-link" href="#dbexpr">DbExpr</a> | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a> | <a class="vael-type-link" href="#dbparamvalue">DbParamValue</a>&gt;;
          },
    ): <a class="vael-type-link" href="#insertbuilder">InsertBuilder</a>&lt;DB, T, Row, ReturningRow&gt;;
  insertIgnore(): <a class="vael-type-link" href="#insertbuilder">InsertBuilder</a>&lt;DB, T, Row, ReturningRow&gt;;
  onDuplicateKeyUpdate(
      assignments:
        | <span class="vael-tok-kw">readonly</span> (<span class="vael-tok-kw">keyof</span> Row &amp; <span class="vael-tok-kw">string</span>)[]
        | <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#partialtype" target="_blank" rel="noopener">Partial</a>&lt;{ [K in <span class="vael-tok-kw">keyof</span> Row]: Row[K] | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;Row[K]&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a> | <a class="vael-type-link" href="#dbtypedparam">DbTypedParam</a>&lt;Row[K]&gt; | <span class="vael-tok-kw">undefined</span> }&gt;
        | <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <a class="vael-type-link" href="#dbexpr">DbExpr</a> | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a> | <a class="vael-type-link" href="#dbparamvalue">DbParamValue</a>&gt;,
    ): <a class="vael-type-link" href="#insertbuilder">InsertBuilder</a>&lt;DB, T, Row, ReturningRow&gt;;
  returning&lt;K <span class="vael-tok-kw">extends</span> <span class="vael-tok-kw">keyof</span> Row &amp; <span class="vael-tok-kw">string</span>&gt;(
      first: K,
      ...rest: <span class="vael-tok-kw">readonly</span> K[]
    ): <a class="vael-type-link" href="#insertbuilder">InsertBuilder</a>&lt;DB, T, Row, <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#picktype-keys" target="_blank" rel="noopener">Pick</a>&lt;Row, K&gt;&gt;;
  returning&lt;K <span class="vael-tok-kw">extends</span> <span class="vael-tok-kw">keyof</span> Row &amp; <span class="vael-tok-kw">string</span>&gt;(
      columns: <span class="vael-tok-kw">readonly</span> [K, ...K[]],
    ): <a class="vael-type-link" href="#insertbuilder">InsertBuilder</a>&lt;DB, T, Row, <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#picktype-keys" target="_blank" rel="noopener">Pick</a>&lt;Row, K&gt;&gt;;
  returning(
      first: (<span class="vael-tok-kw">keyof</span> Row &amp; <span class="vael-tok-kw">string</span>) | <a class="vael-type-link" href="#dbexpr">DbExpr</a> | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a>,
      ...rest: <span class="vael-tok-kw">readonly</span> ((<span class="vael-tok-kw">keyof</span> Row &amp; <span class="vael-tok-kw">string</span>) | <a class="vael-type-link" href="#dbexpr">DbExpr</a> | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a>)[]
    ): <a class="vael-type-link" href="#insertbuilder">InsertBuilder</a>&lt;DB, T, Row, <a class="vael-type-link" href="#dbrow">DbRow</a>&gt;;
  returningAll(): <a class="vael-type-link" href="#insertbuilder">InsertBuilder</a>&lt;DB, T, Row, Row&gt;;
  options(opts: <a class="vael-type-link" href="#dbqueryoptions">DbQueryOptions</a>): <a class="vael-type-link" href="#insertbuilder">InsertBuilder</a>&lt;DB, T, Row, ReturningRow&gt;;
  all(): [ReturningRow] <span class="vael-tok-kw">extends</span> [<span class="vael-tok-kw">never</span>] ? <span class="vael-tok-kw">never</span> : <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;ReturningRow[]&gt;;
  first(): [ReturningRow] <span class="vael-tok-kw">extends</span> [<span class="vael-tok-kw">never</span>] ? <span class="vael-tok-kw">never</span> : <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;ReturningRow | <span class="vael-tok-kw">null</span>&gt;;
  one(): [ReturningRow] <span class="vael-tok-kw">extends</span> [<span class="vael-tok-kw">never</span>] ? <span class="vael-tok-kw">never</span> : <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;ReturningRow&gt;;
}</code></pre>

Immutable fluent `INSERT` query builder.

<div class="vael-api-sublabel">Methods</div>

#### InsertBuilder.values

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>values(
  rowOrRows:
    | <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#partialtype" target="_blank" rel="noopener">Partial</a>&lt;{ [K in <span class="vael-tok-kw">keyof</span> Row]: Row[K] | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;Row[K]&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a> | <a class="vael-type-link" href="#dbtypedparam">DbTypedParam</a>&lt;Row[K]&gt; | <span class="vael-tok-kw">undefined</span> }&gt;
    | <span class="vael-tok-kw">readonly</span> <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#partialtype" target="_blank" rel="noopener">Partial</a>&lt;{ [K in <span class="vael-tok-kw">keyof</span> Row]: Row[K] | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;Row[K]&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a> | <a class="vael-type-link" href="#dbtypedparam">DbTypedParam</a>&lt;Row[K]&gt; | <span class="vael-tok-kw">undefined</span> }&gt;[],
  opts?: {
    <span class="vael-tok-cmt">/**
     * Split execution into statements of at most `chunk` rows inside one
     * transaction (DB-03). `execute()` is the only chunked path (no
     * `returning()`); a single statement is additionally capped by the
     * AST/parameter budgets, so very wide rows may execute in smaller
     * statements than `chunk`. Without `chunk`, an oversized insert
     * throws `INVALID_PARAM` with `reason: &quot;InsertArityLimit&quot;`.
     * @since 0.0.0-alpha.23
     */</span>
    <span class="vael-tok-kw">readonly</span> chunk?: <span class="vael-tok-kw">number</span>;
  },
): <a class="vael-type-link" href="#insertbuilder">InsertBuilder</a>&lt;DB, T, Row, ReturningRow&gt;;</code></pre>

Append one or more rows to insert. Keys set to `undefined` are omitted
so database `DEFAULT` values apply, while `null` explicitly binds SQL `NULL`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>rowOrRows</code></td><td><code class="vael-type-inline">| <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#partialtype" target="_blank" rel="noopener">Partial</a>&lt;{ [K in <span class="vael-tok-kw">keyof</span> Row]: Row[K] | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;Row[K]&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a> | <a class="vael-type-link" href="#dbtypedparam">DbTypedParam</a>&lt;Row[K]&gt; | <span class="vael-tok-kw">undefined</span> }&gt;
        | <span class="vael-tok-kw">readonly</span> <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#partialtype" target="_blank" rel="noopener">Partial</a>&lt;{ [K in <span class="vael-tok-kw">keyof</span> Row]: Row[K] | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;Row[K]&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a> | <a class="vael-type-link" href="#dbtypedparam">DbTypedParam</a>&lt;Row[K]&gt; | <span class="vael-tok-kw">undefined</span> }&gt;[]</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>opts</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">{
        <span class="vael-tok-cmt">/**
         * Split execution into statements of at most `chunk` rows inside one
         * transaction (DB-03). `execute()` is the only chunked path (no
         * `returning()`); a single statement is additionally capped by the
         * AST/parameter budgets, so very wide rows may execute in smaller
         * statements than `chunk`. Without `chunk`, an oversized insert
         * throws `INVALID_PARAM` with `reason: &quot;InsertArityLimit&quot;`.
         * @since 0.0.0-alpha.23
         */</span>
        <span class="vael-tok-kw">readonly</span> chunk?: <span class="vael-tok-kw">number</span>;
      }</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#insertbuilder">InsertBuilder</a>&lt;DB, T, Row, ReturningRow&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>DbError</code> — (<code>&quot;INVALID_PARAM&quot;</code> / <code>InsertArityMismatch</code>) when row objects are invalid or multi-row columns mismatch.</li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { openSqlite } from "vael:db";

await using db = await openSqlite(":memory:");
await db.insertInto("users").values({ name: "Ada", role: "admin" }).execute();
```

```ts
import { openSqlite } from "vael:db";

await using db = await openSqlite(":memory:");
await db.insertInto("users").values([{ name: "Ada" }, { name: "Grace" }]).execute();
```

#### InsertBuilder.upsert

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>upsert(
  conflictTarget: <span class="vael-tok-kw">readonly</span> (<span class="vael-tok-kw">keyof</span> Row &amp; <span class="vael-tok-kw">string</span>)[],
  updateColumns: <span class="vael-tok-kw">readonly</span> (<span class="vael-tok-kw">keyof</span> Row &amp; <span class="vael-tok-kw">string</span>)[],
): <a class="vael-type-link" href="#insertbuilder">InsertBuilder</a>&lt;DB, T, Row, ReturningRow&gt;;</code></pre>

Shorthand for `onConflict(conflictTarget, { action: "update", columns: updateColumns })`.

Supported on SQLite and PostgreSQL; rejects MySQL/MariaDB/MSSQL with
`DbError` (`DATABASE` / `Unsupported`) — use `onDuplicateKeyUpdate()` on MySQL/MariaDB.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>conflictTarget</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> (<span class="vael-tok-kw">keyof</span> Row &amp; <span class="vael-tok-kw">string</span>)[]</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>updateColumns</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> (<span class="vael-tok-kw">keyof</span> Row &amp; <span class="vael-tok-kw">string</span>)[]</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#insertbuilder">InsertBuilder</a>&lt;DB, T, Row, ReturningRow&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>DbError</code> — (<code>&quot;INVALID_PARAM&quot;</code>) on invalid identifier, expression, Proxy object, or option.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { openSqlite } from "vael:db";

await using db = await openSqlite(":memory:");
await db
  .insertInto("settings")
  .values({ key: "theme", value: "dark" })
  .upsert(["key"], ["value"])
  .execute();
```

#### InsertBuilder.onConflict

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>onConflict(
  conflictTarget: <span class="vael-tok-kw">readonly</span> (<span class="vael-tok-kw">keyof</span> Row &amp; <span class="vael-tok-kw">string</span>)[],
  config:
    | { <span class="vael-tok-kw">readonly</span> action: <span class="vael-tok-str">&quot;ignore&quot;</span> }
    | {
        <span class="vael-tok-kw">readonly</span> action: <span class="vael-tok-str">&quot;update&quot;</span>;
        <span class="vael-tok-kw">readonly</span> columns?: <span class="vael-tok-kw">readonly</span> (<span class="vael-tok-kw">keyof</span> Row &amp; <span class="vael-tok-kw">string</span>)[];
        <span class="vael-tok-kw">readonly</span> set?:
          | <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#partialtype" target="_blank" rel="noopener">Partial</a>&lt;{ [K in <span class="vael-tok-kw">keyof</span> Row]: Row[K] | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;Row[K]&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a> | <a class="vael-type-link" href="#dbtypedparam">DbTypedParam</a>&lt;Row[K]&gt; | <span class="vael-tok-kw">undefined</span> }&gt;
          | <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <a class="vael-type-link" href="#dbexpr">DbExpr</a> | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a> | <a class="vael-type-link" href="#dbparamvalue">DbParamValue</a>&gt;;
      },
): <a class="vael-type-link" href="#insertbuilder">InsertBuilder</a>&lt;DB, T, Row, ReturningRow&gt;;</code></pre>

Configure `ON CONFLICT (...) DO NOTHING` or `DO UPDATE SET ...`.

Supported on SQLite and PostgreSQL; rejects MySQL/MariaDB/MSSQL with
`DbError` (`DATABASE` / `Unsupported`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>conflictTarget</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> (<span class="vael-tok-kw">keyof</span> Row &amp; <span class="vael-tok-kw">string</span>)[]</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>config</code></td><td><code class="vael-type-inline">| { <span class="vael-tok-kw">readonly</span> action: <span class="vael-tok-str">&quot;ignore&quot;</span> }
        | {
            <span class="vael-tok-kw">readonly</span> action: <span class="vael-tok-str">&quot;update&quot;</span>;
            <span class="vael-tok-kw">readonly</span> columns?: <span class="vael-tok-kw">readonly</span> (<span class="vael-tok-kw">keyof</span> Row &amp; <span class="vael-tok-kw">string</span>)[];
            <span class="vael-tok-kw">readonly</span> set?:
              | <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#partialtype" target="_blank" rel="noopener">Partial</a>&lt;{ [K in <span class="vael-tok-kw">keyof</span> Row]: Row[K] | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;Row[K]&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a> | <a class="vael-type-link" href="#dbtypedparam">DbTypedParam</a>&lt;Row[K]&gt; | <span class="vael-tok-kw">undefined</span> }&gt;
              | <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <a class="vael-type-link" href="#dbexpr">DbExpr</a> | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a> | <a class="vael-type-link" href="#dbparamvalue">DbParamValue</a>&gt;;
          }</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#insertbuilder">InsertBuilder</a>&lt;DB, T, Row, ReturningRow&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>DbError</code> — (<code>&quot;INVALID_PARAM&quot;</code>) on invalid identifier, expression, Proxy object, or option.</li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { insertInto } from "vael:db";

const q = insertInto("tags")
  .values({ slug: "ts", label: "TypeScript" })
  .onConflict(["slug"], { action: "ignore" });
console.log(q.toSql("sqlite"));
```

```ts
import { insertInto, sql } from "vael:db";

const q = insertInto("counters")
  .values({ name: "views", count: 1 })
  .onConflict(["name"], {
    action: "update",
    set: { count: sql`counters.count + excluded.count` },
  });
console.log(q.toSql("postgres"));
```

#### InsertBuilder.insertIgnore

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>insertIgnore(): <a class="vael-type-link" href="#insertbuilder">InsertBuilder</a>&lt;DB, T, Row, ReturningRow&gt;;</code></pre>

Emit MySQL/MariaDB `INSERT IGNORE INTO ...`.
Rejects other dialects with `DbError` (`DATABASE` / `Unsupported`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#insertbuilder">InsertBuilder</a>&lt;DB, T, Row, ReturningRow&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { insertInto } from "vael:db";

const q = insertInto("tags").values({ slug: "sql" }).insertIgnore();
console.log(q.toSql("mysql"));
```

#### InsertBuilder.onDuplicateKeyUpdate

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>onDuplicateKeyUpdate(
  assignments:
    | <span class="vael-tok-kw">readonly</span> (<span class="vael-tok-kw">keyof</span> Row &amp; <span class="vael-tok-kw">string</span>)[]
    | <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#partialtype" target="_blank" rel="noopener">Partial</a>&lt;{ [K in <span class="vael-tok-kw">keyof</span> Row]: Row[K] | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;Row[K]&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a> | <a class="vael-type-link" href="#dbtypedparam">DbTypedParam</a>&lt;Row[K]&gt; | <span class="vael-tok-kw">undefined</span> }&gt;
    | <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <a class="vael-type-link" href="#dbexpr">DbExpr</a> | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a> | <a class="vael-type-link" href="#dbparamvalue">DbParamValue</a>&gt;,
): <a class="vael-type-link" href="#insertbuilder">InsertBuilder</a>&lt;DB, T, Row, ReturningRow&gt;;</code></pre>

Emit MySQL/MariaDB `ON DUPLICATE KEY UPDATE ...`.
Rejects other dialects with `DbError` (`DATABASE` / `Unsupported`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>assignments</code></td><td><code class="vael-type-inline">| <span class="vael-tok-kw">readonly</span> (<span class="vael-tok-kw">keyof</span> Row &amp; <span class="vael-tok-kw">string</span>)[]
        | <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#partialtype" target="_blank" rel="noopener">Partial</a>&lt;{ [K in <span class="vael-tok-kw">keyof</span> Row]: Row[K] | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;Row[K]&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a> | <a class="vael-type-link" href="#dbtypedparam">DbTypedParam</a>&lt;Row[K]&gt; | <span class="vael-tok-kw">undefined</span> }&gt;
        | <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <a class="vael-type-link" href="#dbexpr">DbExpr</a> | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a> | <a class="vael-type-link" href="#dbparamvalue">DbParamValue</a>&gt;</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#insertbuilder">InsertBuilder</a>&lt;DB, T, Row, ReturningRow&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>DbError</code> — (<code>&quot;INVALID_PARAM&quot;</code>) on invalid identifier, expression, Proxy object, or option.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { insertInto } from "vael:db";

const q = insertInto("settings")
  .values({ key: "theme", value: "light" })
  .onDuplicateKeyUpdate(["value"]);
console.log(q.toSql("mysql"));
```

#### InsertBuilder.returning

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>returning&lt;K <span class="vael-tok-kw">extends</span> <span class="vael-tok-kw">keyof</span> Row &amp; <span class="vael-tok-kw">string</span>&gt;(
  first: K,
  ...rest: <span class="vael-tok-kw">readonly</span> K[]
): <a class="vael-type-link" href="#insertbuilder">InsertBuilder</a>&lt;DB, T, Row, <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#picktype-keys" target="_blank" rel="noopener">Pick</a>&lt;Row, K&gt;&gt;;
returning&lt;K <span class="vael-tok-kw">extends</span> <span class="vael-tok-kw">keyof</span> Row &amp; <span class="vael-tok-kw">string</span>&gt;(
  columns: <span class="vael-tok-kw">readonly</span> [K, ...K[]],
): <a class="vael-type-link" href="#insertbuilder">InsertBuilder</a>&lt;DB, T, Row, <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#picktype-keys" target="_blank" rel="noopener">Pick</a>&lt;Row, K&gt;&gt;;
returning(
  first: (<span class="vael-tok-kw">keyof</span> Row &amp; <span class="vael-tok-kw">string</span>) | <a class="vael-type-link" href="#dbexpr">DbExpr</a> | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a>,
  ...rest: <span class="vael-tok-kw">readonly</span> ((<span class="vael-tok-kw">keyof</span> Row &amp; <span class="vael-tok-kw">string</span>) | <a class="vael-type-link" href="#dbexpr">DbExpr</a> | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a>)[]
): <a class="vael-type-link" href="#insertbuilder">InsertBuilder</a>&lt;DB, T, Row, <a class="vael-type-link" href="#dbrow">DbRow</a>&gt;;</code></pre>

Emit `RETURNING` (or MSSQL `OUTPUT INSERTED`) for one or more columns.
Note: MySQL does not support `INSERT ... RETURNING`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>returning(first, ...rest)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>first</code></td><td><code class="vael-type-inline">K</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>...rest</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> K[]</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#insertbuilder">InsertBuilder</a>&lt;DB, T, Row, <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#picktype-keys" target="_blank" rel="noopener">Pick</a>&lt;Row, K&gt;&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>returning(columns)</code></div><p>Emit <code>RETURNING</code> for a non-empty array of columns.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>columns</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> [K, ...K[]]</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#insertbuilder">InsertBuilder</a>&lt;DB, T, Row, <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#picktype-keys" target="_blank" rel="noopener">Pick</a>&lt;Row, K&gt;&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 3 — <code>returning(first, ...rest)</code></div><p>Emit <code>RETURNING</code> for columns, expressions, <code>DbColumnRef</code>s, or <code>SqlFragment</code>s.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>first</code></td><td><code class="vael-type-inline">(<span class="vael-tok-kw">keyof</span> Row &amp; <span class="vael-tok-kw">string</span>) | <a class="vael-type-link" href="#dbexpr">DbExpr</a> | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>...rest</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> ((<span class="vael-tok-kw">keyof</span> Row &amp; <span class="vael-tok-kw">string</span>) | <a class="vael-type-link" href="#dbexpr">DbExpr</a> | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a>)[]</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#insertbuilder">InsertBuilder</a>&lt;DB, T, Row, <a class="vael-type-link" href="#dbrow">DbRow</a>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>DbError</code> — (<code>&quot;INVALID_PARAM&quot;</code>) on invalid identifier, expression, Proxy object, or option.</li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { openSqlite } from "vael:db";

await using db = await openSqlite(":memory:");
const row = await db.insertInto("users").values({ name: "Ada" }).returning("id", "name").one();
console.log(row.id, row.name);
```

```ts
import { insertInto } from "vael:db";

const q = insertInto("users").values({ name: "Ada" }).returning(["id", "created_at"]);
console.log(q.toSql("postgres"));
```

```ts
import { col, insertInto } from "vael:db";

const q = insertInto("users").values({ name: "Ada" }).returning(col("id"));
console.log(q.toSql("sqlite"));
```

#### InsertBuilder.returningAll

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>returningAll(): <a class="vael-type-link" href="#insertbuilder">InsertBuilder</a>&lt;DB, T, Row, Row&gt;;</code></pre>

Emit `RETURNING *` (or MSSQL `OUTPUT INSERTED.*`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#insertbuilder">InsertBuilder</a>&lt;DB, T, Row, Row&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { openSqlite } from "vael:db";

await using db = await openSqlite(":memory:");
const inserted = await db.insertInto("users").values({ name: "Ada" }).returningAll().one();
console.log(inserted);
```

#### InsertBuilder.options

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>options(opts: <a class="vael-type-link" href="#dbqueryoptions">DbQueryOptions</a>): <a class="vael-type-link" href="#insertbuilder">InsertBuilder</a>&lt;DB, T, Row, ReturningRow&gt;;</code></pre>

Merge per-query execution options (`maxRows`, `maxBytes`, `timeoutMs`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>opts</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#dbqueryoptions">DbQueryOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#insertbuilder">InsertBuilder</a>&lt;DB, T, Row, ReturningRow&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>DbError</code> — (<code>&quot;INVALID_PARAM&quot;</code>) on invalid identifier, expression, Proxy object, or option.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { openSqlite } from "vael:db";

await using db = await openSqlite(":memory:");
const rows = await db
  .insertInto("items")
  .values([{ name: "a" }, { name: "b" }])
  .returningAll()
  .options({ maxRows: 100 })
  .all();
console.log(rows.length);
```

#### InsertBuilder.all

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>all(): [ReturningRow] <span class="vael-tok-kw">extends</span> [<span class="vael-tok-kw">never</span>] ? <span class="vael-tok-kw">never</span> : <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;ReturningRow[]&gt;;</code></pre>

Execute with `RETURNING` and return all inserted rows (`never` unless `.returning*()` was called).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">[ReturningRow] <span class="vael-tok-kw">extends</span> [<span class="vael-tok-kw">never</span>] ? <span class="vael-tok-kw">never</span> : <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;ReturningRow[]&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>DbError</code> — (<code>&quot;CLOSED&quot;</code>, <code>&quot;INVALID_PARAM&quot;</code>, <code>&quot;SQL&quot;</code>, <code>&quot;PARAMETER&quot;</code>, <code>&quot;DATABASE&quot;</code>) on closed handle, invalid SQL/params, limit exceeded, or database error.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { openSqlite } from "vael:db";

await using db = await openSqlite(":memory:");
const rows = await db
  .insertInto("users")
  .values([{ name: "Ada" }, { name: "Grace" }])
  .returning("id", "name")
  .all();
console.log(rows);
```

#### InsertBuilder.first

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>first(): [ReturningRow] <span class="vael-tok-kw">extends</span> [<span class="vael-tok-kw">never</span>] ? <span class="vael-tok-kw">never</span> : <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;ReturningRow | <span class="vael-tok-kw">null</span>&gt;;</code></pre>

Execute with `RETURNING` and return the first inserted row or `null` (`never` unless `.returning*()` was called).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">[ReturningRow] <span class="vael-tok-kw">extends</span> [<span class="vael-tok-kw">never</span>] ? <span class="vael-tok-kw">never</span> : <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;ReturningRow | <span class="vael-tok-kw">null</span>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>DbError</code> — (<code>&quot;CLOSED&quot;</code>, <code>&quot;INVALID_PARAM&quot;</code>, <code>&quot;SQL&quot;</code>, <code>&quot;PARAMETER&quot;</code>, <code>&quot;DATABASE&quot;</code>) on closed handle, invalid SQL/params, limit exceeded, or database error.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { openSqlite } from "vael:db";

await using db = await openSqlite(":memory:");
const first = await db.insertInto("users").values({ name: "Ada" }).returningAll().first();
console.log(first);
```

#### InsertBuilder.one

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>one(): [ReturningRow] <span class="vael-tok-kw">extends</span> [<span class="vael-tok-kw">never</span>] ? <span class="vael-tok-kw">never</span> : <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;ReturningRow&gt;;</code></pre>

Execute with `RETURNING` and expect one inserted row (`never` unless `.returning*()` was called).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">[ReturningRow] <span class="vael-tok-kw">extends</span> [<span class="vael-tok-kw">never</span>] ? <span class="vael-tok-kw">never</span> : <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;ReturningRow&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>DbError</code> — (<code>&quot;CARDINALITY&quot;</code> / <code>NoRows</code> or <code>TooManyRows</code>, <code>&quot;CLOSED&quot;</code>, <code>&quot;INVALID_PARAM&quot;</code>, <code>&quot;SQL&quot;</code>, <code>&quot;PARAMETER&quot;</code>, <code>&quot;DATABASE&quot;</code>) unless exactly 1 row matches or on query failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { openSqlite } from "vael:db";

await using db = await openSqlite(":memory:");
const user = await db.insertInto("users").values({ name: "Ada" }).returning("id").one();
console.log(user.id);
```

### UpdateBuilder

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> UpdateBuilder&lt;
    DB = <a class="vael-type-link" href="#dbschema">DbSchema</a>,
    T <span class="vael-tok-kw">extends</span> <span class="vael-tok-kw">string</span> = <span class="vael-tok-kw">string</span>,
    Row = DbRowFor&lt;DB, T&gt;,
    ReturningRow = <span class="vael-tok-kw">never</span>,
  &gt; <span class="vael-tok-kw">extends</span> <a class="vael-type-link" href="#anymutationbuilder">AnyMutationBuilder</a>&lt;ReturningRow&gt; {
  set(
      values: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#partialtype" target="_blank" rel="noopener">Partial</a>&lt;{ [K in <span class="vael-tok-kw">keyof</span> Row]: Row[K] | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;Row[K]&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a> | <a class="vael-type-link" href="#dbtypedparam">DbTypedParam</a>&lt;Row[K]&gt; | <span class="vael-tok-kw">undefined</span> }&gt;,
    ): <a class="vael-type-link" href="#updatebuilder">UpdateBuilder</a>&lt;DB, T, Row, ReturningRow&gt;;
  set&lt;K <span class="vael-tok-kw">extends</span> <span class="vael-tok-kw">keyof</span> Row &amp; <span class="vael-tok-kw">string</span>&gt;(
      column: K,
      value: Row[K] | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;Row[K]&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a> | <a class="vael-type-link" href="#dbtypedparam">DbTypedParam</a>&lt;Row[K]&gt; | <span class="vael-tok-kw">undefined</span>,
    ): <a class="vael-type-link" href="#updatebuilder">UpdateBuilder</a>&lt;DB, T, Row, ReturningRow&gt;;
  where&lt;K <span class="vael-tok-kw">extends</span> <span class="vael-tok-kw">keyof</span> Row &amp; <span class="vael-tok-kw">string</span>&gt;(
      column: K,
      value: Row[K] | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;Row[K]&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a> | <a class="vael-type-link" href="#dbtypedparam">DbTypedParam</a>,
    ): <a class="vael-type-link" href="#updatebuilder">UpdateBuilder</a>&lt;DB, T, Row, ReturningRow&gt;;
  where&lt;K <span class="vael-tok-kw">extends</span> <span class="vael-tok-kw">keyof</span> Row &amp; <span class="vael-tok-kw">string</span>&gt;(
      column: K,
      op: <a class="vael-type-link" href="#compareop">CompareOp</a>,
      value: Row[K] | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;Row[K]&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a> | <a class="vael-type-link" href="#dbtypedparam">DbTypedParam</a>,
    ): <a class="vael-type-link" href="#updatebuilder">UpdateBuilder</a>&lt;DB, T, Row, ReturningRow&gt;;
  where(criteria: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#partialtype" target="_blank" rel="noopener">Partial</a>&lt;{ [K in <span class="vael-tok-kw">keyof</span> Row]: Row[K] | <span class="vael-tok-kw">undefined</span> }&gt;): <a class="vael-type-link" href="#updatebuilder">UpdateBuilder</a>&lt;DB, T, Row, ReturningRow&gt;;
  where(fn: (eb: <a class="vael-type-link" href="#exprbuilder">ExprBuilder</a>&lt;Row&gt;) =&gt; <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt; | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a>): <a class="vael-type-link" href="#updatebuilder">UpdateBuilder</a>&lt;DB, T, Row, ReturningRow&gt;;
  where(predicate: <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt; | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a>): <a class="vael-type-link" href="#updatebuilder">UpdateBuilder</a>&lt;DB, T, Row, ReturningRow&gt;;
  where(
      lhs: <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;,
      opOrVal: <a class="vael-type-link" href="#compareop">CompareOp</a> | <a class="vael-type-link" href="#dbparamvalue">DbParamValue</a> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a>,
      maybeVal?: <a class="vael-type-link" href="#dbparamvalue">DbParamValue</a> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a>,
    ): <a class="vael-type-link" href="#updatebuilder">UpdateBuilder</a>&lt;DB, T, Row, ReturningRow&gt;;
  orWhere&lt;K <span class="vael-tok-kw">extends</span> <span class="vael-tok-kw">keyof</span> Row &amp; <span class="vael-tok-kw">string</span>&gt;(
      column: K,
      value: Row[K] | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;Row[K]&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a> | <a class="vael-type-link" href="#dbtypedparam">DbTypedParam</a>,
    ): <a class="vael-type-link" href="#updatebuilder">UpdateBuilder</a>&lt;DB, T, Row, ReturningRow&gt;;
  orWhere&lt;K <span class="vael-tok-kw">extends</span> <span class="vael-tok-kw">keyof</span> Row &amp; <span class="vael-tok-kw">string</span>&gt;(
      column: K,
      op: <a class="vael-type-link" href="#compareop">CompareOp</a>,
      value: Row[K] | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;Row[K]&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a> | <a class="vael-type-link" href="#dbtypedparam">DbTypedParam</a>,
    ): <a class="vael-type-link" href="#updatebuilder">UpdateBuilder</a>&lt;DB, T, Row, ReturningRow&gt;;
  orWhere(criteria: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#partialtype" target="_blank" rel="noopener">Partial</a>&lt;{ [K in <span class="vael-tok-kw">keyof</span> Row]: Row[K] | <span class="vael-tok-kw">undefined</span> }&gt;): <a class="vael-type-link" href="#updatebuilder">UpdateBuilder</a>&lt;DB, T, Row, ReturningRow&gt;;
  orWhere(fn: (eb: <a class="vael-type-link" href="#exprbuilder">ExprBuilder</a>&lt;Row&gt;) =&gt; <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt; | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a>): <a class="vael-type-link" href="#updatebuilder">UpdateBuilder</a>&lt;DB, T, Row, ReturningRow&gt;;
  orWhere(predicate: <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt; | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a>): <a class="vael-type-link" href="#updatebuilder">UpdateBuilder</a>&lt;DB, T, Row, ReturningRow&gt;;
  orWhere(
      lhs: <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;,
      opOrVal: <a class="vael-type-link" href="#compareop">CompareOp</a> | <a class="vael-type-link" href="#dbparamvalue">DbParamValue</a> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a>,
      maybeVal?: <a class="vael-type-link" href="#dbparamvalue">DbParamValue</a> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a>,
    ): <a class="vael-type-link" href="#updatebuilder">UpdateBuilder</a>&lt;DB, T, Row, ReturningRow&gt;;
  whereGroup(fn: (eb: <a class="vael-type-link" href="#exprbuilder">ExprBuilder</a>&lt;Row&gt;) =&gt; <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;): <a class="vael-type-link" href="#updatebuilder">UpdateBuilder</a>&lt;DB, T, Row, ReturningRow&gt;;
  orWhereGroup(fn: (eb: <a class="vael-type-link" href="#exprbuilder">ExprBuilder</a>&lt;Row&gt;) =&gt; <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;): <a class="vael-type-link" href="#updatebuilder">UpdateBuilder</a>&lt;DB, T, Row, ReturningRow&gt;;
  whereIn&lt;K <span class="vael-tok-kw">extends</span> <span class="vael-tok-kw">keyof</span> Row &amp; <span class="vael-tok-kw">string</span>&gt;(
      column: K,
      values: <span class="vael-tok-kw">readonly</span> (Row[K] | <a class="vael-type-link" href="#dbtypedparam">DbTypedParam</a>)[] | <a class="vael-type-link" href="#anyselectbuilder">AnySelectBuilder</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;,
    ): <a class="vael-type-link" href="#updatebuilder">UpdateBuilder</a>&lt;DB, T, Row, ReturningRow&gt;;
  whereIn(
      column: <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;,
      values: <span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#dbparamvalue">DbParamValue</a>[] | <a class="vael-type-link" href="#anyselectbuilder">AnySelectBuilder</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;,
    ): <a class="vael-type-link" href="#updatebuilder">UpdateBuilder</a>&lt;DB, T, Row, ReturningRow&gt;;
  whereNotIn&lt;K <span class="vael-tok-kw">extends</span> <span class="vael-tok-kw">keyof</span> Row &amp; <span class="vael-tok-kw">string</span>&gt;(
      column: K,
      values: <span class="vael-tok-kw">readonly</span> (Row[K] | <a class="vael-type-link" href="#dbtypedparam">DbTypedParam</a>)[] | <a class="vael-type-link" href="#anyselectbuilder">AnySelectBuilder</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;,
    ): <a class="vael-type-link" href="#updatebuilder">UpdateBuilder</a>&lt;DB, T, Row, ReturningRow&gt;;
  whereNotIn(
      column: <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;,
      values: <span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#dbparamvalue">DbParamValue</a>[] | <a class="vael-type-link" href="#anyselectbuilder">AnySelectBuilder</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;,
    ): <a class="vael-type-link" href="#updatebuilder">UpdateBuilder</a>&lt;DB, T, Row, ReturningRow&gt;;
  whereNull(column: (<span class="vael-tok-kw">keyof</span> Row &amp; <span class="vael-tok-kw">string</span>) | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;): <a class="vael-type-link" href="#updatebuilder">UpdateBuilder</a>&lt;DB, T, Row, ReturningRow&gt;;
  whereNotNull(column: (<span class="vael-tok-kw">keyof</span> Row &amp; <span class="vael-tok-kw">string</span>) | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;): <a class="vael-type-link" href="#updatebuilder">UpdateBuilder</a>&lt;DB, T, Row, ReturningRow&gt;;
  whereBetween&lt;K <span class="vael-tok-kw">extends</span> <span class="vael-tok-kw">keyof</span> Row &amp; <span class="vael-tok-kw">string</span>&gt;(
      column: K,
      low: Row[K] | <a class="vael-type-link" href="#dbtypedparam">DbTypedParam</a>,
      high: Row[K] | <a class="vael-type-link" href="#dbtypedparam">DbTypedParam</a>,
    ): <a class="vael-type-link" href="#updatebuilder">UpdateBuilder</a>&lt;DB, T, Row, ReturningRow&gt;;
  whereBetween(
      column: <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;,
      low: <a class="vael-type-link" href="#dbparamvalue">DbParamValue</a> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;,
      high: <a class="vael-type-link" href="#dbparamvalue">DbParamValue</a> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;,
    ): <a class="vael-type-link" href="#updatebuilder">UpdateBuilder</a>&lt;DB, T, Row, ReturningRow&gt;;
  whereLike&lt;K <span class="vael-tok-kw">extends</span> <span class="vael-tok-kw">keyof</span> Row &amp; <span class="vael-tok-kw">string</span>&gt;(column: K, pattern: <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#updatebuilder">UpdateBuilder</a>&lt;DB, T, Row, ReturningRow&gt;;
  whereLike(column: <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;, pattern: <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#updatebuilder">UpdateBuilder</a>&lt;DB, T, Row, ReturningRow&gt;;
  whereILike&lt;K <span class="vael-tok-kw">extends</span> <span class="vael-tok-kw">keyof</span> Row &amp; <span class="vael-tok-kw">string</span>&gt;(column: K, pattern: <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#updatebuilder">UpdateBuilder</a>&lt;DB, T, Row, ReturningRow&gt;;
  whereILike(column: <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;, pattern: <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#updatebuilder">UpdateBuilder</a>&lt;DB, T, Row, ReturningRow&gt;;
  when(
      condition: <span class="vael-tok-kw">unknown</span>,
      apply: (q: <a class="vael-type-link" href="#updatebuilder">UpdateBuilder</a>&lt;DB, T, Row, ReturningRow&gt;) =&gt; <a class="vael-type-link" href="#updatebuilder">UpdateBuilder</a>&lt;DB, T, Row, ReturningRow&gt;,
    ): <a class="vael-type-link" href="#updatebuilder">UpdateBuilder</a>&lt;DB, T, Row, ReturningRow&gt;;
  unfiltered(): <a class="vael-type-link" href="#updatebuilder">UpdateBuilder</a>&lt;DB, T, Row, ReturningRow&gt;;
  returning&lt;K <span class="vael-tok-kw">extends</span> <span class="vael-tok-kw">keyof</span> Row &amp; <span class="vael-tok-kw">string</span>&gt;(
      first: K,
      ...rest: <span class="vael-tok-kw">readonly</span> K[]
    ): <a class="vael-type-link" href="#updatebuilder">UpdateBuilder</a>&lt;DB, T, Row, <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#picktype-keys" target="_blank" rel="noopener">Pick</a>&lt;Row, K&gt;&gt;;
  returning&lt;K <span class="vael-tok-kw">extends</span> <span class="vael-tok-kw">keyof</span> Row &amp; <span class="vael-tok-kw">string</span>&gt;(
      columns: <span class="vael-tok-kw">readonly</span> [K, ...K[]],
    ): <a class="vael-type-link" href="#updatebuilder">UpdateBuilder</a>&lt;DB, T, Row, <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#picktype-keys" target="_blank" rel="noopener">Pick</a>&lt;Row, K&gt;&gt;;
  returning(
      first: (<span class="vael-tok-kw">keyof</span> Row &amp; <span class="vael-tok-kw">string</span>) | <a class="vael-type-link" href="#dbexpr">DbExpr</a> | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a>,
      ...rest: <span class="vael-tok-kw">readonly</span> ((<span class="vael-tok-kw">keyof</span> Row &amp; <span class="vael-tok-kw">string</span>) | <a class="vael-type-link" href="#dbexpr">DbExpr</a> | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a>)[]
    ): <a class="vael-type-link" href="#updatebuilder">UpdateBuilder</a>&lt;DB, T, Row, <a class="vael-type-link" href="#dbrow">DbRow</a>&gt;;
  returningAll(): <a class="vael-type-link" href="#updatebuilder">UpdateBuilder</a>&lt;DB, T, Row, Row&gt;;
  options(opts: <a class="vael-type-link" href="#dbqueryoptions">DbQueryOptions</a>): <a class="vael-type-link" href="#updatebuilder">UpdateBuilder</a>&lt;DB, T, Row, ReturningRow&gt;;
  all(): [ReturningRow] <span class="vael-tok-kw">extends</span> [<span class="vael-tok-kw">never</span>] ? <span class="vael-tok-kw">never</span> : <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;ReturningRow[]&gt;;
  first(): [ReturningRow] <span class="vael-tok-kw">extends</span> [<span class="vael-tok-kw">never</span>] ? <span class="vael-tok-kw">never</span> : <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;ReturningRow | <span class="vael-tok-kw">null</span>&gt;;
  one(): [ReturningRow] <span class="vael-tok-kw">extends</span> [<span class="vael-tok-kw">never</span>] ? <span class="vael-tok-kw">never</span> : <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;ReturningRow&gt;;
}</code></pre>

Immutable fluent `UPDATE` query builder (requires `.where(...)` or `.unfiltered()`
to prevent accidental full-table updates).

<div class="vael-api-sublabel">Methods</div>

#### UpdateBuilder.set

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>set(
  values: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#partialtype" target="_blank" rel="noopener">Partial</a>&lt;{ [K in <span class="vael-tok-kw">keyof</span> Row]: Row[K] | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;Row[K]&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a> | <a class="vael-type-link" href="#dbtypedparam">DbTypedParam</a>&lt;Row[K]&gt; | <span class="vael-tok-kw">undefined</span> }&gt;,
): <a class="vael-type-link" href="#updatebuilder">UpdateBuilder</a>&lt;DB, T, Row, ReturningRow&gt;;
set&lt;K <span class="vael-tok-kw">extends</span> <span class="vael-tok-kw">keyof</span> Row &amp; <span class="vael-tok-kw">string</span>&gt;(
  column: K,
  value: Row[K] | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;Row[K]&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a> | <a class="vael-type-link" href="#dbtypedparam">DbTypedParam</a>&lt;Row[K]&gt; | <span class="vael-tok-kw">undefined</span>,
): <a class="vael-type-link" href="#updatebuilder">UpdateBuilder</a>&lt;DB, T, Row, ReturningRow&gt;;</code></pre>

Assign multiple columns (`undefined` keys are skipped for PATCH semantics;
`null` explicitly sets SQL `NULL`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>set(values)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>values</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#partialtype" target="_blank" rel="noopener">Partial</a>&lt;{ [K in <span class="vael-tok-kw">keyof</span> Row]: Row[K] | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;Row[K]&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a> | <a class="vael-type-link" href="#dbtypedparam">DbTypedParam</a>&lt;Row[K]&gt; | <span class="vael-tok-kw">undefined</span> }&gt;</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#updatebuilder">UpdateBuilder</a>&lt;DB, T, Row, ReturningRow&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>set(column, value)</code></div><p>Assign a single column (<code>undefined</code> is a no-op; <code>null</code> sets SQL <code>NULL</code>).</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>column</code></td><td><code class="vael-type-inline">K</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>value</code></td><td><code class="vael-type-inline">Row[K] | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;Row[K]&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a> | <a class="vael-type-link" href="#dbtypedparam">DbTypedParam</a>&lt;Row[K]&gt; | <span class="vael-tok-kw">undefined</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#updatebuilder">UpdateBuilder</a>&lt;DB, T, Row, ReturningRow&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>DbError</code> — (<code>&quot;INVALID_PARAM&quot;</code>) on invalid identifier, expression, Proxy object, or option.</li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { openSqlite } from "vael:db";

await using db = await openSqlite(":memory:");
await db.update("users").set({ name: "Ada Lovelace", bio: null }).where("id", 1).execute();
```

```ts
import { openSqlite } from "vael:db";

await using db = await openSqlite(":memory:");
await db.update("users").set("active", false).where("id", 1).execute();
```

#### UpdateBuilder.where

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>where&lt;K <span class="vael-tok-kw">extends</span> <span class="vael-tok-kw">keyof</span> Row &amp; <span class="vael-tok-kw">string</span>&gt;(
  column: K,
  value: Row[K] | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;Row[K]&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a> | <a class="vael-type-link" href="#dbtypedparam">DbTypedParam</a>,
): <a class="vael-type-link" href="#updatebuilder">UpdateBuilder</a>&lt;DB, T, Row, ReturningRow&gt;;
where&lt;K <span class="vael-tok-kw">extends</span> <span class="vael-tok-kw">keyof</span> Row &amp; <span class="vael-tok-kw">string</span>&gt;(
  column: K,
  op: <a class="vael-type-link" href="#compareop">CompareOp</a>,
  value: Row[K] | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;Row[K]&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a> | <a class="vael-type-link" href="#dbtypedparam">DbTypedParam</a>,
): <a class="vael-type-link" href="#updatebuilder">UpdateBuilder</a>&lt;DB, T, Row, ReturningRow&gt;;
where(criteria: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#partialtype" target="_blank" rel="noopener">Partial</a>&lt;{ [K in <span class="vael-tok-kw">keyof</span> Row]: Row[K] | <span class="vael-tok-kw">undefined</span> }&gt;): <a class="vael-type-link" href="#updatebuilder">UpdateBuilder</a>&lt;DB, T, Row, ReturningRow&gt;;
where(fn: (eb: <a class="vael-type-link" href="#exprbuilder">ExprBuilder</a>&lt;Row&gt;) =&gt; <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt; | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a>): <a class="vael-type-link" href="#updatebuilder">UpdateBuilder</a>&lt;DB, T, Row, ReturningRow&gt;;
where(predicate: <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt; | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a>): <a class="vael-type-link" href="#updatebuilder">UpdateBuilder</a>&lt;DB, T, Row, ReturningRow&gt;;
where(
  lhs: <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;,
  opOrVal: <a class="vael-type-link" href="#compareop">CompareOp</a> | <a class="vael-type-link" href="#dbparamvalue">DbParamValue</a> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a>,
  maybeVal?: <a class="vael-type-link" href="#dbparamvalue">DbParamValue</a> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a>,
): <a class="vael-type-link" href="#updatebuilder">UpdateBuilder</a>&lt;DB, T, Row, ReturningRow&gt;;</code></pre>

Add an `AND` equality condition (`column = value`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>where(column, value)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>column</code></td><td><code class="vael-type-inline">K</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>value</code></td><td><code class="vael-type-inline">Row[K] | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;Row[K]&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a> | <a class="vael-type-link" href="#dbtypedparam">DbTypedParam</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#updatebuilder">UpdateBuilder</a>&lt;DB, T, Row, ReturningRow&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>where(column, op, value)</code></div><p>Add an <code>AND</code> comparison condition (<code>column op value</code>).</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>column</code></td><td><code class="vael-type-inline">K</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>op</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#compareop">CompareOp</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>value</code></td><td><code class="vael-type-inline">Row[K] | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;Row[K]&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a> | <a class="vael-type-link" href="#dbtypedparam">DbTypedParam</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#updatebuilder">UpdateBuilder</a>&lt;DB, T, Row, ReturningRow&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 3 — <code>where(criteria)</code></div><p>Add <code>AND</code> equality conditions for all non-<code>undefined</code> keys in <code>criteria</code>.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>criteria</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#partialtype" target="_blank" rel="noopener">Partial</a>&lt;{ [K in <span class="vael-tok-kw">keyof</span> Row]: Row[K] | <span class="vael-tok-kw">undefined</span> }&gt;</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#updatebuilder">UpdateBuilder</a>&lt;DB, T, Row, ReturningRow&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 4 — <code>where(fn)</code></div><p>Add an <code>AND</code> predicate built via <code>ExprBuilder</code>.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>fn</code></td><td><code class="vael-type-inline">(eb: <a class="vael-type-link" href="#exprbuilder">ExprBuilder</a>&lt;Row&gt;) =&gt; <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt; | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#updatebuilder">UpdateBuilder</a>&lt;DB, T, Row, ReturningRow&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 5 — <code>where(predicate)</code></div><p>Add an <code>AND</code> predicate expression or <code>SqlFragment</code>.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>predicate</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt; | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#updatebuilder">UpdateBuilder</a>&lt;DB, T, Row, ReturningRow&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 6 — <code>where(lhs, opOrVal, maybeVal?)</code></div><p>Add an <code>AND</code> comparison on a <code>DbColumnRef</code> or <code>DbExpr</code>.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>lhs</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>opOrVal</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#compareop">CompareOp</a> | <a class="vael-type-link" href="#dbparamvalue">DbParamValue</a> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>maybeVal</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#dbparamvalue">DbParamValue</a> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#updatebuilder">UpdateBuilder</a>&lt;DB, T, Row, ReturningRow&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>DbError</code> — (<code>&quot;INVALID_PARAM&quot;</code>) on invalid identifier, expression, Proxy object, or option.</li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { update } from "vael:db";

const q = update("users").set("active", false).where("role", "guest").where("age", "<", 18);
console.log(q.toSql("sqlite"));
```

```ts
import { update } from "vael:db";

const q = update("users").set("verified", true).where({ id: 7, active: true });
console.log(q.toSql("sqlite"));
```

```ts
import { col, update } from "vael:db";

const q = update("users")
  .set("archived", true)
  .where((eb) => eb.isNull("deleted_at"))
  .where(col("users", "id"), "=", 7);
console.log(q.toSql("sqlite"));
```

#### UpdateBuilder.orWhere

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>orWhere&lt;K <span class="vael-tok-kw">extends</span> <span class="vael-tok-kw">keyof</span> Row &amp; <span class="vael-tok-kw">string</span>&gt;(
  column: K,
  value: Row[K] | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;Row[K]&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a> | <a class="vael-type-link" href="#dbtypedparam">DbTypedParam</a>,
): <a class="vael-type-link" href="#updatebuilder">UpdateBuilder</a>&lt;DB, T, Row, ReturningRow&gt;;
orWhere&lt;K <span class="vael-tok-kw">extends</span> <span class="vael-tok-kw">keyof</span> Row &amp; <span class="vael-tok-kw">string</span>&gt;(
  column: K,
  op: <a class="vael-type-link" href="#compareop">CompareOp</a>,
  value: Row[K] | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;Row[K]&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a> | <a class="vael-type-link" href="#dbtypedparam">DbTypedParam</a>,
): <a class="vael-type-link" href="#updatebuilder">UpdateBuilder</a>&lt;DB, T, Row, ReturningRow&gt;;
orWhere(criteria: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#partialtype" target="_blank" rel="noopener">Partial</a>&lt;{ [K in <span class="vael-tok-kw">keyof</span> Row]: Row[K] | <span class="vael-tok-kw">undefined</span> }&gt;): <a class="vael-type-link" href="#updatebuilder">UpdateBuilder</a>&lt;DB, T, Row, ReturningRow&gt;;
orWhere(fn: (eb: <a class="vael-type-link" href="#exprbuilder">ExprBuilder</a>&lt;Row&gt;) =&gt; <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt; | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a>): <a class="vael-type-link" href="#updatebuilder">UpdateBuilder</a>&lt;DB, T, Row, ReturningRow&gt;;
orWhere(predicate: <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt; | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a>): <a class="vael-type-link" href="#updatebuilder">UpdateBuilder</a>&lt;DB, T, Row, ReturningRow&gt;;
orWhere(
  lhs: <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;,
  opOrVal: <a class="vael-type-link" href="#compareop">CompareOp</a> | <a class="vael-type-link" href="#dbparamvalue">DbParamValue</a> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a>,
  maybeVal?: <a class="vael-type-link" href="#dbparamvalue">DbParamValue</a> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a>,
): <a class="vael-type-link" href="#updatebuilder">UpdateBuilder</a>&lt;DB, T, Row, ReturningRow&gt;;</code></pre>

Add an `OR` equality condition (`column = value`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>orWhere(column, value)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>column</code></td><td><code class="vael-type-inline">K</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>value</code></td><td><code class="vael-type-inline">Row[K] | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;Row[K]&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a> | <a class="vael-type-link" href="#dbtypedparam">DbTypedParam</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#updatebuilder">UpdateBuilder</a>&lt;DB, T, Row, ReturningRow&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>orWhere(column, op, value)</code></div><p>Add an <code>OR</code> comparison condition (<code>column op value</code>).</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>column</code></td><td><code class="vael-type-inline">K</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>op</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#compareop">CompareOp</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>value</code></td><td><code class="vael-type-inline">Row[K] | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;Row[K]&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a> | <a class="vael-type-link" href="#dbtypedparam">DbTypedParam</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#updatebuilder">UpdateBuilder</a>&lt;DB, T, Row, ReturningRow&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 3 — <code>orWhere(criteria)</code></div><p>Add <code>OR</code> equality conditions for all non-<code>undefined</code> keys in <code>criteria</code>.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>criteria</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#partialtype" target="_blank" rel="noopener">Partial</a>&lt;{ [K in <span class="vael-tok-kw">keyof</span> Row]: Row[K] | <span class="vael-tok-kw">undefined</span> }&gt;</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#updatebuilder">UpdateBuilder</a>&lt;DB, T, Row, ReturningRow&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 4 — <code>orWhere(fn)</code></div><p>Add an <code>OR</code> predicate built via <code>ExprBuilder</code>.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>fn</code></td><td><code class="vael-type-inline">(eb: <a class="vael-type-link" href="#exprbuilder">ExprBuilder</a>&lt;Row&gt;) =&gt; <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt; | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#updatebuilder">UpdateBuilder</a>&lt;DB, T, Row, ReturningRow&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 5 — <code>orWhere(predicate)</code></div><p>Add an <code>OR</code> predicate expression or <code>SqlFragment</code>.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>predicate</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt; | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#updatebuilder">UpdateBuilder</a>&lt;DB, T, Row, ReturningRow&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 6 — <code>orWhere(lhs, opOrVal, maybeVal?)</code></div><p>Add an <code>OR</code> comparison on a <code>DbColumnRef</code> or <code>DbExpr</code>.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>lhs</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>opOrVal</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#compareop">CompareOp</a> | <a class="vael-type-link" href="#dbparamvalue">DbParamValue</a> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>maybeVal</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#dbparamvalue">DbParamValue</a> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#updatebuilder">UpdateBuilder</a>&lt;DB, T, Row, ReturningRow&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>DbError</code> — (<code>&quot;INVALID_PARAM&quot;</code>) on invalid identifier, expression, Proxy object, or option.</li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { update } from "vael:db";

const q = update("users").set("active", false).where("role", "guest").orWhere("role", "temp");
console.log(q.toSql("sqlite"));
```

```ts
import { update } from "vael:db";

const q = update("users").set("flagged", true).where("warnings", ">=", 3).orWhere((eb) => eb.eq("banned", true));
console.log(q.toSql("sqlite"));
```

#### UpdateBuilder.whereGroup

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.23</span></div>
<pre class="vael-sig"><code>whereGroup(fn: (eb: <a class="vael-type-link" href="#exprbuilder">ExprBuilder</a>&lt;Row&gt;) =&gt; <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;): <a class="vael-type-link" href="#updatebuilder">UpdateBuilder</a>&lt;DB, T, Row, ReturningRow&gt;;</code></pre>

Add one parenthesized `AND (group)` condition built via `ExprBuilder` (DB-18).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>fn</code></td><td><code class="vael-type-inline">(eb: <a class="vael-type-link" href="#exprbuilder">ExprBuilder</a>&lt;Row&gt;) =&gt; <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#updatebuilder">UpdateBuilder</a>&lt;DB, T, Row, ReturningRow&gt;</code></div></div>

#### UpdateBuilder.orWhereGroup

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.23</span></div>
<pre class="vael-sig"><code>orWhereGroup(fn: (eb: <a class="vael-type-link" href="#exprbuilder">ExprBuilder</a>&lt;Row&gt;) =&gt; <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;): <a class="vael-type-link" href="#updatebuilder">UpdateBuilder</a>&lt;DB, T, Row, ReturningRow&gt;;</code></pre>

Add one parenthesized `OR (group)` condition built via `ExprBuilder` (DB-18).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>fn</code></td><td><code class="vael-type-inline">(eb: <a class="vael-type-link" href="#exprbuilder">ExprBuilder</a>&lt;Row&gt;) =&gt; <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#updatebuilder">UpdateBuilder</a>&lt;DB, T, Row, ReturningRow&gt;</code></div></div>

#### UpdateBuilder.whereIn

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>whereIn&lt;K <span class="vael-tok-kw">extends</span> <span class="vael-tok-kw">keyof</span> Row &amp; <span class="vael-tok-kw">string</span>&gt;(
  column: K,
  values: <span class="vael-tok-kw">readonly</span> (Row[K] | <a class="vael-type-link" href="#dbtypedparam">DbTypedParam</a>)[] | <a class="vael-type-link" href="#anyselectbuilder">AnySelectBuilder</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;,
): <a class="vael-type-link" href="#updatebuilder">UpdateBuilder</a>&lt;DB, T, Row, ReturningRow&gt;;
whereIn(
  column: <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;,
  values: <span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#dbparamvalue">DbParamValue</a>[] | <a class="vael-type-link" href="#anyselectbuilder">AnySelectBuilder</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;,
): <a class="vael-type-link" href="#updatebuilder">UpdateBuilder</a>&lt;DB, T, Row, ReturningRow&gt;;</code></pre>

Add `AND column IN (...)`.

Add `AND lhs IN (...)`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>column</code></td><td><code class="vael-type-inline">K | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>values</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> (Row[K] | <a class="vael-type-link" href="#dbtypedparam">DbTypedParam</a>)[] | <a class="vael-type-link" href="#anyselectbuilder">AnySelectBuilder</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#dbparamvalue">DbParamValue</a>[] | <a class="vael-type-link" href="#anyselectbuilder">AnySelectBuilder</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#updatebuilder">UpdateBuilder</a>&lt;DB, T, Row, ReturningRow&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>DbError</code> — (<code>&quot;INVALID_PARAM&quot;</code>) on invalid identifier, expression, Proxy object, or option.</li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { update } from "vael:db";

const q = update("users").set("active", false).whereIn("id", [1, 2, 3]);
console.log(q.toSql("sqlite"));
```

```ts
import { col, select, update } from "vael:db";

const stale = select("sessions").select("user_id").where("expired", true);
const q = update("users").set("online", false).whereIn(col("id"), stale);
console.log(q.toSql("sqlite"));
```

#### UpdateBuilder.whereNotIn

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>whereNotIn&lt;K <span class="vael-tok-kw">extends</span> <span class="vael-tok-kw">keyof</span> Row &amp; <span class="vael-tok-kw">string</span>&gt;(
  column: K,
  values: <span class="vael-tok-kw">readonly</span> (Row[K] | <a class="vael-type-link" href="#dbtypedparam">DbTypedParam</a>)[] | <a class="vael-type-link" href="#anyselectbuilder">AnySelectBuilder</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;,
): <a class="vael-type-link" href="#updatebuilder">UpdateBuilder</a>&lt;DB, T, Row, ReturningRow&gt;;
whereNotIn(
  column: <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;,
  values: <span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#dbparamvalue">DbParamValue</a>[] | <a class="vael-type-link" href="#anyselectbuilder">AnySelectBuilder</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;,
): <a class="vael-type-link" href="#updatebuilder">UpdateBuilder</a>&lt;DB, T, Row, ReturningRow&gt;;</code></pre>

Add `AND column NOT IN (...)`.

Add `AND lhs NOT IN (...)`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>column</code></td><td><code class="vael-type-inline">K | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>values</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> (Row[K] | <a class="vael-type-link" href="#dbtypedparam">DbTypedParam</a>)[] | <a class="vael-type-link" href="#anyselectbuilder">AnySelectBuilder</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#dbparamvalue">DbParamValue</a>[] | <a class="vael-type-link" href="#anyselectbuilder">AnySelectBuilder</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#updatebuilder">UpdateBuilder</a>&lt;DB, T, Row, ReturningRow&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>DbError</code> — (<code>&quot;INVALID_PARAM&quot;</code>) on invalid identifier, expression, Proxy object, or option.</li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { update } from "vael:db";

const q = update("users").set("tier", "free").whereNotIn("role", ["admin", "staff"]);
console.log(q.toSql("sqlite"));
```

```ts
import { col, select, update } from "vael:db";

const keep = select("vip_users").select("user_id");
const q = update("users").set("archived", true).whereNotIn(col("id"), keep);
console.log(q.toSql("sqlite"));
```

#### UpdateBuilder.whereNull

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>whereNull(column: (<span class="vael-tok-kw">keyof</span> Row &amp; <span class="vael-tok-kw">string</span>) | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;): <a class="vael-type-link" href="#updatebuilder">UpdateBuilder</a>&lt;DB, T, Row, ReturningRow&gt;;</code></pre>

Add `AND column IS NULL`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>column</code></td><td><code class="vael-type-inline">(<span class="vael-tok-kw">keyof</span> Row &amp; <span class="vael-tok-kw">string</span>) | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#updatebuilder">UpdateBuilder</a>&lt;DB, T, Row, ReturningRow&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>DbError</code> — (<code>&quot;INVALID_PARAM&quot;</code>) on invalid identifier, expression, Proxy object, or option.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { update } from "vael:db";

const q = update("users").set("role", "member").whereNull("role");
console.log(q.toSql("sqlite"));
```

#### UpdateBuilder.whereNotNull

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>whereNotNull(column: (<span class="vael-tok-kw">keyof</span> Row &amp; <span class="vael-tok-kw">string</span>) | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;): <a class="vael-type-link" href="#updatebuilder">UpdateBuilder</a>&lt;DB, T, Row, ReturningRow&gt;;</code></pre>

Add `AND column IS NOT NULL`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>column</code></td><td><code class="vael-type-inline">(<span class="vael-tok-kw">keyof</span> Row &amp; <span class="vael-tok-kw">string</span>) | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#updatebuilder">UpdateBuilder</a>&lt;DB, T, Row, ReturningRow&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>DbError</code> — (<code>&quot;INVALID_PARAM&quot;</code>) on invalid identifier, expression, Proxy object, or option.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { update } from "vael:db";

const q = update("users").set("active", false).whereNotNull("deleted_at");
console.log(q.toSql("sqlite"));
```

#### UpdateBuilder.whereBetween

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>whereBetween&lt;K <span class="vael-tok-kw">extends</span> <span class="vael-tok-kw">keyof</span> Row &amp; <span class="vael-tok-kw">string</span>&gt;(
  column: K,
  low: Row[K] | <a class="vael-type-link" href="#dbtypedparam">DbTypedParam</a>,
  high: Row[K] | <a class="vael-type-link" href="#dbtypedparam">DbTypedParam</a>,
): <a class="vael-type-link" href="#updatebuilder">UpdateBuilder</a>&lt;DB, T, Row, ReturningRow&gt;;
whereBetween(
  column: <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;,
  low: <a class="vael-type-link" href="#dbparamvalue">DbParamValue</a> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;,
  high: <a class="vael-type-link" href="#dbparamvalue">DbParamValue</a> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;,
): <a class="vael-type-link" href="#updatebuilder">UpdateBuilder</a>&lt;DB, T, Row, ReturningRow&gt;;</code></pre>

Add `AND column BETWEEN low AND high`.

Add `AND lhs BETWEEN low AND high`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>column</code></td><td><code class="vael-type-inline">K | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>low</code></td><td><code class="vael-type-inline">Row[K] | <a class="vael-type-link" href="#dbtypedparam">DbTypedParam</a> | <a class="vael-type-link" href="#dbparamvalue">DbParamValue</a> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>high</code></td><td><code class="vael-type-inline">Row[K] | <a class="vael-type-link" href="#dbtypedparam">DbTypedParam</a> | <a class="vael-type-link" href="#dbparamvalue">DbParamValue</a> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#updatebuilder">UpdateBuilder</a>&lt;DB, T, Row, ReturningRow&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>DbError</code> — (<code>&quot;INVALID_PARAM&quot;</code>) on invalid identifier, expression, Proxy object, or option.</li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { update } from "vael:db";

const q = update("orders").set("status", "review").whereBetween("total", 1000, 5000);
console.log(q.toSql("sqlite"));
```

```ts
import { col, update } from "vael:db";

const q = update("orders").set("flagged", true).whereBetween(col("risk"), 70, 100);
console.log(q.toSql("sqlite"));
```

#### UpdateBuilder.whereLike

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>whereLike&lt;K <span class="vael-tok-kw">extends</span> <span class="vael-tok-kw">keyof</span> Row &amp; <span class="vael-tok-kw">string</span>&gt;(column: K, pattern: <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#updatebuilder">UpdateBuilder</a>&lt;DB, T, Row, ReturningRow&gt;;
whereLike(column: <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;, pattern: <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#updatebuilder">UpdateBuilder</a>&lt;DB, T, Row, ReturningRow&gt;;</code></pre>

Add `AND column LIKE pattern`.

Add `AND lhs LIKE pattern`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>column</code></td><td><code class="vael-type-inline">K | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>pattern</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#updatebuilder">UpdateBuilder</a>&lt;DB, T, Row, ReturningRow&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>DbError</code> — (<code>&quot;INVALID_PARAM&quot;</code>) on invalid identifier, expression, Proxy object, or option.</li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { update } from "vael:db";

const q = update("users").set("verified", false).whereLike("email", "%@temp.invalid");
console.log(q.toSql("sqlite"));
```

```ts
import { col, update } from "vael:db";

const q = update("users").set("group_name", "legacy").whereLike(col("username"), "old_%");
console.log(q.toSql("sqlite"));
```

#### UpdateBuilder.whereILike

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>whereILike&lt;K <span class="vael-tok-kw">extends</span> <span class="vael-tok-kw">keyof</span> Row &amp; <span class="vael-tok-kw">string</span>&gt;(column: K, pattern: <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#updatebuilder">UpdateBuilder</a>&lt;DB, T, Row, ReturningRow&gt;;
whereILike(column: <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;, pattern: <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#updatebuilder">UpdateBuilder</a>&lt;DB, T, Row, ReturningRow&gt;;</code></pre>

Add dialect-portable case-insensitive `AND column ILIKE pattern`.

Add dialect-portable case-insensitive `AND lhs ILIKE pattern`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>column</code></td><td><code class="vael-type-inline">K | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>pattern</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#updatebuilder">UpdateBuilder</a>&lt;DB, T, Row, ReturningRow&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>DbError</code> — (<code>&quot;INVALID_PARAM&quot;</code>) on invalid identifier, expression, Proxy object, or option.</li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { update } from "vael:db";

const q = update("users").set("blocked", true).whereILike("email", "%@spam.test");
console.log(q.toSql("postgres"));
```

```ts
import { col, update } from "vael:db";

const q = update("users").set("role", "guest").whereILike(col("name"), "test%");
console.log(q.toSql("sqlite"));
```

#### UpdateBuilder.when

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>when(
  condition: <span class="vael-tok-kw">unknown</span>,
  apply: (q: <a class="vael-type-link" href="#updatebuilder">UpdateBuilder</a>&lt;DB, T, Row, ReturningRow&gt;) =&gt; <a class="vael-type-link" href="#updatebuilder">UpdateBuilder</a>&lt;DB, T, Row, ReturningRow&gt;,
): <a class="vael-type-link" href="#updatebuilder">UpdateBuilder</a>&lt;DB, T, Row, ReturningRow&gt;;</code></pre>

Conditionally transform this builder when `condition` is truthy.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>condition</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>apply</code></td><td><code class="vael-type-inline">(q: <a class="vael-type-link" href="#updatebuilder">UpdateBuilder</a>&lt;DB, T, Row, ReturningRow&gt;) =&gt; <a class="vael-type-link" href="#updatebuilder">UpdateBuilder</a>&lt;DB, T, Row, ReturningRow&gt;</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#updatebuilder">UpdateBuilder</a>&lt;DB, T, Row, ReturningRow&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>callback</code> is not a function.</li><li><code>DbError</code> — (<code>&quot;INVALID_PARAM&quot;</code>) when a callback-built clause is invalid.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { update } from "vael:db";

const tenantId: string | undefined = "t1";
const q = update("users")
  .set("active", false)
  .where("id", 42)
  .when(tenantId, (qb) => qb.where("tenant_id", tenantId!));
console.log(q.toSql("sqlite"));
```

#### UpdateBuilder.unfiltered

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>unfiltered(): <a class="vael-type-link" href="#updatebuilder">UpdateBuilder</a>&lt;DB, T, Row, ReturningRow&gt;;</code></pre>

Explicitly allow an `UPDATE` with no `WHERE` clause (full-table update).
Without `.where(...)` or `.unfiltered()`, rendering rejects with `reason === "MissingWhereClause"`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#updatebuilder">UpdateBuilder</a>&lt;DB, T, Row, ReturningRow&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { update } from "vael:db";

const q = update("sessions").set("revoked", true).unfiltered();
console.log(q.toSql("sqlite"));
```

#### UpdateBuilder.returning

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>returning&lt;K <span class="vael-tok-kw">extends</span> <span class="vael-tok-kw">keyof</span> Row &amp; <span class="vael-tok-kw">string</span>&gt;(
  first: K,
  ...rest: <span class="vael-tok-kw">readonly</span> K[]
): <a class="vael-type-link" href="#updatebuilder">UpdateBuilder</a>&lt;DB, T, Row, <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#picktype-keys" target="_blank" rel="noopener">Pick</a>&lt;Row, K&gt;&gt;;
returning&lt;K <span class="vael-tok-kw">extends</span> <span class="vael-tok-kw">keyof</span> Row &amp; <span class="vael-tok-kw">string</span>&gt;(
  columns: <span class="vael-tok-kw">readonly</span> [K, ...K[]],
): <a class="vael-type-link" href="#updatebuilder">UpdateBuilder</a>&lt;DB, T, Row, <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#picktype-keys" target="_blank" rel="noopener">Pick</a>&lt;Row, K&gt;&gt;;
returning(
  first: (<span class="vael-tok-kw">keyof</span> Row &amp; <span class="vael-tok-kw">string</span>) | <a class="vael-type-link" href="#dbexpr">DbExpr</a> | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a>,
  ...rest: <span class="vael-tok-kw">readonly</span> ((<span class="vael-tok-kw">keyof</span> Row &amp; <span class="vael-tok-kw">string</span>) | <a class="vael-type-link" href="#dbexpr">DbExpr</a> | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a>)[]
): <a class="vael-type-link" href="#updatebuilder">UpdateBuilder</a>&lt;DB, T, Row, <a class="vael-type-link" href="#dbrow">DbRow</a>&gt;;</code></pre>

Emit `RETURNING` (or MSSQL `OUTPUT INSERTED`) for one or more columns.
Note: MySQL/MariaDB do not support `UPDATE ... RETURNING`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>returning(first, ...rest)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>first</code></td><td><code class="vael-type-inline">K</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>...rest</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> K[]</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#updatebuilder">UpdateBuilder</a>&lt;DB, T, Row, <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#picktype-keys" target="_blank" rel="noopener">Pick</a>&lt;Row, K&gt;&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>returning(columns)</code></div><p>Emit <code>RETURNING</code> for a non-empty array of columns.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>columns</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> [K, ...K[]]</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#updatebuilder">UpdateBuilder</a>&lt;DB, T, Row, <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#picktype-keys" target="_blank" rel="noopener">Pick</a>&lt;Row, K&gt;&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 3 — <code>returning(first, ...rest)</code></div><p>Emit <code>RETURNING</code> for columns, expressions, <code>DbColumnRef</code>s, or <code>SqlFragment</code>s.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>first</code></td><td><code class="vael-type-inline">(<span class="vael-tok-kw">keyof</span> Row &amp; <span class="vael-tok-kw">string</span>) | <a class="vael-type-link" href="#dbexpr">DbExpr</a> | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>...rest</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> ((<span class="vael-tok-kw">keyof</span> Row &amp; <span class="vael-tok-kw">string</span>) | <a class="vael-type-link" href="#dbexpr">DbExpr</a> | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a>)[]</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#updatebuilder">UpdateBuilder</a>&lt;DB, T, Row, <a class="vael-type-link" href="#dbrow">DbRow</a>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>DbError</code> — (<code>&quot;INVALID_PARAM&quot;</code>) on invalid identifier, expression, Proxy object, or option.</li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { openSqlite } from "vael:db";

await using db = await openSqlite(":memory:");
const updated = await db.update("users").set("active", true).where("id", 1).returning("id", "active").one();
console.log(updated);
```

```ts
import { update } from "vael:db";

const q = update("users").set("active", true).where("id", 1).returning(["id", "updated_at"]);
console.log(q.toSql("postgres"));
```

```ts
import { col, update } from "vael:db";

const q = update("users").set("active", true).where("id", 1).returning(col("id"));
console.log(q.toSql("sqlite"));
```

#### UpdateBuilder.returningAll

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>returningAll(): <a class="vael-type-link" href="#updatebuilder">UpdateBuilder</a>&lt;DB, T, Row, Row&gt;;</code></pre>

Emit `RETURNING *` (or MSSQL `OUTPUT INSERTED.*`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#updatebuilder">UpdateBuilder</a>&lt;DB, T, Row, Row&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { openSqlite } from "vael:db";

await using db = await openSqlite(":memory:");
const updated = await db.update("users").set("name", "Ada").where("id", 1).returningAll().first();
console.log(updated);
```

#### UpdateBuilder.options

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>options(opts: <a class="vael-type-link" href="#dbqueryoptions">DbQueryOptions</a>): <a class="vael-type-link" href="#updatebuilder">UpdateBuilder</a>&lt;DB, T, Row, ReturningRow&gt;;</code></pre>

Merge per-query execution options (`maxRows`, `maxBytes`, `timeoutMs`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>opts</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#dbqueryoptions">DbQueryOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#updatebuilder">UpdateBuilder</a>&lt;DB, T, Row, ReturningRow&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>DbError</code> — (<code>&quot;INVALID_PARAM&quot;</code>) on invalid identifier, expression, Proxy object, or option.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { openSqlite } from "vael:db";

await using db = await openSqlite(":memory:");
const rows = await db
  .update("users")
  .set("active", false)
  .where("role", "guest")
  .returning("id")
  .options({ maxRows: 500 })
  .all();
console.log(rows.length);
```

#### UpdateBuilder.all

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>all(): [ReturningRow] <span class="vael-tok-kw">extends</span> [<span class="vael-tok-kw">never</span>] ? <span class="vael-tok-kw">never</span> : <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;ReturningRow[]&gt;;</code></pre>

Execute with `RETURNING` and return all updated rows (`never` unless `.returning*()` was called).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">[ReturningRow] <span class="vael-tok-kw">extends</span> [<span class="vael-tok-kw">never</span>] ? <span class="vael-tok-kw">never</span> : <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;ReturningRow[]&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>DbError</code> — (<code>&quot;CLOSED&quot;</code>, <code>&quot;INVALID_PARAM&quot;</code>, <code>&quot;SQL&quot;</code>, <code>&quot;PARAMETER&quot;</code>, <code>&quot;DATABASE&quot;</code>) on closed handle, invalid SQL/params, limit exceeded, or database error.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { openSqlite } from "vael:db";

await using db = await openSqlite(":memory:");
const rows = await db.update("users").set("tier", "pro").where("active", true).returning("id").all();
console.log(rows);
```

#### UpdateBuilder.first

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>first(): [ReturningRow] <span class="vael-tok-kw">extends</span> [<span class="vael-tok-kw">never</span>] ? <span class="vael-tok-kw">never</span> : <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;ReturningRow | <span class="vael-tok-kw">null</span>&gt;;</code></pre>

Execute with `RETURNING` and return the first updated row or `null` (`never` unless `.returning*()` was called).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">[ReturningRow] <span class="vael-tok-kw">extends</span> [<span class="vael-tok-kw">never</span>] ? <span class="vael-tok-kw">never</span> : <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;ReturningRow | <span class="vael-tok-kw">null</span>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>DbError</code> — (<code>&quot;CLOSED&quot;</code>, <code>&quot;INVALID_PARAM&quot;</code>, <code>&quot;SQL&quot;</code>, <code>&quot;PARAMETER&quot;</code>, <code>&quot;DATABASE&quot;</code>) on closed handle, invalid SQL/params, limit exceeded, or database error.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { openSqlite } from "vael:db";

await using db = await openSqlite(":memory:");
const row = await db.update("users").set("name", "Ada").where("id", 1).returningAll().first();
console.log(row);
```

#### UpdateBuilder.one

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>one(): [ReturningRow] <span class="vael-tok-kw">extends</span> [<span class="vael-tok-kw">never</span>] ? <span class="vael-tok-kw">never</span> : <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;ReturningRow&gt;;</code></pre>

Execute with `RETURNING` and expect one updated row (`never` unless `.returning*()` was called).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">[ReturningRow] <span class="vael-tok-kw">extends</span> [<span class="vael-tok-kw">never</span>] ? <span class="vael-tok-kw">never</span> : <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;ReturningRow&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>DbError</code> — (<code>&quot;CARDINALITY&quot;</code> / <code>NoRows</code> or <code>TooManyRows</code>, <code>&quot;CLOSED&quot;</code>, <code>&quot;INVALID_PARAM&quot;</code>, <code>&quot;SQL&quot;</code>, <code>&quot;PARAMETER&quot;</code>, <code>&quot;DATABASE&quot;</code>) unless exactly 1 row matches or on query failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { openSqlite } from "vael:db";

await using db = await openSqlite(":memory:");
const row = await db.update("users").set("name", "Ada").where("id", 1).returning("id").one();
console.log(row.id);
```

### DeleteBuilder

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> DeleteBuilder&lt;
    DB = <a class="vael-type-link" href="#dbschema">DbSchema</a>,
    T <span class="vael-tok-kw">extends</span> <span class="vael-tok-kw">string</span> = <span class="vael-tok-kw">string</span>,
    Row = DbRowFor&lt;DB, T&gt;,
    ReturningRow = <span class="vael-tok-kw">never</span>,
  &gt; <span class="vael-tok-kw">extends</span> <a class="vael-type-link" href="#anymutationbuilder">AnyMutationBuilder</a>&lt;ReturningRow&gt; {
  where&lt;K <span class="vael-tok-kw">extends</span> <span class="vael-tok-kw">keyof</span> Row &amp; <span class="vael-tok-kw">string</span>&gt;(
      column: K,
      value: Row[K] | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;Row[K]&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a> | <a class="vael-type-link" href="#dbtypedparam">DbTypedParam</a>,
    ): <a class="vael-type-link" href="#deletebuilder">DeleteBuilder</a>&lt;DB, T, Row, ReturningRow&gt;;
  where&lt;K <span class="vael-tok-kw">extends</span> <span class="vael-tok-kw">keyof</span> Row &amp; <span class="vael-tok-kw">string</span>&gt;(
      column: K,
      op: <a class="vael-type-link" href="#compareop">CompareOp</a>,
      value: Row[K] | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;Row[K]&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a> | <a class="vael-type-link" href="#dbtypedparam">DbTypedParam</a>,
    ): <a class="vael-type-link" href="#deletebuilder">DeleteBuilder</a>&lt;DB, T, Row, ReturningRow&gt;;
  where(criteria: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#partialtype" target="_blank" rel="noopener">Partial</a>&lt;{ [K in <span class="vael-tok-kw">keyof</span> Row]: Row[K] | <span class="vael-tok-kw">undefined</span> }&gt;): <a class="vael-type-link" href="#deletebuilder">DeleteBuilder</a>&lt;DB, T, Row, ReturningRow&gt;;
  where(fn: (eb: <a class="vael-type-link" href="#exprbuilder">ExprBuilder</a>&lt;Row&gt;) =&gt; <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt; | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a>): <a class="vael-type-link" href="#deletebuilder">DeleteBuilder</a>&lt;DB, T, Row, ReturningRow&gt;;
  where(predicate: <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt; | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a>): <a class="vael-type-link" href="#deletebuilder">DeleteBuilder</a>&lt;DB, T, Row, ReturningRow&gt;;
  where(
      lhs: <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;,
      opOrVal: <a class="vael-type-link" href="#compareop">CompareOp</a> | <a class="vael-type-link" href="#dbparamvalue">DbParamValue</a> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a>,
      maybeVal?: <a class="vael-type-link" href="#dbparamvalue">DbParamValue</a> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a>,
    ): <a class="vael-type-link" href="#deletebuilder">DeleteBuilder</a>&lt;DB, T, Row, ReturningRow&gt;;
  orWhere&lt;K <span class="vael-tok-kw">extends</span> <span class="vael-tok-kw">keyof</span> Row &amp; <span class="vael-tok-kw">string</span>&gt;(
      column: K,
      value: Row[K] | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;Row[K]&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a> | <a class="vael-type-link" href="#dbtypedparam">DbTypedParam</a>,
    ): <a class="vael-type-link" href="#deletebuilder">DeleteBuilder</a>&lt;DB, T, Row, ReturningRow&gt;;
  orWhere&lt;K <span class="vael-tok-kw">extends</span> <span class="vael-tok-kw">keyof</span> Row &amp; <span class="vael-tok-kw">string</span>&gt;(
      column: K,
      op: <a class="vael-type-link" href="#compareop">CompareOp</a>,
      value: Row[K] | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;Row[K]&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a> | <a class="vael-type-link" href="#dbtypedparam">DbTypedParam</a>,
    ): <a class="vael-type-link" href="#deletebuilder">DeleteBuilder</a>&lt;DB, T, Row, ReturningRow&gt;;
  orWhere(criteria: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#partialtype" target="_blank" rel="noopener">Partial</a>&lt;{ [K in <span class="vael-tok-kw">keyof</span> Row]: Row[K] | <span class="vael-tok-kw">undefined</span> }&gt;): <a class="vael-type-link" href="#deletebuilder">DeleteBuilder</a>&lt;DB, T, Row, ReturningRow&gt;;
  orWhere(fn: (eb: <a class="vael-type-link" href="#exprbuilder">ExprBuilder</a>&lt;Row&gt;) =&gt; <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt; | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a>): <a class="vael-type-link" href="#deletebuilder">DeleteBuilder</a>&lt;DB, T, Row, ReturningRow&gt;;
  orWhere(predicate: <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt; | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a>): <a class="vael-type-link" href="#deletebuilder">DeleteBuilder</a>&lt;DB, T, Row, ReturningRow&gt;;
  orWhere(
      lhs: <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;,
      opOrVal: <a class="vael-type-link" href="#compareop">CompareOp</a> | <a class="vael-type-link" href="#dbparamvalue">DbParamValue</a> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a>,
      maybeVal?: <a class="vael-type-link" href="#dbparamvalue">DbParamValue</a> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a>,
    ): <a class="vael-type-link" href="#deletebuilder">DeleteBuilder</a>&lt;DB, T, Row, ReturningRow&gt;;
  whereGroup(fn: (eb: <a class="vael-type-link" href="#exprbuilder">ExprBuilder</a>&lt;Row&gt;) =&gt; <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;): <a class="vael-type-link" href="#deletebuilder">DeleteBuilder</a>&lt;DB, T, Row, ReturningRow&gt;;
  orWhereGroup(fn: (eb: <a class="vael-type-link" href="#exprbuilder">ExprBuilder</a>&lt;Row&gt;) =&gt; <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;): <a class="vael-type-link" href="#deletebuilder">DeleteBuilder</a>&lt;DB, T, Row, ReturningRow&gt;;
  whereIn&lt;K <span class="vael-tok-kw">extends</span> <span class="vael-tok-kw">keyof</span> Row &amp; <span class="vael-tok-kw">string</span>&gt;(
      column: K,
      values: <span class="vael-tok-kw">readonly</span> (Row[K] | <a class="vael-type-link" href="#dbtypedparam">DbTypedParam</a>)[] | <a class="vael-type-link" href="#anyselectbuilder">AnySelectBuilder</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;,
    ): <a class="vael-type-link" href="#deletebuilder">DeleteBuilder</a>&lt;DB, T, Row, ReturningRow&gt;;
  whereIn(
      column: <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;,
      values: <span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#dbparamvalue">DbParamValue</a>[] | <a class="vael-type-link" href="#anyselectbuilder">AnySelectBuilder</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;,
    ): <a class="vael-type-link" href="#deletebuilder">DeleteBuilder</a>&lt;DB, T, Row, ReturningRow&gt;;
  whereNotIn&lt;K <span class="vael-tok-kw">extends</span> <span class="vael-tok-kw">keyof</span> Row &amp; <span class="vael-tok-kw">string</span>&gt;(
      column: K,
      values: <span class="vael-tok-kw">readonly</span> (Row[K] | <a class="vael-type-link" href="#dbtypedparam">DbTypedParam</a>)[] | <a class="vael-type-link" href="#anyselectbuilder">AnySelectBuilder</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;,
    ): <a class="vael-type-link" href="#deletebuilder">DeleteBuilder</a>&lt;DB, T, Row, ReturningRow&gt;;
  whereNotIn(
      column: <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;,
      values: <span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#dbparamvalue">DbParamValue</a>[] | <a class="vael-type-link" href="#anyselectbuilder">AnySelectBuilder</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;,
    ): <a class="vael-type-link" href="#deletebuilder">DeleteBuilder</a>&lt;DB, T, Row, ReturningRow&gt;;
  whereNull(column: (<span class="vael-tok-kw">keyof</span> Row &amp; <span class="vael-tok-kw">string</span>) | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;): <a class="vael-type-link" href="#deletebuilder">DeleteBuilder</a>&lt;DB, T, Row, ReturningRow&gt;;
  whereNotNull(column: (<span class="vael-tok-kw">keyof</span> Row &amp; <span class="vael-tok-kw">string</span>) | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;): <a class="vael-type-link" href="#deletebuilder">DeleteBuilder</a>&lt;DB, T, Row, ReturningRow&gt;;
  whereBetween&lt;K <span class="vael-tok-kw">extends</span> <span class="vael-tok-kw">keyof</span> Row &amp; <span class="vael-tok-kw">string</span>&gt;(
      column: K,
      low: Row[K] | <a class="vael-type-link" href="#dbtypedparam">DbTypedParam</a>,
      high: Row[K] | <a class="vael-type-link" href="#dbtypedparam">DbTypedParam</a>,
    ): <a class="vael-type-link" href="#deletebuilder">DeleteBuilder</a>&lt;DB, T, Row, ReturningRow&gt;;
  whereBetween(
      column: <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;,
      low: <a class="vael-type-link" href="#dbparamvalue">DbParamValue</a> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;,
      high: <a class="vael-type-link" href="#dbparamvalue">DbParamValue</a> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;,
    ): <a class="vael-type-link" href="#deletebuilder">DeleteBuilder</a>&lt;DB, T, Row, ReturningRow&gt;;
  whereLike&lt;K <span class="vael-tok-kw">extends</span> <span class="vael-tok-kw">keyof</span> Row &amp; <span class="vael-tok-kw">string</span>&gt;(column: K, pattern: <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#deletebuilder">DeleteBuilder</a>&lt;DB, T, Row, ReturningRow&gt;;
  whereLike(column: <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;, pattern: <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#deletebuilder">DeleteBuilder</a>&lt;DB, T, Row, ReturningRow&gt;;
  whereILike&lt;K <span class="vael-tok-kw">extends</span> <span class="vael-tok-kw">keyof</span> Row &amp; <span class="vael-tok-kw">string</span>&gt;(column: K, pattern: <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#deletebuilder">DeleteBuilder</a>&lt;DB, T, Row, ReturningRow&gt;;
  whereILike(column: <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;, pattern: <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#deletebuilder">DeleteBuilder</a>&lt;DB, T, Row, ReturningRow&gt;;
  when(
      condition: <span class="vael-tok-kw">unknown</span>,
      apply: (q: <a class="vael-type-link" href="#deletebuilder">DeleteBuilder</a>&lt;DB, T, Row, ReturningRow&gt;) =&gt; <a class="vael-type-link" href="#deletebuilder">DeleteBuilder</a>&lt;DB, T, Row, ReturningRow&gt;,
    ): <a class="vael-type-link" href="#deletebuilder">DeleteBuilder</a>&lt;DB, T, Row, ReturningRow&gt;;
  unfiltered(): <a class="vael-type-link" href="#deletebuilder">DeleteBuilder</a>&lt;DB, T, Row, ReturningRow&gt;;
  returning&lt;K <span class="vael-tok-kw">extends</span> <span class="vael-tok-kw">keyof</span> Row &amp; <span class="vael-tok-kw">string</span>&gt;(
      first: K,
      ...rest: <span class="vael-tok-kw">readonly</span> K[]
    ): <a class="vael-type-link" href="#deletebuilder">DeleteBuilder</a>&lt;DB, T, Row, <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#picktype-keys" target="_blank" rel="noopener">Pick</a>&lt;Row, K&gt;&gt;;
  returning&lt;K <span class="vael-tok-kw">extends</span> <span class="vael-tok-kw">keyof</span> Row &amp; <span class="vael-tok-kw">string</span>&gt;(
      columns: <span class="vael-tok-kw">readonly</span> [K, ...K[]],
    ): <a class="vael-type-link" href="#deletebuilder">DeleteBuilder</a>&lt;DB, T, Row, <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#picktype-keys" target="_blank" rel="noopener">Pick</a>&lt;Row, K&gt;&gt;;
  returning(
      first: (<span class="vael-tok-kw">keyof</span> Row &amp; <span class="vael-tok-kw">string</span>) | <a class="vael-type-link" href="#dbexpr">DbExpr</a> | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a>,
      ...rest: <span class="vael-tok-kw">readonly</span> ((<span class="vael-tok-kw">keyof</span> Row &amp; <span class="vael-tok-kw">string</span>) | <a class="vael-type-link" href="#dbexpr">DbExpr</a> | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a>)[]
    ): <a class="vael-type-link" href="#deletebuilder">DeleteBuilder</a>&lt;DB, T, Row, <a class="vael-type-link" href="#dbrow">DbRow</a>&gt;;
  returningAll(): <a class="vael-type-link" href="#deletebuilder">DeleteBuilder</a>&lt;DB, T, Row, Row&gt;;
  options(opts: <a class="vael-type-link" href="#dbqueryoptions">DbQueryOptions</a>): <a class="vael-type-link" href="#deletebuilder">DeleteBuilder</a>&lt;DB, T, Row, ReturningRow&gt;;
  all(): [ReturningRow] <span class="vael-tok-kw">extends</span> [<span class="vael-tok-kw">never</span>] ? <span class="vael-tok-kw">never</span> : <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;ReturningRow[]&gt;;
  first(): [ReturningRow] <span class="vael-tok-kw">extends</span> [<span class="vael-tok-kw">never</span>] ? <span class="vael-tok-kw">never</span> : <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;ReturningRow | <span class="vael-tok-kw">null</span>&gt;;
  one(): [ReturningRow] <span class="vael-tok-kw">extends</span> [<span class="vael-tok-kw">never</span>] ? <span class="vael-tok-kw">never</span> : <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;ReturningRow&gt;;
}</code></pre>

Immutable fluent `DELETE` query builder (requires `.where(...)` or `.unfiltered()`
to prevent accidental full-table deletes).

<div class="vael-api-sublabel">Methods</div>

#### DeleteBuilder.where

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>where&lt;K <span class="vael-tok-kw">extends</span> <span class="vael-tok-kw">keyof</span> Row &amp; <span class="vael-tok-kw">string</span>&gt;(
  column: K,
  value: Row[K] | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;Row[K]&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a> | <a class="vael-type-link" href="#dbtypedparam">DbTypedParam</a>,
): <a class="vael-type-link" href="#deletebuilder">DeleteBuilder</a>&lt;DB, T, Row, ReturningRow&gt;;
where&lt;K <span class="vael-tok-kw">extends</span> <span class="vael-tok-kw">keyof</span> Row &amp; <span class="vael-tok-kw">string</span>&gt;(
  column: K,
  op: <a class="vael-type-link" href="#compareop">CompareOp</a>,
  value: Row[K] | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;Row[K]&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a> | <a class="vael-type-link" href="#dbtypedparam">DbTypedParam</a>,
): <a class="vael-type-link" href="#deletebuilder">DeleteBuilder</a>&lt;DB, T, Row, ReturningRow&gt;;
where(criteria: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#partialtype" target="_blank" rel="noopener">Partial</a>&lt;{ [K in <span class="vael-tok-kw">keyof</span> Row]: Row[K] | <span class="vael-tok-kw">undefined</span> }&gt;): <a class="vael-type-link" href="#deletebuilder">DeleteBuilder</a>&lt;DB, T, Row, ReturningRow&gt;;
where(fn: (eb: <a class="vael-type-link" href="#exprbuilder">ExprBuilder</a>&lt;Row&gt;) =&gt; <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt; | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a>): <a class="vael-type-link" href="#deletebuilder">DeleteBuilder</a>&lt;DB, T, Row, ReturningRow&gt;;
where(predicate: <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt; | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a>): <a class="vael-type-link" href="#deletebuilder">DeleteBuilder</a>&lt;DB, T, Row, ReturningRow&gt;;
where(
  lhs: <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;,
  opOrVal: <a class="vael-type-link" href="#compareop">CompareOp</a> | <a class="vael-type-link" href="#dbparamvalue">DbParamValue</a> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a>,
  maybeVal?: <a class="vael-type-link" href="#dbparamvalue">DbParamValue</a> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a>,
): <a class="vael-type-link" href="#deletebuilder">DeleteBuilder</a>&lt;DB, T, Row, ReturningRow&gt;;</code></pre>

Add an `AND` equality condition (`column = value`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>where(column, value)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>column</code></td><td><code class="vael-type-inline">K</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>value</code></td><td><code class="vael-type-inline">Row[K] | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;Row[K]&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a> | <a class="vael-type-link" href="#dbtypedparam">DbTypedParam</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#deletebuilder">DeleteBuilder</a>&lt;DB, T, Row, ReturningRow&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>where(column, op, value)</code></div><p>Add an <code>AND</code> comparison condition (<code>column op value</code>).</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>column</code></td><td><code class="vael-type-inline">K</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>op</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#compareop">CompareOp</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>value</code></td><td><code class="vael-type-inline">Row[K] | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;Row[K]&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a> | <a class="vael-type-link" href="#dbtypedparam">DbTypedParam</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#deletebuilder">DeleteBuilder</a>&lt;DB, T, Row, ReturningRow&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 3 — <code>where(criteria)</code></div><p>Add <code>AND</code> equality conditions for all non-<code>undefined</code> keys in <code>criteria</code>.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>criteria</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#partialtype" target="_blank" rel="noopener">Partial</a>&lt;{ [K in <span class="vael-tok-kw">keyof</span> Row]: Row[K] | <span class="vael-tok-kw">undefined</span> }&gt;</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#deletebuilder">DeleteBuilder</a>&lt;DB, T, Row, ReturningRow&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 4 — <code>where(fn)</code></div><p>Add an <code>AND</code> predicate built via <code>ExprBuilder</code>.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>fn</code></td><td><code class="vael-type-inline">(eb: <a class="vael-type-link" href="#exprbuilder">ExprBuilder</a>&lt;Row&gt;) =&gt; <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt; | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#deletebuilder">DeleteBuilder</a>&lt;DB, T, Row, ReturningRow&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 5 — <code>where(predicate)</code></div><p>Add an <code>AND</code> predicate expression or <code>SqlFragment</code>.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>predicate</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt; | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#deletebuilder">DeleteBuilder</a>&lt;DB, T, Row, ReturningRow&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 6 — <code>where(lhs, opOrVal, maybeVal?)</code></div><p>Add an <code>AND</code> comparison on a <code>DbColumnRef</code> or <code>DbExpr</code>.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>lhs</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>opOrVal</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#compareop">CompareOp</a> | <a class="vael-type-link" href="#dbparamvalue">DbParamValue</a> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>maybeVal</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#dbparamvalue">DbParamValue</a> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#deletebuilder">DeleteBuilder</a>&lt;DB, T, Row, ReturningRow&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>DbError</code> — (<code>&quot;INVALID_PARAM&quot;</code>) on invalid identifier, expression, Proxy object, or option.</li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { deleteFrom } from "vael:db";

const q = deleteFrom("sessions").where("user_id", 42).where("revoked", true);
console.log(q.toSql("sqlite"));
```

```ts
import { deleteFrom } from "vael:db";

const q = deleteFrom("sessions").where({ user_id: 42, expired: true });
console.log(q.toSql("sqlite"));
```

```ts
import { col, deleteFrom } from "vael:db";

const q = deleteFrom("sessions")
  .where((eb) => eb.lt("expires_at", "2026-01-01"))
  .where(col("sessions", "revoked"), "=", true);
console.log(q.toSql("sqlite"));
```

#### DeleteBuilder.orWhere

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>orWhere&lt;K <span class="vael-tok-kw">extends</span> <span class="vael-tok-kw">keyof</span> Row &amp; <span class="vael-tok-kw">string</span>&gt;(
  column: K,
  value: Row[K] | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;Row[K]&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a> | <a class="vael-type-link" href="#dbtypedparam">DbTypedParam</a>,
): <a class="vael-type-link" href="#deletebuilder">DeleteBuilder</a>&lt;DB, T, Row, ReturningRow&gt;;
orWhere&lt;K <span class="vael-tok-kw">extends</span> <span class="vael-tok-kw">keyof</span> Row &amp; <span class="vael-tok-kw">string</span>&gt;(
  column: K,
  op: <a class="vael-type-link" href="#compareop">CompareOp</a>,
  value: Row[K] | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;Row[K]&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a> | <a class="vael-type-link" href="#dbtypedparam">DbTypedParam</a>,
): <a class="vael-type-link" href="#deletebuilder">DeleteBuilder</a>&lt;DB, T, Row, ReturningRow&gt;;
orWhere(criteria: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#partialtype" target="_blank" rel="noopener">Partial</a>&lt;{ [K in <span class="vael-tok-kw">keyof</span> Row]: Row[K] | <span class="vael-tok-kw">undefined</span> }&gt;): <a class="vael-type-link" href="#deletebuilder">DeleteBuilder</a>&lt;DB, T, Row, ReturningRow&gt;;
orWhere(fn: (eb: <a class="vael-type-link" href="#exprbuilder">ExprBuilder</a>&lt;Row&gt;) =&gt; <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt; | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a>): <a class="vael-type-link" href="#deletebuilder">DeleteBuilder</a>&lt;DB, T, Row, ReturningRow&gt;;
orWhere(predicate: <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt; | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a>): <a class="vael-type-link" href="#deletebuilder">DeleteBuilder</a>&lt;DB, T, Row, ReturningRow&gt;;
orWhere(
  lhs: <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;,
  opOrVal: <a class="vael-type-link" href="#compareop">CompareOp</a> | <a class="vael-type-link" href="#dbparamvalue">DbParamValue</a> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a>,
  maybeVal?: <a class="vael-type-link" href="#dbparamvalue">DbParamValue</a> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a>,
): <a class="vael-type-link" href="#deletebuilder">DeleteBuilder</a>&lt;DB, T, Row, ReturningRow&gt;;</code></pre>

Add an `OR` equality condition (`column = value`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>orWhere(column, value)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>column</code></td><td><code class="vael-type-inline">K</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>value</code></td><td><code class="vael-type-inline">Row[K] | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;Row[K]&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a> | <a class="vael-type-link" href="#dbtypedparam">DbTypedParam</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#deletebuilder">DeleteBuilder</a>&lt;DB, T, Row, ReturningRow&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>orWhere(column, op, value)</code></div><p>Add an <code>OR</code> comparison condition (<code>column op value</code>).</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>column</code></td><td><code class="vael-type-inline">K</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>op</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#compareop">CompareOp</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>value</code></td><td><code class="vael-type-inline">Row[K] | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;Row[K]&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a> | <a class="vael-type-link" href="#dbtypedparam">DbTypedParam</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#deletebuilder">DeleteBuilder</a>&lt;DB, T, Row, ReturningRow&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 3 — <code>orWhere(criteria)</code></div><p>Add <code>OR</code> equality conditions for all non-<code>undefined</code> keys in <code>criteria</code>.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>criteria</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#partialtype" target="_blank" rel="noopener">Partial</a>&lt;{ [K in <span class="vael-tok-kw">keyof</span> Row]: Row[K] | <span class="vael-tok-kw">undefined</span> }&gt;</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#deletebuilder">DeleteBuilder</a>&lt;DB, T, Row, ReturningRow&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 4 — <code>orWhere(fn)</code></div><p>Add an <code>OR</code> predicate built via <code>ExprBuilder</code>.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>fn</code></td><td><code class="vael-type-inline">(eb: <a class="vael-type-link" href="#exprbuilder">ExprBuilder</a>&lt;Row&gt;) =&gt; <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt; | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#deletebuilder">DeleteBuilder</a>&lt;DB, T, Row, ReturningRow&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 5 — <code>orWhere(predicate)</code></div><p>Add an <code>OR</code> predicate expression or <code>SqlFragment</code>.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>predicate</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt; | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#deletebuilder">DeleteBuilder</a>&lt;DB, T, Row, ReturningRow&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 6 — <code>orWhere(lhs, opOrVal, maybeVal?)</code></div><p>Add an <code>OR</code> comparison on a <code>DbColumnRef</code> or <code>DbExpr</code>.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>lhs</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>opOrVal</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#compareop">CompareOp</a> | <a class="vael-type-link" href="#dbparamvalue">DbParamValue</a> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>maybeVal</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#dbparamvalue">DbParamValue</a> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#deletebuilder">DeleteBuilder</a>&lt;DB, T, Row, ReturningRow&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>DbError</code> — (<code>&quot;INVALID_PARAM&quot;</code>) on invalid identifier, expression, Proxy object, or option.</li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { deleteFrom } from "vael:db";

const q = deleteFrom("sessions").where("revoked", true).orWhere("expired", true);
console.log(q.toSql("sqlite"));
```

```ts
import { deleteFrom } from "vael:db";

const q = deleteFrom("tokens")
  .where("used", true)
  .orWhere((eb) => eb.lt("expires_at", "2026-01-01"));
console.log(q.toSql("sqlite"));
```

#### DeleteBuilder.whereGroup

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.23</span></div>
<pre class="vael-sig"><code>whereGroup(fn: (eb: <a class="vael-type-link" href="#exprbuilder">ExprBuilder</a>&lt;Row&gt;) =&gt; <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;): <a class="vael-type-link" href="#deletebuilder">DeleteBuilder</a>&lt;DB, T, Row, ReturningRow&gt;;</code></pre>

Add one parenthesized `AND (group)` condition built via `ExprBuilder` (DB-18).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>fn</code></td><td><code class="vael-type-inline">(eb: <a class="vael-type-link" href="#exprbuilder">ExprBuilder</a>&lt;Row&gt;) =&gt; <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#deletebuilder">DeleteBuilder</a>&lt;DB, T, Row, ReturningRow&gt;</code></div></div>

#### DeleteBuilder.orWhereGroup

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.23</span></div>
<pre class="vael-sig"><code>orWhereGroup(fn: (eb: <a class="vael-type-link" href="#exprbuilder">ExprBuilder</a>&lt;Row&gt;) =&gt; <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;): <a class="vael-type-link" href="#deletebuilder">DeleteBuilder</a>&lt;DB, T, Row, ReturningRow&gt;;</code></pre>

Add one parenthesized `OR (group)` condition built via `ExprBuilder` (DB-18).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>fn</code></td><td><code class="vael-type-inline">(eb: <a class="vael-type-link" href="#exprbuilder">ExprBuilder</a>&lt;Row&gt;) =&gt; <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#deletebuilder">DeleteBuilder</a>&lt;DB, T, Row, ReturningRow&gt;</code></div></div>

#### DeleteBuilder.whereIn

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>whereIn&lt;K <span class="vael-tok-kw">extends</span> <span class="vael-tok-kw">keyof</span> Row &amp; <span class="vael-tok-kw">string</span>&gt;(
  column: K,
  values: <span class="vael-tok-kw">readonly</span> (Row[K] | <a class="vael-type-link" href="#dbtypedparam">DbTypedParam</a>)[] | <a class="vael-type-link" href="#anyselectbuilder">AnySelectBuilder</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;,
): <a class="vael-type-link" href="#deletebuilder">DeleteBuilder</a>&lt;DB, T, Row, ReturningRow&gt;;
whereIn(
  column: <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;,
  values: <span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#dbparamvalue">DbParamValue</a>[] | <a class="vael-type-link" href="#anyselectbuilder">AnySelectBuilder</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;,
): <a class="vael-type-link" href="#deletebuilder">DeleteBuilder</a>&lt;DB, T, Row, ReturningRow&gt;;</code></pre>

Add `AND column IN (...)`.

Add `AND lhs IN (...)`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>column</code></td><td><code class="vael-type-inline">K | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>values</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> (Row[K] | <a class="vael-type-link" href="#dbtypedparam">DbTypedParam</a>)[] | <a class="vael-type-link" href="#anyselectbuilder">AnySelectBuilder</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#dbparamvalue">DbParamValue</a>[] | <a class="vael-type-link" href="#anyselectbuilder">AnySelectBuilder</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#deletebuilder">DeleteBuilder</a>&lt;DB, T, Row, ReturningRow&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>DbError</code> — (<code>&quot;INVALID_PARAM&quot;</code>) on invalid identifier, expression, Proxy object, or option.</li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { deleteFrom } from "vael:db";

const q = deleteFrom("sessions").whereIn("id", ["s1", "s2"]);
console.log(q.toSql("sqlite"));
```

```ts
import { col, deleteFrom, select } from "vael:db";

const inactiveUsers = select("users").select("id").where("active", false);
const q = deleteFrom("sessions").whereIn(col("user_id"), inactiveUsers);
console.log(q.toSql("sqlite"));
```

#### DeleteBuilder.whereNotIn

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>whereNotIn&lt;K <span class="vael-tok-kw">extends</span> <span class="vael-tok-kw">keyof</span> Row &amp; <span class="vael-tok-kw">string</span>&gt;(
  column: K,
  values: <span class="vael-tok-kw">readonly</span> (Row[K] | <a class="vael-type-link" href="#dbtypedparam">DbTypedParam</a>)[] | <a class="vael-type-link" href="#anyselectbuilder">AnySelectBuilder</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;,
): <a class="vael-type-link" href="#deletebuilder">DeleteBuilder</a>&lt;DB, T, Row, ReturningRow&gt;;
whereNotIn(
  column: <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;,
  values: <span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#dbparamvalue">DbParamValue</a>[] | <a class="vael-type-link" href="#anyselectbuilder">AnySelectBuilder</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;,
): <a class="vael-type-link" href="#deletebuilder">DeleteBuilder</a>&lt;DB, T, Row, ReturningRow&gt;;</code></pre>

Add `AND column NOT IN (...)`.

Add `AND lhs NOT IN (...)`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>column</code></td><td><code class="vael-type-inline">K | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>values</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> (Row[K] | <a class="vael-type-link" href="#dbtypedparam">DbTypedParam</a>)[] | <a class="vael-type-link" href="#anyselectbuilder">AnySelectBuilder</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; | <span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#dbparamvalue">DbParamValue</a>[] | <a class="vael-type-link" href="#anyselectbuilder">AnySelectBuilder</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#deletebuilder">DeleteBuilder</a>&lt;DB, T, Row, ReturningRow&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>DbError</code> — (<code>&quot;INVALID_PARAM&quot;</code>) on invalid identifier, expression, Proxy object, or option.</li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { deleteFrom } from "vael:db";

const q = deleteFrom("jobs").whereNotIn("status", ["running", "queued"]);
console.log(q.toSql("sqlite"));
```

```ts
import { col, deleteFrom, select } from "vael:db";

const pinned = select("pinned_items").select("item_id");
const q = deleteFrom("cache_items").whereNotIn(col("id"), pinned);
console.log(q.toSql("sqlite"));
```

#### DeleteBuilder.whereNull

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>whereNull(column: (<span class="vael-tok-kw">keyof</span> Row &amp; <span class="vael-tok-kw">string</span>) | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;): <a class="vael-type-link" href="#deletebuilder">DeleteBuilder</a>&lt;DB, T, Row, ReturningRow&gt;;</code></pre>

Add `AND column IS NULL`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>column</code></td><td><code class="vael-type-inline">(<span class="vael-tok-kw">keyof</span> Row &amp; <span class="vael-tok-kw">string</span>) | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#deletebuilder">DeleteBuilder</a>&lt;DB, T, Row, ReturningRow&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>DbError</code> — (<code>&quot;INVALID_PARAM&quot;</code>) on invalid identifier, expression, Proxy object, or option.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { deleteFrom } from "vael:db";

const q = deleteFrom("drafts").whereNull("published_at");
console.log(q.toSql("sqlite"));
```

#### DeleteBuilder.whereNotNull

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>whereNotNull(column: (<span class="vael-tok-kw">keyof</span> Row &amp; <span class="vael-tok-kw">string</span>) | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;): <a class="vael-type-link" href="#deletebuilder">DeleteBuilder</a>&lt;DB, T, Row, ReturningRow&gt;;</code></pre>

Add `AND column IS NOT NULL`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>column</code></td><td><code class="vael-type-inline">(<span class="vael-tok-kw">keyof</span> Row &amp; <span class="vael-tok-kw">string</span>) | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#deletebuilder">DeleteBuilder</a>&lt;DB, T, Row, ReturningRow&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>DbError</code> — (<code>&quot;INVALID_PARAM&quot;</code>) on invalid identifier, expression, Proxy object, or option.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { deleteFrom } from "vael:db";

const q = deleteFrom("users").whereNotNull("deleted_at");
console.log(q.toSql("sqlite"));
```

#### DeleteBuilder.whereBetween

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>whereBetween&lt;K <span class="vael-tok-kw">extends</span> <span class="vael-tok-kw">keyof</span> Row &amp; <span class="vael-tok-kw">string</span>&gt;(
  column: K,
  low: Row[K] | <a class="vael-type-link" href="#dbtypedparam">DbTypedParam</a>,
  high: Row[K] | <a class="vael-type-link" href="#dbtypedparam">DbTypedParam</a>,
): <a class="vael-type-link" href="#deletebuilder">DeleteBuilder</a>&lt;DB, T, Row, ReturningRow&gt;;
whereBetween(
  column: <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;,
  low: <a class="vael-type-link" href="#dbparamvalue">DbParamValue</a> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;,
  high: <a class="vael-type-link" href="#dbparamvalue">DbParamValue</a> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;,
): <a class="vael-type-link" href="#deletebuilder">DeleteBuilder</a>&lt;DB, T, Row, ReturningRow&gt;;</code></pre>

Add `AND column BETWEEN low AND high`.

Add `AND lhs BETWEEN low AND high`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>column</code></td><td><code class="vael-type-inline">K | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>low</code></td><td><code class="vael-type-inline">Row[K] | <a class="vael-type-link" href="#dbtypedparam">DbTypedParam</a> | <a class="vael-type-link" href="#dbparamvalue">DbParamValue</a> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>high</code></td><td><code class="vael-type-inline">Row[K] | <a class="vael-type-link" href="#dbtypedparam">DbTypedParam</a> | <a class="vael-type-link" href="#dbparamvalue">DbParamValue</a> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#deletebuilder">DeleteBuilder</a>&lt;DB, T, Row, ReturningRow&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>DbError</code> — (<code>&quot;INVALID_PARAM&quot;</code>) on invalid identifier, expression, Proxy object, or option.</li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { deleteFrom } from "vael:db";

const q = deleteFrom("audit_logs").whereBetween("created_day", "2020-01-01", "2020-12-31");
console.log(q.toSql("sqlite"));
```

```ts
import { col, deleteFrom } from "vael:db";

const q = deleteFrom("audit_logs").whereBetween(col("seq"), 1, 1000);
console.log(q.toSql("sqlite"));
```

#### DeleteBuilder.whereLike

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>whereLike&lt;K <span class="vael-tok-kw">extends</span> <span class="vael-tok-kw">keyof</span> Row &amp; <span class="vael-tok-kw">string</span>&gt;(column: K, pattern: <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#deletebuilder">DeleteBuilder</a>&lt;DB, T, Row, ReturningRow&gt;;
whereLike(column: <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;, pattern: <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#deletebuilder">DeleteBuilder</a>&lt;DB, T, Row, ReturningRow&gt;;</code></pre>

Add `AND column LIKE pattern`.

Add `AND lhs LIKE pattern`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>column</code></td><td><code class="vael-type-inline">K | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>pattern</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#deletebuilder">DeleteBuilder</a>&lt;DB, T, Row, ReturningRow&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>DbError</code> — (<code>&quot;INVALID_PARAM&quot;</code>) on invalid identifier, expression, Proxy object, or option.</li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { deleteFrom } from "vael:db";

const q = deleteFrom("temp_keys").whereLike("key", "tmp:%");
console.log(q.toSql("sqlite"));
```

```ts
import { col, deleteFrom } from "vael:db";

const q = deleteFrom("temp_keys").whereLike(col("scope"), "test_%");
console.log(q.toSql("sqlite"));
```

#### DeleteBuilder.whereILike

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>whereILike&lt;K <span class="vael-tok-kw">extends</span> <span class="vael-tok-kw">keyof</span> Row &amp; <span class="vael-tok-kw">string</span>&gt;(column: K, pattern: <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#deletebuilder">DeleteBuilder</a>&lt;DB, T, Row, ReturningRow&gt;;
whereILike(column: <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;, pattern: <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#deletebuilder">DeleteBuilder</a>&lt;DB, T, Row, ReturningRow&gt;;</code></pre>

Add dialect-portable case-insensitive `AND column ILIKE pattern`.

Add dialect-portable case-insensitive `AND lhs ILIKE pattern`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>column</code></td><td><code class="vael-type-inline">K | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>pattern</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#deletebuilder">DeleteBuilder</a>&lt;DB, T, Row, ReturningRow&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>DbError</code> — (<code>&quot;INVALID_PARAM&quot;</code>) on invalid identifier, expression, Proxy object, or option.</li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { deleteFrom } from "vael:db";

const q = deleteFrom("invites").whereILike("email", "%@example.invalid");
console.log(q.toSql("postgres"));
```

```ts
import { col, deleteFrom } from "vael:db";

const q = deleteFrom("invites").whereILike(col("code"), "dev-%");
console.log(q.toSql("sqlite"));
```

#### DeleteBuilder.when

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>when(
  condition: <span class="vael-tok-kw">unknown</span>,
  apply: (q: <a class="vael-type-link" href="#deletebuilder">DeleteBuilder</a>&lt;DB, T, Row, ReturningRow&gt;) =&gt; <a class="vael-type-link" href="#deletebuilder">DeleteBuilder</a>&lt;DB, T, Row, ReturningRow&gt;,
): <a class="vael-type-link" href="#deletebuilder">DeleteBuilder</a>&lt;DB, T, Row, ReturningRow&gt;;</code></pre>

Conditionally transform this builder when `condition` is truthy.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>condition</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>apply</code></td><td><code class="vael-type-inline">(q: <a class="vael-type-link" href="#deletebuilder">DeleteBuilder</a>&lt;DB, T, Row, ReturningRow&gt;) =&gt; <a class="vael-type-link" href="#deletebuilder">DeleteBuilder</a>&lt;DB, T, Row, ReturningRow&gt;</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#deletebuilder">DeleteBuilder</a>&lt;DB, T, Row, ReturningRow&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>callback</code> is not a function.</li><li><code>DbError</code> — (<code>&quot;INVALID_PARAM&quot;</code>) when a callback-built clause is invalid.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { deleteFrom } from "vael:db";

const orgId: string | undefined = "org-1";
const q = deleteFrom("sessions")
  .where("expired", true)
  .when(orgId, (qb) => qb.where("org_id", orgId!));
console.log(q.toSql("sqlite"));
```

#### DeleteBuilder.unfiltered

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>unfiltered(): <a class="vael-type-link" href="#deletebuilder">DeleteBuilder</a>&lt;DB, T, Row, ReturningRow&gt;;</code></pre>

Explicitly allow a `DELETE` with no `WHERE` clause (full-table delete).
Without `.where(...)` or `.unfiltered()`, rendering rejects with `reason === "MissingWhereClause"`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#deletebuilder">DeleteBuilder</a>&lt;DB, T, Row, ReturningRow&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { deleteFrom } from "vael:db";

const q = deleteFrom("staging_rows").unfiltered();
console.log(q.toSql("sqlite"));
```

#### DeleteBuilder.returning

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>returning&lt;K <span class="vael-tok-kw">extends</span> <span class="vael-tok-kw">keyof</span> Row &amp; <span class="vael-tok-kw">string</span>&gt;(
  first: K,
  ...rest: <span class="vael-tok-kw">readonly</span> K[]
): <a class="vael-type-link" href="#deletebuilder">DeleteBuilder</a>&lt;DB, T, Row, <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#picktype-keys" target="_blank" rel="noopener">Pick</a>&lt;Row, K&gt;&gt;;
returning&lt;K <span class="vael-tok-kw">extends</span> <span class="vael-tok-kw">keyof</span> Row &amp; <span class="vael-tok-kw">string</span>&gt;(
  columns: <span class="vael-tok-kw">readonly</span> [K, ...K[]],
): <a class="vael-type-link" href="#deletebuilder">DeleteBuilder</a>&lt;DB, T, Row, <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#picktype-keys" target="_blank" rel="noopener">Pick</a>&lt;Row, K&gt;&gt;;
returning(
  first: (<span class="vael-tok-kw">keyof</span> Row &amp; <span class="vael-tok-kw">string</span>) | <a class="vael-type-link" href="#dbexpr">DbExpr</a> | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a>,
  ...rest: <span class="vael-tok-kw">readonly</span> ((<span class="vael-tok-kw">keyof</span> Row &amp; <span class="vael-tok-kw">string</span>) | <a class="vael-type-link" href="#dbexpr">DbExpr</a> | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a>)[]
): <a class="vael-type-link" href="#deletebuilder">DeleteBuilder</a>&lt;DB, T, Row, <a class="vael-type-link" href="#dbrow">DbRow</a>&gt;;</code></pre>

Emit `RETURNING` (or MSSQL `OUTPUT DELETED`) for one or more columns.
Note: MySQL does not support `DELETE ... RETURNING`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>returning(first, ...rest)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>first</code></td><td><code class="vael-type-inline">K</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>...rest</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> K[]</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#deletebuilder">DeleteBuilder</a>&lt;DB, T, Row, <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#picktype-keys" target="_blank" rel="noopener">Pick</a>&lt;Row, K&gt;&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>returning(columns)</code></div><p>Emit <code>RETURNING</code> for a non-empty array of columns.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>columns</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> [K, ...K[]]</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#deletebuilder">DeleteBuilder</a>&lt;DB, T, Row, <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#picktype-keys" target="_blank" rel="noopener">Pick</a>&lt;Row, K&gt;&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 3 — <code>returning(first, ...rest)</code></div><p>Emit <code>RETURNING</code> for columns, expressions, <code>DbColumnRef</code>s, or <code>SqlFragment</code>s.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>first</code></td><td><code class="vael-type-inline">(<span class="vael-tok-kw">keyof</span> Row &amp; <span class="vael-tok-kw">string</span>) | <a class="vael-type-link" href="#dbexpr">DbExpr</a> | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>...rest</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> ((<span class="vael-tok-kw">keyof</span> Row &amp; <span class="vael-tok-kw">string</span>) | <a class="vael-type-link" href="#dbexpr">DbExpr</a> | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#sqlfragment">SqlFragment</a>)[]</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#deletebuilder">DeleteBuilder</a>&lt;DB, T, Row, <a class="vael-type-link" href="#dbrow">DbRow</a>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>DbError</code> — (<code>&quot;INVALID_PARAM&quot;</code>) on invalid identifier, expression, Proxy object, or option.</li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { openSqlite } from "vael:db";

await using db = await openSqlite(":memory:");
const deleted = await db.deleteFrom("sessions").where("expired", true).returning("id").all();
console.log(deleted);
```

```ts
import { deleteFrom } from "vael:db";

const q = deleteFrom("sessions").where("expired", true).returning(["id", "user_id"]);
console.log(q.toSql("postgres"));
```

```ts
import { col, deleteFrom } from "vael:db";

const q = deleteFrom("sessions").where("expired", true).returning(col("id"));
console.log(q.toSql("sqlite"));
```

#### DeleteBuilder.returningAll

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>returningAll(): <a class="vael-type-link" href="#deletebuilder">DeleteBuilder</a>&lt;DB, T, Row, Row&gt;;</code></pre>

Emit `RETURNING *` (or MSSQL `OUTPUT DELETED.*`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#deletebuilder">DeleteBuilder</a>&lt;DB, T, Row, Row&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { openSqlite } from "vael:db";

await using db = await openSqlite(":memory:");
const removed = await db.deleteFrom("users").where("id", 9).returningAll().first();
console.log(removed);
```

#### DeleteBuilder.options

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>options(opts: <a class="vael-type-link" href="#dbqueryoptions">DbQueryOptions</a>): <a class="vael-type-link" href="#deletebuilder">DeleteBuilder</a>&lt;DB, T, Row, ReturningRow&gt;;</code></pre>

Merge per-query execution options (`maxRows`, `maxBytes`, `timeoutMs`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>opts</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#dbqueryoptions">DbQueryOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#deletebuilder">DeleteBuilder</a>&lt;DB, T, Row, ReturningRow&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>DbError</code> — (<code>&quot;INVALID_PARAM&quot;</code>) on invalid identifier, expression, Proxy object, or option.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { openSqlite } from "vael:db";

await using db = await openSqlite(":memory:");
const rows = await db
  .deleteFrom("logs")
  .where("archived", true)
  .returning("id")
  .options({ maxRows: 1000 })
  .all();
console.log(rows.length);
```

#### DeleteBuilder.all

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>all(): [ReturningRow] <span class="vael-tok-kw">extends</span> [<span class="vael-tok-kw">never</span>] ? <span class="vael-tok-kw">never</span> : <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;ReturningRow[]&gt;;</code></pre>

Execute with `RETURNING` and return all deleted rows (`never` unless `.returning*()` was called).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">[ReturningRow] <span class="vael-tok-kw">extends</span> [<span class="vael-tok-kw">never</span>] ? <span class="vael-tok-kw">never</span> : <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;ReturningRow[]&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>DbError</code> — (<code>&quot;CLOSED&quot;</code>, <code>&quot;INVALID_PARAM&quot;</code>, <code>&quot;SQL&quot;</code>, <code>&quot;PARAMETER&quot;</code>, <code>&quot;DATABASE&quot;</code>) on closed handle, invalid SQL/params, limit exceeded, or database error.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { openSqlite } from "vael:db";

await using db = await openSqlite(":memory:");
const deleted = await db.deleteFrom("tokens").where("revoked", true).returning("id").all();
console.log(deleted);
```

#### DeleteBuilder.first

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>first(): [ReturningRow] <span class="vael-tok-kw">extends</span> [<span class="vael-tok-kw">never</span>] ? <span class="vael-tok-kw">never</span> : <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;ReturningRow | <span class="vael-tok-kw">null</span>&gt;;</code></pre>

Execute with `RETURNING` and return the first deleted row or `null` (`never` unless `.returning*()` was called).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">[ReturningRow] <span class="vael-tok-kw">extends</span> [<span class="vael-tok-kw">never</span>] ? <span class="vael-tok-kw">never</span> : <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;ReturningRow | <span class="vael-tok-kw">null</span>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>DbError</code> — (<code>&quot;CLOSED&quot;</code>, <code>&quot;INVALID_PARAM&quot;</code>, <code>&quot;SQL&quot;</code>, <code>&quot;PARAMETER&quot;</code>, <code>&quot;DATABASE&quot;</code>) on closed handle, invalid SQL/params, limit exceeded, or database error.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { openSqlite } from "vael:db";

await using db = await openSqlite(":memory:");
const popped = await db.deleteFrom("tokens").where("id", 1).returningAll().first();
console.log(popped);
```

#### DeleteBuilder.one

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>one(): [ReturningRow] <span class="vael-tok-kw">extends</span> [<span class="vael-tok-kw">never</span>] ? <span class="vael-tok-kw">never</span> : <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;ReturningRow&gt;;</code></pre>

Execute with `RETURNING` and expect one deleted row (`never` unless `.returning*()` was called).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">[ReturningRow] <span class="vael-tok-kw">extends</span> [<span class="vael-tok-kw">never</span>] ? <span class="vael-tok-kw">never</span> : <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;ReturningRow&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>DbError</code> — (<code>&quot;CARDINALITY&quot;</code> / <code>NoRows</code> or <code>TooManyRows</code>, <code>&quot;CLOSED&quot;</code>, <code>&quot;INVALID_PARAM&quot;</code>, <code>&quot;SQL&quot;</code>, <code>&quot;PARAMETER&quot;</code>, <code>&quot;DATABASE&quot;</code>) unless exactly 1 row matches or on query failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { openSqlite } from "vael:db";

await using db = await openSqlite(":memory:");
const removed = await db.deleteFrom("tokens").where("id", 1).returning("id").one();
console.log(removed.id);
```

### BoundSqlRunner

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> BoundSqlRunner&lt;Row = <a class="vael-type-link" href="#dbrow">DbRow</a>&gt; {
  options(opts: <a class="vael-type-link" href="#dbqueryoptions">DbQueryOptions</a>): <a class="vael-type-link" href="#boundsqlrunner">BoundSqlRunner</a>&lt;Row&gt;;
  toSql(dialect?: <a class="vael-type-link" href="#dbdialect">DbDialect</a>): <a class="vael-type-link" href="#renderedsql">RenderedSql</a>;
  execute(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#dbexecuteresult">DbExecuteResult</a>&gt;;
  all(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;Row[]&gt;;
  stream(opts?: <a class="vael-type-link" href="#dbstreamoptions">DbStreamOptions</a>): AsyncGenerator&lt;Row&gt;;
  first(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;Row | <span class="vael-tok-kw">null</span>&gt;;
  one(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;Row&gt;;
}</code></pre>

Executable tagged-template query runner returned by `db.sql\`...\`` and `tx.sql\`...\``.

<div class="vael-api-sublabel">Methods</div>

#### BoundSqlRunner.options

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>options(opts: <a class="vael-type-link" href="#dbqueryoptions">DbQueryOptions</a>): <a class="vael-type-link" href="#boundsqlrunner">BoundSqlRunner</a>&lt;Row&gt;;</code></pre>

Merge per-query execution options (`maxRows`, `maxBytes`, `timeoutMs`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>opts</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#dbqueryoptions">DbQueryOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#boundsqlrunner">BoundSqlRunner</a>&lt;Row&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>DbError</code> — (<code>&quot;INVALID_PARAM&quot;</code>) on invalid identifier, expression, Proxy object, or option.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { openSqlite } from "vael:db";

await using db = await openSqlite(":memory:");
const rows = await db.sql`SELECT id, name FROM users`.options({ maxRows: 250 }).all();
console.log(rows.length);
```

#### BoundSqlRunner.toSql

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>toSql(dialect?: <a class="vael-type-link" href="#dbdialect">DbDialect</a>): <a class="vael-type-link" href="#renderedsql">RenderedSql</a>;</code></pre>

Render this template for `dialect` (or the bound handle's dialect).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>dialect</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#dbdialect">DbDialect</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#renderedsql">RenderedSql</a></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>DbError</code> — (<code>&quot;INVALID_PARAM&quot;</code>, <code>&quot;SQL&quot;</code>, <code>&quot;PARAMETER&quot;</code>) when the query AST is incomplete, dialect is invalid, or compilation fails.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { openSqlite } from "vael:db";

await using db = await openSqlite(":memory:");
const rendered = db.sql`SELECT id FROM users WHERE active = ${true}`.toSql("postgres");
console.log(rendered.sql, rendered.params);
```

#### BoundSqlRunner.execute

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>execute(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#dbexecuteresult">DbExecuteResult</a>&gt;;</code></pre>

Execute the statement without returning rows and return `{ rowsAffected }`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#dbexecuteresult">DbExecuteResult</a>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>DbError</code> — (<code>&quot;CLOSED&quot;</code>, <code>&quot;INVALID_PARAM&quot;</code>, <code>&quot;SQL&quot;</code>, <code>&quot;PARAMETER&quot;</code>, <code>&quot;DATABASE&quot;</code>) on closed handle, invalid SQL/params, or database error.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { openSqlite } from "vael:db";

await using db = await openSqlite(":memory:");
const res = await db.sql`DELETE FROM sessions WHERE user_id = ${42}`.execute();
console.log(res.rowsAffected);
```

#### BoundSqlRunner.all

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>all(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;Row[]&gt;;</code></pre>

Execute and return all rows (bounded by `DbQueryOptions`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;Row[]&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>DbError</code> — (<code>&quot;CLOSED&quot;</code>, <code>&quot;INVALID_PARAM&quot;</code>, <code>&quot;SQL&quot;</code>, <code>&quot;PARAMETER&quot;</code>, <code>&quot;DATABASE&quot;</code>) on closed handle, invalid SQL/params, limit exceeded, or database error.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { openSqlite } from "vael:db";

await using db = await openSqlite(":memory:");
const rows = await db.sql<{ id: number }>`SELECT id FROM users WHERE active = ${true}`.all();
console.log(rows);
```

#### BoundSqlRunner.stream

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.23</span></div>
<pre class="vael-sig"><code>stream(opts?: <a class="vael-type-link" href="#dbstreamoptions">DbStreamOptions</a>): AsyncGenerator&lt;Row&gt;;</code></pre>

Iterate rows in batches (`{ batch }`, default `500`) over one bounded
query. Unlike `SelectBuilder.stream()`, a raw fragment cannot be
portably paged, so raise `maxRows` via `options()` for larger results.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>opts</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#dbstreamoptions">DbStreamOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">AsyncGenerator&lt;Row&gt;</code></div></div>

#### BoundSqlRunner.first

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>first(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;Row | <span class="vael-tok-kw">null</span>&gt;;</code></pre>

Execute and return the first row, or `null`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;Row | <span class="vael-tok-kw">null</span>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>DbError</code> — (<code>&quot;CLOSED&quot;</code>, <code>&quot;INVALID_PARAM&quot;</code>, <code>&quot;SQL&quot;</code>, <code>&quot;PARAMETER&quot;</code>, <code>&quot;DATABASE&quot;</code>) on closed handle, invalid SQL/params, limit exceeded, or database error.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { openSqlite } from "vael:db";

await using db = await openSqlite(":memory:");
const user = await db.sql`SELECT id, name FROM users WHERE id = ${1}`.first();
console.log(user);
```

#### BoundSqlRunner.one

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>one(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;Row&gt;;</code></pre>

Execute and expect a single matching row.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;Row&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>DbError</code> — (<code>&quot;CARDINALITY&quot;</code> or <code>&quot;DATABASE&quot;</code> <code>NoRows</code> / <code>TooManyRows</code>) unless 1 row matched.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { openSqlite } from "vael:db";

await using db = await openSqlite(":memory:");
const row = await db.sql<{ count: number }>`SELECT COUNT(*) AS count FROM users`.one();
console.log(row.count);
```

### SqlTag

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> SqlTag {
  (strings: TemplateStringsArray, ...values: <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">unknown</span>[]): <a class="vael-type-link" href="#sqlfragment">SqlFragment</a>;
  ident(name: <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a>;
  col(table: <span class="vael-tok-kw">string</span>, column: <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a>;
  raw(sql: <span class="vael-tok-kw">string</span>, params?: <span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#dbparamvalue">DbParamValue</a>[]): <a class="vael-type-link" href="#sqlfragment">SqlFragment</a>;
  join(
      parts: <span class="vael-tok-kw">readonly</span> (<a class="vael-type-link" href="#sqlfragment">SqlFragment</a> | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#dbtableref">DbTableRef</a> | <a class="vael-type-link" href="#dbparamvalue">DbParamValue</a>)[],
      separator?: <span class="vael-tok-kw">string</span>,
    ): <a class="vael-type-link" href="#sqlfragment">SqlFragment</a>;
  uuid(value: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>): <a class="vael-type-link" href="#dbtypedparam">DbTypedParam</a>&lt;<span class="vael-tok-kw">string</span>&gt;;
  uuid(value: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">null</span>): <a class="vael-type-link" href="#dbtypedparam">DbTypedParam</a>&lt;<span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>&gt;;
  date(value: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date" target="_blank" rel="noopener">Date</a>): <a class="vael-type-link" href="#dbtypedparam">DbTypedParam</a>&lt;<span class="vael-tok-kw">string</span>&gt;;
  date(value: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date" target="_blank" rel="noopener">Date</a> | <span class="vael-tok-kw">null</span>): <a class="vael-type-link" href="#dbtypedparam">DbTypedParam</a>&lt;<span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>&gt;;
  timestamp(value: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date" target="_blank" rel="noopener">Date</a> | <span class="vael-tok-kw">bigint</span>): <a class="vael-type-link" href="#dbtypedparam">DbTypedParam</a>&lt;<span class="vael-tok-kw">string</span>&gt;;
  timestamp(value: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date" target="_blank" rel="noopener">Date</a> | <span class="vael-tok-kw">bigint</span> | <span class="vael-tok-kw">null</span>): <a class="vael-type-link" href="#dbtypedparam">DbTypedParam</a>&lt;<span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>&gt;;
  timestampTz(value: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date" target="_blank" rel="noopener">Date</a> | <span class="vael-tok-kw">bigint</span>): <a class="vael-type-link" href="#dbtypedparam">DbTypedParam</a>&lt;<span class="vael-tok-kw">string</span>&gt;;
  timestampTz(value: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date" target="_blank" rel="noopener">Date</a> | <span class="vael-tok-kw">bigint</span> | <span class="vael-tok-kw">null</span>): <a class="vael-type-link" href="#dbtypedparam">DbTypedParam</a>&lt;<span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>&gt;;
  decimal(value: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">bigint</span>): <a class="vael-type-link" href="#dbtypedparam">DbTypedParam</a>&lt;<span class="vael-tok-kw">string</span>&gt;;
  decimal(value: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">bigint</span> | <span class="vael-tok-kw">null</span>): <a class="vael-type-link" href="#dbtypedparam">DbTypedParam</a>&lt;<span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>&gt;;
  json&lt;T = <span class="vael-tok-kw">unknown</span>&gt;(value: T): <a class="vael-type-link" href="#dbtypedparam">DbTypedParam</a>&lt;T&gt;;
}</code></pre>

Safe SQL tagged-template helper and rich-type parameter constructors.

<div class="vael-api-sublabel">Call Signature</div>
<pre class="vael-sig"><code>(strings: TemplateStringsArray, ...values: <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">unknown</span>[]): <a class="vael-type-link" href="#sqlfragment">SqlFragment</a>;</code></pre>

Build a parameterized `SqlFragment` from a tagged template literal.

The expanded fragment bounds documented on `SqlFragment`
(`4,096` parameters, `16,384` expanded parts, `16 MiB` /
`16,777,216` bytes of expanded binary parameters) are enforced
at construction, counting nested fragments occurrence-by-occurrence.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>strings</code></td><td><code class="vael-type-inline">TemplateStringsArray</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>...values</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">unknown</span>[]</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#sqlfragment">SqlFragment</a></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>DbError</code> — (<code>&quot;INVALID_PARAM&quot;</code>) when not called as a tagged template literal or when interpolated values are invalid.</li><li><code>TypeError</code> — when an interpolated <code>Uint8Array</code> is a detached or out-of-bounds resizable-<code>ArrayBuffer</code> view.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { openSqlite, sql } from "vael:db";

await using db = await openSqlite(":memory:");
const frag = sql`SELECT id, name FROM users WHERE role = ${"admin"}`;
const rows = await db.query(frag);
console.log(rows);
```

<div class="vael-api-sublabel">Methods</div>

#### SqlTag.ident

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>ident(name: <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a>;</code></pre>

Construct a quoted identifier reference (`"name"`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>DbError</code> — (<code>&quot;INVALID_PARAM&quot;</code>, <code>&quot;PARAMETER&quot;</code>) on invalid input, Proxy value, or out-of-range typed parameter.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { sql } from "vael:db";

const frag = sql`SELECT ${sql.ident("display_name")} FROM ${sql.ident("users")}`;
console.log(frag.toSql("postgres"));
```

#### SqlTag.col

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>col(table: <span class="vael-tok-kw">string</span>, column: <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a>;</code></pre>

Construct a table-qualified column reference (`"table"."column"`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>table</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>column</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>DbError</code> — (<code>&quot;INVALID_PARAM&quot;</code>) on invalid identifier, table reference, or argument type.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { sql } from "vael:db";

const frag = sql`SELECT ${sql.col("u", "email")} FROM users AS u`;
console.log(frag.toSql("postgres"));
```

#### SqlTag.raw

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>raw(sql: <span class="vael-tok-kw">string</span>, params?: <span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#dbparamvalue">DbParamValue</a>[]): <a class="vael-type-link" href="#sqlfragment">SqlFragment</a>;</code></pre>

Construct a validated raw SQL expression fragment (rejects semicolons and
unbalanced parentheses; `?` placeholders must match `params.length`).

The expanded fragment bounds documented on `SqlFragment`
(`4,096` parameters, `16,384` expanded parts, `16 MiB` /
`16,777,216` bytes of expanded binary parameters, counting any
`Uint8Array` values in `params` by their byte length) are enforced
at construction.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>sql</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>params</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#dbparamvalue">DbParamValue</a>[]</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#sqlfragment">SqlFragment</a></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>DbError</code> — (<code>&quot;INVALID_PARAM&quot;</code>, <code>&quot;PARAMETER&quot;</code>) on invalid input, Proxy value, or out-of-range typed parameter.</li><li><code>TypeError</code> — when a <code>params</code> <code>Uint8Array</code> is a detached or out-of-bounds resizable-<code>ArrayBuffer</code> view.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { sql } from "vael:db";

const filter = sql.raw("age >= ? AND active = ?", [18, true]);
const frag = sql`SELECT id FROM users WHERE ${filter}`;
console.log(frag.toSql("sqlite"));
```

#### SqlTag.join

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>join(
  parts: <span class="vael-tok-kw">readonly</span> (<a class="vael-type-link" href="#sqlfragment">SqlFragment</a> | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#dbtableref">DbTableRef</a> | <a class="vael-type-link" href="#dbparamvalue">DbParamValue</a>)[],
  separator?: <span class="vael-tok-kw">string</span>,
): <a class="vael-type-link" href="#sqlfragment">SqlFragment</a>;</code></pre>

Join fragments, identifiers, or parameter values with `separator` (defaults to `", "`).

The expanded fragment bounds documented on `SqlFragment`
(`4,096` parameters, `16,384` expanded parts, `16 MiB` /
`16,777,216` bytes of expanded binary parameters) are enforced
on the joined result, counting each occurrence of a shared
sub-fragment separately, so joining the same binary-bearing
fragment many times rejects with `INVALID_PARAM` at construction.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>parts</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> (<a class="vael-type-link" href="#sqlfragment">SqlFragment</a> | <a class="vael-type-link" href="#dbcolumnref">DbColumnRef</a> | <a class="vael-type-link" href="#dbtableref">DbTableRef</a> | <a class="vael-type-link" href="#dbparamvalue">DbParamValue</a>)[]</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>separator</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#sqlfragment">SqlFragment</a></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>DbError</code> — (<code>&quot;INVALID_PARAM&quot;</code>, <code>&quot;PARAMETER&quot;</code>) on invalid input, Proxy value, or out-of-range typed parameter.</li><li><code>TypeError</code> — when a joined <code>Uint8Array</code> is a detached or out-of-bounds resizable-<code>ArrayBuffer</code> view.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { sql } from "vael:db";

const frag = sql`SELECT * FROM users WHERE role IN (${sql.join(["admin", "editor"])})`;
console.log(frag.toSql("sqlite"));
```

#### SqlTag.uuid

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>uuid(value: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>): <a class="vael-type-link" href="#dbtypedparam">DbTypedParam</a>&lt;<span class="vael-tok-kw">string</span>&gt;;
uuid(value: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">null</span>): <a class="vael-type-link" href="#dbtypedparam">DbTypedParam</a>&lt;<span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>&gt;;</code></pre>

Bind a non-null UUID (canonical string or 16-byte `Uint8Array`).

Bind a nullable UUID (`null` emits typed SQL `NULL`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">null</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><ul class="vael-api-throws"><li><code class="vael-type-inline"><a class="vael-type-link" href="#dbtypedparam">DbTypedParam</a>&lt;<span class="vael-tok-kw">string</span>&gt;</code></li><li><code class="vael-type-inline"><a class="vael-type-link" href="#dbtypedparam">DbTypedParam</a>&lt;<span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>&gt;</code></li></ul></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>DbError</code> — (<code>&quot;INVALID_PARAM&quot;</code>, <code>&quot;PARAMETER&quot;</code>) on invalid input, Proxy value, or out-of-range typed parameter.</li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { sql } from "vael:db";

const frag = sql`SELECT * FROM accounts WHERE id = ${sql.uuid("550e8400-e29b-41d4-a716-446655440000")}`;
console.log(frag.toSql("postgres"));
```

```ts
import { sql } from "vael:db";

const maybeId: string | null = null;
const frag = sql`UPDATE users SET org_id = ${sql.uuid(maybeId)} WHERE id = ${1}`;
console.log(frag.toSql("postgres"));
```

#### SqlTag.date

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>date(value: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date" target="_blank" rel="noopener">Date</a>): <a class="vael-type-link" href="#dbtypedparam">DbTypedParam</a>&lt;<span class="vael-tok-kw">string</span>&gt;;
date(value: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date" target="_blank" rel="noopener">Date</a> | <span class="vael-tok-kw">null</span>): <a class="vael-type-link" href="#dbtypedparam">DbTypedParam</a>&lt;<span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>&gt;;</code></pre>

Bind a non-null ISO-8601 `DATE` (`YYYY-MM-DD` string or `Date`).

Bind a nullable `DATE` (`null` emits typed SQL `NULL`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date" target="_blank" rel="noopener">Date</a> | <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date" target="_blank" rel="noopener">Date</a> | <span class="vael-tok-kw">null</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><ul class="vael-api-throws"><li><code class="vael-type-inline"><a class="vael-type-link" href="#dbtypedparam">DbTypedParam</a>&lt;<span class="vael-tok-kw">string</span>&gt;</code></li><li><code class="vael-type-inline"><a class="vael-type-link" href="#dbtypedparam">DbTypedParam</a>&lt;<span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>&gt;</code></li></ul></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>DbError</code> — (<code>&quot;INVALID_PARAM&quot;</code>, <code>&quot;PARAMETER&quot;</code>) on invalid input, Proxy value, or out-of-range typed parameter.</li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { sql } from "vael:db";

const frag = sql`SELECT * FROM invoices WHERE due_date = ${sql.date("2026-06-30")}`;
console.log(frag.toSql("postgres"));
```

```ts
import { sql } from "vael:db";

const closedOn: Date | null = null;
const frag = sql`UPDATE tickets SET closed_on = ${sql.date(closedOn)} WHERE id = ${1}`;
console.log(frag.toSql("sqlite"));
```

#### SqlTag.timestamp

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>timestamp(value: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date" target="_blank" rel="noopener">Date</a> | <span class="vael-tok-kw">bigint</span>): <a class="vael-type-link" href="#dbtypedparam">DbTypedParam</a>&lt;<span class="vael-tok-kw">string</span>&gt;;
timestamp(value: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date" target="_blank" rel="noopener">Date</a> | <span class="vael-tok-kw">bigint</span> | <span class="vael-tok-kw">null</span>): <a class="vael-type-link" href="#dbtypedparam">DbTypedParam</a>&lt;<span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>&gt;;</code></pre>

Bind a non-null `TIMESTAMP` (ISO-8601 string, `Date`, or Unix microseconds `bigint`).

Bind a nullable `TIMESTAMP` (`null` emits typed SQL `NULL`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date" target="_blank" rel="noopener">Date</a> | <span class="vael-tok-kw">bigint</span> | <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date" target="_blank" rel="noopener">Date</a> | <span class="vael-tok-kw">bigint</span> | <span class="vael-tok-kw">null</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><ul class="vael-api-throws"><li><code class="vael-type-inline"><a class="vael-type-link" href="#dbtypedparam">DbTypedParam</a>&lt;<span class="vael-tok-kw">string</span>&gt;</code></li><li><code class="vael-type-inline"><a class="vael-type-link" href="#dbtypedparam">DbTypedParam</a>&lt;<span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>&gt;</code></li></ul></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>DbError</code> — (<code>&quot;INVALID_PARAM&quot;</code>, <code>&quot;PARAMETER&quot;</code>) on invalid input, Proxy value, or out-of-range typed parameter.</li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { sql } from "vael:db";

const frag = sql`INSERT INTO events (occurred_at) VALUES (${sql.timestamp(new Date())})`;
console.log(frag.toSql("postgres"));
```

```ts
import { sql } from "vael:db";

const deletedAt: string | null = null;
const frag = sql`UPDATE items SET deleted_at = ${sql.timestamp(deletedAt)} WHERE id = ${1}`;
console.log(frag.toSql("sqlite"));
```

#### SqlTag.timestampTz

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>timestampTz(value: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date" target="_blank" rel="noopener">Date</a> | <span class="vael-tok-kw">bigint</span>): <a class="vael-type-link" href="#dbtypedparam">DbTypedParam</a>&lt;<span class="vael-tok-kw">string</span>&gt;;
timestampTz(value: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date" target="_blank" rel="noopener">Date</a> | <span class="vael-tok-kw">bigint</span> | <span class="vael-tok-kw">null</span>): <a class="vael-type-link" href="#dbtypedparam">DbTypedParam</a>&lt;<span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>&gt;;</code></pre>

Bind a non-null `TIMESTAMPTZ` (ISO-8601 string with offset, `Date`, or Unix microseconds `bigint`).

Bind a nullable `TIMESTAMPTZ` (`null` emits typed SQL `NULL`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date" target="_blank" rel="noopener">Date</a> | <span class="vael-tok-kw">bigint</span> | <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date" target="_blank" rel="noopener">Date</a> | <span class="vael-tok-kw">bigint</span> | <span class="vael-tok-kw">null</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><ul class="vael-api-throws"><li><code class="vael-type-inline"><a class="vael-type-link" href="#dbtypedparam">DbTypedParam</a>&lt;<span class="vael-tok-kw">string</span>&gt;</code></li><li><code class="vael-type-inline"><a class="vael-type-link" href="#dbtypedparam">DbTypedParam</a>&lt;<span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>&gt;</code></li></ul></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>DbError</code> — (<code>&quot;INVALID_PARAM&quot;</code>, <code>&quot;PARAMETER&quot;</code>) on invalid input, Proxy value, or out-of-range typed parameter.</li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { sql } from "vael:db";

const frag = sql`SELECT * FROM logs WHERE created_at >= ${sql.timestampTz("2026-01-01T00:00:00Z")}`;
console.log(frag.toSql("postgres"));
```

```ts
import { sql } from "vael:db";

const expiresAt: Date | null = null;
const frag = sql`UPDATE tokens SET expires_at = ${sql.timestampTz(expiresAt)} WHERE id = ${1}`;
console.log(frag.toSql("postgres"));
```

#### SqlTag.decimal

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>decimal(value: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">bigint</span>): <a class="vael-type-link" href="#dbtypedparam">DbTypedParam</a>&lt;<span class="vael-tok-kw">string</span>&gt;;
decimal(value: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">bigint</span> | <span class="vael-tok-kw">null</span>): <a class="vael-type-link" href="#dbtypedparam">DbTypedParam</a>&lt;<span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>&gt;;</code></pre>

Bind an exact base-10 `DECIMAL` (`string`, finite `number`, or `bigint`).

Bind a nullable `DECIMAL` (`null` emits typed SQL `NULL`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">bigint</span> | <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">bigint</span> | <span class="vael-tok-kw">null</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><ul class="vael-api-throws"><li><code class="vael-type-inline"><a class="vael-type-link" href="#dbtypedparam">DbTypedParam</a>&lt;<span class="vael-tok-kw">string</span>&gt;</code></li><li><code class="vael-type-inline"><a class="vael-type-link" href="#dbtypedparam">DbTypedParam</a>&lt;<span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>&gt;</code></li></ul></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>DbError</code> — (<code>&quot;INVALID_PARAM&quot;</code>, <code>&quot;PARAMETER&quot;</code>) on invalid input, Proxy value, or out-of-range typed parameter.</li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { sql } from "vael:db";

const frag = sql`INSERT INTO ledger (amount) VALUES (${sql.decimal("199.95")})`;
console.log(frag.toSql("postgres"));
```

```ts
import { sql } from "vael:db";

const discount: string | null = null;
const frag = sql`UPDATE orders SET discount = ${sql.decimal(discount)} WHERE id = ${1}`;
console.log(frag.toSql("sqlite"));
```

#### SqlTag.json

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>json&lt;T = <span class="vael-tok-kw">unknown</span>&gt;(value: T): <a class="vael-type-link" href="#dbtypedparam">DbTypedParam</a>&lt;T&gt;;</code></pre>

Bind an RFC 8259 JSON payload (cannot be `undefined`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline">T</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#dbtypedparam">DbTypedParam</a>&lt;T&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>DbError</code> — (<code>&quot;INVALID_PARAM&quot;</code>, <code>&quot;PARAMETER&quot;</code>) on invalid input, Proxy value, or out-of-range typed parameter.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { sql } from "vael:db";

const frag = sql`INSERT INTO configs (payload) VALUES (${sql.json({ retries: 3, tags: ["prod"] })})`;
console.log(frag.toSql("postgres"));
```

### DatabaseHandle

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> DatabaseHandle&lt;DB = <a class="vael-type-link" href="#dbschema">DbSchema</a>&gt; {
  <span class="vael-tok-kw">readonly</span> dialect: <a class="vael-type-link" href="#dbdialect">DbDialect</a>;
  from&lt;T <span class="vael-tok-kw">extends</span> (<span class="vael-tok-kw">keyof</span> DB &amp; <span class="vael-tok-kw">string</span>) | (<span class="vael-tok-kw">string</span> &amp; {}) | <a class="vael-type-link" href="#dbtableref">DbTableRef</a>&gt;(
      table: T,
    ): <a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, TableNameOf&lt;T&gt;, ResolveTableRow&lt;DB, T&gt;, ResolveTableRow&lt;DB, T&gt;&gt;;
  insertInto&lt;T <span class="vael-tok-kw">extends</span> (<span class="vael-tok-kw">keyof</span> DB &amp; <span class="vael-tok-kw">string</span>) | <a class="vael-type-link" href="#dbtableref">DbTableRef</a>&gt;(
      table: T,
    ): <a class="vael-type-link" href="#insertbuilder">InsertBuilder</a>&lt;DB, TableNameOf&lt;T&gt;, ResolveTableRow&lt;DB, T&gt;&gt;;
  update&lt;T <span class="vael-tok-kw">extends</span> (<span class="vael-tok-kw">keyof</span> DB &amp; <span class="vael-tok-kw">string</span>) | <a class="vael-type-link" href="#dbtableref">DbTableRef</a>&gt;(
      table: T,
    ): <a class="vael-type-link" href="#updatebuilder">UpdateBuilder</a>&lt;DB, TableNameOf&lt;T&gt;, ResolveTableRow&lt;DB, T&gt;&gt;;
  deleteFrom&lt;T <span class="vael-tok-kw">extends</span> (<span class="vael-tok-kw">keyof</span> DB &amp; <span class="vael-tok-kw">string</span>) | <a class="vael-type-link" href="#dbtableref">DbTableRef</a>&gt;(
      table: T,
    ): <a class="vael-type-link" href="#deletebuilder">DeleteBuilder</a>&lt;DB, TableNameOf&lt;T&gt;, ResolveTableRow&lt;DB, T&gt;&gt;;
  sql&lt;Row = <a class="vael-type-link" href="#dbrow">DbRow</a>&gt;(
      strings: TemplateStringsArray,
      ...values: <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">unknown</span>[]
    ): <a class="vael-type-link" href="#boundsqlrunner">BoundSqlRunner</a>&lt;Row&gt;;
  run&lt;Row = <a class="vael-type-link" href="#dbrow">DbRow</a>&gt;(
      query: <a class="vael-type-link" href="#anyselectbuilder">AnySelectBuilder</a>&lt;Row&gt;,
      options?: <a class="vael-type-link" href="#dbqueryoptions">DbQueryOptions</a>,
    ): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;Row[]&gt;;
  run&lt;ReturningRow = <span class="vael-tok-kw">never</span>&gt;(
      query: <a class="vael-type-link" href="#anymutationbuilder">AnyMutationBuilder</a>&lt;ReturningRow&gt;,
      options?: <a class="vael-type-link" href="#dbqueryoptions">DbQueryOptions</a>,
    ): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;[ReturningRow] <span class="vael-tok-kw">extends</span> [<span class="vael-tok-kw">never</span>] ? <a class="vael-type-link" href="#dbexecuteresult">DbExecuteResult</a> : ReturningRow[]&gt;;
  run&lt;Row = <a class="vael-type-link" href="#dbrow">DbRow</a>&gt;(
      fragment: <a class="vael-type-link" href="#sqlfragment">SqlFragment</a>,
      options?: <a class="vael-type-link" href="#dbqueryoptions">DbQueryOptions</a>,
    ): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;Row[]&gt;;
  execute(sql: <span class="vael-tok-kw">string</span>, params?: <a class="vael-type-link" href="#dbparams">DbParams</a>, options?: <a class="vael-type-link" href="#dbqueryoptions">DbQueryOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#dbexecuteresult">DbExecuteResult</a>&gt;;
  execute(
      query: <a class="vael-type-link" href="#sqlfragment">SqlFragment</a> | <a class="vael-type-link" href="#anymutationbuilder">AnyMutationBuilder</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;,
      options?: <a class="vael-type-link" href="#dbqueryoptions">DbQueryOptions</a>,
    ): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#dbexecuteresult">DbExecuteResult</a>&gt;;
  query(sql: <span class="vael-tok-kw">string</span>, params?: <a class="vael-type-link" href="#dbparams">DbParams</a>, options?: <a class="vael-type-link" href="#dbqueryoptions">DbQueryOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#dbrow">DbRow</a>[]&gt;;
  query&lt;Row = <a class="vael-type-link" href="#dbrow">DbRow</a>&gt;(
      query: <a class="vael-type-link" href="#sqlfragment">SqlFragment</a> | <a class="vael-type-link" href="#anyselectbuilder">AnySelectBuilder</a>&lt;Row&gt; | <a class="vael-type-link" href="#anymutationbuilder">AnyMutationBuilder</a>&lt;Row&gt;,
      options?: <a class="vael-type-link" href="#dbqueryoptions">DbQueryOptions</a>,
    ): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;Row[]&gt;;
  queryOne(sql: <span class="vael-tok-kw">string</span>, params?: <a class="vael-type-link" href="#dbparams">DbParams</a>, options?: <a class="vael-type-link" href="#dbqueryoptions">DbQueryOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#dbrow">DbRow</a> | <span class="vael-tok-kw">null</span>&gt;;
  queryOne&lt;Row = <a class="vael-type-link" href="#dbrow">DbRow</a>&gt;(
      query: <a class="vael-type-link" href="#sqlfragment">SqlFragment</a> | <a class="vael-type-link" href="#anyselectbuilder">AnySelectBuilder</a>&lt;Row&gt; | <a class="vael-type-link" href="#anymutationbuilder">AnyMutationBuilder</a>&lt;Row&gt;,
      options?: <a class="vael-type-link" href="#dbqueryoptions">DbQueryOptions</a>,
    ): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;Row | <span class="vael-tok-kw">null</span>&gt;;
  close(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
  [Symbol.asyncDispose](): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
}</code></pre>

Shared query-building and execution surface implemented by both
`Database<DB>` and `Transaction<DB>`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>dialect</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#dbdialect">DbDialect</a></code></td><td>Native SQL dialect of this handle (<code>&quot;sqlite&quot; | &quot;postgres&quot; | &quot;mysql&quot; | &quot;mariadb&quot; | &quot;mssql&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### DatabaseHandle.from

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>from&lt;T <span class="vael-tok-kw">extends</span> (<span class="vael-tok-kw">keyof</span> DB &amp; <span class="vael-tok-kw">string</span>) | (<span class="vael-tok-kw">string</span> &amp; {}) | <a class="vael-type-link" href="#dbtableref">DbTableRef</a>&gt;(
  table: T,
): <a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, TableNameOf&lt;T&gt;, ResolveTableRow&lt;DB, T&gt;, ResolveTableRow&lt;DB, T&gt;&gt;;</code></pre>

Start a fluent `SELECT` query against `table` (a schema table, CTE name, or `DbTableRef`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>table</code></td><td><code class="vael-type-inline">T</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#selectbuilder">SelectBuilder</a>&lt;DB, TableNameOf&lt;T&gt;, ResolveTableRow&lt;DB, T&gt;, ResolveTableRow&lt;DB, T&gt;&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>DbError</code> — (<code>&quot;INVALID_PARAM&quot;</code>) on invalid identifier, expression, Proxy object, or option.</li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { openSqlite } from "vael:db";

await using db = await openSqlite(":memory:");
const rows = await db.from("users").select("id", "name").where("active", true).all();
console.log(rows);
```

```ts
import { openSqlite, table } from "vael:db";

type Schema = { users: { id: number; email: string } };
await using db = await openSqlite<Schema>(":memory:");
const rows = await db.from(table("users", { as: "u" })).select("id", "email").all();
console.log(rows);
```

#### DatabaseHandle.insertInto

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>insertInto&lt;T <span class="vael-tok-kw">extends</span> (<span class="vael-tok-kw">keyof</span> DB &amp; <span class="vael-tok-kw">string</span>) | <a class="vael-type-link" href="#dbtableref">DbTableRef</a>&gt;(
  table: T,
): <a class="vael-type-link" href="#insertbuilder">InsertBuilder</a>&lt;DB, TableNameOf&lt;T&gt;, ResolveTableRow&lt;DB, T&gt;&gt;;</code></pre>

Start a fluent `INSERT INTO` query against `table`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>table</code></td><td><code class="vael-type-inline">T</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#insertbuilder">InsertBuilder</a>&lt;DB, TableNameOf&lt;T&gt;, ResolveTableRow&lt;DB, T&gt;&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>DbError</code> — (<code>&quot;INVALID_PARAM&quot;</code>) on invalid identifier, table reference, or argument type.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { openSqlite } from "vael:db";

await using db = await openSqlite(":memory:");
const created = await db.insertInto("users").values({ name: "Ada" }).returning("id").one();
console.log(created.id);
```

#### DatabaseHandle.update

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>update&lt;T <span class="vael-tok-kw">extends</span> (<span class="vael-tok-kw">keyof</span> DB &amp; <span class="vael-tok-kw">string</span>) | <a class="vael-type-link" href="#dbtableref">DbTableRef</a>&gt;(
  table: T,
): <a class="vael-type-link" href="#updatebuilder">UpdateBuilder</a>&lt;DB, TableNameOf&lt;T&gt;, ResolveTableRow&lt;DB, T&gt;&gt;;</code></pre>

Start a fluent `UPDATE` query against `table`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>table</code></td><td><code class="vael-type-inline">T</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#updatebuilder">UpdateBuilder</a>&lt;DB, TableNameOf&lt;T&gt;, ResolveTableRow&lt;DB, T&gt;&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>DbError</code> — (<code>&quot;INVALID_PARAM&quot;</code>) on invalid identifier, table reference, or argument type.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { openSqlite } from "vael:db";

await using db = await openSqlite(":memory:");
const res = await db.update("users").set({ active: false }).where("id", 1).execute();
console.log(res.rowsAffected);
```

#### DatabaseHandle.deleteFrom

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>deleteFrom&lt;T <span class="vael-tok-kw">extends</span> (<span class="vael-tok-kw">keyof</span> DB &amp; <span class="vael-tok-kw">string</span>) | <a class="vael-type-link" href="#dbtableref">DbTableRef</a>&gt;(
  table: T,
): <a class="vael-type-link" href="#deletebuilder">DeleteBuilder</a>&lt;DB, TableNameOf&lt;T&gt;, ResolveTableRow&lt;DB, T&gt;&gt;;</code></pre>

Start a fluent `DELETE FROM` query against `table`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>table</code></td><td><code class="vael-type-inline">T</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#deletebuilder">DeleteBuilder</a>&lt;DB, TableNameOf&lt;T&gt;, ResolveTableRow&lt;DB, T&gt;&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>DbError</code> — (<code>&quot;INVALID_PARAM&quot;</code>) on invalid identifier, table reference, or argument type.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { openSqlite } from "vael:db";

await using db = await openSqlite(":memory:");
const res = await db.deleteFrom("sessions").where("expired", true).execute();
console.log(res.rowsAffected);
```

#### DatabaseHandle.sql

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>sql&lt;Row = <a class="vael-type-link" href="#dbrow">DbRow</a>&gt;(
  strings: TemplateStringsArray,
  ...values: <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">unknown</span>[]
): <a class="vael-type-link" href="#boundsqlrunner">BoundSqlRunner</a>&lt;Row&gt;;</code></pre>

Build an executable parameterized SQL query from a tagged template.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>strings</code></td><td><code class="vael-type-inline">TemplateStringsArray</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>...values</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">unknown</span>[]</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#boundsqlrunner">BoundSqlRunner</a>&lt;Row&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>DbError</code> — (<code>&quot;INVALID_PARAM&quot;</code>) when not called as a tagged template literal or when interpolated values are invalid.</li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { openSqlite } from "vael:db";

await using db = await openSqlite(":memory:");
const user = await db.sql<{ id: number; name: string }>`
  SELECT id, name FROM users WHERE email = ${"ada@example.com"}
`.first();
console.log(user);
```

```ts
import { openSqlite, sql } from "vael:db";

await using db = await openSqlite(":memory:");
const res = await db.sql`
  INSERT INTO events (id, payload) VALUES (${sql.uuid("550e8400-e29b-41d4-a716-446655440000")}, ${sql.json({ ok: true })})
`.execute();
console.log(res.rowsAffected);
```

#### DatabaseHandle.run

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>run&lt;Row = <a class="vael-type-link" href="#dbrow">DbRow</a>&gt;(
  query: <a class="vael-type-link" href="#anyselectbuilder">AnySelectBuilder</a>&lt;Row&gt;,
  options?: <a class="vael-type-link" href="#dbqueryoptions">DbQueryOptions</a>,
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;Row[]&gt;;
run&lt;ReturningRow = <span class="vael-tok-kw">never</span>&gt;(
  query: <a class="vael-type-link" href="#anymutationbuilder">AnyMutationBuilder</a>&lt;ReturningRow&gt;,
  options?: <a class="vael-type-link" href="#dbqueryoptions">DbQueryOptions</a>,
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;[ReturningRow] <span class="vael-tok-kw">extends</span> [<span class="vael-tok-kw">never</span>] ? <a class="vael-type-link" href="#dbexecuteresult">DbExecuteResult</a> : ReturningRow[]&gt;;
run&lt;Row = <a class="vael-type-link" href="#dbrow">DbRow</a>&gt;(
  fragment: <a class="vael-type-link" href="#sqlfragment">SqlFragment</a>,
  options?: <a class="vael-type-link" href="#dbqueryoptions">DbQueryOptions</a>,
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;Row[]&gt;;</code></pre>

Execute a standalone unbound `SelectBuilder` on this handle and return its rows.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>run(query, options?)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>query</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#anyselectbuilder">AnySelectBuilder</a>&lt;Row&gt;</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#dbqueryoptions">DbQueryOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;Row[]&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>run(query, options?)</code></div><p>Execute a standalone unbound mutation builder on this handle, returning <code>DbExecuteResult</code> unless <code>.returning*()</code> was configured.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>query</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#anymutationbuilder">AnyMutationBuilder</a>&lt;ReturningRow&gt;</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#dbqueryoptions">DbQueryOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;[ReturningRow] <span class="vael-tok-kw">extends</span> [<span class="vael-tok-kw">never</span>] ? <a class="vael-type-link" href="#dbexecuteresult">DbExecuteResult</a> : ReturningRow[]&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 3 — <code>run(fragment, options?)</code></div><p>Execute a standalone <code>SqlFragment</code> on this handle and return its rows. Mutation fragments (<code>INSERT</code>/<code>UPDATE</code>/<code>DELETE</code>/… including after <code>WITH</code>) reject with <code>INVALID_PARAM</code> instead of silently discarding <code>rowsAffected</code> (DB-14) — use <code>execute()</code> for writes.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>fragment</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#sqlfragment">SqlFragment</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#dbqueryoptions">DbQueryOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;Row[]&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>DbError</code> — (<code>&quot;CLOSED&quot;</code>, <code>&quot;INVALID_PARAM&quot;</code>, <code>&quot;SQL&quot;</code>, <code>&quot;PARAMETER&quot;</code>, <code>&quot;DATABASE&quot;</code>) on invalid query, closed handle, or database error.<br><br>(<code>&quot;CLOSED&quot;</code>, <code>&quot;INVALID_PARAM&quot;</code>, <code>&quot;SQL&quot;</code>, <code>&quot;PARAMETER&quot;</code>, <code>&quot;DATABASE&quot;</code>) on invalid query, closed handle, mutation fragment, or database error.</li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { openSqlite, select } from "vael:db";

await using db = await openSqlite(":memory:");
const q = select("users").select("id", "name").where("active", true);
const rows = await db.run(q);
console.log(rows);
```

```ts
import { insertInto, openSqlite } from "vael:db";

await using db = await openSqlite(":memory:");
const ins = insertInto("users").values({ name: "Ada" });
const res = await db.run(ins);
console.log(res.rowsAffected);
```

```ts
import { openSqlite, sql } from "vael:db";

await using db = await openSqlite(":memory:");
const frag = sql`SELECT id, name FROM users WHERE id = ${1}`;
const rows = await db.run<{ id: number; name: string }>(frag);
console.log(rows);
```

#### DatabaseHandle.execute

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>execute(sql: <span class="vael-tok-kw">string</span>, params?: <a class="vael-type-link" href="#dbparams">DbParams</a>, options?: <a class="vael-type-link" href="#dbqueryoptions">DbQueryOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#dbexecuteresult">DbExecuteResult</a>&gt;;
execute(
  query: <a class="vael-type-link" href="#sqlfragment">SqlFragment</a> | <a class="vael-type-link" href="#anymutationbuilder">AnyMutationBuilder</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;,
  options?: <a class="vael-type-link" href="#dbqueryoptions">DbQueryOptions</a>,
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#dbexecuteresult">DbExecuteResult</a>&gt;;</code></pre>

Execute a raw SQL statement with positional (`?`) or named (`@name`) parameters.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>execute(sql, params?, options?)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>sql</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>params</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#dbparams">DbParams</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#dbqueryoptions">DbQueryOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#dbexecuteresult">DbExecuteResult</a>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>execute(query, options?)</code></div><p>Execute a <code>SqlFragment</code> or mutation builder without returning rows.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>query</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#sqlfragment">SqlFragment</a> | <a class="vael-type-link" href="#anymutationbuilder">AnyMutationBuilder</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#dbqueryoptions">DbQueryOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#dbexecuteresult">DbExecuteResult</a>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>sql</code> is not a string, <code>SqlFragment</code>, or mutation builder.</li><li><code>DbError</code> — (<code>&quot;CLOSED&quot;</code>, <code>&quot;INVALID_PARAM&quot;</code>, <code>&quot;SQL&quot;</code>, <code>&quot;PARAMETER&quot;</code>, <code>&quot;DATABASE&quot;</code>) on closed handle, invalid SQL/params, or database error.</li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { openSqlite } from "vael:db";

await using db = await openSqlite(":memory:");
await db.execute("CREATE TABLE users (id INTEGER PRIMARY KEY, name TEXT NOT NULL)");
const res = await db.execute("INSERT INTO users (name) VALUES (?)", ["Ada"]);
console.log(res.rowsAffected);
```

```ts
import { openSqlite, sql } from "vael:db";

await using db = await openSqlite(":memory:");
const res = await db.execute(sql`DELETE FROM users WHERE name = ${"Ada"}`);
console.log(res.rowsAffected);
```

#### DatabaseHandle.query

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>query(sql: <span class="vael-tok-kw">string</span>, params?: <a class="vael-type-link" href="#dbparams">DbParams</a>, options?: <a class="vael-type-link" href="#dbqueryoptions">DbQueryOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#dbrow">DbRow</a>[]&gt;;
query&lt;Row = <a class="vael-type-link" href="#dbrow">DbRow</a>&gt;(
  query: <a class="vael-type-link" href="#sqlfragment">SqlFragment</a> | <a class="vael-type-link" href="#anyselectbuilder">AnySelectBuilder</a>&lt;Row&gt; | <a class="vael-type-link" href="#anymutationbuilder">AnyMutationBuilder</a>&lt;Row&gt;,
  options?: <a class="vael-type-link" href="#dbqueryoptions">DbQueryOptions</a>,
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;Row[]&gt;;</code></pre>

Query a bounded batch of rows as plain objects keyed by column name.

Bounded by `RowLimit::default()` (1,000 rows, 1 MiB) unless overridden
via `options`. Signed 64-bit integer columns (`i64`) return `number`
within `[Number.MIN_SAFE_INTEGER, Number.MAX_SAFE_INTEGER]` and `bigint`
outside it.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>query(sql, params?, options?)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>sql</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>params</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#dbparams">DbParams</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#dbqueryoptions">DbQueryOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#dbrow">DbRow</a>[]&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>query(query, options?)</code></div><p>Execute a <code>SqlFragment</code>, <code>SelectBuilder</code>, or <code>RETURNING</code> mutation builder and return all matching rows.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>query</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#sqlfragment">SqlFragment</a> | <a class="vael-type-link" href="#anyselectbuilder">AnySelectBuilder</a>&lt;Row&gt; | <a class="vael-type-link" href="#anymutationbuilder">AnyMutationBuilder</a>&lt;Row&gt;</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#dbqueryoptions">DbQueryOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;Row[]&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>query</code> is not a string, <code>SqlFragment</code>, or query builder.</li><li><code>DbError</code> — (<code>&quot;CLOSED&quot;</code>, <code>&quot;INVALID_PARAM&quot;</code>, <code>&quot;SQL&quot;</code>, <code>&quot;PARAMETER&quot;</code>, <code>&quot;DATABASE&quot;</code>) on closed handle, invalid SQL/params, limit exceeded, or database error.</li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { openSqlite } from "vael:db";

await using db = await openSqlite(":memory:");
const rows = await db.query("SELECT id, name FROM users WHERE role = ?", ["admin"], {
  maxRows: 100,
});
console.log(rows);
```

```ts
import { openSqlite, select } from "vael:db";

await using db = await openSqlite(":memory:");
const rows = await db.query(select("users").select("id", "name").limit(10));
console.log(rows);
```

#### DatabaseHandle.queryOne

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>queryOne(sql: <span class="vael-tok-kw">string</span>, params?: <a class="vael-type-link" href="#dbparams">DbParams</a>, options?: <a class="vael-type-link" href="#dbqueryoptions">DbQueryOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#dbrow">DbRow</a> | <span class="vael-tok-kw">null</span>&gt;;
queryOne&lt;Row = <a class="vael-type-link" href="#dbrow">DbRow</a>&gt;(
  query: <a class="vael-type-link" href="#sqlfragment">SqlFragment</a> | <a class="vael-type-link" href="#anyselectbuilder">AnySelectBuilder</a>&lt;Row&gt; | <a class="vael-type-link" href="#anymutationbuilder">AnyMutationBuilder</a>&lt;Row&gt;,
  options?: <a class="vael-type-link" href="#dbqueryoptions">DbQueryOptions</a>,
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;Row | <span class="vael-tok-kw">null</span>&gt;;</code></pre>

Query at most one row, or `null` when no row matched.
Rejects with `code === "CARDINALITY"` if more than one row matched.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>queryOne(sql, params?, options?)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>sql</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>params</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#dbparams">DbParams</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#dbqueryoptions">DbQueryOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#dbrow">DbRow</a> | <span class="vael-tok-kw">null</span>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>queryOne(query, options?)</code></div><p>Execute a <code>SqlFragment</code>, <code>SelectBuilder</code>, or <code>RETURNING</code> mutation builder and return at most one row (<code>null</code> if none, <code>CARDINALITY</code> if &gt;1).</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>query</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#sqlfragment">SqlFragment</a> | <a class="vael-type-link" href="#anyselectbuilder">AnySelectBuilder</a>&lt;Row&gt; | <a class="vael-type-link" href="#anymutationbuilder">AnyMutationBuilder</a>&lt;Row&gt;</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#dbqueryoptions">DbQueryOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;Row | <span class="vael-tok-kw">null</span>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>query</code> is not a string, <code>SqlFragment</code>, or query builder.</li><li><code>DbError</code> — (<code>&quot;CARDINALITY&quot;</code>, <code>&quot;CLOSED&quot;</code>, <code>&quot;INVALID_PARAM&quot;</code>, <code>&quot;SQL&quot;</code>, <code>&quot;PARAMETER&quot;</code>, <code>&quot;DATABASE&quot;</code>) if more than 1 row matches or on query failure.</li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { openSqlite } from "vael:db";

await using db = await openSqlite(":memory:");
const user = await db.queryOne("SELECT id, name FROM users WHERE id = ?", [1]);
console.log(user);
```

```ts
import { openSqlite, sql } from "vael:db";

await using db = await openSqlite(":memory:");
const user = await db.queryOne<{ id: number }>(sql`SELECT id FROM users WHERE email = ${"ada@example.com"}`);
console.log(user?.id);
```

#### DatabaseHandle.close

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>close(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Close a pool handle and wait for worker cleanup (idempotent).
On a `Transaction`, calling `close()` directly throws `DbError` (`code === "SQL"`).

Prefer explicit `close()`/`await using` (DB-05): a handle that becomes
unreachable without closing is reclaimed by a `FinalizationRegistry`
fallback where the engine exposes one, but GC timing is not a cleanup
contract — each `:memory:` pool owns a native worker thread until
closed or finalized.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>DbError</code> — (<code>&quot;SQL&quot;</code>) when called directly on a <code>Transaction</code> handle (idempotent on <code>Database</code>).</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { openSqlite } from "vael:db";

const db = await openSqlite(":memory:");
try {
  console.log(db.dialect);
} finally {
  await db.close();
}
```

#### DatabaseHandle.[Symbol.asyncDispose]

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>[Symbol.asyncDispose](): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Async disposal hook (`await using`). Closes a `Database` pool; on a
`Transaction` handle, resolves cleanly as a no-op because the enclosing
`transaction()` / `savepoint()` owns commit and rollback.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { openSqlite } from "vael:db";

await using db = await openSqlite(":memory:");
await db.execute("CREATE TABLE t (id INTEGER PRIMARY KEY)");
```

### Transaction

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> Transaction&lt;DB = <a class="vael-type-link" href="#dbschema">DbSchema</a>&gt; <span class="vael-tok-kw">extends</span> <a class="vael-type-link" href="#databasehandle">DatabaseHandle</a>&lt;DB&gt; {
  savepoint&lt;R&gt;(name: <span class="vael-tok-kw">string</span>, fn: (sp: <a class="vael-type-link" href="#transaction">Transaction</a>&lt;DB&gt;) =&gt; <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;R&gt; | R): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;R&gt;;
  transaction&lt;R&gt;(fn: (tx: <a class="vael-type-link" href="#transaction">Transaction</a>&lt;DB&gt;) =&gt; <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;R&gt; | R): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;R&gt;;
}</code></pre>

Active single-connection database transaction with nested savepoint support.

<div class="vael-api-sublabel">Methods</div>

#### Transaction.savepoint

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>savepoint&lt;R&gt;(name: <span class="vael-tok-kw">string</span>, fn: (sp: <a class="vael-type-link" href="#transaction">Transaction</a>&lt;DB&gt;) =&gt; <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;R&gt; | R): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;R&gt;;</code></pre>

Execute `fn` inside a named SQL savepoint (`SAVEPOINT` -> `RELEASE` on
resolve, `ROLLBACK TO` + `RELEASE` on reject).

Concurrent overlapping `savepoint()` calls on the same handle reject with
`DbError` (`code === "SQL"`); use nested `sp.savepoint(...)` on the child
handle or await sequential calls instead.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>fn</code></td><td><code class="vael-type-inline">(sp: <a class="vael-type-link" href="#transaction">Transaction</a>&lt;DB&gt;) =&gt; <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;R&gt; | R</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;R&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>DbError</code> — (<code>&quot;CLOSED&quot;</code>, <code>&quot;INVALID_PARAM&quot;</code>, <code>&quot;SQL&quot;</code>, <code>&quot;DATABASE&quot;</code>) on invalid name, overlapping savepoint, max nesting depth (64), or SQL failure (and rethrows callback errors).</li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { openSqlite } from "vael:db";

await using db = await openSqlite(":memory:");
await db.transaction(async (tx) => {
  await tx.insertInto("users").values({ name: "Ada" }).execute();
  await tx.savepoint("optional_step", async (sp) => {
    await sp.insertInto("audit").values({ msg: "ok" }).execute();
  });
});
```

```ts
import { openSqlite } from "vael:db";

await using db = await openSqlite(":memory:");
await db.transaction(async (tx) => {
  await tx.insertInto("users").values({ name: "Ada" }).execute();
  await tx.savepoint("nested_outer", async (sp1) => {
    await sp1.savepoint("nested_inner", async (sp2) => {
      await sp2.execute("INSERT INTO logs (msg) VALUES (?)", ["inner"]);
    });
  }).catch(() => {});
});
```

#### Transaction.transaction

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>transaction&lt;R&gt;(fn: (tx: <a class="vael-type-link" href="#transaction">Transaction</a>&lt;DB&gt;) =&gt; <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;R&gt; | R): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;R&gt;;</code></pre>

Nested `transaction()` calls on an active transaction handle always
reject with `DbError` (`code === "SQL"`); use `savepoint()` instead.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>fn</code></td><td><code class="vael-type-inline">(tx: <a class="vael-type-link" href="#transaction">Transaction</a>&lt;DB&gt;) =&gt; <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;R&gt; | R</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;R&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>DbError</code> — (<code>&quot;SQL&quot;</code>) always on an active <code>Transaction</code> handle (use <code>savepoint()</code> instead).</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { openSqlite } from "vael:db";

await using db = await openSqlite(":memory:");
await db.transaction(async (tx) => {
  await tx.savepoint("inner", async (sp) => {
    await sp.execute("SELECT 1");
  });
});
```

### Database

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> Database&lt;DB = <a class="vael-type-link" href="#dbschema">DbSchema</a>&gt; <span class="vael-tok-kw">extends</span> <a class="vael-type-link" href="#databasehandle">DatabaseHandle</a>&lt;DB&gt; {
  <span class="vael-tok-kw">readonly</span> __vaelDatabaseBrand: <span class="vael-tok-kw">true</span>;
  transaction&lt;R&gt;(fn: (tx: <a class="vael-type-link" href="#transaction">Transaction</a>&lt;DB&gt;) =&gt; <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;R&gt; | R): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;R&gt;;
}</code></pre>

Handle to an open database pool.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>__vaelDatabaseBrand</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">true</span></code></td><td>Opaque brand present only on genuine <code>Database</code> handles returned by <code>open()</code>/<code>openSqlite()</code> (type-level only; never constructed by user code). It makes <code>vael:db/migrate</code>'s <code>MigrationDatabase</code>/ <code>MigrationTarget</code> reject hand-written structural <code>{ dialect, close }</code> lookalikes at compile time while accepting any <code>Database&lt;Schema&gt;</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.22</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### Database.transaction

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>transaction&lt;R&gt;(fn: (tx: <a class="vael-type-link" href="#transaction">Transaction</a>&lt;DB&gt;) =&gt; <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;R&gt; | R): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;R&gt;;</code></pre>

Execute `fn` inside a database transaction (`COMMIT` on resolve, `ROLLBACK` on reject).

Inside the callback use only the `tx` handle (DB-06): on a
single-connection pool (`max_connections: 1`, always for `:memory:`)
the transaction holds the pool's only session, so pool-level calls on
the outer `Database` handle — including a nested `transaction()` —
reject immediately with `reason: "ReentrantPoolAccess"` instead of
deadlocking; await the transaction promise before reusing the handle
(overlapping `transaction()` calls on such a pool likewise reject —
serialize them). Driver-specific recovery: on SQLite, statement-local
errors caught inside the callback (constraint violations, invalid
SQL, busy, overflow) do not abort the transaction (DB-07) -- the
failed statement rolls back alone (per-statement savepoint) and
earlier work commits. On PostgreSQL (and other providers) a failed
statement aborts the whole transaction: subsequent statements fail
until rollback, unless the statement ran inside `tx.savepoint()`,
whose rollback restores the transaction to a usable state. Only
unrecoverable failures (lost connection, unknown write outcome,
failed savepoint rollback/release) poison the transaction
(`reason: "TransactionPoisoned"`); `tx.savepoint()` is the recoverable
unit when you need partial rollback of caught errors on any driver.
Committing while child savepoints are still active is rejected
(`reason: "SavepointsPending"`) instead of racing savepoint cleanup.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>fn</code></td><td><code class="vael-type-inline">(tx: <a class="vael-type-link" href="#transaction">Transaction</a>&lt;DB&gt;) =&gt; <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;R&gt; | R</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;R&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>DbError</code> — (<code>&quot;CLOSED&quot;</code>, <code>&quot;SQL&quot;</code>, <code>&quot;DATABASE&quot;</code>) on closed handle or transaction failure (and rethrows callback errors after <code>ROLLBACK</code>).</li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { openSqlite } from "vael:db";

await using db = await openSqlite(":memory:");
const userId = await db.transaction(async (tx) => {
  const row = await tx.insertInto("users").values({ name: "Ada" }).returning("id").one();
  await tx.insertInto("profiles").values({ user_id: row.id }).execute();
  return row.id;
});
console.log(userId);
```

```ts
import { openSqlite } from "vael:db";

await using db = await openSqlite(":memory:");
await db.transaction(async (tx) => {
  await tx.sql`UPDATE accounts SET balance = balance - ${100} WHERE id = ${1}`.execute();
  await tx.sql`UPDATE accounts SET balance = balance + ${100} WHERE id = ${2}`.execute();
});
```

## Type Aliases

### DbDialect

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> DbDialect = <span class="vael-tok-str">&quot;sqlite&quot;</span> | <span class="vael-tok-str">&quot;postgres&quot;</span> | <span class="vael-tok-str">&quot;mysql&quot;</span> | <span class="vael-tok-str">&quot;mariadb&quot;</span> | <span class="vael-tok-str">&quot;mssql&quot;</span>;</code></pre>

SQL dialect identifier exposed on `Database.dialect` and `Transaction.dialect`.

### DbRow

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> DbRow = <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;;</code></pre>

Plain database result row record.

Result value types follow the provider's declared column type (DB-10):
a `JSON`-declared column's text is parsed into a JS object/array, the
same text in a `TEXT` column stays a `string`; `DECIMAL`/`NUMERIC`
columns surface as `string`; `BOOLEAN` columns surface as `number`
(`1`/`0`, the declared type only types `NULL`s); integers beyond
`±(2^53 - 1)` surface as `bigint`; blobs surface as `Uint8Array`;
`UUID`/`DATE`/`TIMESTAMP` values surface as ISO `string`s. Tightening a
column from `TEXT` to `JSON` therefore changes the JS type of identical
payloads — query the declared type you store, or cast in SQL.

### DbSchema

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> DbSchema = <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;&gt;;</code></pre>

Optional schema map (`{ tableName: { colName: colType } }`) for generic
autocomplete and row inference on `open<DB>()` / `openSqlite<DB>()`.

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

### DbConstraintKind

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> DbConstraintKind = <span class="vael-tok-str">&quot;Unique&quot;</span> | <span class="vael-tok-str">&quot;ForeignKey&quot;</span> | <span class="vael-tok-str">&quot;NotNull&quot;</span> | <span class="vael-tok-str">&quot;Check&quot;</span>;</code></pre>

Static constraint classification reported on `DbError.constraintKind`.

### DbConfig

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> DbConfig = <a class="vael-type-link" href="#sqlitedbconfig">SqliteDbConfig</a> | <a class="vael-type-link" href="#networkdbconfig">NetworkDbConfig</a>;</code></pre>

Strict JSON configuration accepted by `open(config)`.

### DbParamValue

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> DbParamValue =
  | <span class="vael-tok-kw">null</span>
  | <span class="vael-tok-kw">boolean</span>
  | <span class="vael-tok-kw">number</span>
  | <span class="vael-tok-kw">bigint</span>
  | <span class="vael-tok-kw">string</span>
  | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>
  | <a class="vael-type-link" href="#dbtypedparam">DbTypedParam</a>;</code></pre>

Single scalar, binary, or typed SQL parameter value.

Parameter values are snapshotted (detached clones for
`Uint8Array`/`Date`/typed-parameter wrappers) when they are bound
into a fragment or a statement call, so later mutation of the
caller's value cannot change the bound input. A detached or
out-of-bounds resizable-`ArrayBuffer` `Uint8Array` view throws
`TypeError` at bind time (a synchronous throw for fragment
construction, a rejection from async transaction terminals)
rather than binding as an empty blob. Fragment-construction
bounds are documented on `SqlFragment`.

### DbParams

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> DbParams =
  | <span class="vael-tok-kw">undefined</span>
  | <span class="vael-tok-kw">null</span>
  | <span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#dbparamvalue">DbParamValue</a>[]
  | <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <a class="vael-type-link" href="#dbparamvalue">DbParamValue</a>&gt;;</code></pre>

Positional (`?`) or named (`@name`) parameters for a SQL statement.

### CompareOp

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> CompareOp =
  | <span class="vael-tok-str">&quot;=&quot;</span>
  | <span class="vael-tok-str">&quot;==&quot;</span>
  | <span class="vael-tok-str">&quot;eq&quot;</span>
  | <span class="vael-tok-str">&quot;!=&quot;</span>
  | <span class="vael-tok-str">&quot;&lt;&gt;&quot;</span>
  | <span class="vael-tok-str">&quot;ne&quot;</span>
  | <span class="vael-tok-str">&quot;&lt;&quot;</span>
  | <span class="vael-tok-str">&quot;lt&quot;</span>
  | <span class="vael-tok-str">&quot;&lt;=&quot;</span>
  | <span class="vael-tok-str">&quot;le&quot;</span>
  | <span class="vael-tok-str">&quot;lte&quot;</span>
  | <span class="vael-tok-str">&quot;&gt;&quot;</span>
  | <span class="vael-tok-str">&quot;gt&quot;</span>
  | <span class="vael-tok-str">&quot;&gt;=&quot;</span>
  | <span class="vael-tok-str">&quot;ge&quot;</span>
  | <span class="vael-tok-str">&quot;gte&quot;</span>
  | <span class="vael-tok-str">&quot;like&quot;</span>
  | <span class="vael-tok-str">&quot;notLike&quot;</span>
  | <span class="vael-tok-str">&quot;ilike&quot;</span>
  | <span class="vael-tok-str">&quot;iLike&quot;</span>
  | <span class="vael-tok-str">&quot;notIlike&quot;</span>
  | <span class="vael-tok-str">&quot;notILike&quot;</span>;</code></pre>

Supported binary comparison operators for fluent `where()` / `orWhere()` calls.

## Constants

### sql

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> sql: <a class="vael-type-link" href="#sqltag">SqlTag</a>;</code></pre>

Safe SQL tagged template and parameter/identifier helpers.

### func

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> func: {
  &lt;V = <span class="vael-tok-kw">unknown</span>&gt;(name: <span class="vael-tok-kw">string</span>, ...args: <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">unknown</span>[]): <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;V&gt;;
  distinct&lt;V = <span class="vael-tok-kw">unknown</span>&gt;(name: <span class="vael-tok-kw">string</span>, ...args: <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">unknown</span>[]): <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;V&gt;;
};</code></pre>

Construct a validated SQL function call expression (`func("COUNT", "*")`).

<div class="vael-api-sublabel">Call Signature</div>
<pre class="vael-sig"><code>&lt;V = <span class="vael-tok-kw">unknown</span>&gt;(name: <span class="vael-tok-kw">string</span>, ...args: <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">unknown</span>[]): <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;V&gt;;</code></pre>

Construct a validated SQL function call expression (`name(...args)`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>...args</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">unknown</span>[]</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;V&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { col, func, select } from "vael:db";

const q = select("users").select({
  total: func<number>("COUNT", "*"),
  firstEmail: func<string>("MIN", col("email")),
});
console.log(q.toSql("sqlite"));
```

<div class="vael-api-sublabel">Methods</div>

#### func.distinct

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>distinct&lt;V = <span class="vael-tok-kw">unknown</span>&gt;(name: <span class="vael-tok-kw">string</span>, ...args: <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">unknown</span>[]): <a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;V&gt;;</code></pre>

Construct a validated SQL aggregate call with `DISTINCT` (`name(DISTINCT ...args)`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>...args</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">unknown</span>[]</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#dbexpr">DbExpr</a>&lt;V&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { col, func, select } from "vael:db";

const q = select("orders").select({
  uniqueBuyers: func.distinct<number>("COUNT", col("user_id")),
});
console.log(q.toSql("sqlite"));
```
