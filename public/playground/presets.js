export const PRESETS = [
  {
    id: "hello-fmt-ansi",
    label: "1. Hello + vael:fmt & vael:ansi",
    description: "Multi-file TypeScript stripping with vael:fmt formatting and TrueColor vael:ansi output.",
    entry: "/main.ts",
    mode: "run",
    files: {
      "/main.ts": `import * as ansi from "vael:ansi";
import { inspect, sprintf } from "vael:fmt";
import { printf } from "vael:fmt/printf";
import { format as formatBytes } from "vael:fmt/bytes";
import { format as formatDuration } from "vael:fmt/duration";
import { formatBanner } from "./greet.ts";

printf("%s\\n", formatBanner({ target: "wasm32-unknown-unknown", version: "vael-lite" }));
printf("%s\\n", ansi.rgb24(182, 147, 247, "TypeScript stripped & executed 100% client-side!"));
console.log(sprintf("Bundle size: %s (%s)", formatBytes(1_737_869), formatBytes(1_737_869, { binary: true })));
console.log(sprintf("Cold start:  %s", formatDuration(42, { ignoreZero: true })));
console.log("Inspect:", inspect({ engine: "QuickJS-NG", sandbox: "WebWorker", modules: 36 }));
`,
      "/greet.ts": `import * as ansi from "vael:ansi";
import { sprintf } from "vael:fmt";

export interface GreetingConfig {
  target: string;
  version: string;
}

export function formatBanner(cfg: GreetingConfig): string {
  const title = ansi.bold(ansi.rgb24(76, 195, 138, \`VaelJS \${cfg.version}\`));
  const accent = ansi.rgb24(224, 184, 92, cfg.target);
  return sprintf("%s · %s", title, accent);
}
`,
    },
  },
  {
    id: "templates",
    label: "2. Templates (vael:template)",
    description: "Go text/template + Sprig pipelines reading template and JSON data via virtual vael:fs.",
    entry: "/main.ts",
    mode: "run",
    files: {
      "/main.ts": `import { readTextFileSync } from "vael:fs";
import { render } from "vael:template";

interface ReportData {
  title: string;
  engine: string;
  modules: string[];
  checks: Array<{ name: string; ok: boolean }>;
}

const tmpl = readTextFileSync("/report.tmpl");
const data: ReportData = JSON.parse(readTextFileSync("/data.json"));

console.log(render(tmpl, data));
`,
      "/report.tmpl": `=== {{ .title | upper }} ===
Engine: {{ .engine | default "vael-lite" }}
Modules ({{ len .modules }}): {{ .modules | join ", " }}
{{- range .checks }}
- [{{ if .ok }}PASS{{ else }}FAIL{{ end }}] {{ .name }}
{{- end }}
`,
      "/data.json": `{
  "title": "VaelJS Playground Report",
  "engine": "vael-lite (wasm32)",
  "modules": ["vael:template", "vael:fs", "vael:crypto"],
  "checks": [
    { "name": "Erasable TypeScript strip", "ok": true },
    { "name": "Virtual FS template load", "ok": true },
    { "name": "Sprig pipeline functions", "ok": true }
  ]
}
`,
    },
  },
  {
    id: "crypto-uuid",
    label: "3. Crypto & UUID (vael:crypto + vael:uuid)",
    description: "BLAKE3, SHA-256, AES-256-GCM authenticated encryption, and RFC 9562 v4 & v7 UUIDs.",
    entry: "/main.ts",
    mode: "run",
    files: {
      "/main.ts": `import { blake3, createHash, decrypt, encrypt, generateEnvelopeKey } from "vael:crypto";
import { v4, v7 } from "vael:uuid";

function toHex(bytes: Uint8Array): string {
  return Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");
}

function utf8Bytes(text: string): Uint8Array {
  return Uint8Array.from(text, (ch) => ch.charCodeAt(0) & 0xff);
}

const payload = "VaelJS zero-server-risk Wasm crypto";
const b3 = toHex(blake3(payload));
const sha = createHash("sha256").update(payload).digest("hex");

const key = generateEnvelopeKey();
const aad = utf8Bytes("playground-v1");
const sealed = encrypt(key, utf8Bytes(payload), aad);
const opened = String.fromCharCode(...decrypt(key, sealed, aad));

console.log("UUID v4:", v4());
console.log("UUID v7:", v7());
console.log("BLAKE3: ", b3);
console.log("SHA-256:", sha);
console.log("AES-256-GCM envelope bytes:", sealed.byteLength);
console.log("Decrypted match:", opened === payload);
`,
    },
  },
  {
    id: "virtual-fs",
    label: "4. Virtual FS (vael:fs + vael:path)",
    description: "Create directories and files inside the in-memory VFS and inspect updated files live.",
    entry: "/main.ts",
    mode: "run",
    files: {
      "/main.ts": `import {
  isNotFoundError, mkdir, readdir, readTextFileSync,
  realpathSync, rm, stat, writeTextFileSync,
} from "vael:fs";
import * as path from "vael:path";

const outDir = "/workspace/notes";
await mkdir(outDir, { recursive: true });

const notePath = path.join(outDir, "manifest.json");
const summaryPath = path.join(outDir, "summary.txt");

writeTextFileSync(notePath, JSON.stringify({ runtime: "vael-lite", vfs: true }, null, 2));
writeTextFileSync(summaryPath, "Generated inside isolated in-memory VFS.\\n");

const scratchPath = path.join(outDir, "scratch.txt");
writeTextFileSync(scratchPath, "Temporary notes");
await rm(scratchPath);
try {
  await stat(scratchPath);
  throw new Error("Scratch file should be gone");
} catch (error) {
  if (!isNotFoundError(error)) throw error;
  console.log("Scratch file removed");
}

const info = await stat(notePath);
console.log("Canonical path:", realpathSync(notePath));
console.log("Size (bytes):", info.size, "isFile:", info.isFile);
console.log("Directory entries in", outDir + ":");
for await (const entry of readdir(outDir)) {
  console.log(\` - \${entry.name} (file=\${entry.isFile})\`);
}
console.log("Contents:\\n" + readTextFileSync(notePath));
`,
    },
  },
  {
    id: "testing",
    label: "5. Testing (vael:test + vael:assert)",
    description: "Run an interactive vael:test suite with strictEquals, equals, throws, and Unicode case-folding assertions.",
    entry: "/main.test.ts",
    mode: "test",
    files: {
      "/main.test.ts": `import { test } from "vael:test";
import * as assert from "vael:assert";
import { extname, join } from "vael:path";
import { equalFold } from "vael:strings";

test("strictEquals checks exact identity", () => {
  assert.strictEquals(join("/src", "app.ts"), "/src/app.ts");
  assert.strictEquals(extname("/src/app.ts"), ".ts");
});

test("equals performs structural deep equality", () => {
  assert.equals(
    { engine: "vael-lite", modules: [1, 2, 3] },
    { engine: "vael-lite", modules: [1, 2, 3] },
  );
});

test("throws catches invalid JSON parse", () => {
  assert.throws(() => JSON.parse("{bad"), SyntaxError);
});

test("Unicode case-folding resolves Kelvin sign", () => {
  assert.strictEquals(equalFold("Kelvin", "\\u212aelvin"), true);
});
`,
    },
  },
  {
    id: "unicode-slices",
    label: "6. Unicode & Slices (vael:strings + vael:chars + vael:slices)",
    description: "Unicode 16.0 case-folding, scalar predicates, CharSlice, and zero-copy Slice views.",
    entry: "/main.ts",
    mode: "run",
    files: {
      "/main.ts": `import { isLetter, isUpper, toUpper } from "vael:chars";
import { equalFold, startsWithFold } from "vael:strings";
import { CharSlice, slice } from "vael:slices";

console.log("Unicode 16.0 equalFold('Kelvin', 'Kelvin'):", equalFold("Kelvin", "\\u212aelvin"));
console.log("startsWithFold('VaelJS', 'vael'):", startsWithFold("VaelJS", "vael"));

const lambda = "λ".codePointAt(0)!;
const omega = "Ω".codePointAt(0)!;
console.log("isLetter('λ'):", isLetter(lambda), "isUpper('Ω'):", isUpper(omega));
console.log("toUpper('λ'):", String.fromCodePoint(toUpper(lambda)));

const chars = CharSlice.fromString("jade-dragon");
chars.slice(0, 4).toUpper();
console.log("CharSlice mutated view:", chars.toString());

const buf = new Uint8Array([10, 20, 30, 40, 50]);
const mid = slice(buf, 1, 4);
mid.set(1, 99);
console.log("Slice zero-copy mutation:", Array.from(buf).join(", "));
`,
    },
  },
  {
    id: "results-resilience",
    label: "7. Results, Errors, Concurrency & Resilience",
    description: "Typed TaggedError, vael:results gen()/tuple destructuring, vael:concurrency Scope, and vael:resilience retry with ManualClock.",
    entry: "/main.ts",
    mode: "run",
    files: {
      "/main.ts": `import { TaggedError, matchError } from "vael:error";
import { fail, gen, ok } from "vael:results";
import { Scope, hasTimers } from "vael:concurrency";
import { Delay, ManualClock, Pipeline, Policy, outcomeToResult } from "vael:resilience";
import { retryAfter, retryStatus } from "vael:resilience/http";

class TransientError extends TaggedError("TransientError", { code: "E_TRANSIENT" })<{
  readonly status: number;
}> {}

class ConfigError extends TaggedError("ConfigError", { code: "E_CONFIG" })<{
  readonly key: string;
}> {}

type AppError = TransientError | ConfigError;

function parseEndpoint(url: string) {
  return url.startsWith("https://")
    ? ok(url)
    : fail(new ConfigError({ key: "endpoint", message: "HTTPS required" }));
}

// 1. Deterministic generator short-circuiting with vael:results + vael:error
const parsed = gen(function* ($) {
  const endpoint = yield* $(parseEndpoint("https://api.vaeljs.dev/v1"));
  return ok({ endpoint, maxAttempts: 3 });
});
const [cfgErr, cfg] = parsed.tuple;
if (cfgErr !== null) {
  throw cfgErr;
}
console.log("Config ok:", cfg.endpoint);

const badResult = parseEndpoint("http://insecure.local");
const [badErr] = badResult.tuple;
if (badErr !== null) {
  console.log(
    "Matched error:",
    matchError(badErr as AppError, {
      TransientError: (e) => \`retryable \${e.status}\`,
      ConfigError: (e) => \`\${e.code} (\${e.key}): \${e.message}\`,
    }),
  );
}

// 2. Structured concurrency Scope + ManualClock retry (hasTimers is false in Wasm)
console.log("hasTimers:", hasTimers);
console.log("retryStatus(503):", retryStatus(503), "retryAfter('2'):", retryAfter("2"));

const clock = new ManualClock(0);
const pipeline = new Pipeline([
  Policy.retry({
    maxAttempts: cfg.maxAttempts,
    delay: Delay.exponential({ baseMs: 50, maxMs: 500 }),
    onRetry: (attempt, delayMs) => {
      console.log(\`Retry attempt \${attempt} after \${delayMs}ms\`);
    },
  }),
]);

const scope = new Scope({ concurrency: 2 });
try {
  scope.defer(() => {
    console.log("Scope closed cleanly");
  });

  let attempts = 0;
  const fetchTask = scope.spawn(async (signal) => {
    const outcome = await pipeline.execute(
      async (attemptSignal) => {
        attemptSignal.throwIfAborted();
        attempts += 1;
        if (attempts < 3) {
          return fail(new TransientError({ status: 503, message: "Upstream busy" }));
        }
        return ok({ status: 200, attempts });
      },
      {
        idempotent: true,
        signal,
        clock,
        sleeper: async (ms) => {
          clock.advance(ms);
        },
      },
    );
    return outcomeToResult(outcome);
  });

  const [execErr, response] = (await fetchTask.join()).tuple;
  if (execErr !== null) {
    throw execErr;
  }
  console.log("Pipeline result:", response.status, "attempts:", response.attempts, "clockMs:", clock.nowMs());
} finally {
  await scope.close();
}
`,
    },
  },
  {
    id: "env-dotenv-html",
    label: "8. Env, Dotenv & HTML (vael:os/env + vael:dotenv + vael:html)",
    description: "Compile-time vael:os constants, /.env parsing and expansion via vael:dotenv, isolated vael:os/env store, and vael:html DOM querying and URL resolution.",
    entry: "/main.ts",
    mode: "run",
    files: {
      "/main.ts": `import { readTextFileSync } from "vael:fs";
import { arch, DARWIN, DIR_SEP, LINUX, PATH_SEP, platform, WINDOWS } from "vael:os";
import { expand as expandDotenv, parse as parseDotenv } from "vael:dotenv";
import { expand as expandEnv, get as getEnv, set as setEnv } from "vael:os/env";
import { parse as parseHtml } from "vael:html";

console.log(
  \`Target: \${platform}/\${arch} (win=\${WINDOWS}, linux=\${LINUX}, darwin=\${DARWIN}, dirSep=\${DIR_SEP}, pathSep=\${PATH_SEP})\`,
);

const rawDotenv = parseDotenv(readTextFileSync("/.env"));
const expandedDotenv = expandDotenv(rawDotenv);
console.log("Dotenv parsed DOCS_URL:", rawDotenv.DOCS_URL);
console.log("Dotenv expanded DOCS_URL:", expandedDotenv.DOCS_URL);

setEnv("APP_NAME", expandedDotenv.APP_NAME);
setEnv("DOCS_URL", expandedDotenv.DOCS_URL);
console.log("Env get(APP_NAME):", getEnv("APP_NAME"));
console.log("Env expand:", expandEnv("\${APP_NAME} -> \${DOCS_URL} (\${STAGE:-playground})"));

const sampleHtml = \`<!DOCTYPE html>
<html>
  <head>
    <title>VaelJS Releases</title>
    <base href="/releases/" />
  </head>
  <body>
    <main>
      <div class="release">v0.0.0-alpha.8 <span>latest</span></div>
      <a class="nav" href="v0.0.0-alpha.8.tar.zst">Archive</a>
      <a class="nav" href="https://vaeljs.com/modules/overview/">Docs</a>
    </main>
  </body>
</html>\`;

const doc = parseHtml(sampleHtml, { baseUrl: "https://vaeljs.com/index.html" });
try {
  console.log("HTML title:", doc.title);
  for (const link of doc.querySelectorAll("a.nav")) {
    console.log(\`Link [\${link.textContent}]: \${link.resolveUrl()}\`);
  }
  const releaseEl = doc.querySelector(".release");
  console.log("Release ownText:", releaseEl ? releaseEl.ownText.trim() : "");
} finally {
  doc.dispose();
}
console.log("HTML disposed:", doc.disposed);
`,
      "/.env": `# VaelJS playground environment config
APP_NAME=VaelJS
APP_ENV=wasm
API_BASE=https://vaeljs.com
DOCS_URL=\${API_BASE}/docs
`,
    },
  },
];
