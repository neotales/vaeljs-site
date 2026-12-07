import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import init, { playground_info, run_playground } from "../public/playground/wasm/vaeljs_playground_wasm.js";
import { PRESETS } from "../public/playground/presets.js";
import { renderAnsiToDom } from "../public/playground/ansi.js";
import {
  MAX_HIGHLIGHT_CHARS,
  detectLanguage,
  renderHighlightedCode,
  tokenize,
} from "../public/playground/highlight.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");
const wasmPath = path.join(rootDir, "public/playground/wasm/vaeljs_playground_wasm_bg.wasm");

const wasmBytes = fs.readFileSync(wasmPath);
await init({ module_or_path: wasmBytes });

// 1. Verify playground_info()
const info = JSON.parse(playground_info());
assert.equal(info.engine, "vael-lite");
assert.equal(info.target, "wasm32-unknown-unknown");
assert.equal(Array.isArray(info.modules), true);
assert.equal(info.modules.length, 32, `Expected 32 modules, got ${info.modules.length}`);
for (const modName of [
  "vael:error",
  "vael:results",
  "vael:concurrency",
  "vael:resilience",
  "vael:resilience/http",
  "vael:env",
  "vael:dotenv",
  "vael:win32/pe",
  "vael:darwin/plist",
  "vael:html",
]) {
  assert.ok(info.modules.includes(modName), `Missing expected module ${modName}`);
}
console.log(`[PASS] playground_info: ${info.engine} (${info.target}), ${info.modules.length} modules`);

// 2. Verify all 8 curated presets
assert.equal(PRESETS.length, 8, `Expected 8 presets, got ${PRESETS.length}`);

const expectedChecks = {
  "hello-fmt-ansi": (res) => {
    assert.match(res.stdout, /\x1b\[/);
    assert.ok(res.stdout.includes("VaelJS vael-lite"));
    assert.ok(res.stdout.includes("Bundle size:"));
    assert.ok(res.stdout.includes("Inspect:"));
  },
  templates: (res) => {
    assert.ok(res.stdout.includes("=== VAELJS PLAYGROUND REPORT ==="));
    assert.ok(res.stdout.includes("[PASS] Sprig pipeline functions"));
  },
  "crypto-uuid": (res) => {
    assert.ok(res.stdout.includes("UUID v4:"));
    assert.ok(res.stdout.includes("UUID v7:"));
    assert.ok(res.stdout.includes("BLAKE3:"));
    assert.ok(res.stdout.includes("SHA-256:"));
    assert.ok(res.stdout.includes("Decrypted match: true"));
  },
  "virtual-fs": (res) => {
    assert.ok(res.stdout.includes("/workspace/notes/manifest.json"));
    assert.ok(typeof res.files["/workspace/notes/manifest.json"] === "string");
    assert.ok(typeof res.files["/workspace/notes/summary.txt"] === "string");
  },
  testing: (res) => {
    assert.ok(res.testReport, "Expected non-null testReport");
    assert.equal(res.testReport.total, 4);
    assert.equal(res.testReport.passed, 4);
    assert.equal(res.testReport.failed, 0);
    assert.equal(res.testReport.pending, 0);
  },
  "unicode-slices": (res) => {
    assert.ok(res.stdout.includes("Unicode 16.0 equalFold('Kelvin', 'Kelvin'): true"));
    assert.ok(res.stdout.includes("CharSlice mutated view: JADE-dragon"));
    assert.ok(res.stdout.includes("Slice zero-copy mutation: 10, 20, 99, 40, 50"));
  },
  "results-resilience": (res) => {
    assert.ok(res.stdout.includes("Config ok: https://api.vaeljs.dev/v1"));
    assert.ok(res.stdout.includes("Matched error: E_CONFIG (endpoint): HTTPS required"));
    assert.ok(res.stdout.includes("hasTimers: false"));
    assert.ok(res.stdout.includes("retryStatus(503): true retryAfter('2'): 2000"));
    assert.ok(res.stdout.includes("Retry attempt 1 after 50ms"));
    assert.ok(res.stdout.includes("Retry attempt 2 after 100ms"));
    assert.ok(res.stdout.includes("Pipeline result: 200 attempts: 3 clockMs: 150"));
    assert.ok(res.stdout.includes("Scope closed cleanly"));
  },
  "env-dotenv-html": (res) => {
    assert.ok(res.stdout.includes("Target: "));
    assert.ok(res.stdout.includes("(win=false, linux=false, darwin=false, dirSep=/, pathSep=:)"));
    assert.ok(res.stdout.includes("Dotenv parsed DOCS_URL: ${API_BASE}/docs"));
    assert.ok(res.stdout.includes("Dotenv expanded DOCS_URL: https://vaeljs.com/docs"));
    assert.ok(res.stdout.includes("Env get(APP_NAME): VaelJS"));
    assert.ok(res.stdout.includes("Env expand: VaelJS -> https://vaeljs.com/docs (playground)"));
    assert.ok(res.stdout.includes("HTML title: VaelJS Releases"));
    assert.ok(res.stdout.includes("Link [Archive]: https://vaeljs.com/releases/v0.0.0-alpha.8.tar.zst"));
    assert.ok(res.stdout.includes("Link [Docs]: https://vaeljs.com/modules/overview/"));
    assert.ok(res.stdout.includes("Release ownText: v0.0.0-alpha.8"));
    assert.ok(res.stdout.includes("HTML disposed: true"));
  },
};

for (const preset of PRESETS) {
  const raw = run_playground(
    JSON.stringify({
      entry: preset.entry,
      mode: preset.mode,
      files: preset.files,
    }),
  );
  const res = JSON.parse(raw);
  assert.equal(res.ok, true, `Preset ${preset.id} failed: ${res.error || res.stderr}`);
  assert.equal(res.error, null, `Preset ${preset.id} had unexpected error: ${res.error}`);
  assert.ok(typeof res.stdout === "string" && res.stdout.length > 0, `Preset ${preset.id} stdout was empty`);

  const check = expectedChecks[preset.id];
  assert.ok(check, `Missing assertion check for preset ${preset.id}`);
  check(res);
  console.log(`[PASS] preset "${preset.id}" (mode=${preset.mode}, stdout=${res.stdout.length} chars)`);
}

// 3. Verify ANSI-to-DOM renderer cannot inject HTML from XSS payloads
function createMockElement(tagName) {
  let _text = "";
  const el = {
    tagName: tagName.toUpperCase(),
    className: "",
    style: {},
    children: [],
    get firstChild() {
      return el.children[0] || null;
    },
    get textContent() {
      return _text + el.children.map((c) => c.textContent).join("");
    },
    set textContent(val) {
      _text = String(val);
      el.children = [];
    },
    appendChild(child) {
      el.children.push(child);
      return child;
    },
    removeChild(child) {
      const idx = el.children.indexOf(child);
      if (idx !== -1) el.children.splice(idx, 1);
    },
  };
  return el;
}

const mockDoc = {
  createElement: (tag) => createMockElement(tag),
};

const container = createMockElement("pre");
const xssInput = "\x1b[1m\x1b[32mhello\x1b[0m <img src=x onerror=alert(1)><script>evil()</script>";
renderAnsiToDom(container, xssInput, mockDoc);

assert.ok(container.children.length >= 2, "Expected multiple styled span nodes");
for (const child of container.children) {
  assert.equal(child.tagName, "SPAN", "All rendered nodes must be <span>");
  assert.equal(child.children.length, 0, "Leaf <span> nodes must not contain child elements");
}
assert.equal(container.textContent, "hello <img src=x onerror=alert(1)><script>evil()</script>");
assert.equal(container.children[0].className, "ansi-bold ansi-fg-32");
console.log("[PASS] ANSI-to-DOM XSS prevention verified (only <span> with textContent)");

// 4. Verify syntax highlighter language detection, character-for-character fidelity, token classes, and XSS safety
assert.equal(detectLanguage("/main.ts"), "ts");
assert.equal(detectLanguage("/mod.mts"), "ts");
assert.equal(detectLanguage("/app.js"), "ts");
assert.equal(detectLanguage("/cli.mjs"), "ts");
assert.equal(detectLanguage("/data.json"), "json");
assert.equal(detectLanguage("/vael.jsonc"), "json");
assert.equal(detectLanguage("/report.tmpl"), "template");
assert.equal(detectLanguage("/index.html"), "template");
assert.equal(detectLanguage("/summary.txt"), "plain");
assert.equal(detectLanguage("/README.md"), "plain");

let virtualTxtSample = "";
for (const preset of PRESETS) {
  for (const [filePath, code] of Object.entries(preset.files)) {
    const hlBox = createMockElement("code");
    renderHighlightedCode(hlBox, code, filePath, mockDoc);
    assert.equal(
      hlBox.textContent,
      code,
      `Highlight fidelity mismatch on ${preset.id}:${filePath}`,
    );
    for (const child of hlBox.children) {
      assert.equal(child.tagName, "SPAN");
      assert.equal(child.children.length, 0);
    }
  }
  if (preset.id === "virtual-fs") {
    const raw = run_playground(
      JSON.stringify({ entry: preset.entry, mode: preset.mode, files: preset.files }),
    );
    const res = JSON.parse(raw);
    virtualTxtSample = res.files["/workspace/notes/summary.txt"];
  }
}

// Verify .txt plain fallback fidelity
const txtBox = createMockElement("code");
renderHighlightedCode(txtBox, virtualTxtSample, "/workspace/notes/summary.txt", mockDoc);
assert.equal(txtBox.textContent, virtualTxtSample);

// Verify expected TS token classes (keywords, type-kw, type, str, template interp, num, lit, cmt, regex, fn)
const tsSample = [
  "// line comment",
  "/* block comment */",
  "export interface Cfg { readonly name: string; }",
  "const re = /vael-[a-z]+/gi;",
  "const count = 1_000 + 0xff;",
  "const ok = true && typeof count === 'number';",
  "const msg = `hello ${formatName(re.source)}!`;",
].join("\n");
const tsBox = createMockElement("code");
renderHighlightedCode(tsBox, tsSample, "/sample.ts", mockDoc);
assert.equal(tsBox.textContent, tsSample);
const tsClasses = new Set(tsBox.children.map((c) => c.className).filter(Boolean));
for (const expected of [
  "pg-hl-cmt",
  "pg-hl-kw",
  "pg-hl-type-kw",
  "pg-hl-type",
  "pg-hl-regex",
  "pg-hl-num",
  "pg-hl-lit",
  "pg-hl-str",
  "pg-hl-fn",
  "pg-hl-op",
  "pg-hl-punc",
]) {
  assert.ok(tsClasses.has(expected), `Missing TS token class ${expected}`);
}

// Verify JSON/JSONC token classes
const jsonSample = '// jsonc\n{\n  "title": "VaelJS",\n  "count": 22,\n  "ready": true,\n  "none": null\n}\n';
const jsonBox = createMockElement("code");
renderHighlightedCode(jsonBox, jsonSample, "/vael.jsonc", mockDoc);
assert.equal(jsonBox.textContent, jsonSample);
const jsonClasses = new Set(jsonBox.children.map((c) => c.className).filter(Boolean));
for (const expected of ["pg-hl-cmt", "pg-hl-prop", "pg-hl-str", "pg-hl-num", "pg-hl-lit", "pg-hl-punc"]) {
  assert.ok(jsonClasses.has(expected), `Missing JSON token class ${expected}`);
}

// Verify Go template + HTML token classes
const tmplSample = '{{/* header */}}\n<div class="card">{{- if .ok }}{{ .title | upper }}{{ end -}}</div>\n';
const tmplBox = createMockElement("code");
renderHighlightedCode(tmplBox, tmplSample, "/card.tmpl", mockDoc);
assert.equal(tmplBox.textContent, tmplSample);
const tmplClasses = new Set(tmplBox.children.map((c) => c.className).filter(Boolean));
for (const expected of [
  "pg-hl-cmt",
  "pg-hl-tag",
  "pg-hl-prop",
  "pg-hl-str",
  "pg-hl-tmpl-delim",
  "pg-hl-kw",
  "pg-hl-op",
  "pg-hl-fn",
]) {
  assert.ok(tmplClasses.has(expected), `Missing template token class ${expected}`);
}

// Verify XSS payload safety across TS, JSON, template, and plain text
const xssPayloads = [
  ["/xss.ts", 'const x = "<img src=x onerror=alert(1)>"; // <script>evil()</script>\n'],
  ["/xss.json", '{"html": "<script>alert(1)</script>"}\n'],
  ["/xss.tmpl", '<img src=x onerror=alert(1)>{{ .user }}<script>evil()</script>\n'],
  ["/xss.txt", "<img src=x onerror=alert(1)><script>evil()</script>\n"],
];
for (const [filePath, payload] of xssPayloads) {
  const xssBox = createMockElement("code");
  renderHighlightedCode(xssBox, payload, filePath, mockDoc);
  assert.equal(xssBox.textContent, payload);
  for (const child of xssBox.children) {
    assert.equal(child.tagName, "SPAN", `Expected only <span> elements for ${filePath}`);
    assert.equal(child.children.length, 0, `Expected leaf <span> nodes for ${filePath}`);
  }
  assert.equal(tokenize(payload, detectLanguage(filePath)).map((t) => t.value).join(""), payload);
}
// Verify edge cases: division vs regex, nested template objects, escaped quotes, unclosed constructs, CRLF, >256 KiB guard
const divVsRegex = "const r = a / b / c;\nconst re = /foo\\/bar/gi;";
const divTokens = tokenize(divVsRegex, "ts");
assert.equal(divTokens.map((t) => t.value).join(""), divVsRegex);
assert.equal(
  divTokens.filter((t) => t.type === "regex").map((t) => t.value).join("|"),
  "/foo\\/bar/gi",
  "Division should not tokenize as regex; regex literal should tokenize as regex",
);
assert.equal(divTokens.filter((t) => t.type === "op" && t.value.includes("/")).length, 2);

const nestedTmpl = "`x=${ { a: 1 }.a }`";
const nestedTokens = tokenize(nestedTmpl, "ts");
assert.equal(nestedTokens.map((t) => t.value).join(""), nestedTmpl);
assert.ok(nestedTokens.some((t) => t.type === "str" && t.value === "`x="));
assert.ok(nestedTokens.some((t) => t.type === "num" && t.value === "1"));
assert.ok(nestedTokens.some((t) => t.type === "prop" && t.value === "a"));
assert.ok(nestedTokens.some((t) => t.type === "str" && t.value === "`"));

const escapedQuotes = String.raw`const s = "a\"b\\'c"; const s2 = 'd\'e\\';`;
const escTokens = tokenize(escapedQuotes, "ts");
assert.equal(escTokens.map((t) => t.value).join(""), escapedQuotes);
assert.deepEqual(
  escTokens.filter((t) => t.type === "str").map((t) => t.value),
  [String.raw`"a\"b\\'c"`, String.raw`'d\'e\\'`],
);

const unclosedBlock = '/* unclosed block\nconst x = 1;';
const unclosedBlockTokens = tokenize(unclosedBlock, "ts");
assert.equal(unclosedBlockTokens.map((t) => t.value).join(""), unclosedBlock);
assert.deepEqual(unclosedBlockTokens, [{ type: "cmt", value: unclosedBlock }]);

const unclosedStr = 'const s = "unclosed string\nconst y = 2;';
const unclosedStrTokens = tokenize(unclosedStr, "ts");
assert.equal(unclosedStrTokens.map((t) => t.value).join(""), unclosedStr);
assert.ok(unclosedStrTokens.some((t) => t.type === "str" && t.value === '"unclosed string'));
assert.ok(unclosedStrTokens.some((t) => t.type === "num" && t.value === "2"));

const crlfSample = "const a = 1;\r\nconst b = 'hi';\r\n";
const crlfBox = createMockElement("code");
renderHighlightedCode(crlfBox, crlfSample, "/crlf.ts", mockDoc);
assert.equal(crlfBox.textContent, crlfSample);

const hugeInput = "const x = 1;\n".repeat(Math.ceil((MAX_HIGHLIGHT_CHARS + 128) / 13));
assert.ok(hugeInput.length > MAX_HIGHLIGHT_CHARS);
assert.deepEqual(tokenize(hugeInput, "ts"), [{ type: "plain", value: hugeInput }]);

const mockDocWithTextNodes = {
  createElement: (tag) => createMockElement(tag),
  createTextNode: (val) => ({ nodeType: 3, tagName: "#TEXT", children: [], textContent: String(val) }),
};
const hugeBox = createMockElement("code");
renderHighlightedCode(hugeBox, hugeInput, "/huge.ts", mockDocWithTextNodes);
assert.equal(hugeBox.children.length, 1, "Huge input should render a single plain textNode");
assert.equal(hugeBox.children[0].tagName, "#TEXT");
assert.equal(hugeBox.textContent, hugeInput);

// Verify deeply nested template interpolations (10,000 levels) do not overflow call stack and round-trip char-for-char
for (const deepNest of ["`${".repeat(10_000), "`${".repeat(10_000) + "}`".repeat(10_000)]) {
  const deepTokens = tokenize(deepNest, "ts");
  assert.equal(deepTokens.map((t) => t.value).join(""), deepNest);
  const deepBox = createMockElement("code");
  renderHighlightedCode(deepBox, deepNest, "/deep.ts", mockDoc);
  assert.equal(deepBox.textContent, deepNest);
  for (const child of deepBox.children) {
    assert.equal(child.tagName, "SPAN");
    assert.equal(child.children.length, 0);
  }
}

console.log("[PASS] Syntax highlighter verified (fidelity, TS/JSON/template tokens, edge cases, deep nesting, >256KiB guard, and XSS safety)");
