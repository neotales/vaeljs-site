import { renderAnsiToDom } from "/playground/ansi.js";
import { renderHighlightedCode } from "/playground/highlight.js";
import { PRESETS } from "/playground/presets.js";

const VALID_THEMES = ["shades-of-jade", "osaka-jade", "jade-citadel", "jade-scroll"];
const THEME_STORAGE_KEY = "vael-theme-v2";
const LEGACY_THEME_STORAGE_KEY = "vael-theme";
const DEFAULT_THEME = "shades-of-jade";
const WATCHDOG_MS = 5000;
const SHARE_MAX_BYTES = 48 * 1024;
const TS_WARN_BYTES = 56 * 1024;
const TS_CAP_BYTES = 64 * 1024;
const SAFE_PATH_RE = /^[a-zA-Z0-9._/-]+$/;

const textEncoder = new TextEncoder();
const textDecoder = new TextDecoder();

const el = {
  themeSelect: document.getElementById("theme-select"),
  presetSelect: document.getElementById("preset-select"),
  btnRun: document.getElementById("btn-run"),
  btnRunTests: document.getElementById("btn-run-tests"),
  btnReset: document.getElementById("btn-reset"),
  btnShare: document.getElementById("btn-share"),
  statusBadge: document.getElementById("status-badge"),
  durationReadout: document.getElementById("duration-readout"),
  shareNotice: document.getElementById("share-notice"),
  fileTabs: document.getElementById("file-tabs"),
  btnAddFile: document.getElementById("btn-add-file"),
  btnSetEntry: document.getElementById("btn-set-entry"),
  btnDeleteFile: document.getElementById("btn-delete-file"),
  newFileForm: document.getElementById("new-file-form"),
  newFileInput: document.getElementById("new-file-input"),
  newFileError: document.getElementById("new-file-error"),
  btnCancelFile: document.getElementById("btn-cancel-file"),
  editorWrap: document.querySelector(".pg-editor-wrap"),
  codeHighlightPre: document.querySelector(".pg-editor-highlight"),
  codeHighlight: document.getElementById("code-highlight"),
  codeEditor: document.getElementById("code-editor"),
  editorFileInfo: document.getElementById("editor-file-info"),
  editorSize: document.getElementById("editor-size"),
  outputTabs: document.getElementById("output-tabs"),
  tabOutput: document.getElementById("tab-output"),
  tabTests: document.getElementById("tab-tests"),
  tabVfs: document.getElementById("tab-vfs"),
  panelOutput: document.getElementById("panel-output"),
  panelTests: document.getElementById("panel-tests"),
  panelVfs: document.getElementById("panel-vfs"),
  errorBanner: document.getElementById("error-banner"),
  stderrWrap: document.getElementById("stderr-wrap"),
  stderrOutput: document.getElementById("stderr-output"),
  stdoutOutput: document.getElementById("stdout-output"),
  outputEmptyHint: document.getElementById("output-empty-hint"),
  testReportSummary: document.getElementById("test-report-summary"),
  testReportList: document.getElementById("test-report-list"),
  testEmptyHint: document.getElementById("test-empty-hint"),
  vfsList: document.getElementById("vfs-list"),
  vfsEmptyHint: document.getElementById("vfs-empty-hint"),
  runtimeInfoSummary: document.getElementById("runtime-info-summary"),
  runtimeModulePills: document.getElementById("runtime-module-pills"),
};

const state = {
  presetId: PRESETS[0].id,
  entry: PRESETS[0].entry,
  mode: PRESETS[0].mode,
  files: { ...PRESETS[0].files },
  activeFile: PRESETS[0].entry,
  running: false,
  wasmLoaded: false,
};

let worker = null;
let nextMsgId = 1;
let activeRequest = null;

// ============================================================================
// Theme Sync
// ============================================================================

function parseTheme(val) {
  return typeof val === "string" && VALID_THEMES.includes(val) ? val : DEFAULT_THEME;
}

function resolveSavedTheme() {
  try {
    const v2 = localStorage.getItem(THEME_STORAGE_KEY);
    if (v2 && VALID_THEMES.includes(v2)) {
      return v2;
    }
    const legacy = localStorage.getItem(LEGACY_THEME_STORAGE_KEY);
    if (legacy === "jade-citadel" || legacy === "jade-scroll") {
      return legacy;
    }
  } catch {
    // Ignore storage errors
  }
  return DEFAULT_THEME;
}

function applyTheme(theme, persist = false) {
  const safeTheme = parseTheme(theme);
  const mode = safeTheme === "jade-scroll" ? "light" : "dark";
  document.documentElement.dataset.vaelTheme = safeTheme;
  document.documentElement.dataset.theme = mode;
  if (el.themeSelect) {
    el.themeSelect.value = safeTheme;
  }
  try {
    if (persist) {
      localStorage.setItem(THEME_STORAGE_KEY, safeTheme);
    }
    if (localStorage.getItem("starlight-theme") !== mode) {
      localStorage.setItem("starlight-theme", mode);
    }
  } catch {
    // Ignore storage errors
  }
}

function initTheme() {
  applyTheme(resolveSavedTheme(), false);
  if (el.themeSelect) {
    el.themeSelect.addEventListener("change", (ev) => {
      applyTheme(ev.currentTarget.value, true);
    });
  }
}

// ============================================================================
// Base64url Share URL Helpers
// ============================================================================

function encodeBase64Url(bytes) {
  let binary = "";
  const chunkSize = 0x8000;
  for (let i = 0; i < bytes.length; i += chunkSize) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunkSize));
  }
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}

function decodeBase64Url(str) {
  const base64 = str.replace(/-/g, "+").replace(/_/g, "/");
  const padLen = (4 - (base64.length % 4)) % 4;
  const padded = base64 + "=".repeat(padLen);
  const binary = atob(padded);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

function validateFilePath(rawPath) {
  if (typeof rawPath !== "string") return null;
  const trimmed = rawPath.trim();
  if (!trimmed || trimmed.length > 160) return null;
  const normalized = trimmed.startsWith("/") ? trimmed : `/${trimmed}`;
  if (!SAFE_PATH_RE.test(normalized)) return null;
  const segments = normalized.split("/").filter(Boolean);
  if (segments.length === 0) return null;
  if (segments.some((seg) => seg === "." || seg === "..")) return null;
  return `/${segments.join("/")}`;
}

function tryLoadFromHash() {
  const hash = window.location.hash || "";
  if (!hash.startsWith("#code=")) return false;
  const encoded = hash.slice("#code=".length);
  if (!encoded || encoded.length > SHARE_MAX_BYTES) {
    showNotice("Shared URL exceeds 48 KiB limit; loaded default preset.");
    return false;
  }
  try {
    const parsed = JSON.parse(textDecoder.decode(decodeBase64Url(encoded)));
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return false;
    if (!parsed.files || typeof parsed.files !== "object" || Array.isArray(parsed.files)) return false;

    const cleanFiles = {};
    for (const [rawName, content] of Object.entries(parsed.files)) {
      const cleanPath = validateFilePath(rawName);
      if (!cleanPath || typeof content !== "string") return false;
      cleanFiles[cleanPath] = content;
    }
    const fileKeys = Object.keys(cleanFiles);
    if (fileKeys.length === 0) return false;

    const cleanEntry = validateFilePath(parsed.entry);
    state.files = cleanFiles;
    state.entry = cleanEntry && Object.hasOwn(cleanFiles, cleanEntry) ? cleanEntry : fileKeys[0];
    state.activeFile = state.entry;
    state.mode = parsed.mode === "test" ? "test" : "run";
    return true;
  } catch {
    showNotice("Invalid shared URL payload; loaded default preset.");
    return false;
  }
}

let noticeTimer = null;
function showNotice(text) {
  if (!el.shareNotice) return;
  if (noticeTimer) clearTimeout(noticeTimer);
  el.shareNotice.textContent = text;
  el.shareNotice.hidden = false;
  noticeTimer = setTimeout(() => {
    el.shareNotice.hidden = true;
    el.shareNotice.textContent = "";
  }, 5000);
}

// ============================================================================
// Status & Readouts
// ============================================================================

function setStatus(kind, label, durationMs = null) {
  el.statusBadge.dataset.state = kind;
  el.statusBadge.textContent = label;
  el.durationReadout.textContent =
    typeof durationMs === "number" && Number.isFinite(durationMs) ? `${durationMs.toFixed(1)} ms` : "";
}

function setRunningUi(isRunning) {
  state.running = isRunning;
  el.btnRun.disabled = isRunning;
  el.btnRunTests.disabled = isRunning;
  el.presetSelect.disabled = isRunning;
}

function formatByteSize(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  return `${(bytes / 1024).toFixed(1)} KiB`;
}

function updateEditorReadout() {
  const content = state.files[state.activeFile] ?? "";
  const lines = content.length === 0 ? 1 : content.split("\n").length;
  const bytes = textEncoder.encode(content).length;
  const isTs = state.activeFile.endsWith(".ts") || state.activeFile.endsWith(".mts");

  el.editorFileInfo.textContent = `Active: ${state.activeFile} · Entry: ${state.entry} · Mode: ${state.mode}`;

  if (isTs) {
    el.editorSize.textContent = `${lines} lines · ${formatByteSize(bytes)} / 64 KiB cap`;
    if (bytes > TS_CAP_BYTES) {
      el.editorSize.dataset.limit = "over";
    } else if (bytes >= TS_WARN_BYTES) {
      el.editorSize.dataset.limit = "warn";
    } else {
      el.editorSize.dataset.limit = "ok";
    }
  } else {
    el.editorSize.textContent = `${lines} lines · ${formatByteSize(bytes)}`;
    el.editorSize.dataset.limit = "ok";
  }
}

// ============================================================================
// Multi-File Editor UI
// ============================================================================

function renderFileTabs(options = {}) {
  const focusTab = Boolean(options.focusTab);
  while (el.fileTabs.firstChild) {
    el.fileTabs.removeChild(el.fileTabs.firstChild);
  }

  let activeBtn = null;
  const paths = Object.keys(state.files);
  paths.forEach((filePath) => {
    const isSelected = filePath === state.activeFile;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "pg-tab";
    btn.setAttribute("role", "tab");
    btn.setAttribute("aria-selected", isSelected ? "true" : "false");
    btn.tabIndex = isSelected ? 0 : -1;
    btn.dataset.path = filePath;

    const nameSpan = document.createElement("span");
    nameSpan.textContent = filePath;
    btn.appendChild(nameSpan);

    if (filePath === state.entry) {
      const badge = document.createElement("span");
      badge.className = "pg-entry-tag";
      badge.textContent = "entry";
      btn.appendChild(badge);
    }

    btn.addEventListener("click", () => {
      selectFile(filePath);
    });
    if (isSelected) {
      activeBtn = btn;
    }
    el.fileTabs.appendChild(btn);
  });

  if (focusTab && activeBtn) {
    activeBtn.focus();
  }

  el.btnSetEntry.disabled = state.activeFile === state.entry;
  el.btnDeleteFile.disabled = state.activeFile === state.entry || paths.length <= 1;
}

function syncEditorScroll() {
  if (!el.codeHighlightPre || !el.codeEditor) return;
  el.codeHighlightPre.scrollTop = el.codeEditor.scrollTop;
  el.codeHighlightPre.scrollLeft = el.codeEditor.scrollLeft;
}

function syncEditorHighlight() {
  if (el.codeHighlight && el.codeEditor) {
    try {
      renderHighlightedCode(el.codeHighlight, el.codeEditor.value, state.activeFile);
      if (el.editorWrap) el.editorWrap.classList.add("is-highlighted");
    } catch {
      if (el.editorWrap) el.editorWrap.classList.remove("is-highlighted");
    }
  }
  syncEditorScroll();
}

function selectFile(filePath, options = {}) {
  if (!Object.hasOwn(state.files, filePath)) return;
  state.activeFile = filePath;
  el.codeEditor.value = state.files[filePath];
  el.codeEditor.scrollTop = 0;
  el.codeEditor.scrollLeft = 0;
  syncEditorHighlight();
  renderFileTabs(options);
  updateEditorReadout();
}

function loadPreset(presetId) {
  const preset = PRESETS.find((p) => p.id === presetId) || PRESETS[0];
  state.presetId = preset.id;
  state.entry = preset.entry;
  state.mode = preset.mode;
  state.files = { ...preset.files };
  state.activeFile = preset.entry;
  el.presetSelect.value = preset.id;
  el.codeEditor.value = state.files[state.activeFile];
  el.codeEditor.scrollTop = 0;
  el.codeEditor.scrollLeft = 0;
  syncEditorHighlight();
  renderFileTabs();
  updateEditorReadout();
}

function clearResultsUi() {
  el.errorBanner.hidden = true;
  el.errorBanner.textContent = "";
  el.stderrWrap.hidden = true;
  el.stderrOutput.textContent = "";
  renderAnsiToDom(el.stdoutOutput, "");
  el.outputEmptyHint.hidden = true;
  while (el.testReportSummary.firstChild) el.testReportSummary.removeChild(el.testReportSummary.firstChild);
  while (el.testReportList.firstChild) el.testReportList.removeChild(el.testReportList.firstChild);
  el.testEmptyHint.hidden = false;
  while (el.vfsList.firstChild) el.vfsList.removeChild(el.vfsList.firstChild);
  el.vfsEmptyHint.hidden = false;
  el.tabTests.textContent = "Test Report";
  el.tabVfs.textContent = "Virtual Files";
}

// ============================================================================
// Output Tabs
// ============================================================================

const OUTPUT_TAB_PAIRS = [
  { tab: el.tabOutput, panel: el.panelOutput },
  { tab: el.tabTests, panel: el.panelTests },
  { tab: el.tabVfs, panel: el.panelVfs },
];

function activateOutputTab(targetTab) {
  for (const pair of OUTPUT_TAB_PAIRS) {
    const selected = pair.tab === targetTab;
    pair.tab.setAttribute("aria-selected", selected ? "true" : "false");
    pair.tab.tabIndex = selected ? 0 : -1;
    pair.panel.hidden = !selected;
  }
}

function setupTablistKeyboard(container, onSelect) {
  if (!container) return;
  container.addEventListener("keydown", (ev) => {
    if (
      ev.key !== "ArrowLeft" &&
      ev.key !== "ArrowRight" &&
      ev.key !== "Home" &&
      ev.key !== "End"
    ) {
      return;
    }
    const tabs = Array.from(container.querySelectorAll('[role="tab"]'));
    const idx = tabs.indexOf(document.activeElement);
    if (idx === -1 || tabs.length === 0) return;
    ev.preventDefault();
    let nextIdx = idx;
    if (ev.key === "ArrowRight") {
      nextIdx = (idx + 1) % tabs.length;
    } else if (ev.key === "ArrowLeft") {
      nextIdx = (idx - 1 + tabs.length) % tabs.length;
    } else if (ev.key === "Home") {
      nextIdx = 0;
    } else if (ev.key === "End") {
      nextIdx = tabs.length - 1;
    }
    tabs[nextIdx].focus();
    onSelect(tabs[nextIdx]);
  });
}

// ============================================================================
// Rendering Execution Results (Zero innerHTML!)
// ============================================================================

function parseTapTests(stdout) {
  const items = [];
  if (!stdout) return items;
  const lines = stdout.split(/\r?\n/);
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const okMatch = /^(ok|not ok)\s+\d+\s+-\s+(.+)$/.exec(line);
    if (!okMatch) continue;
    const rawStatus = okMatch[1];
    let name = okMatch[2];
    let status = rawStatus === "ok" ? "pass" : "fail";
    if (status === "fail" && name.endsWith(" # PENDING")) {
      status = "pending";
      name = name.slice(0, -" # PENDING".length);
    }
    const details = [];
    while (i + 1 < lines.length && lines[i + 1].startsWith("  ")) {
      details.push(lines[i + 1].trim());
      i++;
    }
    items.push({ name, status, detail: details.join("\n") });
  }
  return items;
}

function renderTestReport(report, stdout) {
  while (el.testReportSummary.firstChild) el.testReportSummary.removeChild(el.testReportSummary.firstChild);
  while (el.testReportList.firstChild) el.testReportList.removeChild(el.testReportList.firstChild);

  if (!report) {
    el.testEmptyHint.hidden = false;
    el.tabTests.textContent = "Test Report";
    return;
  }

  el.testEmptyHint.hidden = true;
  el.tabTests.textContent = `Test Report (${report.passed}/${report.total})`;

  const stats = [
    { kind: "total", label: "Total", value: report.total ?? 0 },
    { kind: "passed", label: "Passed", value: report.passed ?? 0 },
    { kind: "failed", label: "Failed", value: report.failed ?? 0 },
    { kind: "pending", label: "Pending", value: report.pending ?? 0 },
    { kind: "unhandled", label: "Unhandled", value: report.unhandled ?? 0 },
    { kind: "unsettled", label: "Unsettled", value: report.unsettled ?? 0 },
  ];

  for (const st of stats) {
    const pill = document.createElement("span");
    pill.className = "pg-stat-pill";
    pill.dataset.kind = st.kind;
    pill.textContent = `${st.label}: ${st.value}`;
    el.testReportSummary.appendChild(pill);
  }

  const tapItems = parseTapTests(stdout);
  if (tapItems.length > 0) {
    for (const item of tapItems) {
      const card = document.createElement("div");
      card.className = "pg-test-card";
      card.dataset.status = item.status;

      const head = document.createElement("div");
      head.className = "pg-test-card-head";

      const title = document.createElement("span");
      title.textContent = item.name;
      head.appendChild(title);

      const badge = document.createElement("span");
      badge.className = "pg-stat-pill";
      badge.dataset.kind = item.status === "pass" ? "passed" : item.status === "pending" ? "pending" : "failed";
      badge.textContent = item.status.toUpperCase();
      head.appendChild(badge);

      card.appendChild(head);

      if (item.detail) {
        const detail = document.createElement("pre");
        detail.className = "pg-test-detail";
        detail.textContent = item.detail;
        card.appendChild(detail);
      }

      el.testReportList.appendChild(card);
    }
  } else {
    const diagnostics = Array.isArray(report.results)
      ? report.results
      : Array.isArray(report.failures)
        ? report.failures
        : [];
    for (const msg of diagnostics) {
      const card = document.createElement("div");
      card.className = "pg-test-card";
      card.dataset.status = "fail";
      const detail = document.createElement("pre");
      detail.className = "pg-test-detail";
      detail.textContent = String(msg);
      card.appendChild(detail);
      el.testReportList.appendChild(card);
    }
  }
}

function renderVirtualFiles(inputFiles, outputFiles, binaryFiles) {
  while (el.vfsList.firstChild) el.vfsList.removeChild(el.vfsList.firstChild);

  const inMap = inputFiles && typeof inputFiles === "object" ? inputFiles : {};
  const outMap = outputFiles && typeof outputFiles === "object" ? outputFiles : {};
  const rawBinList = Array.isArray(binaryFiles) ? binaryFiles : [];

  const textEntries = [];
  for (const rawPath of Object.keys(outMap).sort()) {
    if (!Object.hasOwn(outMap, rawPath)) continue;
    const cleanPath = validateFilePath(rawPath);
    if (!cleanPath) continue;
    textEntries.push({ filePath: cleanPath, content: String(outMap[rawPath]) });
  }

  const binPaths = [];
  for (const rawBinPath of rawBinList) {
    const cleanBinPath = validateFilePath(typeof rawBinPath === "string" ? rawBinPath : "");
    if (!cleanBinPath) continue;
    binPaths.push(cleanBinPath);
  }

  const totalCount = textEntries.length + binPaths.length;

  el.tabVfs.textContent = totalCount > 0 ? `Virtual Files (${totalCount})` : "Virtual Files";

  if (totalCount === 0) {
    el.vfsEmptyHint.hidden = false;
    return;
  }
  el.vfsEmptyHint.hidden = true;

  for (const { filePath, content } of textEntries) {
    const prev = Object.hasOwn(inMap, filePath) ? inMap[filePath] : undefined;
    const changeKind = prev === undefined ? "Created" : prev !== content ? "Modified" : "Unchanged";
    const bytes = textEncoder.encode(content).length;

    const item = document.createElement("article");
    item.className = "pg-vfs-item";

    const head = document.createElement("div");
    head.className = "pg-vfs-head";

    const pathEl = document.createElement("span");
    pathEl.className = "pg-vfs-path";
    pathEl.textContent = filePath;
    head.appendChild(pathEl);

    const meta = document.createElement("div");
    meta.className = "pg-vfs-meta";

    const tag = document.createElement("span");
    tag.className = "pg-entry-tag";
    tag.textContent = `${changeKind} · ${formatByteSize(bytes)}`;
    meta.appendChild(tag);

    if (changeKind !== "Unchanged") {
      const openBtn = document.createElement("button");
      openBtn.type = "button";
      openBtn.className = "pg-btn pg-btn-sm";
      openBtn.textContent = "Open in Editor";
      openBtn.addEventListener("click", () => {
        state.files[filePath] = content;
        selectFile(filePath);
      });
      meta.appendChild(openBtn);
    }

    head.appendChild(meta);
    item.appendChild(head);

    const pre = document.createElement("pre");
    pre.className = "pg-vfs-preview";
    pre.textContent = content;
    item.appendChild(pre);

    el.vfsList.appendChild(item);
  }

  for (const binPath of binPaths) {
    const item = document.createElement("article");
    item.className = "pg-vfs-item";

    const head = document.createElement("div");
    head.className = "pg-vfs-head";

    const pathEl = document.createElement("span");
    pathEl.className = "pg-vfs-path";
    pathEl.textContent = binPath;
    head.appendChild(pathEl);

    const meta = document.createElement("div");
    meta.className = "pg-vfs-meta";

    const tag = document.createElement("span");
    tag.className = "pg-entry-tag";
    tag.textContent = "Binary (non-UTF-8)";
    meta.appendChild(tag);

    head.appendChild(meta);
    item.appendChild(head);
    el.vfsList.appendChild(item);
  }
}

function renderRunResult(result, inputFiles, durationMs, requestedMode) {
  const stdout = typeof result.stdout === "string" ? result.stdout : "";
  const stderr = typeof result.stderr === "string" ? result.stderr : "";
  const error = typeof result.error === "string" && result.error.length > 0 ? result.error : null;

  if (error) {
    el.errorBanner.textContent = error;
    el.errorBanner.hidden = false;
  } else {
    el.errorBanner.hidden = true;
    el.errorBanner.textContent = "";
  }

  if (stderr) {
    el.stderrOutput.textContent = stderr;
    el.stderrWrap.hidden = false;
  } else {
    el.stderrWrap.hidden = true;
    el.stderrOutput.textContent = "";
  }

  renderAnsiToDom(el.stdoutOutput, stdout);
  el.outputEmptyHint.hidden = Boolean(stdout || stderr || error);

  renderTestReport(result.testReport || null, stdout);
  renderVirtualFiles(inputFiles, result.files, result.binaryFiles);

  if (result.ok) {
    setStatus("passed", "Passed", durationMs);
  } else {
    setStatus("failed", "Failed", durationMs);
  }

  if (requestedMode === "test" && result.testReport) {
    activateOutputTab(el.tabTests);
  } else {
    activateOutputTab(el.tabOutput);
  }
}

function renderRuntimeInfo(info) {
  if (!info || typeof info !== "object") return;
  const modules = Array.isArray(info.modules) ? info.modules : [];
  const engine = info.engine || "vael-lite";
  const target = info.target || "wasm32";
  const shortTarget = target.startsWith("wasm32") ? "wasm32" : target;

  el.runtimeInfoSummary.textContent = `${engine} (QuickJS-NG · ${shortTarget}) · ${modules.length} modules · 100% client-side ($0/mo)`;

  while (el.runtimeModulePills.firstChild) {
    el.runtimeModulePills.removeChild(el.runtimeModulePills.firstChild);
  }
  for (const modName of modules) {
    const pill = document.createElement("span");
    pill.className = "pg-module-pill";
    pill.textContent = String(modName);
    el.runtimeModulePills.appendChild(pill);
  }
}

// ============================================================================
// Web Worker Lifecycle + 5000ms Watchdog & Respawn
// ============================================================================

function terminateWorker() {
  if (worker) {
    worker.terminate();
    worker = null;
  }
}

function ensureWorker() {
  if (worker) return worker;
  const w = new Worker("/playground/worker.js", { type: "module" });
  worker = w;

  w.addEventListener("message", (event) => {
    if (w !== worker) return;
    const msg = event.data;
    if (!msg || typeof msg !== "object") return;
    if (!activeRequest || msg.id !== activeRequest.id) return;

    const req = activeRequest;
    activeRequest = null;
    if (req.timer) clearTimeout(req.timer);

    if (msg.trapped) {
      terminateWorker();
      ensureWorker();
    }

    req.resolve(msg);
  });

  w.addEventListener("error", (err) => {
    if (w !== worker) return;
    const message = err && err.message ? err.message : "Worker crashed unexpectedly";
    terminateWorker();
    if (activeRequest) {
      const req = activeRequest;
      activeRequest = null;
      if (req.timer) clearTimeout(req.timer);
      req.resolve({
        id: req.id,
        ok: false,
        trapped: true,
        error: `Sandbox error: ${message}`,
        durationMs: 0,
      });
    }
  });

  return w;
}

function postWorkerRequest(type, payload, timeoutMs = 0) {
  if (activeRequest) {
    return Promise.reject(new Error("Execution already in progress"));
  }
  const id = nextMsgId++;
  const w = ensureWorker();

  return new Promise((resolve) => {
    let timer = null;
    if (timeoutMs > 0) {
      timer = setTimeout(() => {
        if (!activeRequest || activeRequest.id !== id) return;
        activeRequest = null;
        terminateWorker();
        resolve({
          id,
          ok: false,
          timedOut: true,
          error: `Execution timed out after ${timeoutMs}ms — sandbox restarted`,
          durationMs: timeoutMs,
        });
      }, timeoutMs);
    }

    activeRequest = { id, resolve, timer };
    w.postMessage({ id, type, payload });
  });
}

async function fetchRuntimeInfo() {
  try {
    setStatus("loading", "Loading Wasm");
    const msg = await postWorkerRequest("info", null, 15000);
    if (msg.ok && msg.info) {
      state.wasmLoaded = true;
      renderRuntimeInfo(msg.info);
      setStatus("idle", "Idle");
    } else {
      setStatus("failed", "Failed");
      el.errorBanner.textContent = msg.error || "Failed to load Wasm runtime.";
      el.errorBanner.hidden = false;
    }
  } catch (err) {
    setStatus("failed", "Failed");
    el.errorBanner.textContent = String(err && err.message ? err.message : err);
    el.errorBanner.hidden = false;
  }
}

async function executePlayground(modeOverride = null) {
  if (state.running) return;
  const runMode = modeOverride || state.mode;
  const snapshotFiles = { ...state.files };

  setRunningUi(true);
  setStatus(state.wasmLoaded ? "running" : "loading", state.wasmLoaded ? "Running" : "Loading Wasm");

  try {
    const msg = await postWorkerRequest(
      "run",
      {
        entry: state.entry,
        mode: runMode,
        files: snapshotFiles,
      },
      WATCHDOG_MS,
    );

    if (msg.timedOut) {
      el.errorBanner.textContent = msg.error;
      el.errorBanner.hidden = false;
      el.stderrWrap.hidden = true;
      renderAnsiToDom(el.stdoutOutput, "");
      el.outputEmptyHint.hidden = true;
      setStatus("timeout", "Timed out", msg.durationMs);
      activateOutputTab(el.tabOutput);
      return;
    }

    if (!msg.ok || !msg.result) {
      el.errorBanner.textContent = msg.error || "Execution trapped inside Wasm sandbox — worker respawned.";
      el.errorBanner.hidden = false;
      el.stderrWrap.hidden = true;
      renderAnsiToDom(el.stdoutOutput, "");
      el.outputEmptyHint.hidden = true;
      setStatus("failed", "Failed", msg.durationMs ?? null);
      activateOutputTab(el.tabOutput);
      return;
    }

    state.wasmLoaded = true;
    renderRunResult(msg.result, snapshotFiles, msg.durationMs, runMode);
  } finally {
    setRunningUi(false);
  }
}

// ============================================================================
// Event Wiring
// ============================================================================

function initPresets() {
  for (const preset of PRESETS) {
    const opt = document.createElement("option");
    opt.value = preset.id;
    opt.textContent = preset.label;
    el.presetSelect.appendChild(opt);
  }

  el.presetSelect.addEventListener("change", () => {
    loadPreset(el.presetSelect.value);
    clearResultsUi();
    if (window.location.hash.startsWith("#code=")) {
      history.replaceState(null, "", window.location.pathname + window.location.search);
    }
    executePlayground();
  });
}

function initEditorControls() {
  el.codeEditor.addEventListener("input", () => {
    state.files[state.activeFile] = el.codeEditor.value;
    syncEditorHighlight();
    updateEditorReadout();
  });

  el.codeEditor.addEventListener("scroll", () => {
    syncEditorScroll();
  });

  el.codeEditor.addEventListener("keydown", (ev) => {
    if ((ev.ctrlKey || ev.metaKey) && ev.key === "Enter") {
      ev.preventDefault();
      executePlayground();
      return;
    }
    if (ev.key === "Escape") {
      ev.preventDefault();
      el.btnRun.focus();
      return;
    }
    if (ev.key === "Tab" && !ev.ctrlKey && !ev.metaKey && !ev.altKey) {
      ev.preventDefault();
      const start = el.codeEditor.selectionStart;
      const end = el.codeEditor.selectionEnd;
      const value = el.codeEditor.value;
      el.codeEditor.value = value.slice(0, start) + "  " + value.slice(end);
      el.codeEditor.selectionStart = start + 2;
      el.codeEditor.selectionEnd = start + 2;
      state.files[state.activeFile] = el.codeEditor.value;
      syncEditorHighlight();
      updateEditorReadout();
    }
  });

  el.btnAddFile.addEventListener("click", () => {
    el.newFileError.hidden = true;
    el.newFileError.textContent = "";
    el.newFileInput.value = "";
    el.newFileForm.hidden = false;
    el.newFileInput.focus();
  });

  el.btnCancelFile.addEventListener("click", () => {
    el.newFileForm.hidden = true;
    el.newFileError.hidden = true;
    el.btnAddFile.focus();
  });

  el.newFileForm.addEventListener("submit", (ev) => {
    ev.preventDefault();
    const validPath = validateFilePath(el.newFileInput.value);
    if (!validPath) {
      el.newFileError.textContent =
        "Invalid path. Use letters, digits, ., _, -, / (without '..' segments).";
      el.newFileError.hidden = false;
      el.newFileInput.focus();
      return;
    }
    if (Object.hasOwn(state.files, validPath)) {
      el.newFileError.textContent = `File ${validPath} already exists.`;
      el.newFileError.hidden = false;
      el.newFileInput.focus();
      return;
    }
    state.files[validPath] = "";
    el.newFileForm.hidden = true;
    el.newFileError.hidden = true;
    selectFile(validPath);
    el.codeEditor.focus();
  });

  el.btnSetEntry.addEventListener("click", () => {
    state.entry = state.activeFile;
    if (state.entry.endsWith(".test.ts") || state.entry.endsWith(".test.mts") || state.entry.endsWith(".test.js")) {
      state.mode = "test";
    } else {
      state.mode = "run";
    }
    renderFileTabs();
    updateEditorReadout();
  });

  el.btnDeleteFile.addEventListener("click", () => {
    const paths = Object.keys(state.files);
    if (state.activeFile === state.entry || paths.length <= 1) return;
    delete state.files[state.activeFile];
    selectFile(state.entry);
  });
}

function initToolbarActions() {
  el.btnRun.addEventListener("click", () => executePlayground());
  el.btnRunTests.addEventListener("click", () => executePlayground("test"));

  el.btnReset.addEventListener("click", () => {
    loadPreset(state.presetId);
    clearResultsUi();
    setStatus("idle", "Idle");
    showNotice("Reset to preset defaults.");
  });

  el.btnShare.addEventListener("click", async () => {
    const payload = JSON.stringify({
      entry: state.entry,
      mode: state.mode,
      files: state.files,
    });
    const encoded = encodeBase64Url(textEncoder.encode(payload));
    const hashValue = `#code=${encoded}`;
    if (hashValue.length > SHARE_MAX_BYTES) {
      showNotice(`Snippet exceeds 48 KiB Share URL limit (${formatByteSize(hashValue.length)}).`);
      return;
    }

    history.replaceState(null, "", hashValue);
    const fullUrl = window.location.href;
    let copied = false;
    if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      try {
        await navigator.clipboard.writeText(fullUrl);
        copied = true;
      } catch {
        copied = false;
      }
    }
    const sizeLabel = formatByteSize(hashValue.length);
    showNotice(copied ? `Share URL copied to clipboard (${sizeLabel}).` : `Share URL updated (${sizeLabel}).`);
  });

  document.addEventListener("keydown", (ev) => {
    if ((ev.ctrlKey || ev.metaKey) && ev.key === "Enter" && document.activeElement !== el.codeEditor) {
      ev.preventDefault();
      executePlayground();
    }
  });
}

function initOutputTabs() {
  el.tabOutput.addEventListener("click", () => activateOutputTab(el.tabOutput));
  el.tabTests.addEventListener("click", () => activateOutputTab(el.tabTests));
  el.tabVfs.addEventListener("click", () => activateOutputTab(el.tabVfs));

  setupTablistKeyboard(el.outputTabs, (tab) => activateOutputTab(tab));
  setupTablistKeyboard(el.fileTabs, (tab) => {
    if (tab.dataset.path) selectFile(tab.dataset.path, { focusTab: true });
  });
}

async function boot() {
  initTheme();
  initPresets();
  initEditorControls();
  initToolbarActions();
  initOutputTabs();

  const loadedFromHash = tryLoadFromHash();
  if (!loadedFromHash) {
    loadPreset(PRESETS[0].id);
  } else {
    el.codeEditor.value = state.files[state.activeFile];
    syncEditorHighlight();
    renderFileTabs();
    updateEditorReadout();
  }

  await fetchRuntimeInfo();
  if (state.wasmLoaded) {
    await executePlayground();
  }
}

boot();
