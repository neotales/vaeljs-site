---
title: "Databases with vael:db"
description: Safe SQL templates, native SQL drivers, custom HTTP providers, transactions, and migrations.
---

[`vael:db`](/modules/vael-db/) compiles SQL and connects native drivers or custom providers. Close handles with `await using`; install the required native driver feature for network databases.

## SQLite

```ts
import { open } from "vael:db";

await using memory = await open({ driver: "sqlite", database: ":memory:" });
await memory.execute("CREATE TABLE items (id INTEGER PRIMARY KEY, name TEXT)");
await memory.insertInto("items").values({ name: "Ada" }).execute();
const rows = await memory.from("items").select("id", "name").all();

await using fileDb = await open({
  driver: "sqlite",
  database: "./app.db",
  max_connections: 1,
  options: { journalMode: "WAL", busyTimeoutMs: 5000, foreignKeys: true, synchronous: "NORMAL", cacheSize: -2000 },
});
await fileDb.execute("CREATE TABLE IF NOT EXISTS settings (key TEXT PRIMARY KEY, value TEXT)");
```

Connection-scoped `foreignKeys`, `synchronous`, and `cacheSize` require a single-connection pool.

## PostgreSQL

```ts
import { open } from "vael:db";
import { get } from "vael:os/env";

await using db = await open({
  driver: "postgres", host: "db.example", database: "app", user: get("PG_USER"), password: get("PG_PASSWORD"),
  tlsMode: "verifyFull", caFile: "./certs/ca.pem", max_connections: 8, connect_timeout_ms: 10_000,
  options: { applicationName: "vael-app", statementTimeoutMs: 5000, searchPath: "app, public" },
});
const rows = await db.sql`SELECT id, email FROM users WHERE id = ${1}`.all();
```

## MySQL and MariaDB

```ts
import { open } from "vael:db";
import { get } from "vael:os/env";

await using mysql = await open({
  driver: "mysql", host: get("MYSQL_HOST"), database: get("MYSQL_DATABASE"),
  user: get("MYSQL_USER"), password: get("MYSQL_PASSWORD"),
  max_connections: 8, connect_timeout_ms: 10_000,
  options: { connectTimeoutMs: 5000, trustServerCertificate: false },
});
await mysql.execute("SELECT 1");

await using maria = await open({
  driver: "mariadb", host: get("MARIADB_HOST"), database: get("MARIADB_DATABASE"),
  user: get("MARIADB_USER"), password: get("MARIADB_PASSWORD"),
  options: { connectTimeoutMs: 5000, trustServerCertificate: false },
});
await maria.execute("SELECT 1");
```

## Microsoft SQL Server (MSSQL)

```ts
import { open } from "vael:db";
import { get } from "vael:os/env";

await using db = await open({
  driver: "mssql", host: get("MSSQL_HOST"), database: get("MSSQL_DATABASE"),
  user: get("MSSQL_USER"), password: get("MSSQL_PASSWORD"),
  max_connections: 8, connect_timeout_ms: 10_000,
  options: { connectTimeoutMs: 5000, trustServerCertificate: false },
});
await db.execute("SELECT 1");
```

Use only supported per-driver options: common network options include `connectTimeoutMs` and `trustServerCertificate`; PostgreSQL also supports `applicationName`, `statementTimeoutMs`, and `searchPath`.

## Cloudflare D1 custom provider

The provider receives dialect-compiled SQL and positional parameters. This adapter uses the Cloudflare REST API and reports both returned rows and affected-row count.

```ts
import { defineDbProvider, open, registerDbProvider } from "vael:db";
import { get } from "vael:os/env";

const d1Post = async (opts: { accountId: string; databaseId: string; apiToken: string }, sqlText: string, params: unknown[]) => {
  const url = `https://api.cloudflare.com/client/v4/accounts/${opts.accountId}/d1/database/${opts.databaseId}/query`;
  const response = await fetch(url, {
    method: "POST",
    headers: { Authorization: `Bearer ${opts.apiToken}`, "Content-Type": "application/json" },
    body: JSON.stringify({ sql: sqlText, params }),
  });
  if (!response.ok) throw new Error(`D1 HTTP ${response.status}: ${await response.text()}`);
  const payload = await response.json() as { success: boolean; errors?: Array<{ message: string }>; result?: Array<{ results?: Record<string, unknown>[]; meta?: { changes?: number } }> };
  if (!payload.success) throw new Error(payload.errors?.map((error) => error.message).join("; ") || "D1 query failed");
  return payload.result?.[0];
};

const d1 = defineDbProvider<{ accountId: string; databaseId: string; apiToken: string }>({
  name: "cloudflare-d1", dialect: "sqlite",
  open: async (config) => ({
    query: async (sqlText, params) => (await d1Post(config.options, sqlText, params))?.results ?? [],
    execute: async (sqlText, params) => {
      const entry = await d1Post(config.options, sqlText, params);
      return { rowsAffected: Number(entry?.meta?.changes ?? 0) };
    },
  }),
});
registerDbProvider(d1);
await using db = await open({ driver: "cloudflare-d1", options: {
  accountId: get("CF_ACCOUNT_ID"), databaseId: get("CF_D1_DATABASE_ID"), apiToken: get("CF_API_TOKEN"),
} });
const rows = await db.sql`SELECT * FROM users WHERE id = ${1}`.all();
```

## Turso (libSQL) Hrana v2 provider

This vanilla-JavaScript adapter encodes positional values, decodes Hrana row values, and holds a baton across transaction requests. Set `TURSO_URL` to the Hrana HTTP base URL and `TURSO_AUTH_TOKEN` to its bearer token.

```ts
import { defineDbProvider, open } from "vael:db";
import { get } from "vael:os/env";
import { up } from "vael:db/migrate";

type HranaValue = null | { type: "integer" | "float" | "text" | "blob"; value: string };
type HranaResponse = { baton?: string; result?: { cols?: Array<{ name: string }>; rows?: Array<Array<{ type: string; value?: string }>>; affected_row_count?: number }; error?: { message: string } };
const encodeValue = (value: unknown): HranaValue => {
  if (value === null || value === undefined) return null;
  if (typeof value === "bigint" || (typeof value === "number" && Number.isInteger(value))) return { type: "integer", value: String(value) };
  if (typeof value === "number") return { type: "float", value: String(value) };
  if (typeof value === "string") return { type: "text", value };
  if (value instanceof Uint8Array) return { type: "blob", value: btoa(Array.from(value, (byte) => String.fromCharCode(byte)).join("")) };
  throw new TypeError(`Unsupported Turso SQL parameter: ${typeof value}`);
};
const decodeValue = (value: { type: string; value?: string }): unknown => {
  if (value.type === "null") return null;
  if (value.type === "integer") return Number(value.value);
  if (value.type === "float") return Number(value.value);
  if (value.type === "text") return value.value ?? "";
  if (value.type === "blob") return Uint8Array.from(atob(value.value ?? ""), (char) => char.charCodeAt(0));
  throw new TypeError(`Unsupported Hrana result type: ${value.type}`);
};
const turso = defineDbProvider<{ url: string; authToken: string }>({
  name: "turso", dialect: "sqlite",
  open: async (config) => {
    const baseUrl = config.options.url.replace(/\\/$/, "");
    const request = async (statements: Array<{ sql: string; args: HranaValue[] }>, baton?: string) => {
      const response = await fetch(`${baseUrl}/v2/pipeline`, {
        method: "POST", headers: { Authorization: `Bearer ${config.options.authToken}`, "Content-Type": "application/json" },
        body: JSON.stringify({ baton, requests: [...statements.map((stmt) => ({ type: "execute", stmt: { sql: stmt.sql, args: stmt.args } })), { type: "close" }] }),
      });
      if (!response.ok) throw new Error(`Turso HTTP ${response.status}: ${await response.text()}`);
      const payload = await response.json() as { baton?: string; results: HranaResponse[] };
      const error = payload.results.find((result) => result.error)?.error;
      if (error) throw new Error(`Turso: ${error.message}`);
      return payload;
    };
    const stmt = (sql: string, params: unknown[]) => ({ sql, args: params.map(encodeValue) });
    const rows = (result?: HranaResponse["result"]) => (result?.rows ?? []).map((row) => Object.fromEntries((result?.cols ?? []).map((col, index) => [col.name, decodeValue(row[index])] )));
    const connection = {
      query: async (sql: string, params: unknown[]) => rows((await request([stmt(sql, params)])).results[0]?.result),
      execute: async (sql: string, params: unknown[]) => ({ rowsAffected: Number((await request([stmt(sql, params)])).results[0]?.result?.affected_row_count ?? 0) }),
      begin: async () => {
        const started = await request([stmt("BEGIN", [])]);
        let baton = started.baton;
        const txRequest = async (sql: string, params: unknown[] = []) => {
          const payload = await request([stmt(sql, params)], baton);
          baton = payload.baton;
          return payload.results[0]?.result;
        };
        return {
          query: async (sql: string, params: unknown[]) => rows(await txRequest(sql, params)),
          execute: async (sql: string, params: unknown[]) => ({ rowsAffected: Number((await txRequest(sql, params))?.affected_row_count ?? 0) }),
          commit: async () => { await txRequest("COMMIT"); },
          rollback: async () => { await txRequest("ROLLBACK"); },
          savepoint: async (name: string) => { await txRequest(`SAVEPOINT "${name.replaceAll('"', '""')}"`); },
          releaseSavepoint: async (name: string) => { await txRequest(`RELEASE SAVEPOINT "${name.replaceAll('"', '""')}"`); },
          rollbackToSavepoint: async (name: string) => { await txRequest(`ROLLBACK TO SAVEPOINT "${name.replaceAll('"', '""')}"`); },
        };
      },
    };
    return connection;
  },
});
await using db = await open({ provider: turso, options: { url: get("TURSO_URL"), authToken: get("TURSO_AUTH_TOKEN") } });
await db.transaction(async (tx) => {
  await tx.insertInto("users").values({ name: "Ada" }).execute();
  await tx.savepoint("optional_step", async (sp) => {
    await sp.insertInto("audit").values({ action: "seed" }).execute();
  });
});
await up(db, "./migrations");
```

## Transactions and migrations

`savepoint(name, callback)` scopes recoverable nested work; do not issue raw `SAVEPOINT` SQL through a transaction handle.

```ts
import { open } from "vael:db";
import { plan, status, up } from "vael:db/migrate";

await using db = await open({ driver: "sqlite", database: "./app.db" });
await db.transaction(async (tx) => {
  await tx.savepoint("optional_step", async (sp) => {
    await sp.insertInto("users").values({ name: "Ada" }).execute();
  });
});
console.log((await status(db, "./migrations")).pending.length);
console.log((await plan(db, "./migrations")).steps.length);
await up(db, "./migrations");
```
