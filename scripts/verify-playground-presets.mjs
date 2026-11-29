import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import init, { playground_info, run_playground } from "../public/playground/wasm/vaeljs_playground_wasm.js";
import { PRESETS } from "../public/playground/presets.js";
import { renderAnsiToDom } from "../public/playground/ansi.js";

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
assert.equal(info.modules.length, 22, `Expected 22 modules, got ${info.modules.length}`);
console.log(`[PASS] playground_info: ${info.engine} (${info.target}), ${info.modules.length} modules`);

// 2. Verify all 6 curated presets
assert.equal(PRESETS.length, 6, `Expected 6 presets, got ${PRESETS.length}`);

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
