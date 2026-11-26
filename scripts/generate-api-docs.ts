/**
 * TypeScript AST-powered Node / JSR-style API Reference Generator for VaelJS.
 *
 * Parses `vaeljs-dts/types/**\/*.d.ts` via the TypeScript Compiler API and emits
 * one Starlight reference page per module (31 modules + globals + overview)
 * under `src/content/docs/modules/`.
 *
 * Usage:
 *   bun run scripts/generate-api-docs.ts [--dts-dir <path>]
 *   VAELJS_DTS_DIR=/path/to/types bun run scripts/generate-api-docs.ts
 */

import fs from "node:fs";
import path from "node:path";
import ts from "typescript";
import GithubSlugger from "github-slugger";

// ---------------------------------------------------------------------------
// Types & Configuration
// ---------------------------------------------------------------------------

type SymbolKind = "function" | "class" | "interface" | "type" | "const" | "let" | "default";

interface ParamDoc {
  name: string;
  optional: boolean;
  rest: boolean;
  typeHtml: string;
  description: string;
}

interface ThrowsDoc {
  type: string;
  description: string;
}

interface MemberDoc {
  kind: "constructor" | "property" | "method" | "call" | "index";
  name: string;
  isStatic: boolean;
  isReadonly: boolean;
  isOptional: boolean;
  summary: string;
  since: string;
  signaturesHtml: string[];
  params: ParamDoc[];
  returnsTypeHtml: string;
  returnsDesc: string;
  throws: ThrowsDoc[];
  examples: string[];
}

interface ExportedSymbol {
  name: string;
  kind: SymbolKind;
  slug: string;
  summary: string;
  since: string;
  engines: "both" | "v8-only";
  signaturesHtml: string[];
  params: ParamDoc[];
  returnsTypeHtml: string;
  returnsDesc: string;
  throws: ThrowsDoc[];
  examples: string[];
  members: MemberDoc[];
  heritageHtml?: string;
}

interface ModuleMeta {
  cargoFeature: string;
  notes?: string;
  example?: string;
}

interface ModuleSpec {
  specifier: string;
  slug: string;
  relPath: string;
  liteRelPath?: string;
  hasV8: boolean;
  hasLite: boolean;
  isNode: boolean;
}

interface ParsedModule {
  spec: ModuleSpec;
  summary: string;
  since: string;
  examples: string[];
  symbols: ExportedSymbol[];
}

// ---------------------------------------------------------------------------
// MDN & TypeScript Built-in Type Links
// ---------------------------------------------------------------------------

const MDN_GLOBAL = "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects";
const MDN_API = "https://developer.mozilla.org/en-US/docs/Web/API";
const TS_UTIL = "https://www.typescriptlang.org/docs/handbook/utility-types.html";

const BUILTIN_TYPE_URLS: Record<string, string> = {
  // Typed arrays & buffers
  Uint8Array: `${MDN_GLOBAL}/Uint8Array`,
  Uint16Array: `${MDN_GLOBAL}/Uint16Array`,
  Uint32Array: `${MDN_GLOBAL}/Uint32Array`,
  Int8Array: `${MDN_GLOBAL}/Int8Array`,
  Int16Array: `${MDN_GLOBAL}/Int16Array`,
  Int32Array: `${MDN_GLOBAL}/Int32Array`,
  Uint8ClampedArray: `${MDN_GLOBAL}/Uint8ClampedArray`,
  BigInt64Array: `${MDN_GLOBAL}/BigInt64Array`,
  BigUint64Array: `${MDN_GLOBAL}/BigUint64Array`,
  Float32Array: `${MDN_GLOBAL}/Float32Array`,
  Float64Array: `${MDN_GLOBAL}/Float64Array`,
  TypedArray: `${MDN_GLOBAL}/TypedArray`,
  ArrayBuffer: `${MDN_GLOBAL}/ArrayBuffer`,
  SharedArrayBuffer: `${MDN_GLOBAL}/SharedArrayBuffer`,
  ArrayBufferView: `${MDN_API}/ArrayBufferView`,
  // Core JS objects & errors
  Promise: `${MDN_GLOBAL}/Promise`,
  PromiseLike: `${MDN_GLOBAL}/Promise`,
  Error: `${MDN_GLOBAL}/Error`,
  TypeError: `${MDN_GLOBAL}/TypeError`,
  RangeError: `${MDN_GLOBAL}/RangeError`,
  RegExp: `${MDN_GLOBAL}/RegExp`,
  Date: `${MDN_GLOBAL}/Date`,
  Map: `${MDN_GLOBAL}/Map`,
  Set: `${MDN_GLOBAL}/Set`,
  Symbol: `${MDN_GLOBAL}/Symbol`,
  Array: `${MDN_GLOBAL}/Array`,
  ReadonlyArray: `${MDN_GLOBAL}/Array`,
  ArrayLike: `${MDN_GLOBAL}/Array`,
  Object: `${MDN_GLOBAL}/Object`,
  Function: `${MDN_GLOBAL}/Function`,
  BigInt: `${MDN_GLOBAL}/BigInt`,
  // Iteration & Resource Management
  Iterable: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Iteration_protocols",
  AsyncIterable: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Iteration_protocols",
  AsyncIterableIterator: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/AsyncIterator",
  IterableIterator: `${MDN_GLOBAL}/Iterator`,
  Iterator: `${MDN_GLOBAL}/Iterator`,
  Disposable: `${MDN_GLOBAL}/Symbol/dispose`,
  AsyncDisposable: `${MDN_GLOBAL}/Symbol/asyncDispose`,
  // Web APIs
  URL: `${MDN_API}/URL`,
  URLSearchParams: `${MDN_API}/URLSearchParams`,
  // TypeScript utility types
  Record: `${TS_UTIL}#recordkeys-type`,
  Readonly: `${TS_UTIL}#readonlytype`,
  Partial: `${TS_UTIL}#partialtype`,
  Pick: `${TS_UTIL}#picktype-keys`,
  Omit: `${TS_UTIL}#omittype-keys`,
  Required: `${TS_UTIL}#requiredtype`,
};

const MODULE_META: Record<string, ModuleMeta> = {
  "vael:age": {
    cargoFeature: "Always enabled in `vaeljs-core` (absent in `vaeljs-lite-core`)",
    example: `import { decrypt, encrypt, generateIdentity } from "vael:age";
import { Buffer } from "node:buffer";

const { identity, recipient } = generateIdentity();
const ciphertext = encrypt(recipient, Buffer.from("deployment token", "utf8"));
const plaintext = decrypt(identity, ciphertext);
console.log(Buffer.from(plaintext).toString("utf8"));`,
  },
  "vael:assert": {
    cargoFeature: "Always enabled in `vaeljs-core` and `vaeljs-lite-core`",
    example: `import assert, { equals, throws } from "vael:assert";

assert(true, "truthy check");
equals({ a: 1, b: [2, 3] }, { a: 1, b: [2, 3] });
throws(() => { throw new RangeError("bad"); }, RangeError);`,
  },
  "vael:chars": {
    cargoFeature: "Always enabled in `vaeljs-core` and `vaeljs-lite-core`",
    example: `import { isAlphabetic, isWhitespace, toLower } from "vael:chars";

console.log(isAlphabetic("λ"), isWhitespace("\\t"), toLower("Σ"));`,
  },
  "vael:console": {
    cargoFeature: "Always enabled in `vaeljs-core` and `vaeljs-lite-core`",
    example: `import console, { info, warn } from "vael:console";

info("starting task", { port: 8080 });
warn("retrying connection");
console.log("identical to globalThis.console");`,
  },
  "vael:cron": {
    cargoFeature: "Always enabled in `vaeljs-core` (absent in `vaeljs-lite-core`)",
    example: `import { cron, next } from "vael:cron";

const nextTick = next("*/5 * * * *");
console.log("next run:", nextTick.toISOString());

const job = cron("0 * * * *", async (ev) => {
  console.log("tick", ev.runCount, ev.scheduledTime.toISOString());
});
job.stop();`,
  },
  "vael:crypto": {
    cargoFeature: "Always enabled in `vaeljs-core` (20 exports) and `vaeljs-lite-core` (13 sync exports)",
    notes: "Seven `*Async` worker-pool helpers (`hashAsync`, `hmacAsync`, `pbkdf2Async`, `bcryptHashAsync`, `bcryptVerifyAsync`, `shamirSplitAsync`, `shamirCombineAsync`) are V8-only (`vjs`).",
    example: `import { createHash, decrypt, encrypt, generateEnvelopeKey } from "vael:crypto";

const key = generateEnvelopeKey();
const aad = new TextEncoder().encode("session-v1");
const envelope = encrypt(key, new TextEncoder().encode("secret"), aad);
const plaintext = decrypt(key, envelope, aad);

const digest = createHash("sha256").update(plaintext).digest("hex");
console.log(digest);`,
  },
  "vael:db": {
    cargoFeature: "`vael-db` (enabled by default in `vaeljs-core`; absent in `vaeljs-lite-core`)",
    example: `import { openSqlite } from "vael:db";

const db = await openSqlite(":memory:");
try {
  await db.execute("CREATE TABLE items (id INTEGER PRIMARY KEY, name TEXT NOT NULL)");
  await db.transaction(async (tx) => {
    await tx.execute("INSERT INTO items (name) VALUES (@name)", { name: "jade" });
  });
  const rows = await db.query("SELECT id, name FROM items");
  console.log(rows);
} finally {
  await db.close();
}`,
  },
  "vael:fs": {
    cargoFeature: "Always enabled in `vaeljs-core`; `vael-fs` (default) in `vaeljs-lite-core`",
    example: `import { mkdir, readDir, readTextFile, writeFileAtomic } from "vael:fs";

mkdir("./tmp-config", { recursive: true });
writeFileAtomic("./tmp-config/app.json", new TextEncoder().encode('{"port":8080}'));
console.log(readTextFile("./tmp-config/app.json"), readDir("./tmp-config").map((d) => d.name));`,
  },
  "vael:http": {
    cargoFeature: "`vael-http` (enabled by default in `vaeljs-core`; absent in `vaeljs-lite-core`)",
    example: `import { createRouter, json, logger, recover, serve } from "vael:http";

const router = createRouter();
router.use(recover(), logger());
router.get("/users/{id}", (req) => json({ id: req.param("id") }));

// Zero-socket in-memory test dispatch
const res = await router.fetch("/users/42");
console.log(res.status, res.json());

// Live HTTP/1.1 server
// const server = serve({ host: "127.0.0.1", port: 8080 }, router);`,
  },
  "vael:os": {
    cargoFeature: "Always enabled in `vaeljs-core` and `vaeljs-lite-core`",
    example: `import { arch, platform } from "vael:os";

console.log({ platform, arch });`,
  },
  "vael:path": {
    cargoFeature: "Always enabled in `vaeljs-core` and `vaeljs-lite-core`",
    example: `import { common, join, posix, win32 } from "vael:path";

console.log(join("src", "app", "main.ts"));
console.log(posix.basename("/etc/vael/config.jsonc", ".jsonc"));
console.log(win32.join("C:\\\\work", "bin", "vjs.exe"));
console.log(common(["/srv/app/a.ts", "/srv/app/b.ts"]));`,
  },
  "vael:slices": {
    cargoFeature: "Always enabled in `vaeljs-core` and `vaeljs-lite-core`",
    example: `import { CharSlice, Slice } from "vael:slices";

const bytes = new Uint8Array([10, 20, 30, 40, 50]);
const view = new Slice(bytes, 1, 4);
view.set(0, 99);
console.log(view.copy(), bytes);

const chars = new CharSlice("vael⚡js", 4, 5);
console.log(chars.toString(), chars.charCodePointAt(0));`,
  },
  "vael:ssh": {
    cargoFeature: "Always enabled in `vaeljs-core`; `vael-ssh` (default) in `vaeljs-lite-core`",
    example: `import { readFile, readTextFile } from "vael:fs";
import { connect } from "vael:ssh";
import { Buffer } from "node:buffer";

const conn = connect({
  host: "10.0.0.10",
  username: "deploy",
  knownHosts: readTextFile("./deploy_known_hosts"),
  privateKey: readFile("./deploy_ed25519"),
});
try {
  const { stdout, status } = conn.exec("uname -a");
  console.log(status, Buffer.from(stdout).toString("utf8"));
} finally {
  conn.close();
}`,
  },
  "vael:stdio": {
    cargoFeature: "Always enabled in `vaeljs-core` (absent in `vaeljs-lite-core`)",
    example: `import { Readable, Writable, stdout } from "vael:stdio";

const reader = new Readable(new TextEncoder().encode("hello vael"));
const chunk = new Uint8Array(5);
const n = reader.readSync(chunk);
stdout.writeSync(chunk.subarray(0, n));
reader.close();

const mem = new Writable();
mem.writeSync(new TextEncoder().encode("buffered"));
mem.end();
console.log(mem.toString());
mem.close();`,
  },
  "vael:strings": {
    cargoFeature: "Always enabled in `vaeljs-core` and `vaeljs-lite-core`",
    example: `import { equalsFold, indexOfFold, trimSpaces } from "vael:strings";

console.log(equalsFold("Straße", "STRASSE"));
console.log(indexOfFold("Hello VAEL", "vael"));
console.log(trimSpaces("\\u3000jade\\u00a0"));`,
  },
  "vael:template": {
    cargoFeature: "`vael-template` (enabled by default in `vaeljs-core` and `vaeljs-lite-core`)",
    example: `import { createTemplateSet, render } from "vael:template";

const html = render(
  "<h1>{{ .title | upper }}</h1><p>{{ .msg }}</p>",
  { title: "vaeljs", msg: "<safe>" },
  { htmlEscape: true, hermetic: true },
);
console.log(html);

const set = createTemplateSet({ htmlEscape: true }).add("greeting", "Hello, {{ .name }}!");
console.log(set.render("greeting", { name: "Dragon" }));`,
  },
  "vael:test": {
    cargoFeature: "Always enabled in `vaeljs-core` and `vaeljs-lite-core`",
    notes: "The `{ timeout }` test option is supported in `vjs` (V8) only; `vjs-lite` rejects it with `VAEL_TEST_NO_TIMER`.",
    example: `import assert from "vael:assert";
import test, { run } from "vael:test";

test("arithmetic", () => {
  assert.strictEquals(2 + 2, 4);
});

await run();`,
  },
  "vael:uuid": {
    cargoFeature: "Always enabled in `vaeljs-core` and `vaeljs-lite-core`",
    example: `import { v4, v7 } from "vael:uuid";

console.log("v4:", v4());
console.log("v7:", v7());`,
  },
  "vael:uuid/v4": {
    cargoFeature: "Always enabled in `vaeljs-core` and `vaeljs-lite-core`",
    example: `import v4 from "vael:uuid/v4";

console.log(v4());`,
  },
  "vael:uuid/v7": {
    cargoFeature: "Always enabled in `vaeljs-core` and `vaeljs-lite-core`",
    example: `import v7 from "vael:uuid/v7";

console.log(v7());`,
  },
  "node:buffer": {
    cargoFeature: "`node-compat` (enabled by default; disable with `--no-node-compat`)",
    example: `import { Buffer } from "node:buffer";

const buf = Buffer.from("vaeljs", "utf8");
console.log(buf.toString("hex"), Buffer.isBuffer(buf));`,
  },
  "node:child_process": {
    cargoFeature: "`node-compat` (enabled by default; disable with `--no-node-compat`)",
    notes: "`execFile` (async) is V8-only (`vjs`). `spawnSync` and `execFileSync` run on both `vjs` and `vjs-lite`.",
    example: `import { execFileSync, spawnSync } from "node:child_process";

const out = execFileSync("echo", ["hello", "vaeljs"], { encoding: "utf8" });
const res = spawnSync("uname", ["-s"], { encoding: "utf8" });
console.log(out.trim(), res.status, res.stdout.trim());`,
  },
  "node:crypto": {
    cargoFeature: "`node-compat` (enabled by default; disable with `--no-node-compat`)",
    example: `import { createHash, randomUUID } from "node:crypto";

console.log(randomUUID());
console.log(createHash("sha256").update("vaeljs").digest("hex"));`,
  },
  "node:fs": {
    cargoFeature: "`node-compat` (enabled by default; disable with `--no-node-compat`)",
    notes: "`fs.promises` (`FsPromises`) is V8-only (`vjs`). Synchronous `*Sync` APIs work on both `vjs` and `vjs-lite`.",
    example: `import fs from "node:fs";

if (fs.existsSync("./vael.jsonc")) {
  const raw = fs.readFileSync("./vael.jsonc", "utf8");
  console.log(raw.length);
}`,
  },
  "node:fs/promises": {
    cargoFeature: "`node-compat` (enabled by default in `vjs`; absent in `vjs-lite`)",
    example: `import fsp from "node:fs/promises";

const entries = await fsp.readdir(".", { withFileTypes: true });
console.log(entries.map((e) => e.name));`,
  },
  "node:os": {
    cargoFeature: "`node-compat` (enabled by default; disable with `--no-node-compat`)",
    example: `import os from "node:os";

console.log(os.platform(), os.arch(), os.cpus().length);`,
  },
  "node:path": {
    cargoFeature: "`node-compat` (enabled by default; disable with `--no-node-compat`)",
    example: `import path from "node:path";

console.log(path.join("/srv", "app", "index.ts"));`,
  },
  "node:path/posix": {
    cargoFeature: "`node-compat` (enabled by default; disable with `--no-node-compat`)",
    example: `import posix from "node:path/posix";

console.log(posix.resolve("/var", "log", "../lib"));`,
  },
  "node:path/win32": {
    cargoFeature: "`node-compat` (enabled by default; disable with `--no-node-compat`)",
    example: `import win32 from "node:path/win32";

console.log(win32.join("C:\\\\Users", "dev", "vael.jsonc"));`,
  },
  "node:process": {
    cargoFeature: "`node-compat` (enabled by default; disable with `--no-node-compat`)",
    example: `import process from "node:process";

console.log(process.cwd(), process.platform, process.hrtime.bigint());`,
  },
  "node:url": {
    cargoFeature: "`node-compat` (enabled by default; disable with `--no-node-compat`)",
    example: `import { URL, fileURLToPath, pathToFileURL } from "node:url";

const u = new URL("https://vaeljs.com/modules/overview/?engine=v8");
console.log(u.pathname, u.searchParams.get("engine"));
console.log(fileURLToPath(pathToFileURL("/tmp/app.ts")));`,
  },
};

const STALE_GROUPED_FILES = [
  "vael-text.md",
  "vael-os-path.md",
  "vael-testing.md",
  "vael-utilities.md",
  "node-compat.md",
];

// ---------------------------------------------------------------------------
// HTML & Markdown Helpers
// ---------------------------------------------------------------------------

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/**
 * Convert simple inline Markdown (`code`, **bold**) inside a JSDoc paragraph
 * into safe inline HTML for structured cards/tables.
 */
function formatInlineMdToHtml(raw: string): string {
  const normalized = raw.replace(/\s*\n\s*/g, " ").trim();
  const parts = normalized.split(/(`[^`]*`)/g);
  return parts
    .map((part) => {
      if (part.startsWith("`") && part.endsWith("`") && part.length >= 2) {
        return `<code>${escapeHtml(part.slice(1, -1))}</code>`;
      }
      let escaped = escapeHtml(part);
      escaped = escaped.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
      return escaped;
    })
    .join("");
}

function summarizeFirstSentence(text: string): string {
  const clean = text.replace(/\s+/g, " ").trim();
  if (!clean) return "";
  const firstPara = text.split(/\n\s*\n/)[0]?.replace(/\s+/g, " ").trim() ?? clean;
  if (firstPara.length <= 140) return firstPara;
  return firstPara.slice(0, 137).trimEnd() + "...";
}

function stripFences(raw: string): string {
  const trimmed = raw.trim();
  const match = trimmed.match(/^```[a-zA-Z0-9_-]*\n([\s\S]*?)\n```$/);
  return match ? match[1].trim() : trimmed;
}

// ---------------------------------------------------------------------------
// JSDoc Extraction (AST-backed)
// ---------------------------------------------------------------------------

interface ExtractedJSDoc {
  summary: string;
  since: string;
  params: Map<string, string>;
  returns: string;
  throws: ThrowsDoc[];
  examples: string[];
}

function jsDocCommentText(comment: string | ts.NodeArray<ts.JSDocComment> | undefined): string {
  if (!comment) return "";
  if (typeof comment === "string") return comment.trim();
  return comment
    .map((part) => {
      if (ts.isJSDocLink(part) || ts.isJSDocLinkCode(part) || ts.isJSDocLinkPlain(part)) {
        const name = part.name ? part.name.getText() : "";
        return part.text ? `${name} ${part.text}`.trim() : name;
      }
      return part.text;
    })
    .join("")
    .trim();
}

function extractJSDoc(node: ts.Node, defaultSince = "0.0.0-alpha.0", onlyLastBlock = false): ExtractedJSDoc {
  const allDocs = (node as { jsDoc?: ts.JSDoc[] }).jsDoc ?? [];
  const docs = onlyLastBlock && allDocs.length > 1 ? [allDocs[allDocs.length - 1]] : allDocs;
  const summaryParts: string[] = [];
  let since = defaultSince;
  const params = new Map<string, string>();
  let returns = "";
  const throwsList: ThrowsDoc[] = [];
  const examples: string[] = [];

  for (const jd of docs) {
    const body = jsDocCommentText(jd.comment);
    if (body) summaryParts.push(body);
    if (jd.tags) {
      for (const tag of jd.tags) {
        const tagName = tag.tagName.text;
        if (tagName === "since") {
          const val = jsDocCommentText(tag.comment).trim();
          if (val) since = val;
        } else if (tagName === "param" && ts.isJSDocParameterTag(tag)) {
          const pName = tag.name.getText();
          const desc = jsDocCommentText(tag.comment).replace(/^[-–—]\s*/, "");
          if (pName) params.set(pName, desc);
        } else if (tagName === "returns" || tagName === "return") {
          const desc = jsDocCommentText(tag.comment);
          if (desc) returns = desc;
        } else if (tagName === "throws") {
          let errType = "Error";
          if (ts.isJSDocThrowsTag(tag) && tag.typeExpression) {
            errType = tag.typeExpression.type.getText();
          }
          const desc = jsDocCommentText(tag.comment);
          throwsList.push({ type: errType, description: desc });
        } else if (tagName === "example") {
          const ex = stripFences(jsDocCommentText(tag.comment));
          if (ex) examples.push(ex);
        }
      }
    }
  }

  return {
    summary: summaryParts.join("\n\n").trim(),
    since,
    params,
    returns,
    throws: throwsList,
    examples,
  };
}

// ---------------------------------------------------------------------------
// AST-Aware Type Linker & Syntax Highlighter
// ---------------------------------------------------------------------------

interface LinkContext {
  currentSpec: string;
  localSymbols: Map<string, string>; // symbolName -> "#slug"
}

function resolveTypeHref(name: string, ctx: LinkContext): { href: string; external: boolean } | null {
  if (ctx.localSymbols.has(name)) {
    return { href: ctx.localSymbols.get(name)!, external: false };
  }
  if (name === "Buffer" && ctx.currentSpec !== "node:buffer") {
    return { href: "/modules/node-buffer/#buffer", external: false };
  }
  if (BUILTIN_TYPE_URLS[name]) {
    return { href: BUILTIN_TYPE_URLS[name], external: true };
  }
  return null;
}

const TS_KEYWORDS = new Set([
  "export",
  "declare",
  "function",
  "class",
  "interface",
  "type",
  "const",
  "let",
  "default",
  "extends",
  "implements",
  "readonly",
  "static",
  "override",
  "constructor",
  "new",
  "typeof",
  "keyof",
  "infer",
  "is",
  "asserts",
  "string",
  "number",
  "boolean",
  "void",
  "never",
  "unknown",
  "any",
  "null",
  "undefined",
  "bigint",
  "symbol",
  "this",
  "true",
  "false",
]);

/**
 * Highlight unclaimed TS code tokens (keywords, string literals, numeric literals)
 * cleanly without touching already-linked type spans.
 */
function highlightPlainCode(code: string): string {
  const tokenRe =
    /(\/\*[\s\S]*?\*\/|\/\/[^\n]*|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\b\d+(?:_\d+)*(?:\.\d+)?\b|\b[A-Za-z_][A-Za-z0-9_]*\b)/g;
  let out = "";
  let last = 0;
  let match: RegExpExecArray | null;
  while ((match = tokenRe.exec(code)) !== null) {
    if (match.index > last) {
      out += escapeHtml(code.slice(last, match.index));
    }
    const tok = match[0];
    if (tok.startsWith("/*") || tok.startsWith("//")) {
      out += `<span class="vael-tok-cmt">${escapeHtml(tok)}</span>`;
    } else if (tok.startsWith('"') || tok.startsWith("'")) {
      out += `<span class="vael-tok-str">${escapeHtml(tok)}</span>`;
    } else if (/^\d/.test(tok)) {
      out += `<span class="vael-tok-num">${escapeHtml(tok)}</span>`;
    } else if (TS_KEYWORDS.has(tok)) {
      out += `<span class="vael-tok-kw">${escapeHtml(tok)}</span>`;
    } else {
      out += escapeHtml(tok);
    }
    last = match.index + tok.length;
  }
  if (last < code.length) {
    out += escapeHtml(code.slice(last));
  }
  return out;
}

interface SpanReplacement {
  start: number;
  end: number;
  html: string;
}

function renderAstRangeWithLinks(
  sf: ts.SourceFile,
  rangeStart: number,
  rangeEnd: number,
  rootNode: ts.Node,
  ctx: LinkContext,
  options?: { stripIndent?: number; stripModifiers?: boolean },
): string {
  const spans: SpanReplacement[] = [];

  function collect(node: ts.Node) {
    let target: ts.EntityName | ts.Expression | undefined;
    if (ts.isTypeReferenceNode(node)) {
      target = node.typeName;
    } else if (ts.isExpressionWithTypeArguments(node)) {
      target = node.expression;
    } else if (ts.isTypeQueryNode(node)) {
      target = node.exprName;
    }

    if (target) {
      const start = target.getStart(sf);
      const end = target.getEnd();
      if (start >= rangeStart && end <= rangeEnd) {
        const name = target.getText(sf);
        const resolved = resolveTypeHref(name, ctx);
        if (resolved) {
          const attrs = resolved.external ? ` target="_blank" rel="noopener"` : "";
          const cls = resolved.external ? "vael-type-link vael-type-ext" : "vael-type-link";
          spans.push({
            start,
            end,
            html: `<a class="${cls}" href="${escapeHtml(resolved.href)}"${attrs}>${escapeHtml(name)}</a>`,
          });
        }
      }
    }

    // Also strip leading JSDoc comments inside multi-line bodies (classes/interfaces)
    ts.forEachChild(node, collect);
  }
  collect(rootNode);

  // Deduplicate / keep non-overlapping sorted spans
  spans.sort((a, b) => a.start - b.start || a.end - b.end);
  const cleanSpans: SpanReplacement[] = [];
  let cursor = rangeStart;
  for (const s of spans) {
    if (s.start >= cursor) {
      cleanSpans.push(s);
      cursor = s.end;
    }
  }

  const rawText = sf.text;
  let out = "";
  let pos = rangeStart;
  for (const s of cleanSpans) {
    if (s.start > pos) {
      out += highlightPlainCode(rawText.slice(pos, s.start));
    }
    out += s.html;
    pos = s.end;
  }
  if (pos < rangeEnd) {
    out += highlightPlainCode(rawText.slice(pos, rangeEnd));
  }

  // Normalize indentation if requested
  if (options?.stripIndent && options.stripIndent > 0) {
    const padRe = new RegExp(`^ {1,${options.stripIndent}}`, "gm");
    out = out.replace(padRe, "");
  }
  return out.trim();
}

/**
 * Strip embedded JSDoc comments from class/interface signature blocks by keeping
 * only the outer header + clean member signatures (without repeating walls of
 * member JSDoc inside the top `<pre class="vael-sig">` block).
 */
function renderClassOrInterfaceSummarySig(
  sf: ts.SourceFile,
  node: ts.ClassDeclaration | ts.InterfaceDeclaration,
  ctx: LinkContext,
): string {
  const start = node.getStart(sf);
  const fullText = sf.text;
  const openBrace = fullText.indexOf("{", start);
  if (openBrace === -1) {
    return renderAstRangeWithLinks(sf, start, node.getEnd(), node, ctx);
  }
  const headerHtml = renderAstRangeWithLinks(sf, start, openBrace + 1, node, ctx);
  const members = node.members;
  if (members.length === 0) {
    return `${headerHtml} }`;
  }
  const memberLines: string[] = [];
  for (const m of members) {
    const mStart = m.getStart(sf);
    const mEnd = m.getEnd();
    const mHtml = renderAstRangeWithLinks(sf, mStart, mEnd, m, ctx, { stripIndent: 2 });
    const indented = mHtml
      .split("\n")
      .map((l) => `  ${l}`)
      .join("\n");
    memberLines.push(indented);
  }
  return `${headerHtml}\n${memberLines.join("\n")}\n}`;
}

function detectIndent(sf: ts.SourceFile, nodeStart: number): number {
  const lineStart = sf.text.lastIndexOf("\n", nodeStart - 1) + 1;
  const prefix = sf.text.slice(lineStart, nodeStart);
  const match = prefix.match(/^( +)/);
  return match ? match[1].length : 0;
}

// ---------------------------------------------------------------------------
// Module AST Parser
// ---------------------------------------------------------------------------

function parseParamsFromSignature(
  sf: ts.SourceFile,
  params: ts.NodeArray<ts.ParameterDeclaration>,
  paramDocs: Map<string, string>,
  ctx: LinkContext,
): ParamDoc[] {
  return params.map((p) => {
    const rawName = p.name.getText(sf);
    const rest = Boolean(p.dotDotDotToken);
    const optional = Boolean(p.questionToken) || Boolean(p.initializer);
    let typeHtml = `<span class="vael-tok-kw">unknown</span>`;
    if (p.type) {
      typeHtml = renderAstRangeWithLinks(sf, p.type.getStart(sf), p.type.getEnd(), p.type, ctx);
    }
    const description = paramDocs.get(rawName) ?? "";
    return {
      name: rest ? `...${rawName}` : rawName,
      optional,
      rest,
      typeHtml,
      description,
    };
  });
}

function parseReturnTypeHtml(
  sf: ts.SourceFile,
  typeNode: ts.TypeNode | undefined,
  ctx: LinkContext,
): string {
  if (!typeNode) return `<span class="vael-tok-kw">void</span>`;
  return renderAstRangeWithLinks(sf, typeNode.getStart(sf), typeNode.getEnd(), typeNode, ctx);
}

function mergeParamsAcrossOverloads(overloads: ParamDoc[][]): ParamDoc[] {
  const seen = new Map<string, ParamDoc>();
  for (const list of overloads) {
    for (const p of list) {
      const existing = seen.get(p.name);
      if (!existing) {
        seen.set(p.name, { ...p });
      } else {
        if (!existing.description && p.description) existing.description = p.description;
        if (p.optional) existing.optional = true;
      }
    }
  }
  return Array.from(seen.values());
}

function parseClassOrInterfaceMembers(
  sf: ts.SourceFile,
  node: ts.ClassDeclaration | ts.InterfaceDeclaration,
  ctx: LinkContext,
  defaultSince: string,
): MemberDoc[] {
  const result: MemberDoc[] = [];
  const methodGroups = new Map<string, { overloads: ts.MethodSignature[] | ts.MethodDeclaration[]; isStatic: boolean }>();
  const ctorOverloads: ts.ConstructorDeclaration[] = [];

  for (const m of node.members) {
    if (ts.isConstructorDeclaration(m)) {
      ctorOverloads.push(m);
    } else if (ts.isPropertyDeclaration(m) || ts.isPropertySignature(m)) {
      const name = m.name.getText(sf);
      const doc = extractJSDoc(m, defaultSince);
      const isStatic = Boolean(
        ts.canHaveModifiers(m) && ts.getModifiers(m)?.some((mod) => mod.kind === ts.SyntaxKind.StaticKeyword),
      );
      const isReadonly = Boolean(
        ts.canHaveModifiers(m) && ts.getModifiers(m)?.some((mod) => mod.kind === ts.SyntaxKind.ReadonlyKeyword),
      );
      const isOptional = Boolean(m.questionToken);
      const typeHtml = m.type
        ? renderAstRangeWithLinks(sf, m.type.getStart(sf), m.type.getEnd(), m.type, ctx)
        : `<span class="vael-tok-kw">unknown</span>`;
      result.push({
        kind: "property",
        name,
        isStatic,
        isReadonly,
        isOptional,
        summary: doc.summary,
        since: doc.since,
        signaturesHtml: [renderAstRangeWithLinks(sf, m.getStart(sf), m.getEnd(), m, ctx)],
        params: [],
        returnsTypeHtml: typeHtml,
        returnsDesc: "",
        throws: doc.throws,
        examples: doc.examples,
      });
    } else if (ts.isMethodDeclaration(m) || ts.isMethodSignature(m)) {
      const name = m.name.getText(sf);
      const isStatic = Boolean(
        ts.canHaveModifiers(m) && ts.getModifiers(m)?.some((mod) => mod.kind === ts.SyntaxKind.StaticKeyword),
      );
      const key = `${isStatic ? "static:" : "inst:"}${name}`;
      const grp = methodGroups.get(key);
      if (grp) {
        (grp.overloads as ts.Node[]).push(m);
      } else {
        methodGroups.set(key, { overloads: [m] as ts.MethodDeclaration[], isStatic });
      }
    } else if (ts.isCallSignatureDeclaration(m)) {
      const doc = extractJSDoc(m, defaultSince);
      result.push({
        kind: "call",
        name: "(call signature)",
        isStatic: false,
        isReadonly: false,
        isOptional: false,
        summary: doc.summary,
        since: doc.since,
        signaturesHtml: [renderAstRangeWithLinks(sf, m.getStart(sf), m.getEnd(), m, ctx)],
        params: parseParamsFromSignature(sf, m.parameters, doc.params, ctx),
        returnsTypeHtml: parseReturnTypeHtml(sf, m.type, ctx),
        returnsDesc: doc.returns,
        throws: doc.throws,
        examples: doc.examples,
      });
    }
  }

  if (ctorOverloads.length > 0) {
    const docs = ctorOverloads.map((c) => extractJSDoc(c, defaultSince));
    result.unshift({
      kind: "constructor",
      name: "constructor",
      isStatic: false,
      isReadonly: false,
      isOptional: false,
      summary: docs.map((d) => d.summary).filter(Boolean).join("\n\n"),
      since: docs[0].since,
      signaturesHtml: ctorOverloads.map((c) =>
        renderAstRangeWithLinks(sf, c.getStart(sf), c.getEnd(), c, ctx, { stripIndent: detectIndent(sf, c.getStart(sf)) }),
      ),
      params: mergeParamsAcrossOverloads(
        ctorOverloads.map((c, idx) => parseParamsFromSignature(sf, c.parameters, docs[idx].params, ctx)),
      ),
      returnsTypeHtml: "",
      returnsDesc: "",
      throws: docs.flatMap((d) => d.throws),
      examples: docs.flatMap((d) => d.examples),
    });
  }

  for (const [, grp] of methodGroups) {
    const first = grp.overloads[0];
    const name = first.name.getText(sf);
    const docs = grp.overloads.map((o) => extractJSDoc(o, defaultSince));
    const summaries = Array.from(new Set(docs.map((d) => d.summary).filter(Boolean)));
    const allThrows: ThrowsDoc[] = [];
    const seenThrows = new Set<string>();
    for (const d of docs) {
      for (const t of d.throws) {
        const k = `${t.type}:${t.description}`;
        if (!seenThrows.has(k)) {
          seenThrows.add(k);
          allThrows.push(t);
        }
      }
    }
    const returnsSet = Array.from(
      new Set(grp.overloads.map((o) => parseReturnTypeHtml(sf, o.type, ctx))),
    );
    result.push({
      kind: "method",
      name,
      isStatic: grp.isStatic,
      isReadonly: false,
      isOptional: false,
      summary: summaries.join("\n\n"),
      since: docs[0].since,
      signaturesHtml: grp.overloads.map((o) =>
        renderAstRangeWithLinks(sf, o.getStart(sf), o.getEnd(), o, ctx, { stripIndent: detectIndent(sf, o.getStart(sf)) }),
      ),
      params: mergeParamsAcrossOverloads(
        grp.overloads.map((o, idx) => parseParamsFromSignature(sf, o.parameters, docs[idx].params, ctx)),
      ),
      returnsTypeHtml: returnsSet.join(" | "),
      returnsDesc: docs.map((d) => d.returns).find(Boolean) ?? "",
      throws: allThrows,
      examples: docs.flatMap((d) => d.examples),
    });
  }

  return result;
}

function getTopLevelExportName(stmt: ts.Statement, sf: ts.SourceFile): string | null {
  if (ts.isFunctionDeclaration(stmt) && stmt.name) return stmt.name.text;
  if (ts.isClassDeclaration(stmt) && stmt.name) return stmt.name.text;
  if (ts.isInterfaceDeclaration(stmt)) return stmt.name.text;
  if (ts.isTypeAliasDeclaration(stmt)) return stmt.name.text;
  if (ts.isVariableStatement(stmt)) {
    const isExported = Boolean(
      ts.canHaveModifiers(stmt) && ts.getModifiers(stmt)?.some((m) => m.kind === ts.SyntaxKind.ExportKeyword),
    );
    if (isExported && stmt.declarationList.declarations[0]?.name) {
      return stmt.declarationList.declarations[0].name.getText(sf);
    }
  }
  if (ts.isExportAssignment(stmt)) return "default export";
  return null;
}

function collectExportNamesFromDts(filePath: string): Set<string> {
  const names = new Set<string>();
  const src = fs.readFileSync(filePath, "utf8");
  const sf = ts.createSourceFile(filePath, src, ts.ScriptTarget.Latest, true, ts.ScriptKind.TS);
  for (const stmt of sf.statements) {
    if (ts.isModuleDeclaration(stmt) && stmt.body && ts.isModuleBlock(stmt.body)) {
      for (const inner of stmt.body.statements) {
        const n = getTopLevelExportName(inner, sf);
        if (n) names.add(n);
      }
    }
  }
  return names;
}

function parseModuleFile(spec: ModuleSpec, primaryPath: string, litePath?: string): ParsedModule {
  const src = fs.readFileSync(primaryPath, "utf8");
  const sf = ts.createSourceFile(primaryPath, src, ts.ScriptTarget.Latest, true, ts.ScriptKind.TS);
  const liteExports = litePath && fs.existsSync(litePath) ? collectExportNamesFromDts(litePath) : null;

  let modStmt: ts.ModuleDeclaration | undefined;
  for (const s of sf.statements) {
    if (ts.isModuleDeclaration(s)) {
      modStmt = s;
      break;
    }
  }
  if (!modStmt || !modStmt.body || !ts.isModuleBlock(modStmt.body)) {
    throw new Error(`Expected declare module block in ${primaryPath}`);
  }

  const modDoc = extractJSDoc(modStmt, "0.0.0-alpha.0");
  const stmts = modStmt.body.statements;

  // Build local symbol -> slug map FIRST so type linking resolves local symbols cleanly
  const slugger = new GithubSlugger();
  // Reserve category headings so symbol slugs match Starlight's heading pipeline
  const localSymbols = new Map<string, string>();
  const rawNames: string[] = [];
  for (const stmt of stmts) {
    const n = getTopLevelExportName(stmt, sf);
    if (n && !rawNames.includes(n)) rawNames.push(n);
  }
  for (const n of rawNames) {
    localSymbols.set(n, `#${slugger.slug(n)}`);
  }

  const ctx: LinkContext = {
    currentSpec: spec.specifier,
    localSymbols,
  };

  // Track non-exported local `const _default: ...` so `export default _default` shows full shape
  const localConsts = new Map<string, { stmt: ts.VariableStatement; doc: ExtractedJSDoc }>();
  const fnGroups = new Map<string, ts.FunctionDeclaration[]>();
  const orderedKeys: string[] = [];
  const otherSymbols: Map<string, ExportedSymbol> = new Map();

  for (const stmt of stmts) {
    if (ts.isVariableStatement(stmt)) {
      const isExported = Boolean(
        ts.canHaveModifiers(stmt) && ts.getModifiers(stmt)?.some((m) => m.kind === ts.SyntaxKind.ExportKeyword),
      );
      const decl = stmt.declarationList.declarations[0];
      if (!decl) continue;
      const name = decl.name.getText(sf);
      if (!isExported) {
        localConsts.set(name, { stmt, doc: extractJSDoc(stmt, modDoc.since) });
        continue;
      }
      const isLet = (stmt.declarationList.flags & ts.NodeFlags.Let) !== 0;
      const doc = extractJSDoc(stmt, modDoc.since);
      const typeHtml = decl.type
        ? renderAstRangeWithLinks(sf, decl.type.getStart(sf), decl.type.getEnd(), decl.type, ctx)
        : `<span class="vael-tok-kw">unknown</span>`;
      const engines: "both" | "v8-only" =
        !spec.hasLite || (liteExports && !liteExports.has(name)) ? "v8-only" : "both";

      const key = `const:${name}`;
      orderedKeys.push(key);
      otherSymbols.set(key, {
        name,
        kind: isLet ? "let" : "const",
        slug: localSymbols.get(name)!.slice(1),
        summary: doc.summary,
        since: doc.since,
        engines,
        signaturesHtml: [
          renderAstRangeWithLinks(sf, stmt.getStart(sf), stmt.getEnd(), stmt, ctx, {
            stripIndent: detectIndent(sf, stmt.getStart(sf)),
          }),
        ],
        params: [],
        returnsTypeHtml: typeHtml,
        returnsDesc: "",
        throws: doc.throws,
        examples: doc.examples,
        members: [],
      });
    } else if (ts.isFunctionDeclaration(stmt) && stmt.name) {
      const name = stmt.name.text;
      const key = `fn:${name}`;
      const existing = fnGroups.get(key);
      if (existing) {
        existing.push(stmt);
      } else {
        fnGroups.set(key, [stmt]);
        orderedKeys.push(key);
      }
    } else if (ts.isClassDeclaration(stmt) && stmt.name) {
      const name = stmt.name.text;
      const doc = extractJSDoc(stmt, modDoc.since);
      const engines: "both" | "v8-only" =
        !spec.hasLite || (liteExports && !liteExports.has(name)) ? "v8-only" : "both";
      const heritageClause = stmt.heritageClauses?.[0];
      const heritageHtml = heritageClause
        ? renderAstRangeWithLinks(sf, heritageClause.getStart(sf), heritageClause.getEnd(), heritageClause, ctx)
        : undefined;
      const key = `class:${name}`;
      orderedKeys.push(key);
      otherSymbols.set(key, {
        name,
        kind: "class",
        slug: localSymbols.get(name)!.slice(1),
        summary: doc.summary,
        since: doc.since,
        engines,
        signaturesHtml: [renderClassOrInterfaceSummarySig(sf, stmt, ctx)],
        params: [],
        returnsTypeHtml: "",
        returnsDesc: "",
        throws: doc.throws,
        examples: doc.examples,
        members: parseClassOrInterfaceMembers(sf, stmt, ctx, doc.since),
        heritageHtml,
      });
    } else if (ts.isInterfaceDeclaration(stmt)) {
      const name = stmt.name.text;
      const doc = extractJSDoc(stmt, modDoc.since);
      const engines: "both" | "v8-only" =
        !spec.hasLite || (liteExports && !liteExports.has(name)) ? "v8-only" : "both";
      const key = `iface:${name}`;
      orderedKeys.push(key);
      otherSymbols.set(key, {
        name,
        kind: "interface",
        slug: localSymbols.get(name)!.slice(1),
        summary: doc.summary,
        since: doc.since,
        engines,
        signaturesHtml: [renderClassOrInterfaceSummarySig(sf, stmt, ctx)],
        params: [],
        returnsTypeHtml: "",
        returnsDesc: "",
        throws: doc.throws,
        examples: doc.examples,
        members: parseClassOrInterfaceMembers(sf, stmt, ctx, doc.since),
      });
    } else if (ts.isTypeAliasDeclaration(stmt)) {
      const name = stmt.name.text;
      const doc = extractJSDoc(stmt, modDoc.since);
      const engines: "both" | "v8-only" =
        !spec.hasLite || (liteExports && !liteExports.has(name)) ? "v8-only" : "both";
      const key = `type:${name}`;
      orderedKeys.push(key);
      otherSymbols.set(key, {
        name,
        kind: "type",
        slug: localSymbols.get(name)!.slice(1),
        summary: doc.summary,
        since: doc.since,
        engines,
        signaturesHtml: [
          renderAstRangeWithLinks(sf, stmt.getStart(sf), stmt.getEnd(), stmt, ctx, {
            stripIndent: detectIndent(sf, stmt.getStart(sf)),
          }),
        ],
        params: [],
        returnsTypeHtml: "",
        returnsDesc: "",
        throws: doc.throws,
        examples: doc.examples,
        members: [],
      });
    } else if (ts.isExportAssignment(stmt)) {
      const doc = extractJSDoc(stmt, modDoc.since);
      const exprText = stmt.expression.getText(sf);
      const localDecl = localConsts.get(exprText);
      const summary = doc.summary || localDecl?.doc.summary || `Default export of \`${spec.specifier}\`.`;
      const since = doc.since || localDecl?.doc.since || modDoc.since;
      const sigs: string[] = [];
      if (localDecl) {
        sigs.push(
          renderAstRangeWithLinks(
            sf,
            localDecl.stmt.getStart(sf),
            localDecl.stmt.getEnd(),
            localDecl.stmt,
            ctx,
            { stripIndent: detectIndent(sf, localDecl.stmt.getStart(sf)) },
          ),
        );
      }
      sigs.push(
        renderAstRangeWithLinks(sf, stmt.getStart(sf), stmt.getEnd(), stmt, ctx, {
          stripIndent: detectIndent(sf, stmt.getStart(sf)),
        }),
      );
      const engines: "both" | "v8-only" =
        !spec.hasLite || (liteExports && !liteExports.has("default export")) ? "v8-only" : "both";
      const key = "default:export";
      orderedKeys.push(key);
      otherSymbols.set(key, {
        name: "default export",
        kind: "default",
        slug: localSymbols.get("default export")!.slice(1),
        summary,
        since,
        engines,
        signaturesHtml: sigs,
        params: [],
        returnsTypeHtml: "",
        returnsDesc: "",
        throws: doc.throws,
        examples: doc.examples,
        members: [],
      });
    }
  }

  // Finalize symbols list
  const symbols: ExportedSymbol[] = [];
  for (const key of orderedKeys) {
    if (key.startsWith("fn:")) {
      const overloads = fnGroups.get(key)!;
      const name = overloads[0].name!.text;
      const docs = overloads.map((fn) => extractJSDoc(fn, modDoc.since));
      const summaries = Array.from(new Set(docs.map((d) => d.summary).filter(Boolean)));
      const allThrows: ThrowsDoc[] = [];
      const seenThrows = new Set<string>();
      for (const d of docs) {
        for (const t of d.throws) {
          const tk = `${t.type}:${t.description}`;
          if (!seenThrows.has(tk)) {
            seenThrows.add(tk);
            allThrows.push(t);
          }
        }
      }
      const returnsSet = Array.from(
        new Set(overloads.map((fn) => parseReturnTypeHtml(sf, fn.type, ctx))),
      );
      const engines: "both" | "v8-only" =
        !spec.hasLite || (liteExports && !liteExports.has(name)) ? "v8-only" : "both";
      symbols.push({
        name,
        kind: "function",
        slug: localSymbols.get(name)!.slice(1),
        summary: summaries.join("\n\n"),
        since: docs[0].since,
        engines,
        signaturesHtml: overloads.map((fn) =>
          renderAstRangeWithLinks(sf, fn.getStart(sf), fn.getEnd(), fn, ctx, {
            stripIndent: detectIndent(sf, fn.getStart(sf)),
          }),
        ),
        params: mergeParamsAcrossOverloads(
          overloads.map((fn, idx) => parseParamsFromSignature(sf, fn.parameters, docs[idx].params, ctx)),
        ),
        returnsTypeHtml: returnsSet.join(" | "),
        returnsDesc: docs.map((d) => d.returns).find(Boolean) ?? "",
        throws: allThrows,
        examples: docs.flatMap((d) => d.examples),
        members: [],
      });
    } else {
      symbols.push(otherSymbols.get(key)!);
    }
  }

  return {
    spec,
    summary: modDoc.summary,
    since: modDoc.since,
    examples: modDoc.examples,
    symbols,
  };
}

// ---------------------------------------------------------------------------
// Markdown / HTML Renderer (Node / JSR Style)
// ---------------------------------------------------------------------------

const CATEGORY_ORDER: { kind: SymbolKind | "values"; title: string; kinds: SymbolKind[] }[] = [
  { kind: "function", title: "Functions", kinds: ["function"] },
  { kind: "class", title: "Classes", kinds: ["class"] },
  { kind: "interface", title: "Interfaces", kinds: ["interface"] },
  { kind: "type", title: "Type Aliases", kinds: ["type"] },
  { kind: "values", title: "Constants", kinds: ["const", "let"] },
  { kind: "default", title: "Default Export", kinds: ["default"] },
];

function renderEnginePill(engines: "both" | "v8-only"): string {
  if (engines === "v8-only") {
    return `<span class="vael-pill vael-pill-v8">vjs only</span>`;
  }
  return `<span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span>`;
}

function renderParamsBlock(params: ParamDoc[]): string {
  if (params.length === 0) return "";
  const rows = params
    .map((p) => {
      const optBadge = p.optional ? ` <span class="vael-pill vael-pill-opt">optional</span>` : "";
      const desc = p.description ? formatInlineMdToHtml(p.description) : `<span class="vael-muted">—</span>`;
      return `<tr><td><code>${escapeHtml(p.name)}</code>${optBadge}</td><td><code class="vael-type-inline">${p.typeHtml}</code></td><td>${desc}</td></tr>`;
    })
    .join("");
  return `<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody>${rows}</tbody></table></div>`;
}

function renderReturnsBlock(returnsTypeHtml: string, returnsDesc: string): string {
  if (!returnsTypeHtml) return "";
  const desc = returnsDesc ? ` — ${formatInlineMdToHtml(returnsDesc)}` : "";
  return `<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">${returnsTypeHtml}</code>${desc}</div></div>`;
}

function renderThrowsBlock(throwsList: ThrowsDoc[]): string {
  if (throwsList.length === 0) return "";
  const items = throwsList
    .map((t) => `<li><code>${escapeHtml(t.type)}</code>${t.description ? ` — ${formatInlineMdToHtml(t.description)}` : ""}</li>`)
    .join("");
  return `<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws">${items}</ul></div>`;
}

function renderMemberSection(
  parentName: string,
  members: MemberDoc[],
  slugger: GithubSlugger,
): string[] {
  const lines: string[] = [];
  const ctors = members.filter((m) => m.kind === "constructor");
  const props = members.filter((m) => m.kind === "property");
  const calls = members.filter((m) => m.kind === "call");
  const methods = members.filter((m) => m.kind === "method");

  if (ctors.length > 0) {
    const c = ctors[0];
    lines.push(`<div class="vael-api-sublabel">Constructor</div>`);
    lines.push(`<pre class="vael-sig"><code>${c.signaturesHtml.join("\n")}</code></pre>`);
    if (c.summary) lines.push("", c.summary);
    const pHtml = renderParamsBlock(c.params);
    if (pHtml) lines.push("", pHtml);
    const tHtml = renderThrowsBlock(c.throws);
    if (tHtml) lines.push("", tHtml);
    for (const ex of c.examples) {
      lines.push("", "```ts", ex, "```");
    }
  }

  if (calls.length > 0) {
    for (const c of calls) {
      lines.push("", `<div class="vael-api-sublabel">Call Signature</div>`);
      lines.push(`<pre class="vael-sig"><code>${c.signaturesHtml.join("\n")}</code></pre>`);
      if (c.summary) lines.push("", c.summary);
      const pHtml = renderParamsBlock(c.params);
      if (pHtml) lines.push("", pHtml);
      const rHtml = renderReturnsBlock(c.returnsTypeHtml, c.returnsDesc);
      if (rHtml) lines.push("", rHtml);
      const tHtml = renderThrowsBlock(c.throws);
      if (tHtml) lines.push("", tHtml);
      for (const ex of c.examples) {
        lines.push("", "```ts", ex, "```");
      }
    }
  }

  if (props.length > 0) {
    const rows = props
      .map((p) => {
        const badges: string[] = [];
        if (p.isStatic) badges.push(`<span class="vael-pill vael-pill-kind">static</span>`);
        if (p.isReadonly) badges.push(`<span class="vael-pill vael-pill-opt">readonly</span>`);
        if (p.isOptional) badges.push(`<span class="vael-pill vael-pill-opt">optional</span>`);
        const desc = p.summary ? formatInlineMdToHtml(p.summary) : `<span class="vael-muted">—</span>`;
        return `<tr><td><code>${escapeHtml(p.name)}</code> ${badges.join(" ")}</td><td><code class="vael-type-inline">${p.returnsTypeHtml}</code></td><td>${desc}</td><td><span class="vael-pill vael-pill-since">v${escapeHtml(p.since)}</span></td></tr>`;
      })
      .join("");
    lines.push(
      "",
      `<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody>${rows}</tbody></table></div>`,
    );
  }

  if (methods.length > 0) {
    lines.push("", `<div class="vael-api-sublabel">Methods</div>`);
    for (const m of methods) {
      const heading = `${parentName}.${m.name}`;
      slugger.slug(heading); // keep slugger in sync
      const staticPill = m.isStatic ? `<span class="vael-pill vael-pill-kind">static</span>` : "";
      lines.push("", `#### ${heading}`, "");
      lines.push(
        `<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span>${staticPill}<span class="vael-pill vael-pill-since">Since v${escapeHtml(m.since)}</span></div>`,
      );
      lines.push(`<pre class="vael-sig"><code>${m.signaturesHtml.join("\n")}</code></pre>`);
      if (m.summary) lines.push("", m.summary);
      const pHtml = renderParamsBlock(m.params);
      if (pHtml) lines.push("", pHtml);
      const rHtml = renderReturnsBlock(m.returnsTypeHtml, m.returnsDesc);
      if (rHtml) lines.push("", rHtml);
      const tHtml = renderThrowsBlock(m.throws);
      if (tHtml) lines.push("", tHtml);
      for (const ex of m.examples) {
        lines.push("", "```ts", ex, "```");
      }
    }
  }

  return lines;
}

function renderModulePage(mod: ParsedModule): string {
  const { spec, summary, since, symbols } = mod;
  const meta = MODULE_META[spec.specifier] ?? { cargoFeature: "Default" };
  const descText = summarizeFirstSentence(summary) || `${spec.specifier} API reference`;

  // Ensure slugger tracks category headings + symbol headings identically to Starlight
  const slugger = new GithubSlugger();
  const lines: string[] = [
    "---",
    `title: "${spec.specifier}"`,
    `description: ${JSON.stringify(descText)}`,
    "---",
    "",
    summary,
    "",
  ];

  // 1. Module Header Card
  const runtimePills = [
    spec.hasV8 ? `<span class="vael-pill vael-pill-v8">vjs (V8)</span>` : "",
    spec.hasLite ? `<span class="vael-pill vael-pill-lite">vjs-lite (QuickJS)</span>` : "",
  ]
    .filter(Boolean)
    .join(" ");

  lines.push(
    `<div class="vael-api-header-card">`,
    `  <div class="vael-api-header-row">`,
    `    <span class="vael-api-spec"><code>import ... from "${escapeHtml(spec.specifier)}"</code></span>`,
    `    <div class="vael-api-pills"><span class="vael-pill vael-pill-since">Since v${escapeHtml(since)}</span> ${runtimePills}</div>`,
    `  </div>`,
    `  <div class="vael-api-feature"><strong>Cargo feature:</strong> ${formatInlineMdToHtml(meta.cargoFeature)}</div>`,
    meta.notes ? `  <div class="vael-api-note">${formatInlineMdToHtml(meta.notes)}</div>` : "",
    `</div>`,
    "",
  );

  // Module-level examples (prefer @example from .d.ts; fall back to curated snippet if none)
  const examples = mod.examples.length > 0 ? mod.examples : meta.example ? [meta.example] : [];
  if (examples.length > 0) {
    slugger.slug("Example");
    lines.push("## Example", "");
    for (const ex of examples) {
      lines.push("```ts", ex, "```", "");
    }
  }

  // 2. Top-of-Page Categorized Symbol TOC
  lines.push(`<div class="vael-api-toc">`, `<div class="vael-api-toc-title">API Symbols</div>`);
  for (const cat of CATEGORY_ORDER) {
    const items = symbols.filter((s) => cat.kinds.includes(s.kind));
    if (items.length === 0) continue;
    lines.push(`<div class="vael-api-toc-group">`);
    lines.push(`<div class="vael-api-toc-cat">${escapeHtml(cat.title)} (${items.length})</div>`);
    lines.push(`<div class="vael-api-toc-grid">`);
    for (const sym of items) {
      const short = summarizeFirstSentence(sym.summary);
      const engineBadge =
        sym.engines === "v8-only" ? `<span class="vael-pill vael-pill-v8">vjs only</span>` : "";
      lines.push(
        `<a class="vael-api-toc-item" href="#${escapeHtml(sym.slug)}"><div class="vael-api-toc-name"><code>${escapeHtml(sym.name)}</code><span class="vael-api-toc-badges">${engineBadge}<span class="vael-pill vael-pill-since">v${escapeHtml(sym.since)}</span></span></div><div class="vael-api-toc-desc">${formatInlineMdToHtml(short)}</div></a>`,
      );
    }
    lines.push(`</div></div>`);
  }
  lines.push(`</div>`, "");

  // 3. Per-Symbol JSR / Node Reference Sections
  for (const cat of CATEGORY_ORDER) {
    const items = symbols.filter((s) => cat.kinds.includes(s.kind));
    if (items.length === 0) continue;
    slugger.slug(cat.title);
    lines.push(`## ${cat.title}`, "");

    for (const sym of items) {
      slugger.slug(sym.name);
      lines.push(`### ${sym.name}`, "");
      lines.push(
        `<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">${escapeHtml(sym.kind)}</span><span class="vael-pill vael-pill-since">Since v${escapeHtml(sym.since)}</span>${renderEnginePill(sym.engines)}</div>`,
      );
      lines.push(`<pre class="vael-sig"><code>${sym.signaturesHtml.join("\n")}</code></pre>`);

      if (sym.summary) {
        lines.push("", sym.summary);
      }

      const paramsHtml = renderParamsBlock(sym.params);
      if (paramsHtml) lines.push("", paramsHtml);

      if (sym.kind === "function") {
        const retHtml = renderReturnsBlock(sym.returnsTypeHtml, sym.returnsDesc);
        if (retHtml) lines.push("", retHtml);
      }

      const throwsHtml = renderThrowsBlock(sym.throws);
      if (throwsHtml) lines.push("", throwsHtml);

      if (sym.examples.length > 0) {
        for (const ex of sym.examples) {
          lines.push("", "```ts", ex, "```");
        }
      }

      if (sym.members.length > 0) {
        lines.push(...renderMemberSection(sym.name, sym.members, slugger));
      }

      lines.push("");
    }
  }

  return lines.filter((l) => l !== undefined).join("\n").replace(/\n{3,}/g, "\n\n");
}

// ---------------------------------------------------------------------------
// Globals Page Generator (v8/globals.d.ts + lite/globals.d.ts)
// ---------------------------------------------------------------------------

function renderGlobalsPage(v8GlobalsPath: string, liteGlobalsPath: string): string {
  const v8Src = fs.readFileSync(v8GlobalsPath, "utf8");
  const liteSrc = fs.readFileSync(liteGlobalsPath, "utf8");
  const v8Sf = ts.createSourceFile(v8GlobalsPath, v8Src, ts.ScriptTarget.Latest, true, ts.ScriptKind.TS);
  const liteSf = ts.createSourceFile(liteGlobalsPath, liteSrc, ts.ScriptTarget.Latest, true, ts.ScriptKind.TS);

  const localSymbols = new Map<string, string>();
  const slugger = new GithubSlugger();
  const topNames: string[] = [];
  for (const stmt of v8Sf.statements) {
    if (ts.isInterfaceDeclaration(stmt)) topNames.push(stmt.name.text);
    else if (ts.isVariableStatement(stmt) && stmt.declarationList.declarations[0]) {
      topNames.push(stmt.declarationList.declarations[0].name.getText(v8Sf));
    }
  }
  for (const n of topNames) {
    localSymbols.set(n, `#${slugger.slug(n)}`);
  }
  const ctx: LinkContext = { currentSpec: "globals", localSymbols };

  // Extract lite module map keys for comparison
  const liteMapKeys = new Set<string>();
  for (const stmt of liteSf.statements) {
    if (ts.isInterfaceDeclaration(stmt) && stmt.name.text === "VaelBuiltInModuleMap") {
      for (const m of stmt.members) {
        if (ts.isPropertySignature(m) && m.name) {
          liteMapKeys.add(m.name.getText(liteSf).replace(/^["']|["']$/g, ""));
        }
      }
    }
  }

  const lines: string[] = [
    "---",
    'title: "Globals (Vael & console)"',
    'description: "Global Vael introspection object and console output interface across vjs (V8) and vjs-lite (QuickJS)."',
    "---",
    "",
    "Both `vjs` (V8) and `vjs-lite` (QuickJS) install **only two ambient globals** — `Vael` and `console` — with no browser or legacy host globals.",
    "",
    `<div class="vael-api-header-card">`,
    `  <div class="vael-api-header-row">`,
    `    <span class="vael-api-spec"><code>globalThis.Vael &amp; globalThis.console</code></span>`,
    `    <div class="vael-api-pills"><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span> <span class="vael-pill vael-pill-v8">vjs (V8)</span> <span class="vael-pill vael-pill-lite">vjs-lite (QuickJS)</span></div>`,
    `  </div>`,
    `  <div class="vael-api-feature"><strong>Profiles:</strong> Generated from <code>v8/globals.d.ts</code> and <code>lite/globals.d.ts</code></div>`,
    `</div>`,
    "",
    "## Ambient Declarations",
    "",
  ];

  for (const stmt of v8Sf.statements) {
    if (ts.isVariableStatement(stmt) && stmt.declarationList.declarations[0]) {
      const decl = stmt.declarationList.declarations[0];
      const name = decl.name.getText(v8Sf);
      const doc = extractJSDoc(stmt);
      const sigHtml = renderAstRangeWithLinks(v8Sf, stmt.getStart(v8Sf), stmt.getEnd(), stmt, ctx);
      lines.push(`### ${name}`, "");
      lines.push(
        `<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v${escapeHtml(doc.since)}</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>`,
      );
      lines.push(`<pre class="vael-sig"><code>${sigHtml}</code></pre>`);
      if (doc.summary) lines.push("", doc.summary);
      lines.push("");
    }
  }

  lines.push("## Interfaces", "");
  const innerSlugger = new GithubSlugger();
  let isFirstIface = true;
  for (const stmt of v8Sf.statements) {
    if (ts.isInterfaceDeclaration(stmt)) {
      const name = stmt.name.text;
      const doc = extractJSDoc(stmt, "0.0.0-alpha.0", isFirstIface);
      isFirstIface = false;
      const sigHtml = renderClassOrInterfaceSummarySig(v8Sf, stmt, ctx);
      lines.push(`### ${name}`, "");
      lines.push(
        `<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v${escapeHtml(doc.since)}</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>`,
      );
      lines.push(`<pre class="vael-sig"><code>${sigHtml}</code></pre>`);
      if (doc.summary) lines.push("", doc.summary);

      if (name === "VaelGlobal") {
        lines.push(
          "",
          ":::note[Engine Identifier Difference]",
          "`Vael.engine` is `\"vael\"` in `vjs` (V8) and `\"vael-lite\"` in `vjs-lite` (QuickJS).",
          ":::",
        );
      }

      if (name === "VaelBuiltInModuleMap") {
        const rows = stmt.members
          .filter(ts.isPropertySignature)
          .map((m) => {
            const specName = m.name.getText(v8Sf).replace(/^["']|["']$/g, "");
            const modSlug = specName.replace(/[:/_]/g, "-");
            const inLite = liteMapKeys.has(specName);
            const pill = inLite
              ? `<span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span>`
              : `<span class="vael-pill vael-pill-v8">vjs only</span>`;
            const typeHtml = m.type
              ? renderAstRangeWithLinks(v8Sf, m.type.getStart(v8Sf), m.type.getEnd(), m.type, ctx)
              : "";
            return `<tr><td><a href="/modules/${modSlug}/"><code>${escapeHtml(specName)}</code></a></td><td><code class="vael-type-inline">${typeHtml}</code></td><td>${pill}</td></tr>`;
          })
          .join("");
        lines.push(
          "",
          `<table class="vael-api-table"><thead><tr><th>Specifier</th><th>Returned Value Type</th><th>Availability</th></tr></thead><tbody>${rows}</tbody></table>`,
        );
      } else {
        const members = parseClassOrInterfaceMembers(v8Sf, stmt, ctx, doc.since);
        if (members.length > 0) {
          lines.push(...renderMemberSection(name, members, innerSlugger));
        }
      }
      lines.push("");
    }
  }

  return lines.join("\n").replace(/\n{3,}/g, "\n\n");
}

// ---------------------------------------------------------------------------
// Overview Page Generator
// ---------------------------------------------------------------------------

function renderOverviewPage(modules: ParsedModule[]): string {
  const vaelMods = modules.filter((m) => !m.spec.isNode);
  const nodeMods = modules.filter((m) => m.spec.isNode);

  const vaelRows = vaelMods
    .map((m) => {
      const v8 = m.spec.hasV8 ? "Yes" : "No";
      const lite = m.spec.hasLite ? "Yes" : "No";
      const summary = summarizeFirstSentence(m.summary);
      return `| [\`${m.spec.specifier}\`](/modules/${m.spec.slug}/) | ${v8} | ${lite} | ${summary} | \`${m.since}\` |`;
    })
    .join("\n");

  const nodeRows = nodeMods
    .map((m) => {
      const v8 = m.spec.hasV8 ? "Yes" : "No";
      const lite = m.spec.hasLite ? "Yes" : "No";
      const summary = summarizeFirstSentence(m.summary);
      return `| [\`${m.spec.specifier}\`](/modules/${m.spec.slug}/) | ${v8} | ${lite} | ${summary} | \`${m.since}\` |`;
    })
    .join("\n");

  return `---
title: Modules Overview
description: Complete index of all 31 built-in vael:* and node:* modules, plus ambient Vael and console globals across vjs and vjs-lite.
---

VaelJS exposes a canonical, explicit module surface across both the full V8 runtime (\`vjs\`) and the QuickJS runtime (\`vjs-lite\`). Built-in modules use the \`vael:*\` scheme, and opt-outable Node.js automation compatibility modules use the \`node:*\` scheme.

| Added in | Runtimes | Cargo Feature |
| --- | --- | --- |
| \`v0.0.0-alpha.0\` | \`vjs\` (V8: ${modules.filter((m) => m.spec.hasV8).length} modules) & \`vjs-lite\` (QuickJS: ${modules.filter((m) => m.spec.hasLite).length} modules) | Per-module features (enabled by default; \`--no-default-features\` to strip) |

## Canonical \`vael:*\` Specifier Rules

Every VaelJS built-in module requires its exact \`vael:*\` specifier (for example \`"vael:fs"\` or \`"vael:uuid/v4"\`). Bare specifiers such as \`"fs"\`, \`"path"\`, or \`"crypto"\` are never silently aliased to \`vael:*\` modules.

\`\`\`ts
import { readTextFile } from "vael:fs";
import { v7 } from "vael:uuid/v7";

const id = v7();
const config = readTextFile("./vael.jsonc");
console.log(id, config.length);
\`\`\`

## Ambient Globals (\`Vael\` & \`console\`)

Both runtimes install only two ambient globals — \`Vael\` and \`console\` — with no browser or legacy host globals. See the full [Globals Reference](/modules/globals/) for exact TypeScript interfaces and \`Vael.getBuiltInModule()\` mappings.

## Generating TypeScript Declarations (\`types\`)

Both \`vjs\` and \`vjs-lite\` embed profile-accurate \`.d.ts\` declarations (\`vaeljs-dts\`) for IDE support and type checking.

\`\`\`sh
# Emit a single self-contained .d.ts bundle to stdout
vjs types > vjs.d.ts
vjs-lite types > vjs-lite.d.ts

# Cross-generate the other profile's declarations
vjs types --profile lite > vjs-lite.d.ts
vjs-lite types --profile v8 > vjs.d.ts

# Materialize the full types/ directory (index.d.ts, globals.d.ts, vael/*, node/*)
vjs types --out-dir ./types
\`\`\`

## \`vael:*\` Standard Library (${vaelMods.length} Modules)

| Specifier | \`vjs\` (V8) | \`vjs-lite\` (QuickJS) | Summary | Since |
| --- | --- | --- | --- | --- |
${vaelRows}

## \`node:*\` Compatibility Modules (${nodeMods.length} Modules)

All \`node:*\` modules require the \`node-compat\` Cargo feature (enabled by default) and can be disabled at runtime with \`--no-node-compat\`.

| Specifier | \`vjs\` (V8) | \`vjs-lite\` (QuickJS) | Summary | Since |
| --- | --- | --- | --- | --- |
${nodeRows}
`;
}

// ---------------------------------------------------------------------------
// Main Driver
// ---------------------------------------------------------------------------

function resolveDtsDir(): string {
  const flagIdx = process.argv.indexOf("--dts-dir");
  if (flagIdx !== -1 && process.argv[flagIdx + 1]) {
    return path.resolve(process.argv[flagIdx + 1]);
  }
  if (process.env.VAELJS_DTS_DIR) {
    return path.resolve(process.env.VAELJS_DTS_DIR);
  }
  return path.resolve(process.cwd(), "../neojs/vaeljs-dts/types");
}

function parseIndexRefs(indexPath: string): Set<string> {
  const src = fs.readFileSync(indexPath, "utf8");
  const refs = new Set<string>();
  for (const match of src.matchAll(/\/\/\/\s*<reference\s+path="\.\/([^"]+)"\s*\/>/g)) {
    const rel = match[1];
    if (rel !== "globals.d.ts") refs.add(rel);
  }
  return refs;
}

function extractSpecifierFromFile(filePath: string): string {
  const src = fs.readFileSync(filePath, "utf8");
  const sf = ts.createSourceFile(filePath, src, ts.ScriptTarget.Latest, true, ts.ScriptKind.TS);
  for (const stmt of sf.statements) {
    if (ts.isModuleDeclaration(stmt) && ts.isStringLiteral(stmt.name)) {
      return stmt.name.text;
    }
  }
  throw new Error(`No declare module "..." found in ${filePath}`);
}

function main() {
  const dtsDir = resolveDtsDir();
  const outDir = path.resolve(process.cwd(), "src/content/docs/modules");
  if (!fs.existsSync(dtsDir)) {
    throw new Error(`DTS directory not found: ${dtsDir}`);
  }
  fs.mkdirSync(outDir, { recursive: true });

  // Clean up old grouped pages
  for (const stale of STALE_GROUPED_FILES) {
    const stalePath = path.join(outDir, stale);
    if (fs.existsSync(stalePath)) {
      fs.unlinkSync(stalePath);
      console.log(`Removed stale grouped page: ${stale}`);
    }
  }

  const v8Refs = parseIndexRefs(path.join(dtsDir, "v8/index.d.ts"));
  const liteRefs = parseIndexRefs(path.join(dtsDir, "lite/index.d.ts"));
  const allRefs = Array.from(new Set([...v8Refs, ...liteRefs]));

  const parsedModules: ParsedModule[] = [];
  for (const relPath of allRefs) {
    const primaryPath = path.join(dtsDir, relPath);
    const liteVariantRel = relPath.replace(/\.d\.ts$/, "-lite.d.ts");
    const liteVariantPath = path.join(dtsDir, liteVariantRel);
    const specifier = extractSpecifierFromFile(primaryPath);
    const slug = specifier.replace(/[:/_]/g, "-");
    const spec: ModuleSpec = {
      specifier,
      slug,
      relPath,
      liteRelPath: fs.existsSync(liteVariantPath) ? liteVariantRel : undefined,
      hasV8: v8Refs.has(relPath),
      hasLite: liteRefs.has(relPath),
      isNode: specifier.startsWith("node:"),
    };
    const parsed = parseModuleFile(spec, primaryPath, spec.liteRelPath ? liteVariantPath : undefined);
    parsedModules.push(parsed);

    const outFile = path.join(outDir, `${slug}.md`);
    fs.writeFileSync(outFile, renderModulePage(parsed), "utf8");
  }

  // Generate globals.md
  const globalsOut = path.join(outDir, "globals.md");
  fs.writeFileSync(
    globalsOut,
    renderGlobalsPage(path.join(dtsDir, "v8/globals.d.ts"), path.join(dtsDir, "lite/globals.d.ts")),
    "utf8",
  );

  // Generate overview.md
  const overviewOut = path.join(outDir, "overview.md");
  fs.writeFileSync(overviewOut, renderOverviewPage(parsedModules), "utf8");

  console.log(
    `Generated ${parsedModules.length} module pages + globals.md + overview.md (${parsedModules.length + 2} total) from ${dtsDir}`,
  );
}

main();
