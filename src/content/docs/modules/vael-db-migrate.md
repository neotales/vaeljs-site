---
title: "vael:db/migrate"
description: "Deterministic SQL migration loader, dry-run planner, multi-driver runner, and reconciliation API for `vael:db/migrate`."
---

Deterministic SQL migration loader, dry-run planner, multi-driver runner,
and reconciliation API for `vael:db/migrate`.

Available in the `vjs` (`vaeljs`) runtime by default and in `vaeljs-lite-core` /
`vjs-lite` via the opt-in `vael-db`..`vael-db-all` Cargo features (not
available on `wasm32`).
Supports paired `NNNN_name.up.sql` / `NNNN_name.down.sql` files and
single-file `NNNN_name.sql` migrations (`-- migrate:up` / `-- migrate:down`),
dialect identifier bindings, read-only `status()` / `plan()`, safe
`--step` / `--to` prefix planning, and MySQL/MariaDB dirty reconciliation.

<div class="vael-api-header-card">
  <div class="vael-api-header-row">
    <span class="vael-api-spec"><code>import ... from "vael:db/migrate"</code></span>
    <div class="vael-api-pills"><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span> <span class="vael-pill vael-pill-v8">vjs (V8)</span></div>
  </div>
  <div class="vael-api-feature"><strong>Cargo feature:</strong> <code>vael-db</code> (SQLite enabled by default in <code>vaeljs-core</code>; opt-in network drivers <code>vael-db-postgres</code>, <code>vael-db-mysql</code>, <code>vael-db-mariadb</code>, <code>vael-db-mssql</code>, <code>vael-db-all</code>; off-by-default opt-in <code>vael-db</code>..<code>vael-db-all</code> + <code>tokio-reactor</code> in <code>vaeljs-lite-core</code> / <code>vjs-lite</code>)</div>
  <div class="vael-api-note">Enabled by default in <code>vjs</code> (<code>vaeljs-core</code>) and available in <code>vjs-lite</code> / <code>vaeljs-lite-core</code> via opt-in <code>vael-db</code>..<code>vael-db-all</code> Cargo features (with <code>tokio-reactor</code> / <code>RuntimeOptions::with_tokio_handle</code>); not available on <code>wasm32</code>.</div>
</div>

## Example

```ts
import { openSqlite } from "vael:db";
import { plan, status, up } from "vael:db/migrate";

await using db = await openSqlite(":memory:");
const before = await status(db, "./migrations");
if (before.pending.length > 0) {
  const dryRun = await plan(db, "./migrations");
  console.log("Steps:", dryRun.steps.length);
  await up(db, "./migrations");
}
```

Vanilla-JS custom provider handles and configs are accepted anywhere
a native handle/config is:

```ts
import { defineDbProvider, open, registerDbProvider } from "vael:db";
import { status, up } from "vael:db/migrate";

const d1 = defineDbProvider({
  name: "cloudflare-d1",
  dialect: "sqlite",
  open: async (config) => ({
    query: (sqlText, params) => d1Query(config.options, sqlText, params),
    execute: (sqlText, params) => d1Execute(config.options, sqlText, params),
  }),
});
registerDbProvider(d1);
await using db = await open({ driver: "cloudflare-d1", options: { accountId: "a" } });
console.log((await status(db, "./migrations")).pending.length);
await up(db, "./migrations");
// Or pass the config directly (opened and closed for the call):
await up({ driver: "cloudflare-d1", options: { accountId: "a" } }, "./migrations");
await up({ provider: d1, options: { accountId: "a" } }, "./migrations");
```

<div class="vael-api-toc">
<div class="vael-api-toc-title">API Symbols</div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Functions (8)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#loadmigrations"><div class="vael-api-toc-name"><code>loadMigrations</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Load and validate SQL migrations from a local directory.</div></a>
<a class="vael-api-toc-item" href="#status"><div class="vael-api-toc-name"><code>status</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Inspect applied, pending, drift, and dirty state without creating or modifying ledger tables.</div></a>
<a class="vael-api-toc-item" href="#plan"><div class="vael-api-toc-name"><code>plan</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Validate history and render planned <code>up</code> or <code>down</code> steps without executing writes.</div></a>
<a class="vael-api-toc-item" href="#up"><div class="vael-api-toc-name"><code>up</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Apply pending <code>up</code> migrations (all, <code>--step</code>, or <code>--to</code>) atomically where supported.</div></a>
<a class="vael-api-toc-item" href="#down"><div class="vael-api-toc-name"><code>down</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Revert applied migrations (defaults to <code>step: 1</code>; never rolls back all implicitly).</div></a>
<a class="vael-api-toc-item" href="#verify"><div class="vael-api-toc-name"><code>verify</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Verify local migration files and optionally verify consistency with a target database ledger.</div></a>
<a class="vael-api-toc-item" href="#reconcile"><div class="vael-api-toc-name"><code>reconcile</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Clear a dirty migration marker on MySQL or MariaDB after manual operator inspection.</div></a>
<a class="vael-api-toc-item" href="#flatten"><div class="vael-api-toc-name"><code>flatten</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Replace an exact applied legacy history with an irreversible baseline on SQLite or PostgreSQL.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Interfaces (19)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#migrationdatabase"><div class="vael-api-toc-name"><code>MigrationDatabase</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Opaque branded database handle accepted as a migration target.</div></a>
<a class="vael-api-toc-item" href="#loadedmigration"><div class="vael-api-toc-name"><code>LoadedMigration</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Validated migration definition returned by <code>loadMigrations()</code>.</div></a>
<a class="vael-api-toc-item" href="#loadmigrationsoptions"><div class="vael-api-toc-name"><code>LoadMigrationsOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Options for <code>loadMigrations()</code>.</div></a>
<a class="vael-api-toc-item" href="#migrateoptions"><div class="vael-api-toc-name"><code>MigrateOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Common ledger and binding options shared by migration operations.</div></a>
<a class="vael-api-toc-item" href="#migrateplanoptions"><div class="vael-api-toc-name"><code>MigratePlanOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Options for dry-run <code>plan()</code>.</div></a>
<a class="vael-api-toc-item" href="#migrateupoptions"><div class="vael-api-toc-name"><code>MigrateUpOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Options for <code>up()</code>.</div></a>
<a class="vael-api-toc-item" href="#migratedownoptions"><div class="vael-api-toc-name"><code>MigrateDownOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Options for <code>down()</code>.</div></a>
<a class="vael-api-toc-item" href="#reconcileoptions"><div class="vael-api-toc-name"><code>ReconcileOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Options for <code>reconcile()</code> on MySQL/MariaDB dirty ledgers.</div></a>
<a class="vael-api-toc-item" href="#flattenoptions"><div class="vael-api-toc-name"><code>FlattenOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Options for <code>flatten()</code> on SQLite and PostgreSQL.</div></a>
<a class="vael-api-toc-item" href="#appliedmigrationinfo"><div class="vael-api-toc-name"><code>AppliedMigrationInfo</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Applied migration entry reported in <code>MigrationStatus</code>.</div></a>
<a class="vael-api-toc-item" href="#pendingmigrationinfo"><div class="vael-api-toc-name"><code>PendingMigrationInfo</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Pending migration entry reported in <code>MigrationStatus</code>.</div></a>
<a class="vael-api-toc-item" href="#migrationdriftinfo"><div class="vael-api-toc-name"><code>MigrationDriftInfo</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Redacted drift summary reported by <code>status()</code>.</div></a>
<a class="vael-api-toc-item" href="#migrationdirtyinfo"><div class="vael-api-toc-name"><code>MigrationDirtyInfo</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">MySQL/MariaDB dirty-ledger marker surfaced by <code>status()</code>.</div></a>
<a class="vael-api-toc-item" href="#migrationstatus"><div class="vael-api-toc-name"><code>MigrationStatus</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Result of read-only <code>status()</code>.</div></a>
<a class="vael-api-toc-item" href="#plannedmigrationstep"><div class="vael-api-toc-name"><code>PlannedMigrationStep</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">One planned step in <code>MigrationPlan</code>.</div></a>
<a class="vael-api-toc-item" href="#migrationplan"><div class="vael-api-toc-name"><code>MigrationPlan</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Result of read-only dry-run <code>plan()</code>.</div></a>
<a class="vael-api-toc-item" href="#migrationsummary"><div class="vael-api-toc-name"><code>MigrationSummary</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Summary of one applied or reverted migration.</div></a>
<a class="vael-api-toc-item" href="#migrationapplyresult"><div class="vael-api-toc-name"><code>MigrationApplyResult</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Result of <code>up()</code> or <code>down()</code>.</div></a>
<a class="vael-api-toc-item" href="#migrationverifyresult"><div class="vael-api-toc-name"><code>MigrationVerifyResult</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Result of <code>verify()</code>.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Type Aliases (4)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#migrationerrorcode"><div class="vael-api-toc-name"><code>MigrationErrorCode</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Error codes thrown on <code>DbError.code</code> by <code>vael:db/migrate</code> operations.</div></a>
<a class="vael-api-toc-item" href="#migrationtarget"><div class="vael-api-toc-name"><code>MigrationTarget</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Database target accepted by <code>vael:db/migrate</code> operations: an open <code>Database</code> handle (native or from a vanilla-JS custom provider), a...</div></a>
<a class="vael-api-toc-item" href="#migrationformat"><div class="vael-api-toc-name"><code>MigrationFormat</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">File authoring format of a loaded migration.</div></a>
<a class="vael-api-toc-item" href="#migrationdirection"><div class="vael-api-toc-name"><code>MigrationDirection</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Direction of a migration plan or apply result.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Constants (1)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#dberror"><div class="vael-api-toc-name"><code>DbError</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Re-exported <code>DbError</code> constructor shared with <code>vael:db</code>.</div></a>
</div></div>
</div>

## Functions

### loadMigrations

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> loadMigrations(
  dir: <span class="vael-tok-kw">string</span>,
  opts?: <a class="vael-type-link" href="#loadmigrationsoptions">LoadMigrationsOptions</a>,
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#loadedmigration">LoadedMigration</a>[]&gt;;</code></pre>

Load and validate SQL migrations from a local directory.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>dir</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Path to the migrations directory.</td></tr><tr><td><code>opts</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#loadmigrationsoptions">LoadMigrationsOptions</a></code></td><td>Optional binding, baseline, and dialect options.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#loadedmigration">LoadedMigration</a>[]&gt;</code> — Frozen array of validated <code>LoadedMigration</code> objects sorted by version.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>DbError</code> — (<code>&quot;MIGRATION_INVALID&quot;</code>, <code>&quot;IO&quot;</code>, <code>&quot;INVALID_PARAM&quot;</code>) on invalid files or bounds.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { loadMigrations } from "vael:db/migrate";

const migrations = await loadMigrations("./migrations", {
  bindings: { app_schema: "public" },
  dialect: "postgres",
});
console.log(migrations.map((m) => `${m.version}_${m.name}`));
```

### status

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> status(
  target: <a class="vael-type-link" href="#migrationtarget">MigrationTarget</a>,
  migrations: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#loadedmigration">LoadedMigration</a>[],
  opts?: <a class="vael-type-link" href="#migrateoptions">MigrateOptions</a>,
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#migrationstatus">MigrationStatus</a>&gt;;</code></pre>

Inspect applied, pending, drift, and dirty state without creating or modifying ledger tables.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>target</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#migrationtarget">MigrationTarget</a></code></td><td>Open <code>Database</code> handle, <code>DbConfig</code> object, or DSN string.</td></tr><tr><td><code>migrations</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#loadedmigration">LoadedMigration</a>[]</code></td><td>Directory path or pre-loaded <code>LoadedMigration[]</code>.</td></tr><tr><td><code>opts</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#migrateoptions">MigrateOptions</a></code></td><td>Optional ledger, schema, module, and binding configuration.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#migrationstatus">MigrationStatus</a>&gt;</code> — Read-only migration status snapshot.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>DbError</code> — (<code>&quot;CLOSED&quot;</code>, <code>&quot;CONFIG&quot;</code>, <code>&quot;DRIVER_UNAVAILABLE&quot;</code>, <code>&quot;INVALID_PARAM&quot;</code>, <code>&quot;MIGRATION_INVALID&quot;</code>, <code>&quot;IO&quot;</code>, <code>&quot;DATABASE&quot;</code>) on invalid target/migrations or I/O/database failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { openSqlite } from "vael:db";
import { status } from "vael:db/migrate";

await using db = await openSqlite("./app.db");
const state = await status(db, "./migrations");
console.log(state.currentVersion, state.pending.length, state.healthy);
```

### plan

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> plan(
  target: <a class="vael-type-link" href="#migrationtarget">MigrationTarget</a>,
  migrations: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#loadedmigration">LoadedMigration</a>[],
  opts?: <a class="vael-type-link" href="#migrateplanoptions">MigratePlanOptions</a>,
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#migrationplan">MigrationPlan</a>&gt;;</code></pre>

Validate history and render planned `up` or `down` steps without executing writes.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>target</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#migrationtarget">MigrationTarget</a></code></td><td>Open <code>Database</code> handle, <code>DbConfig</code> object, or DSN string.</td></tr><tr><td><code>migrations</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#loadedmigration">LoadedMigration</a>[]</code></td><td>Directory path or pre-loaded <code>LoadedMigration[]</code>.</td></tr><tr><td><code>opts</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#migrateplanoptions">MigratePlanOptions</a></code></td><td>Optional direction (<code>&quot;up&quot;</code> | <code>&quot;down&quot;</code>), <code>step</code>, <code>to</code>, and ledger options.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#migrationplan">MigrationPlan</a>&gt;</code> — Ordered dry-run plan.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>DbError</code> — (<code>&quot;CLOSED&quot;</code>, <code>&quot;CONFIG&quot;</code>, <code>&quot;DRIVER_UNAVAILABLE&quot;</code>, <code>&quot;INVALID_PARAM&quot;</code>, <code>&quot;MIGRATION_INVALID&quot;</code>, <code>&quot;MIGRATION_DRIFT&quot;</code>, <code>&quot;MIGRATION_DIRTY&quot;</code>, <code>&quot;MIGRATION_MISSING_DOWN&quot;</code>, <code>&quot;MIGRATION_BASELINE&quot;</code>, <code>&quot;MIGRATION_UNTRACKED_OBJECTS&quot;</code>, <code>&quot;MIGRATION_UNREGISTERED&quot;</code>, <code>&quot;IO&quot;</code>, <code>&quot;DATABASE&quot;</code>) on invalid arguments, drift, dirty state, or missing down script.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { openSqlite } from "vael:db";
import { plan } from "vael:db/migrate";

await using db = await openSqlite("./app.db");
const dryRun = await plan(db, "./migrations", { direction: "up", step: 2 });
for (const step of dryRun.steps) {
  console.log(step.version, step.sql);
}
```

### up

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> up(
  target: <a class="vael-type-link" href="#migrationtarget">MigrationTarget</a>,
  migrations: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#loadedmigration">LoadedMigration</a>[],
  opts?: <a class="vael-type-link" href="#migrateupoptions">MigrateUpOptions</a>,
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#migrationapplyresult">MigrationApplyResult</a>&gt;;</code></pre>

Apply pending `up` migrations (all, `--step`, or `--to`) atomically where supported.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>target</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#migrationtarget">MigrationTarget</a></code></td><td>Open <code>Database</code> handle, <code>DbConfig</code> object, or DSN string.</td></tr><tr><td><code>migrations</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#loadedmigration">LoadedMigration</a>[]</code></td><td>Directory path or pre-loaded <code>LoadedMigration[]</code>.</td></tr><tr><td><code>opts</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#migrateupoptions">MigrateUpOptions</a></code></td><td>Optional <code>step</code>, <code>to</code>, and ledger configuration.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#migrationapplyresult">MigrationApplyResult</a>&gt;</code> — Applied migration summary.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>DbError</code> — (<code>&quot;CLOSED&quot;</code>, <code>&quot;CONFIG&quot;</code>, <code>&quot;DRIVER_UNAVAILABLE&quot;</code>, <code>&quot;INVALID_PARAM&quot;</code>, <code>&quot;MIGRATION_INVALID&quot;</code>, <code>&quot;MIGRATION_DRIFT&quot;</code>, <code>&quot;MIGRATION_DIRTY&quot;</code>, <code>&quot;MIGRATION_UNTRACKED_OBJECTS&quot;</code>, <code>&quot;MIGRATION_LOCK_TIMEOUT&quot;</code>, <code>&quot;IO&quot;</code>, <code>&quot;DATABASE&quot;</code>) on invalid migrations, drift, dirty state, lock timeout, or SQL failure.</li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { openSqlite } from "vael:db";
import { up } from "vael:db/migrate";

await using db = await openSqlite("./app.db");
const result = await up(db, "./migrations");
console.log("Head version:", result.currentVersion, "Applied:", result.applied.length);
```

```ts
import { loadMigrations, up } from "vael:db/migrate";

const migrations = await loadMigrations("./migrations", {
  bindings: { tenant_schema: "billing" },
});
const result = await up("postgres://user:pass@127.0.0.1:5432/app", migrations, {
  module: "billing",
  step: 1,
  bindings: { tenant_schema: "billing" },
});
console.log(result.applied);
```

### down

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> down(
  target: <a class="vael-type-link" href="#migrationtarget">MigrationTarget</a>,
  migrations: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#loadedmigration">LoadedMigration</a>[],
  opts?: <a class="vael-type-link" href="#migratedownoptions">MigrateDownOptions</a>,
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#migrationapplyresult">MigrationApplyResult</a>&gt;;</code></pre>

Revert applied migrations (defaults to `step: 1`; never rolls back all implicitly).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>target</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#migrationtarget">MigrationTarget</a></code></td><td>Open <code>Database</code> handle, <code>DbConfig</code> object, or DSN string.</td></tr><tr><td><code>migrations</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#loadedmigration">LoadedMigration</a>[]</code></td><td>Directory path or pre-loaded <code>LoadedMigration[]</code>.</td></tr><tr><td><code>opts</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#migratedownoptions">MigrateDownOptions</a></code></td><td>Optional <code>step</code>, <code>to</code>, and ledger configuration.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#migrationapplyresult">MigrationApplyResult</a>&gt;</code> — Reverted migration summary.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>DbError</code> — (<code>&quot;CLOSED&quot;</code>, <code>&quot;CONFIG&quot;</code>, <code>&quot;DRIVER_UNAVAILABLE&quot;</code>, <code>&quot;INVALID_PARAM&quot;</code>, <code>&quot;MIGRATION_INVALID&quot;</code>, <code>&quot;MIGRATION_DRIFT&quot;</code>, <code>&quot;MIGRATION_DIRTY&quot;</code>, <code>&quot;MIGRATION_MISSING_DOWN&quot;</code>, <code>&quot;MIGRATION_BASELINE&quot;</code>, <code>&quot;MIGRATION_UNREGISTERED&quot;</code>, <code>&quot;MIGRATION_LOCK_TIMEOUT&quot;</code>, <code>&quot;IO&quot;</code>, <code>&quot;DATABASE&quot;</code>) on missing down script, baseline barrier, drift, dirty state, or lock timeout.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { openSqlite } from "vael:db";
import { down } from "vael:db/migrate";

await using db = await openSqlite("./app.db");
const reverted = await down(db, "./migrations", { step: 1 });
console.log("Reverted to:", reverted.currentVersion);
```

### verify

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> verify(
  migrations: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#loadedmigration">LoadedMigration</a>[],
  target?: <a class="vael-type-link" href="#migrationtarget">MigrationTarget</a> | <span class="vael-tok-kw">null</span>,
  opts?: <a class="vael-type-link" href="#migrateoptions">MigrateOptions</a>,
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#migrationverifyresult">MigrationVerifyResult</a>&gt;;</code></pre>

Verify local migration files and optionally verify consistency with a target database ledger.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>migrations</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#loadedmigration">LoadedMigration</a>[]</code></td><td>Directory path or pre-loaded <code>LoadedMigration[]</code>.</td></tr><tr><td><code>target</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#migrationtarget">MigrationTarget</a> | <span class="vael-tok-kw">null</span></code></td><td>Optional <code>Database</code> handle, <code>DbConfig</code> object, or DSN string.</td></tr><tr><td><code>opts</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#migrateoptions">MigrateOptions</a></code></td><td>Optional ledger, schema, module, and binding configuration.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#migrationverifyresult">MigrationVerifyResult</a>&gt;</code> — Verification summary; throws <code>DbError</code> on drift, dirty state, or invalid files.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>DbError</code> — (<code>&quot;CLOSED&quot;</code>, <code>&quot;CONFIG&quot;</code>, <code>&quot;DRIVER_UNAVAILABLE&quot;</code>, <code>&quot;INVALID_PARAM&quot;</code>, <code>&quot;MIGRATION_INVALID&quot;</code>, <code>&quot;MIGRATION_DRIFT&quot;</code>, <code>&quot;MIGRATION_DIRTY&quot;</code>, <code>&quot;IO&quot;</code>, <code>&quot;DATABASE&quot;</code>) when validation, checksums, or ledger verification fails.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { openSqlite } from "vael:db";
import { verify } from "vael:db/migrate";

const offline = await verify("./migrations");
await using db = await openSqlite("./app.db");
const live = await verify("./migrations", db);
console.log(offline.localCount, live.pendingCount);
```

### reconcile

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> reconcile(target: <a class="vael-type-link" href="#migrationtarget">MigrationTarget</a>, opts: <a class="vael-type-link" href="#reconcileoptions">ReconcileOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Clear a dirty migration marker on MySQL or MariaDB after manual operator inspection.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>target</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#migrationtarget">MigrationTarget</a></code></td><td>Open <code>Database</code> handle, <code>DbConfig</code> object, or DSN string.</td></tr><tr><td><code>opts</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#reconcileoptions">ReconcileOptions</a></code></td><td>Migration set, operator-verified outcome, and ledger options.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>DbError</code> — (<code>&quot;UNSUPPORTED&quot;</code>) on SQLite, PostgreSQL, and SQL Server.<br><br>(<code>&quot;CLOSED&quot;</code>, <code>&quot;CONFIG&quot;</code>, <code>&quot;DRIVER_UNAVAILABLE&quot;</code>, <code>&quot;INVALID_PARAM&quot;</code>, <code>&quot;MIGRATION_INVALID&quot;</code>, <code>&quot;MIGRATION_NOT_DIRTY&quot;</code>, <code>&quot;MIGRATION_UNREGISTERED&quot;</code>, <code>&quot;MIGRATION_LOCK_TIMEOUT&quot;</code>, <code>&quot;IO&quot;</code>, <code>&quot;DATABASE&quot;</code>) when the ledger is clean, unregistered, or reconciliation fails.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { reconcile } from "vael:db/migrate";

await reconcile("mysql://user:pass@127.0.0.1:3306/app", {
  migrations: "./migrations",
  outcome: "notApplied",
});
```

### flatten

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> flatten(target: <a class="vael-type-link" href="#migrationtarget">MigrationTarget</a>, manifest: <a class="vael-type-link" href="#flattenoptions">FlattenOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Replace an exact applied legacy history with an irreversible baseline on SQLite or PostgreSQL.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>target</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#migrationtarget">MigrationTarget</a></code></td><td>Open <code>Database</code> handle, <code>DbConfig</code> object, or DSN string.</td></tr><tr><td><code>manifest</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#flattenoptions">FlattenOptions</a></code></td><td>Legacy migrations, baseline file or definition, and ledger options.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>DbError</code> — (<code>&quot;UNSUPPORTED&quot;</code>) on MySQL, MariaDB, and SQL Server.<br><br>(<code>&quot;CLOSED&quot;</code>, <code>&quot;CONFIG&quot;</code>, <code>&quot;DRIVER_UNAVAILABLE&quot;</code>, <code>&quot;INVALID_PARAM&quot;</code>, <code>&quot;MIGRATION_INVALID&quot;</code>, <code>&quot;MIGRATION_DRIFT&quot;</code>, <code>&quot;MIGRATION_UNREGISTERED&quot;</code>, <code>&quot;MIGRATION_LOCK_TIMEOUT&quot;</code>, <code>&quot;IO&quot;</code>, <code>&quot;DATABASE&quot;</code>) when history mismatches, module is unregistered, or flattening fails.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { openSqlite } from "vael:db";
import { flatten } from "vael:db/migrate";

await using db = await openSqlite("./app.db");
await flatten(db, {
  legacy: "./migrations-legacy",
  baseline: "./migrations/0010_baseline.up.sql",
});
```

## Interfaces

### MigrationDatabase

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> MigrationDatabase {
  <span class="vael-tok-kw">readonly</span> __vaelDatabaseBrand: <span class="vael-tok-kw">true</span>;
  <span class="vael-tok-kw">readonly</span> dialect: import(<span class="vael-tok-str">&quot;vael:db&quot;</span>).DbDialect;
  close(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
}</code></pre>

Opaque branded database handle accepted as a migration target.

Satisfied by any `Database<DB>` regardless of schema generic
parameter `DB`: `Database` carries the `__vaelDatabaseBrand` brand
property, so a genuine handle is assignable while a hand-written
structural lookalike (`{ dialect, close() {} }`, which lacks the
brand) is rejected at compile time. At runtime (DB-12) only a genuine
`Database` handle returned by `vael:db` `open()`/`openSqlite()` is
accepted either way; structural objects are rejected with
`INVALID_PARAM` naming the accepted forms — use `Database` handles,
`DbConfig` objects, or DSN strings as migration targets.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>__vaelDatabaseBrand</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">true</span></code></td><td>Opaque <code>Database</code> brand (type-level only).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.22</span></td></tr><tr><td><code>dialect</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline">import(<span class="vael-tok-str">&quot;vael:db&quot;</span>).DbDialect</code></td><td>Native SQL dialect of this handle.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### MigrationDatabase.close

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>close(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Close the database pool handle.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { openSqlite } from "vael:db";
import { status } from "vael:db/migrate";

const db = await openSqlite(":memory:");
try {
  console.log((await status(db, "./migrations")).pending.length);
} finally {
  await db.close();
}
```

### LoadedMigration

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> LoadedMigration {
  <span class="vael-tok-kw">readonly</span> version: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> name: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> checksum: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> hasDown: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">readonly</span> baseline: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">readonly</span> format: <a class="vael-type-link" href="#migrationformat">MigrationFormat</a>;
  <span class="vael-tok-kw">readonly</span> upSql: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> downSql: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;
  <span class="vael-tok-kw">readonly</span> boundDriver: import(<span class="vael-tok-str">&quot;vael:db&quot;</span>).DbDialect | <span class="vael-tok-kw">null</span>;
}</code></pre>

Validated migration definition returned by `loadMigrations()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>version</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Positive integer version (<code>&gt;= 1</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>name</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Migration name suffix from the filename.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>checksum</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>SHA-256 checksum domain-tagged by <code>neotales-migration-v1</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>hasDown</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether a down migration script is present.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>baseline</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether this migration is marked as an irreversible flatten baseline.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>format</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#migrationformat">MigrationFormat</a></code></td><td>Authoring format (<code>&quot;paired&quot;</code> or <code>&quot;single&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>upSql</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Up SQL text.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>downSql</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span></code></td><td>Down SQL text, or <code>null</code> when irreversible.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>boundDriver</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline">import(<span class="vael-tok-str">&quot;vael:db&quot;</span>).DbDialect | <span class="vael-tok-kw">null</span></code></td><td>Dialect for which identifier bindings have already been applied, or <code>null</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

### LoadMigrationsOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> LoadMigrationsOptions {
  <span class="vael-tok-kw">readonly</span> bindings?: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#readonlytype" target="_blank" rel="noopener">Readonly</a>&lt;<a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span>&gt;&gt;;
  <span class="vael-tok-kw">readonly</span> baselineVersion?: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> dialect?: import(<span class="vael-tok-str">&quot;vael:db&quot;</span>).DbDialect;
}</code></pre>

Options for `loadMigrations()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>bindings</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#readonlytype" target="_blank" rel="noopener">Readonly</a>&lt;<a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span>&gt;&gt;</code></td><td>Identifier bindings (<code>{{key}}</code> -&gt; lowercase SQL identifier).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>baselineVersion</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Optional version number to mark as an irreversible baseline.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>dialect</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">import(<span class="vael-tok-str">&quot;vael:db&quot;</span>).DbDialect</code></td><td>Optional target dialect to eagerly apply <code>bindings</code> and compute dialect checksums.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

### MigrateOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> MigrateOptions {
  <span class="vael-tok-kw">readonly</span> table?: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> schema?: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> module?: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> lockTimeoutMs?: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> managedObjects?: <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[];
  <span class="vael-tok-kw">readonly</span> bindings?: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#readonlytype" target="_blank" rel="noopener">Readonly</a>&lt;<a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span>&gt;&gt;;
  <span class="vael-tok-kw">readonly</span> baselineVersion?: <span class="vael-tok-kw">number</span>;
}</code></pre>

Common ledger and binding options shared by migration operations.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>table</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Ledger table name (<code>[a-z_][a-z0-9_]*</code>, defaults to <code>&quot;_vael_migrations&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>schema</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Target schema for PostgreSQL (<code>&quot;public&quot;</code>) or SQL Server (<code>&quot;dbo&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>module</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Logical module identity in multi-module ledgers (defaults to <code>&quot;app&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>lockTimeoutMs</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Advisory/application lock wait timeout in milliseconds (defaults to <code>30000</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>managedObjects</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[]</code></td><td>Application objects rejected if already present on unregistered first run.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>bindings</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#readonlytype" target="_blank" rel="noopener">Readonly</a>&lt;<a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span>&gt;&gt;</code></td><td>Identifier placeholder bindings (<code>{{key}}</code> -&gt; lowercase SQL identifier).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>baselineVersion</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Optional version number to mark as an irreversible baseline.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

### MigratePlanOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> MigratePlanOptions <span class="vael-tok-kw">extends</span> <a class="vael-type-link" href="#migrateoptions">MigrateOptions</a> {
  <span class="vael-tok-kw">readonly</span> direction?: <a class="vael-type-link" href="#migrationdirection">MigrationDirection</a>;
  <span class="vael-tok-kw">readonly</span> step?: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> to?: <span class="vael-tok-kw">number</span>;
}</code></pre>

Options for dry-run `plan()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>direction</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#migrationdirection">MigrationDirection</a></code></td><td>Direction to plan (<code>&quot;up&quot;</code> or <code>&quot;down&quot;</code>, defaults to <code>&quot;up&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>step</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Maximum number of migrations to include (<code>&gt;= 1</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>to</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Target migration version to plan up or down to.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

### MigrateUpOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> MigrateUpOptions <span class="vael-tok-kw">extends</span> <a class="vael-type-link" href="#migrateoptions">MigrateOptions</a> {
  <span class="vael-tok-kw">readonly</span> step?: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> to?: <span class="vael-tok-kw">number</span>;
}</code></pre>

Options for `up()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>step</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Maximum number of pending migrations to apply (<code>&gt;= 1</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>to</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Inclusive target migration version to apply up to.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

### MigrateDownOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> MigrateDownOptions <span class="vael-tok-kw">extends</span> <a class="vael-type-link" href="#migrateoptions">MigrateOptions</a> {
  <span class="vael-tok-kw">readonly</span> step?: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> to?: <span class="vael-tok-kw">number</span>;
}</code></pre>

Options for `down()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>step</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Number of applied migrations to revert (<code>&gt;= 1</code>, defaults to <code>1</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>to</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Target version to revert down to (<code>0</code> reverts all non-baseline migrations).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

### ReconcileOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> ReconcileOptions <span class="vael-tok-kw">extends</span> <a class="vael-type-link" href="#migrateoptions">MigrateOptions</a> {
  <span class="vael-tok-kw">readonly</span> migrations: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#loadedmigration">LoadedMigration</a>[];
  <span class="vael-tok-kw">readonly</span> outcome: <span class="vael-tok-str">&quot;applied&quot;</span> | <span class="vael-tok-str">&quot;reverted&quot;</span> | <span class="vael-tok-str">&quot;notApplied&quot;</span>;
}</code></pre>

Options for `reconcile()` on MySQL/MariaDB dirty ledgers.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>migrations</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#loadedmigration">LoadedMigration</a>[]</code></td><td>Local migration directory path or pre-loaded migrations.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>outcome</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;applied&quot;</span> | <span class="vael-tok-str">&quot;reverted&quot;</span> | <span class="vael-tok-str">&quot;notApplied&quot;</span></code></td><td>Operator-verified outcome of the interrupted script.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

### FlattenOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> FlattenOptions <span class="vael-tok-kw">extends</span> <a class="vael-type-link" href="#migrateoptions">MigrateOptions</a> {
  <span class="vael-tok-kw">readonly</span> migrations?: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#loadedmigration">LoadedMigration</a>[];
  <span class="vael-tok-kw">readonly</span> legacy?: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#loadedmigration">LoadedMigration</a>[];
  <span class="vael-tok-kw">readonly</span> legacyMaxVersion?: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> baseline: <span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#loadedmigration">LoadedMigration</a>;
}</code></pre>

Options for `flatten()` on SQLite and PostgreSQL.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>migrations</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#loadedmigration">LoadedMigration</a>[]</code></td><td>Legacy migration directory path or pre-loaded migrations.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>legacy</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#loadedmigration">LoadedMigration</a>[]</code></td><td>Alias for <code>migrations</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>legacyMaxVersion</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Optional inclusive max version when <code>migrations</code> also contains newer files.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>baseline</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#loadedmigration">LoadedMigration</a></code></td><td>Baseline SQL file path or pre-loaded baseline migration.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

### AppliedMigrationInfo

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> AppliedMigrationInfo {
  <span class="vael-tok-kw">readonly</span> version: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> name: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;
  <span class="vael-tok-kw">readonly</span> checksum: <span class="vael-tok-kw">string</span>;
}</code></pre>

Applied migration entry reported in `MigrationStatus`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>version</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Applied migration version.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>name</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span></code></td><td>Local migration name if present locally, else <code>null</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>checksum</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Recorded SHA-256 checksum.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

### PendingMigrationInfo

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> PendingMigrationInfo {
  <span class="vael-tok-kw">readonly</span> version: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> name: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> checksum: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> hasDown: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">readonly</span> baseline: <span class="vael-tok-kw">boolean</span>;
}</code></pre>

Pending migration entry reported in `MigrationStatus`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>version</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Pending migration version.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>name</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Migration name.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>checksum</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Expected SHA-256 checksum.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>hasDown</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether down SQL is present.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>baseline</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether marked as a flatten baseline.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

### MigrationDriftInfo

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> MigrationDriftInfo {
  <span class="vael-tok-kw">readonly</span> kind: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> message: <span class="vael-tok-kw">string</span>;
}</code></pre>

Redacted drift summary reported by `status()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>kind</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Machine-readable drift kind (<code>&quot;modified&quot;</code>, <code>&quot;history_drift&quot;</code>, etc.).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>message</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Redacted drift description.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

### MigrationDirtyInfo

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> MigrationDirtyInfo {
  <span class="vael-tok-kw">readonly</span> direction: <a class="vael-type-link" href="#migrationdirection">MigrationDirection</a>;
  <span class="vael-tok-kw">readonly</span> stage: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> version: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> checksum: <span class="vael-tok-kw">string</span>;
}</code></pre>

MySQL/MariaDB dirty-ledger marker surfaced by `status()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>direction</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#migrationdirection">MigrationDirection</a></code></td><td>Direction of the interrupted operation.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>stage</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Last persisted stage (<code>&quot;started&quot;</code>, <code>&quot;script_done&quot;</code>, or <code>&quot;script_failed&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>version</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Migration version being processed when interrupted.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>checksum</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Expected SHA-256 checksum.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

### MigrationStatus

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> MigrationStatus {
  <span class="vael-tok-kw">readonly</span> driver: import(<span class="vael-tok-str">&quot;vael:db&quot;</span>).DbDialect;
  <span class="vael-tok-kw">readonly</span> module: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> table: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> initialized: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">readonly</span> healthy: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">readonly</span> currentVersion: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span>;
  <span class="vael-tok-kw">readonly</span> bindingFingerprint: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> applied: <span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#appliedmigrationinfo">AppliedMigrationInfo</a>[];
  <span class="vael-tok-kw">readonly</span> pending: <span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#pendingmigrationinfo">PendingMigrationInfo</a>[];
  <span class="vael-tok-kw">readonly</span> drift: <a class="vael-type-link" href="#migrationdriftinfo">MigrationDriftInfo</a> | <span class="vael-tok-kw">null</span>;
  <span class="vael-tok-kw">readonly</span> dirty: <a class="vael-type-link" href="#migrationdirtyinfo">MigrationDirtyInfo</a> | <span class="vael-tok-kw">null</span>;
}</code></pre>

Result of read-only `status()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>driver</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline">import(<span class="vael-tok-str">&quot;vael:db&quot;</span>).DbDialect</code></td><td>Target database dialect.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>module</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Module identity.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>table</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Ledger table name.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>initialized</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether ledger tables exist and the module is registered.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>healthy</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><code>true</code> when there is neither drift nor a dirty marker.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>currentVersion</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span></code></td><td>Highest applied migration version, or <code>null</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>bindingFingerprint</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Binding fingerprint for the target dialect and bindings.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>applied</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#appliedmigrationinfo">AppliedMigrationInfo</a>[]</code></td><td>Applied migrations recorded in the ledger.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>pending</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#pendingmigrationinfo">PendingMigrationInfo</a>[]</code></td><td>Local migrations not yet applied.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>drift</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#migrationdriftinfo">MigrationDriftInfo</a> | <span class="vael-tok-kw">null</span></code></td><td>Drift information if local definitions disagree with the ledger, else <code>null</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>dirty</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#migrationdirtyinfo">MigrationDirtyInfo</a> | <span class="vael-tok-kw">null</span></code></td><td>Dirty marker on MySQL/MariaDB if reconciliation is required, else <code>null</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

### PlannedMigrationStep

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> PlannedMigrationStep {
  <span class="vael-tok-kw">readonly</span> version: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> name: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> checksum: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> sql: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> batches?: <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[];
}</code></pre>

One planned step in `MigrationPlan`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>version</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Migration version.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>name</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Migration name.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>checksum</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Migration SHA-256 checksum.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>sql</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Dialect-bound SQL script for this step.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>batches</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[]</code></td><td>For SQL Server, pre-split <code>GO</code> batches.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

### MigrationPlan

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> MigrationPlan {
  <span class="vael-tok-kw">readonly</span> driver: import(<span class="vael-tok-str">&quot;vael:db&quot;</span>).DbDialect;
  <span class="vael-tok-kw">readonly</span> direction: <a class="vael-type-link" href="#migrationdirection">MigrationDirection</a>;
  <span class="vael-tok-kw">readonly</span> currentVersion: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span>;
  <span class="vael-tok-kw">readonly</span> targetVersion: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span>;
  <span class="vael-tok-kw">readonly</span> steps: <span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#plannedmigrationstep">PlannedMigrationStep</a>[];
}</code></pre>

Result of read-only dry-run `plan()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>driver</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline">import(<span class="vael-tok-str">&quot;vael:db&quot;</span>).DbDialect</code></td><td>Target database dialect.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>direction</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#migrationdirection">MigrationDirection</a></code></td><td>Planned direction.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>currentVersion</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span></code></td><td>Current applied head version before the plan, or <code>null</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>targetVersion</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span></code></td><td>Projected head version after executing the plan, or <code>null</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>steps</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#plannedmigrationstep">PlannedMigrationStep</a>[]</code></td><td>Ordered steps that would execute.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

### MigrationSummary

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> MigrationSummary {
  <span class="vael-tok-kw">readonly</span> version: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> name: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> checksum: <span class="vael-tok-kw">string</span>;
}</code></pre>

Summary of one applied or reverted migration.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>version</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Migration version.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>name</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Migration name.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>checksum</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Migration SHA-256 checksum.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

### MigrationApplyResult

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> MigrationApplyResult {
  <span class="vael-tok-kw">readonly</span> driver: import(<span class="vael-tok-str">&quot;vael:db&quot;</span>).DbDialect;
  <span class="vael-tok-kw">readonly</span> direction: <a class="vael-type-link" href="#migrationdirection">MigrationDirection</a>;
  <span class="vael-tok-kw">readonly</span> applied: <span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#migrationsummary">MigrationSummary</a>[];
  <span class="vael-tok-kw">readonly</span> currentVersion: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span>;
  <span class="vael-tok-kw">readonly</span> appliedCount: <span class="vael-tok-kw">number</span>;
}</code></pre>

Result of `up()` or `down()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>driver</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline">import(<span class="vael-tok-str">&quot;vael:db&quot;</span>).DbDialect</code></td><td>Target database dialect.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>direction</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#migrationdirection">MigrationDirection</a></code></td><td>Applied direction (<code>&quot;up&quot;</code> or <code>&quot;down&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>applied</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#migrationsummary">MigrationSummary</a>[]</code></td><td>Migrations applied (for <code>up</code>) or reverted (for <code>down</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>currentVersion</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span></code></td><td>Current applied head version after the operation, or <code>null</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>appliedCount</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Total number of applied migrations remaining in the ledger.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

### MigrationVerifyResult

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> MigrationVerifyResult {
  <span class="vael-tok-kw">readonly</span> valid: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">readonly</span> driver: import(<span class="vael-tok-str">&quot;vael:db&quot;</span>).DbDialect | <span class="vael-tok-kw">null</span>;
  <span class="vael-tok-kw">readonly</span> localCount: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> appliedCount: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> pendingCount: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> bindingFingerprint: <span class="vael-tok-kw">string</span>;
}</code></pre>

Result of `verify()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>valid</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Always <code>true</code> when verification succeeds (throws <code>DbError</code> on failure).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>driver</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline">import(<span class="vael-tok-str">&quot;vael:db&quot;</span>).DbDialect | <span class="vael-tok-kw">null</span></code></td><td>Target dialect when verified against a database, or <code>null</code> when offline.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>localCount</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Total number of local migrations validated.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>appliedCount</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Number of applied migrations in the target ledger (<code>0</code> when offline).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>pendingCount</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Number of pending migrations.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>bindingFingerprint</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Binding fingerprint for the validated migration set.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

## Type Aliases

### MigrationErrorCode

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> MigrationErrorCode =
  | import(<span class="vael-tok-str">&quot;vael:db&quot;</span>).DbErrorCode
  | <span class="vael-tok-str">&quot;MIGRATION_INVALID&quot;</span>
  | <span class="vael-tok-str">&quot;MIGRATION_DRIFT&quot;</span>
  | <span class="vael-tok-str">&quot;MIGRATION_DIRTY&quot;</span>
  | <span class="vael-tok-str">&quot;MIGRATION_MISSING_DOWN&quot;</span>
  | <span class="vael-tok-str">&quot;MIGRATION_BASELINE&quot;</span>
  | <span class="vael-tok-str">&quot;MIGRATION_UNTRACKED_OBJECTS&quot;</span>
  | <span class="vael-tok-str">&quot;MIGRATION_UNREGISTERED&quot;</span>
  | <span class="vael-tok-str">&quot;MIGRATION_NOT_DIRTY&quot;</span>
  | <span class="vael-tok-str">&quot;MIGRATION_LOCK_TIMEOUT&quot;</span>
  | <span class="vael-tok-str">&quot;UNSUPPORTED&quot;</span>
  | <span class="vael-tok-str">&quot;IO&quot;</span>;</code></pre>

Error codes thrown on `DbError.code` by `vael:db/migrate` operations.

### MigrationTarget

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> MigrationTarget =
  | <a class="vael-type-link" href="#migrationdatabase">MigrationDatabase</a>
  | import(<span class="vael-tok-str">&quot;vael:db&quot;</span>).DbConfig
  | import(<span class="vael-tok-str">&quot;vael:db&quot;</span>).CustomDbConfig
  | <span class="vael-tok-kw">string</span>;</code></pre>

Database target accepted by `vael:db/migrate` operations: an open
`Database` handle (native or from a vanilla-JS custom provider), a
`DbConfig` object, a custom provider config
(`{ driver: "cloudflare-d1", options }` by registered name, or
`{ provider, options }` inline — opened and closed for the call), or
a DSN string (`sqlite:`, `postgres://`, `mysql://`, `mariadb://`,
`mssql://`).

Custom targets run the identical prepared-migration pipeline
(Rust loader/binder/`neotales-migration-v1` checksums/batch
splitting) and ledger semantics as native targets, executing the
`_vael_migrations` tracking table through the custom handle, and
return the exact same frozen result shapes and `DbError` codes
(`MIGRATION_DRIFT`, `MIGRATION_DIRTY`, `MIGRATION_MISSING_DOWN`,
`MIGRATION_NOT_DIRTY`, ...). Structural `{ dialect, close }`
lookalikes are still rejected at runtime (DB-12).

### MigrationFormat

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> MigrationFormat = <span class="vael-tok-str">&quot;paired&quot;</span> | <span class="vael-tok-str">&quot;single&quot;</span>;</code></pre>

File authoring format of a loaded migration.

### MigrationDirection

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> MigrationDirection = <span class="vael-tok-str">&quot;up&quot;</span> | <span class="vael-tok-str">&quot;down&quot;</span>;</code></pre>

Direction of a migration plan or apply result.

## Constants

### DbError

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> DbError: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:db&quot;</span>).DbError;</code></pre>

Re-exported `DbError` constructor shared with `vael:db`.
