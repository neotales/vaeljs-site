---
title: "ANSI Colors & Terminal Output"
description: Zero-dependency ANSI color formatting, NO_COLOR/FORCE_COLOR handling, status lines, and safe log hygiene in VaelJS today.
---

Until a dedicated standard-library styling module lands, you can build clean, zero-dependency terminal output in VaelJS using [`node:process`](/modules/node-process/), [`vael:console`](/modules/vael-console/), and (in `vjs`) [`vael:stdio`](/modules/vael-stdio/).

:::note[Planned Built-in `vael:ansi` Module]
A native standard-library `vael:ansi` module covering the full ECMA-48 / xterm surface—SGR modifiers and 16/256/TrueColor (`rgb`/`hex`), `detectColorLevel`/`supportsColor`, cursor movement & `cursorShape`, screen/line erasing (`eraseLine`, `eraseLines`, `clearScreen`), `enterAltScreen`/`exitAltScreen`, OSC 8 `hyperlink`, DEC mode 2026 `syncOutputStart`/`syncOutputEnd`, and `stripAnsi`/`visibleWidth`/`truncate`/`wrap`—is planned. See the draft contract in [Proposed Modules & API Contracts (`vael:ansi`)](/roadmap/proposed-modules/#vaelansi).
:::

## Respecting `NO_COLOR`, `FORCE_COLOR`, and `TERM=dumb`

Command-line tools should honor standard environment signals before emitting escape sequences:

1. **`NO_COLOR`:** When present and non-empty (`env.NO_COLOR !== undefined && env.NO_COLOR !== ""`), **disable** ANSI color codes ([no-color.org](https://no-color.org/)).
2. **`FORCE_COLOR`:** When set to anything other than `"0"` or `"false"`, **enable** ANSI color codes (commonly used in CI pipelines that render ANSI logs).
3. **`TERM=dumb`:** Disable ANSI escape sequences when the terminal advertises no control capability.

> **Honest current scope:** `node:tty` (`isatty`) is planned for [Tier 2 Node.js compatibility](/architecture/node-compat-matrix/#planned--tier-2-networking--diagnostics-14-modules) and is not shipped yet in `v0.0.0-alpha.1`. Until TTY probing ships, pair `NO_COLOR` / `FORCE_COLOR` / `TERM` checks with an optional explicit `--color` / `--no-color` CLI flag when writing interactive tools.

## Reusable `ansi.ts` Helper Module

The helper below works in both **`vjs`** and **`vjs-lite`** with zero external dependencies, using the VaelJS palette (emerald, gold, purple, and red):

```ts
// ansi.ts
import { env } from "node:process";

export function supportsAnsiColor(explicitFlag?: boolean): boolean {
  if (explicitFlag !== undefined) {
    return explicitFlag;
  }
  if (env.NO_COLOR !== undefined && env.NO_COLOR !== "") {
    return false;
  }
  if (env.FORCE_COLOR !== undefined && env.FORCE_COLOR !== "" && env.FORCE_COLOR !== "0" && env.FORCE_COLOR !== "false") {
    return true;
  }
  if (env.TERM === "dumb") {
    return false;
  }
  return true;
}

const ANSI_PATTERN = /\x1b\[[0-9;?]*[ -/]*[@-~]/g;

export function stripAnsi(text: string): string {
  return text.replace(ANSI_PATTERN, "");
}

export function createStyler(enabled = supportsAnsiColor()) {
  const wrap = (open: string, close: string) => (text: string): string =>
    enabled ? `\x1b[${open}m${text}\x1b[${close}m` : text;

  return {
    enabled,
    bold: wrap("1", "22"),
    dim: wrap("2", "22"),
    emerald: wrap("32", "39"),
    gold: wrap("33", "39"),
    red: wrap("31", "39"),
    purple: wrap("35", "39"),
    stripAnsi,
  };
}
```

## Inline Status & Spinner Lines

- **Both `vjs` and `vjs-lite`:** Use [`vael:console`](/modules/vael-console/) (`info`, `log`, `warn`, `error`) for line-oriented output.
- **`vjs` only (`vael:stdio`):** Use `stdout.writeSync` from [`vael:stdio`](/modules/vael-stdio/) when you need carriage-return (`\r`) in-place progress updates without a trailing newline:

```ts
import { stdout } from "vael:stdio";
import { createStyler } from "./ansi.ts";

const ui = createStyler();

function renderProgress(step: number, total: number, label: string): void {
  const pct = Math.round((step / total) * 100);
  // \x1b[2K clears the current line before rewriting from column 0
  const line = `\r\x1b[2K${ui.emerald("●")} ${ui.bold(`[${pct}%]`)} ${ui.dim(label)}`;
  stdout.writeSync(line);
}

renderProgress(1, 3, "Verifying CAS digests...");
renderProgress(2, 3, "Running migrations...");
renderProgress(3, 3, "Deployment complete");
stdout.writeSync("\n");
```

Note that `stdout.writeSync` accepts either a UTF-8 `string` or a `Uint8Array` directly (bounded by `MAX_BYTES` = 8 MiB per write). If you ever need UTF-8 bytes explicitly, use [`Buffer.from(text, "utf8")`](/modules/node-buffer/) rather than web globals.

## Safe Log Hygiene (Never Persist Untrusted ANSI)

Whenever you write logs to disk, emit structured JSON logs, or echo untrusted user input (such as HTTP request paths, branch names, or remote filenames) to a terminal, **strip ANSI escape sequences and ASCII control characters** first so forged lines cannot spoof log entries or trigger terminal escape injection:

```ts
import { info } from "vael:console";
import { writeFileAtomic } from "vael:fs";
import { Buffer } from "node:buffer";
import { stripAnsi } from "./ansi.ts";

// Strip ANSI CSI sequences plus C0/DEL control bytes (\x00-\x1f, \x7f)
export function sanitizeLogText(input: string): string {
  return stripAnsi(input).replace(/[\x00-\x1f\x7f]/g, " ");
}

const untrustedPath = "/items\x1b[31mFAKE\r\nINFO forged";
const safePath = sanitizeLogText(untrustedPath);

info("GET", safePath, 404);

const record = JSON.stringify({ event: "not_found", path: safePath }) + "\n";
writeFileAtomic("./audit.jsonl", Buffer.from(record, "utf8"), { sync: true });
```
