---
title: "Logging and tracing"
description: Structured logs, provider filtering, W3C trace context, and baggage propagation.
---

`vael:log` and `vael:trace` provide structured records and spans across VaelJS runtimes. JSON and file sinks are separate modules: [`vael:log/json`](/modules/vael-log-json/) and [`vael:log/file`](/modules/vael-log-file/).

## Logger setup

```ts
import { Logger, configureLogging, createLogger, getLogger, setGlobalLogger } from "vael:log";

const root = new Logger({ name: "service" });
setGlobalLogger(root);
configureLogging({ level: "info" });
const log = createLogger({ name: "service.http" });
getLogger("service.worker").info("worker ready");
log.info("listening");
```

`configureLogging` and logger creation options are documented in the [API reference](/modules/vael-log/); use a provider's `level`/`minLevel` and `filter` to control output.

## Structured message styles

The variadic form concatenates text segments around field objects; a one-key object contributes its value inline, while every object remains in structured `fields`. These calls render the same message:

```ts
log.info("this kid's shirt is ", { shirt: "blue" }, " and his ", { "shoe color": "green" });
```

.NET-style templates name fields:

```ts
log.info("this kid's shirt is {shirt} and his shoe color is {shoeColor}", { shirt: "blue", shoeColor: "green" });
```

The .NET-style form substitutes named placeholders in the message and keeps the supplied object as fields:

```ts
log.info("this kid's shirt is {shirt} and his shoe color is {shoeColor}", { shirt: "blue", shoeColor: "green" });
```

With `ConsoleProvider({ format: "pretty" })`, the pretty formatter prints timestamp, padded uppercase level, message, then fields (not target/logger):

```text
2026-01-01T00:00:00.000Z INFO  this kid's shirt is blue and his shoe color is green shirt=blue shoe color=green
2026-01-01T00:00:00.000Z INFO  this kid's shirt is blue and his shoe color is green shirt=blue shoeColor=green
```

With `createJsonLogger()` / NDJSON, compact records include timestamp, level, target/logger, message, and fields. These are representative records; the timestamp and default target depend on the configured logger/provider:

```json
{"timestamp":"2026-01-01T00:00:00.000Z","level":"info","target":"service.http","logger":"service.http","message":"this kid's shirt is blue and his shoe color is green","fields":{"shirt":"blue","shoe color":"green"}}
{"timestamp":"2026-01-01T00:00:00.000Z","level":"info","target":"service.http","logger":"service.http","message":"this kid's shirt is blue and his shoe color is green","fields":{"shirt":"blue","shoeColor":"green"}}
```

`ConsoleProvider({ format: "pretty" })` selects the first layout; `format: "ndjson"` emits compact JSON one record per line.

## Severity and category filters

```ts
import { createLogger, parseLogFilter } from "vael:log";

const log = createLogger({ name: "auth.jwt", level: "debug",
  filter: parseLogFilter("info,auth=debug,auth.jwt=trace,http=warn,noisy=off") });
if (log.isLevelEnabled("debug")) log.debug("token validated");
```

An exact category or its `.`/`::`/`/` descendants match a prefix directive; the longest prefix wins. A provider's own `minLevel` and `filter` can further restrict records.

## Providers, flushing, and disposal

```ts
import { createLogger } from "vael:log";
import { createJsonLogger } from "vael:log/json";
import { FileProvider } from "vael:log/file";

const jsonLog = createJsonLogger({ destination: (line) => console.log(line) });
jsonLog.info("ready", { port: 8080 });

await using file = new FileProvider({ path: "./app.ndjson", format: "ndjson", maxBytes: 1_048_576, maxFiles: 3 });
const fileLog = createLogger({ name: "service", provider: file });
fileLog.info("started");
await file.flush();
file.flushSync();
```

`IFlush.flush()` is asynchronous; `IFlushSync.flushSync()` is synchronous. Built-in providers support deterministic `using`/`await using` disposal; file rotation is controlled by `maxBytes` and `maxFiles`.

## Distributed tracing and baggage

```ts
import { context, getTracer, setSpan, withSpan, withBaggage } from "vael:trace";
import { createLogger } from "vael:log";

const tracer = getTracer("my-app");
const log = createLogger({ name: "my-app" });
await withSpan("request", async (parent) => {
  await withBaggage({ tenant: "acme" }, async () => {
    await withSpan("database.query", async (span) => {
      span.addEvent("test", { attempt: 1 });
      log.info("query complete");
      span.recordException(new Error("example failure"));
    }, { parent });
  });
});
```

Manual scope and explicit parent context propagation use `SpanOptions.parent` (the second argument is an options object):

```ts
import { context, getTracer, setSpan } from "vael:trace";

const tracer = getTracer("my-app");
using parent = tracer.startSpan("operation");
const ctx = setSpan(context.active(), parent);
using newSpan = tracer.startSpan("ops1", { parent });
newSpan.addEvent("test", { step: 1 });
newSpan.recordException(new Error("downstream timeout"));
```

`using` ends each span at scope exit. `withSpan` propagates context across `await`.

W3C `traceparent`, `tracestate`, and `baggage` APIs propagate trace context across requests. When a span is active, records include `trace_id`, `span_id`, and `trace_flags`. Enable baggage explicitly on the provider:

```ts
const provider = new ConsoleProvider({ format: "ndjson", includeBaggage: true });
```

An emitted record then includes baggage alongside correlation fields:

```json
{"timestamp":"2026-01-01T00:00:00.000Z","level":"info","target":"my-app","logger":"my-app","message":"request started","fields":{},"trace_id":"0123456789abcdef0123456789abcdef","span_id":"0123456789abcdef","trace_flags":1,"baggage":{"tenant":"acme"}}
```
