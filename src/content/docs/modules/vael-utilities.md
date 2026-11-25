---
title: Utility Modules (UUID, Console, Cron, Stdio)
description: RFC 9562 UUIDs (vael:uuid), vael:console, V8-only UTC cron scheduling (vael:cron), and bounded stdio streams (vael:stdio).
---

This page covers VaelJS's general-purpose runtime utilities: `vael:uuid` (and subpath modules), `vael:console`, `vael:cron`, and `vael:stdio`.

| Added in | Runtimes | Cargo Feature |
| --- | --- | --- |
| `v0.0.0-alpha.0` | `vjs` (all 4) & `vjs-lite` (`vael:uuid*`, `vael:console`) | Always enabled in `vaeljs-core`; `vael-uuid` / `vael-console` (default) in `vaeljs-lite-core` |

## `vael:uuid`, `vael:uuid/v4` & `vael:uuid/v7`

Available in **both `vjs` (V8) and `vjs-lite` (QuickJS)**. All three modules generate canonical lowercase 36-character RFC 9562 UUID strings backed by the OS CSPRNG (with no insecure fallback). Supplying any argument throws `TypeError`.

| Specifier | Export | Signature / Notes | Since |
| --- | --- | --- | --- |
| `vael:uuid` | `v4` | `() => string` — Cryptographically random RFC 9562 v4 UUID. | `0.0.0-alpha.0` |
| `vael:uuid` | `v7` | `() => string` — Embeds current Unix ms in high 48 bits (not strictly monotonic within 1 ms). | `0.0.0-alpha.0` |
| `vael:uuid/v4` | `v4`, `default` | Identical function object to `v4` from `"vael:uuid"`. | `0.0.0-alpha.0` |
| `vael:uuid/v7` | `v7`, `default` | Identical function object to `v7` from `"vael:uuid"`. | `0.0.0-alpha.0` |

**`UuidErrorCode`**: `"VAEL_UUID_RANDOM"` (OS CSPRNG failure), `"VAEL_UUID_CLOCK"` (`v7` timestamp before Unix epoch or `>= 2^48` ms), `"VAEL_UUID_INTERNAL"`.

## `vael:console`

Available in **both `vjs` (V8) and `vjs-lite` (QuickJS)**. `vael:console` exports the five methods of `globalThis.console` as named exports, plus the live `console` (`VaelConsole`) object as `default`.

| Export | Signature | Description | Since |
| --- | --- | --- | --- |
| `log`, `debug`, `info` | `(...args: unknown[]) => void` | Format arguments separated by spaces to stdout, followed by a newline. | `0.0.0-alpha.0` |
| `warn`, `error` | `(...args: unknown[]) => void` | Format arguments separated by spaces to stderr, followed by a newline. | `0.0.0-alpha.0` |
| `default` | `VaelConsole` | Live `globalThis.console` object. | `0.0.0-alpha.0` |

## `vael:cron` (`vjs` V8 Only)

Available in **`vjs` (V8) only** (absent from `vjs-lite`). `vael:cron` schedules UTC five-field cron jobs (`minute hour day-of-month month day-of-week`, max `512` bytes; extended `L`/`W`/`#`/`?` tokens are not supported).

| Export | Signature | Description | Since |
| --- | --- | --- | --- |
| `cron` | `(expression: string, callback: () => void \| PromiseLike<unknown>, options?: CronOptions) => CronJob` | Schedule a UTC job. Max `1024` active jobs concurrently. | `0.0.0-alpha.0` |
| `next` | `(expression: string, after?: Date \| number) => Date \| null` | Compute the first UTC occurrence strictly after `after` (within `366 * 100` days / `Date` range), or `null`. | `0.0.0-alpha.0` |
| `CronError` | `new CronError(code: CronErrorCode, message: string)` | Error with `name = "CronError"` and `code`. | `0.0.0-alpha.0` |

- **Execution & lifecycle**: One callback runs at a time; returned Promises are awaited before the next tick is eligible. Undisposed `CronJob` handles keep the event loop alive — call `job.dispose()` (or use `[Symbol.dispose]` when present) to cancel.
- **Observer (`CronOptions.onEvent`)**: Receives frozen events `{ type: "overlap", scheduledTime, wokeAt }`, `{ type: "missed", scheduledTime, wokeAt }`, or `{ type: "error", error, fatal }`. Errors thrown by `onEvent` itself are discarded.
- **`CronErrorCode`**: `"VAEL_CRON_EXPRESSION"` | `"VAEL_CRON_LIMIT"` | `"VAEL_CRON_NO_OCCURRENCE"` | `"VAEL_CRON_ARGUMENT"`.

## `vael:stdio` (`vjs` V8 Only)

Available in **`vjs` (V8) only** (absent from `vjs-lite`). `vael:stdio` provides bounded synchronous in-memory streams and shared writers targeting process `stdout` and `stderr`.

| Export | Type / Signature | Description | Since |
| --- | --- | --- | --- |
| `MAX_BYTES` | `8388608` | Maximum capacity (`8 MiB`) of a memory-backed stream or `writeSync` chunk. | `0.0.0-alpha.0` |
| `Readable` | `new Readable(bytes: Uint8Array)` | Copies `bytes` (max `MAX_BYTES`). Exposes `remaining`, `closed`, `readSync(target): number`, `close()`. | `0.0.0-alpha.0` |
| `Writable` | `new Writable()` | Empty memory writer (max `MAX_BYTES`). Exposes `kind`, `length`, `closed`, `ended`, `writeSync(chunk): number`, `end()`, `toUint8Array()`, `close()`. | `0.0.0-alpha.0` |
| `stdout`, `stderr` | `Writable` | Shared host writers (`kind = "stdout" \| "stderr"`). `toUint8Array()` throws `VAEL_STDIO_NOT_MEMORY`; `close()` retires the JS handle without closing the OS fd. | `0.0.0-alpha.0` |

**`StdioErrorCode`** (`name = "StdioError"`): `"VAEL_STDIO_DETACHED"` | `"VAEL_STDIO_LIMIT"` | `"VAEL_STDIO_ARGUMENT"` | `"VAEL_STDIO_WRITE"` | `"VAEL_STDIO_CLOSED"` | `"VAEL_STDIO_ENDED"` | `"VAEL_STDIO_NOT_MEMORY"`.

## Example

```ts
import { cron, next } from "vael:cron";
import { Writable, stdout } from "vael:stdio";
import { v4 } from "vael:uuid/v4";
import { v7 } from "vael:uuid/v7";

console.log("v4:", v4(), "v7:", v7());
console.log("next midnight UTC:", next("0 0 * * *")?.toISOString());

const buf = new Writable();
buf.writeSync("buffered line\n");
buf.end();
stdout.writeSync(buf.toUint8Array());
buf.close();

const job = cron("* * * * *", () => {
  console.log("tick", new Date().toISOString());
});
job.dispose();
```
