---
title: "Databases with vael:db"
description: Practical guide to SQLite and opt-in PostgreSQL, MySQL, MariaDB, and Microsoft SQL Server in vael:db — strict @name and ? lexical binding, transactions, Cargo driver flags, and credential redaction.
---

[`vael:db`](/modules/vael-db/) provides bounded asynchronous SQL queries and transactions in **`vjs`** (V8). SQLite is enabled out of the box via the default `vael-db` Cargo feature; network SQL drivers (PostgreSQL, MySQL, MariaDB, Microsoft SQL Server) are compile-time opt-in Cargo features backed by `vaeljs-dbapi`.

:::note[`vjs` Only]
`vael:db` is available in **`vjs`** (`vaeljs` / `vaeljs-core`) only and is absent in `vjs-lite` (which has no Tokio async I/O event loop).
:::

## 1. Opening SQLite (`openSqlite` & `open`)

Use `openSqlite()` for in-memory (`":memory:"`, default) or file-backed SQLite databases. `Database` implements `[Symbol.asyncDispose]()`, so `await using` guarantees clean shutdown even on error:

```ts
import { openSqlite } from "vael:db";

await using db = await openSqlite("./app.db");

await db.execute(`
  CREATE TABLE IF NOT EXISTS jobs (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    attempts INTEGER NOT NULL DEFAULT 0
  )
`);
```

For explicit `busy_timeout_ms` or pool sizing, use `open(config)` with `SqliteDbConfig`:

```ts
import { open } from "vael:db";

await using db = await open({
  driver: "sqlite",
  database: "./app.db",
  busy_timeout_ms: 5_000,
  max_connections: 4,
});
```

Note that `openSqlite(":memory:")` defaults to `max_connections: 1` so every query on the handle shares the same in-memory SQLite database.

## 2. Opt-In Network SQL Drivers (Cargo Features)

In `vaeljs-core` (`vaeljs`), `NetworkDbConfig` validation is always compiled in, while the heavy network database drivers are opt-in Cargo features so default `vjs` binaries stay lean:

| Driver | `NetworkDbConfig.driver` | Cargo Feature Flag (`vaeljs` / `vaeljs-core`) | Default Port |
| --- | --- | --- | --- |
| PostgreSQL | `"postgres"` | `vael-db-postgres` (or `vael-db-all`) | `5432` |
| MySQL | `"mysql"` | `vael-db-mysql` (or `vael-db-all`) | `3306` |
| MariaDB | `"mariadb"` | `vael-db-mariadb` (or `vael-db-all`) | `3306` |
| Microsoft SQL Server | `"mssql"` | `vael-db-mssql` (or `vael-db-all`) | `1433` |

When a binary is built without the corresponding driver feature, `open()` still validates the config strictly and rejects with `DbError` (`code === "DRIVER_UNAVAILABLE"`). When built with e.g. `cargo build -p vaeljs --features vael-db-postgres` (or `vael-db-all`):

```ts
import { open } from "vael:db";
import { env } from "node:process";

await using pg = await open({
  driver: "postgres",
  host: "db.internal.example",
  port: 5432,
  database: "billing",
  user: "app_reader",
  password: env.PG_PASSWORD,
  tls: true, // fail-closed TLS verification
  max_connections: 8,
  connect_timeout_ms: 10_000,
});

const health = await pg.queryOne("SELECT 1 AS ok");
console.log(health?.ok);
```

See the [Database API (`vaeljs-dbapi`)](/architecture/db-api/) spec for strict validation rules, pool limits (`1..=1024`), and timeout bounds (`1..=300_000` ms).

## 3. Strict Lexical Parameter Binding (`@name` & `?`)

`vael:db` ships a dialect-aware SQL lexical scanner that binds parameters safely across SQLite, PostgreSQL (`$1`), MySQL/MariaDB (`?`), and MSSQL (`@P1`), ignoring placeholders inside string literals, quoted identifiers, and comments:

- **Named parameters (`@name`):** Pass a plain object `{ name: value }`. Rejects missing keys or unused extra keys with `DbError` (`code === "PARAMETER"`).
- **Positional parameters (`?`):** Pass an array `[v1, v2]`. Mixing `?` and `@name` in the same SQL statement is rejected.
- **Supported `DbParamValue` types:** `null`, `boolean`, `number`, `bigint`, `string`, `Uint8Array`.

```ts
const inserted = await db.execute(
  "INSERT INTO jobs (name, attempts) VALUES (@name, @attempts)",
  { name: "nightly-backup", attempts: 0 },
);
console.log("Rows affected:", inserted.rowsAffected);

const rows = await db.query(
  "SELECT id, name, attempts FROM jobs WHERE attempts < ? ORDER BY id DESC",
  [3],
);
```

### Bounded Results & `queryOne`

- `query()` is bounded by `RowLimit::default()` (**1,000 rows** and **1 MiB** per query). Exceeding either bound rejects with `DbError` (`code === "DATABASE"`, `databaseKind === "Overflow"`).
- `queryOne()` returns the single row object or `null` when zero rows matched. If **more than one row** matches, it rejects with `DbError` (`code === "CARDINALITY"`).
- Signed 64-bit integer columns (`i64`) are returned as `number` within `[Number.MIN_SAFE_INTEGER, Number.MAX_SAFE_INTEGER]` and `bigint` outside that range.

## 4. Transactions (`COMMIT` / `ROLLBACK` Semantics)

`db.transaction(fn)` acquires a single connection, issues `BEGIN`, passes a transaction-scoped `tx` handle to `fn`, and automatically runs `COMMIT` when `fn` resolves or `ROLLBACK` when `fn` throws or rejects:

```ts
await db.transaction(async (tx) => {
  // Always use `tx` inside the callback — never the outer `db` pool handle!
  await tx.execute("INSERT INTO jobs (name, attempts) VALUES (@name, 0)", {
    name: "step-1",
  });

  const job = await tx.queryOne("SELECT id FROM jobs WHERE name = @name", {
    name: "step-1",
  });

  if (!job) {
    throw new Error("Expected inserted job inside transaction"); // triggers ROLLBACK
  }
});
```

Transaction safety rules enforced by `vael:db`:
- Calling `tx.transaction()` (nested transactions) or `tx.close()` directly on `tx` rejects with `DbError` (`code === "SQL"`).
- Any use of `tx` after `db.transaction(...)` settles rejects with `DbError` (`code === "CLOSED"`).

## 5. Redacted `DbError` Handling

`DbError` never leaks passwords, connection strings, or raw filesystem paths in error messages or properties. Inspect `err.code` (`"CONFIG"`, `"DRIVER_UNAVAILABLE"`, `"SQL"`, `"PARAMETER"`, `"CARDINALITY"`, `"DATABASE"`, `"CLOSED"`, `"INVALID_PARAM"`) and optional `err.databaseKind`:

```ts
import { DbError, openSqlite } from "vael:db";

await using db = await openSqlite(":memory:");
await db.execute("CREATE TABLE users (id INTEGER PRIMARY KEY, email TEXT UNIQUE)");
await db.execute("INSERT INTO users (email) VALUES (?)", ["a@example.com"]);

try {
  await db.queryOne("SELECT id FROM users");
  await db.execute("INSERT INTO users (email) VALUES (?)", ["a@example.com"]);
} catch (err) {
  if (err instanceof DbError) {
    console.error("DB error code:", err.code, "kind:", err.databaseKind);
  } else {
    throw err;
  }
}
```
