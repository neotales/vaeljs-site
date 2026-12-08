/**
 * Interactive in-playground API Documentation Viewer for VaelJS Wasm Playground.
 * Zero innerHTML, zero inline styles, strict-CSP safe, and DOM-injectable for testing.
 */

import { renderHighlightedCode } from "./highlight.js";

const JS_RESERVED_IDENTIFIERS = new Set([
  "await",
  "break",
  "case",
  "catch",
  "class",
  "const",
  "continue",
  "debugger",
  "default",
  "delete",
  "do",
  "else",
  "enum",
  "export",
  "extends",
  "false",
  "finally",
  "for",
  "function",
  "if",
  "implements",
  "import",
  "in",
  "instanceof",
  "interface",
  "let",
  "new",
  "null",
  "package",
  "private",
  "protected",
  "public",
  "return",
  "static",
  "super",
  "switch",
  "this",
  "throw",
  "true",
  "try",
  "typeof",
  "var",
  "void",
  "while",
  "with",
  "yield",
]);

const ALIAS_OVERRIDES = {
  "vael:console": "vaelConsole",
  "vael:error": "vaelError",
  "vael:resilience/http": "resilienceHttp",
};

function clearChildren(node) {
  while (node.firstChild) {
    node.removeChild(node.firstChild);
  }
}

function setAttr(el, name, value) {
  if (typeof el.setAttribute === "function") {
    el.setAttribute(name, value);
  }
}

function bindClick(el, handler) {
  if (typeof el.addEventListener === "function") {
    el.addEventListener("click", handler);
  }
}

function appendText(parent, text, doc) {
  const str = String(text ?? "");
  if (!str) return;
  if (typeof doc.createTextNode === "function") {
    parent.appendChild(doc.createTextNode(str));
  } else {
    const span = doc.createElement("span");
    span.textContent = str;
    parent.appendChild(span);
  }
}

function makeEl(doc, tag, className = "", text = null) {
  const el = doc.createElement(tag);
  if (className) el.className = className;
  if (text !== null && text !== undefined) {
    el.textContent = String(text);
  }
  return el;
}

function makeButton(doc, className, text, onClick, ariaLabel = "") {
  const btn = makeEl(doc, "button", className, text);
  btn.type = "button";
  if (ariaLabel) setAttr(btn, "aria-label", ariaLabel);
  if (typeof onClick === "function") {
    bindClick(btn, onClick);
  }
  return btn;
}

function toCamelIdentifier(raw) {
  const cleaned = raw
    .replace(/[^a-zA-Z0-9_-]+/g, "-")
    .replace(/[-_]+([a-zA-Z0-9])/g, (_, ch) => ch.toUpperCase())
    .replace(/^[^a-zA-Z_$]+/, "");
  if (!cleaned || JS_RESERVED_IDENTIFIERS.has(cleaned)) {
    return "mod";
  }
  return cleaned;
}

/**
 * Extracts canonical `vael:*` module specifiers imported or queried in a TypeScript/JS source file.
 * @param {string} code
 * @param {Set<string> | string[] | null} [knownModules]
 * @returns {string[]}
 */
export function extractImportedModules(code, knownModules = null) {
  if (typeof code !== "string" || !code) return [];
  const allowed =
    knownModules instanceof Set
      ? knownModules
      : Array.isArray(knownModules)
        ? new Set(knownModules)
        : null;

  const found = [];
  const seen = new Set();
  const importRe = /(?:from\s+|import\s*\(?\s*|getBuiltInModule\s*\(\s*)["'](vael:[a-zA-Z0-9_/-]+)["']/g;
  let match;
  while ((match = importRe.exec(code)) !== null) {
    const specifier = match[1];
    if (allowed && !allowed.has(specifier)) continue;
    if (!seen.has(specifier)) {
      seen.add(specifier);
      found.push(specifier);
    }
  }
  return found;
}

/**
 * Builds a clean TypeScript import snippet for a `vael:*` module or exported symbol.
 * @param {string} specifier
 * @param {string | null} [symbolName]
 * @param {string | null} [symbolKind]
 * @returns {string}
 */
export function buildImportSnippet(specifier, symbolName = null, symbolKind = null) {
  if (!specifier || specifier === "globals") {
    return "// Vael and console are ambient globals (no import required).";
  }

  let alias = ALIAS_OVERRIDES[specifier];
  if (!alias) {
    const withoutScheme = specifier.replace(/^vael:/, "");
    const parts = withoutScheme.split("/").filter(Boolean);
    const tail = parts.length > 0 ? parts[parts.length - 1] : "mod";
    alias = toCamelIdentifier(tail);
  }

  if (!symbolName) {
    return `import * as ${alias} from "${specifier}";`;
  }
  if (symbolKind === "default" || symbolName === "default export") {
    return `import ${alias} from "${specifier}";`;
  }
  if (symbolKind === "interface" || symbolKind === "type") {
    return `import type { ${symbolName} } from "${specifier}";`;
  }
  return `import { ${symbolName} } from "${specifier}";`;
}

function escapeRegExp(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function isSymbolAlreadyImported(code, importLine) {
  const lines = code.split(/\r?\n/);
  if (lines.some((line) => line.trim() === importLine)) {
    return true;
  }

  const namedMatch = importLine.match(
    /^import\s+(?:type\s+)?\{\s*([A-Za-z_$][A-Za-z0-9_$]*)\s*\}\s+from\s+["']([^"']+)["'];?$/,
  );
  if (!namedMatch) {
    return false;
  }

  const symbolName = namedMatch[1];
  const specifier = namedMatch[2];
  const namedImportRe =
    /\bimport\s+(?:type\s+)?(?:[A-Za-z_$][A-Za-z0-9_$]*\s*,\s*)?\{([^}]*)\}\s*from\s*["']([^"']+)["']/g;
  const identRe = new RegExp(`(?:^|[^A-Za-z0-9_$])${escapeRegExp(symbolName)}(?:$|[^A-Za-z0-9_$])`);

  let match;
  while ((match = namedImportRe.exec(code)) !== null) {
    if (match[2] !== specifier) continue;
    const cleanClause = match[1].replace(/\/\*[\s\S]*?\*\/|\/\/[^\n]*/g, " ");
    if (identRe.test(cleanClause)) {
      return true;
    }
  }
  return false;
}

/**
 * Inserts an ES/TS import statement into `code` after any leading comments and
 * complete top-level import declarations (including multi-line imports),
 * deduplicating symbols already imported from the same module specifier.
 * @param {string} code
 * @param {string} snippet
 * @returns {{ code: string, inserted: boolean }}
 */
export function insertImportStatement(code, snippet) {
  const current = typeof code === "string" ? code : "";
  const importLine = typeof snippet === "string" ? snippet.trim() : "";
  if (!importLine) {
    return { code: current, inserted: false };
  }

  if (isSymbolAlreadyImported(current, importLine)) {
    return { code: current, inserted: false };
  }

  const eol = current.includes("\r\n") ? "\r\n" : "\n";
  if (current.trim() === "") {
    return { code: `${importLine}${eol}`, inserted: true };
  }

  const lines = current.split(/\r?\n/);
  let insertAt = 0;
  let commentEndAt = 0;
  let sawImport = false;
  let inBlockComment = false;
  let inImport = false;

  for (let i = 0; i < lines.length; i++) {
    const trimmed = lines[i].trim();

    if (inBlockComment) {
      if (trimmed.includes("*/")) {
        inBlockComment = false;
        if (!sawImport) commentEndAt = i + 1;
      }
      continue;
    }

    if (inImport) {
      const withoutLineComment = trimmed.replace(/\s*\/\/.*$/, "");
      if (
        withoutLineComment.endsWith(";") ||
        /(?:^|\s|\})from\s+["'][^"']+["']\s*;?$/.test(withoutLineComment)
      ) {
        inImport = false;
        sawImport = true;
        insertAt = i + 1;
      }
      continue;
    }

    if (trimmed === "") {
      continue;
    }

    if (trimmed.startsWith("//")) {
      if (!sawImport) commentEndAt = i + 1;
      continue;
    }

    if (trimmed.startsWith("/*")) {
      if (!trimmed.includes("*/")) {
        inBlockComment = true;
      } else if (!sawImport) {
        commentEndAt = i + 1;
      }
      continue;
    }

    if (/^import(?:\s+(?!\()|\{|["'*])/.test(trimmed)) {
      const withoutLineComment = trimmed.replace(/\s*\/\/.*$/, "");
      const isSingleLineSideEffect = /^import\s+["'][^"']+["']\s*;?$/.test(withoutLineComment);
      const hasFromClause = /(?:^|\s|\})from\s+["'][^"']+["']\s*;?$/.test(withoutLineComment);
      if (isSingleLineSideEffect || hasFromClause || withoutLineComment.endsWith(";")) {
        sawImport = true;
        insertAt = i + 1;
      } else {
        inImport = true;
      }
      continue;
    }

    break;
  }

  if (sawImport) {
    lines.splice(insertAt, 0, importLine);
    return { code: lines.join(eol), inserted: true };
  }

  if (commentEndAt === 0) {
    return { code: `${importLine}${eol}${eol}${current}`, inserted: true };
  }
  if (commentEndAt < lines.length && lines[commentEndAt].trim() !== "") {
    lines.splice(commentEndAt, 0, importLine, "");
  } else {
    lines.splice(commentEndAt, 0, importLine);
  }
  return { code: lines.join(eol), inserted: true };
}

function summarizeSnippet(text, maxLen = 140) {
  const clean = String(text ?? "").replace(/\s+/g, " ").trim();
  if (!clean) return "";
  if (clean.length <= maxLen) return clean;
  return `${clean.slice(0, maxLen - 3).trimEnd()}...`;
}

function getAllDocModules(docsIndex) {
  const list = [];
  if (docsIndex && docsIndex.globals && Array.isArray(docsIndex.globals.symbols)) {
    list.push(docsIndex.globals);
  }
  if (docsIndex && Array.isArray(docsIndex.modules)) {
    for (const mod of docsIndex.modules) {
      if (mod && typeof mod.specifier === "string") {
        list.push(mod);
      }
    }
  }
  return list;
}

function findModuleEntry(docsIndex, specifier) {
  if (!docsIndex) return null;
  if (specifier === "globals" && docsIndex.globals) {
    return docsIndex.globals;
  }
  if (Array.isArray(docsIndex.modules)) {
    const exact = docsIndex.modules.find((m) => m.specifier === specifier);
    if (exact) return exact;
    return docsIndex.modules[0] || docsIndex.globals || null;
  }
  return docsIndex.globals || null;
}

function scoreFieldMatch(text, queryLower, exactWeight, prefixWeight, subWeight) {
  if (!text) return 0;
  const lower = String(text).toLowerCase();
  if (lower === queryLower) return exactWeight;
  if (lower.startsWith(queryLower)) return prefixWeight;
  if (lower.includes(queryLower)) return subWeight;
  return 0;
}

function matchThrowsList(throwsList, queryLower) {
  if (!Array.isArray(throwsList)) return null;
  for (const t of throwsList) {
    if (!t) continue;
    const typeMatch = String(t.type || "").toLowerCase().includes(queryLower);
    const descMatch = String(t.description || "").toLowerCase().includes(queryLower);
    if (typeMatch || descMatch) {
      return `${t.type || "Error"}${t.description ? ` — ${t.description}` : ""}`;
    }
  }
  return null;
}

/**
 * Searches all modules (and globals) across specifiers, symbol names, member names,
 * summaries, signatures, and `@throws` error types/descriptions.
 * @param {object} docsIndex
 * @param {string} query
 * @returns {Array<{
 *   moduleSpec: string,
 *   moduleTitle: string,
 *   docUrl: string,
 *   symbolName: string | null,
 *   memberName: string | null,
 *   kind: string,
 *   summary: string,
 *   matchReason: string,
 *   score: number,
 * }>}
 */
export function filterDocsIndex(docsIndex, query) {
  const raw = typeof query === "string" ? query.trim() : "";
  if (!raw || !docsIndex) return [];

  const qLower = raw.toLowerCase();
  const modules = getAllDocModules(docsIndex);
  const results = [];

  for (const mod of modules) {
    const moduleSpec = mod.specifier;
    const moduleTitle = mod.title || moduleSpec;
    const docUrl = mod.docUrl || `/modules/${mod.slug || "overview"}/`;

    const modSpecScore = scoreFieldMatch(moduleSpec, qLower, 120, 95, 75);
    const modSummaryScore = Math.max(
      scoreFieldMatch(mod.summary, qLower, 30, 30, 30),
      scoreFieldMatch(mod.notes, qLower, 25, 25, 25),
    );
    if (modSpecScore > 0 || modSummaryScore > 0) {
      results.push({
        moduleSpec,
        moduleTitle,
        docUrl,
        symbolName: null,
        memberName: null,
        kind: "module",
        summary: summarizeSnippet(mod.summary || mod.notes || ""),
        matchReason: modSpecScore > 0 ? "module" : "summary",
        score: Math.max(modSpecScore, modSummaryScore),
      });
    }

    const symbols = Array.isArray(mod.symbols) ? mod.symbols : [];
    for (const sym of symbols) {
      if (!sym || !sym.name) continue;
      const nameScore = scoreFieldMatch(sym.name, qLower, 140, 105, 80);
      const throwsHit = matchThrowsList(sym.throws, qLower);
      const throwsScore = throwsHit ? 78 : 0;
      const sigHit = Array.isArray(sym.signatures) && sym.signatures.some((s) => String(s).toLowerCase().includes(qLower));
      const sigScore = sigHit ? 52 : 0;
      const sumScore = scoreFieldMatch(sym.summary, qLower, 45, 45, 42);

      const bestSymScore = Math.max(nameScore, throwsScore, sigScore, sumScore);
      if (bestSymScore > 0) {
        let matchReason = "symbol";
        if (nameScore === 0) {
          if (throwsScore >= sigScore && throwsScore >= sumScore) {
            matchReason = "throws";
          } else if (sigScore >= sumScore) {
            matchReason = "signature";
          } else {
            matchReason = "summary";
          }
        }
        results.push({
          moduleSpec,
          moduleTitle,
          docUrl,
          symbolName: sym.name,
          memberName: null,
          kind: sym.kind || "symbol",
          summary: summarizeSnippet(throwsHit && matchReason === "throws" ? throwsHit : sym.summary || sym.signatures?.[0] || ""),
          matchReason,
          score: bestSymScore,
        });
      }

      const members = Array.isArray(sym.members) ? sym.members : [];
      for (const member of members) {
        if (!member || !member.name) continue;
        const mNameScore = scoreFieldMatch(member.name, qLower, 130, 100, 76);
        const mThrowsHit = matchThrowsList(member.throws, qLower);
        const mThrowsScore = mThrowsHit ? 74 : 0;
        const mSigHit =
          Array.isArray(member.signatures) && member.signatures.some((s) => String(s).toLowerCase().includes(qLower));
        const mSigScore = mSigHit ? 48 : 0;
        const mSumScore = scoreFieldMatch(member.summary, qLower, 40, 40, 38);

        const bestMemberScore = Math.max(mNameScore, mThrowsScore, mSigScore, mSumScore);
        if (bestMemberScore > 0) {
          let matchReason = "member";
          if (mNameScore === 0) {
            if (mThrowsScore >= mSigScore && mThrowsScore >= mSumScore) {
              matchReason = "throws";
            } else if (mSigScore >= mSumScore) {
              matchReason = "signature";
            } else {
              matchReason = "summary";
            }
          }
          results.push({
            moduleSpec,
            moduleTitle,
            docUrl,
            symbolName: sym.name,
            memberName: member.name,
            kind: member.kind || "member",
            summary: summarizeSnippet(
              mThrowsHit && matchReason === "throws" ? mThrowsHit : member.summary || member.signatures?.[0] || "",
            ),
            matchReason,
            score: bestMemberScore,
          });
        }
      }
    }
  }

  results.sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    const modCmp = a.moduleSpec.localeCompare(b.moduleSpec);
    if (modCmp !== 0) return modCmp;
    const symA = a.symbolName || "";
    const symB = b.symbolName || "";
    const symCmp = symA.localeCompare(symB);
    if (symCmp !== 0) return symCmp;
    return (a.memberName || "").localeCompare(b.memberName || "");
  });

  return results;
}

function renderCodeBlock(doc, code, className = "pg-docs-code") {
  const pre = makeEl(doc, "pre", className);
  const codeEl = makeEl(doc, "code");
  renderHighlightedCode(codeEl, code, "/docs.ts", doc);
  pre.appendChild(codeEl);
  return pre;
}

function renderInlineTypeCode(doc, typeText) {
  const codeEl = makeEl(doc, "code", "pg-docs-type-code");
  renderHighlightedCode(codeEl, typeText, "/type.ts", doc);
  return codeEl;
}

function renderParamsSection(doc, params) {
  if (!Array.isArray(params) || params.length === 0) return null;
  const wrap = makeEl(doc, "div", "pg-docs-subblock");
  wrap.appendChild(makeEl(doc, "div", "pg-docs-sublabel", "Parameters"));

  const list = makeEl(doc, "ul", "pg-docs-param-list");
  for (const p of params) {
    const li = makeEl(doc, "li", "pg-docs-param-item");
    const head = makeEl(doc, "div", "pg-docs-param-head");
    head.appendChild(makeEl(doc, "code", "pg-docs-param-name", p.name));
    if (p.optional) {
      head.appendChild(makeEl(doc, "span", "pg-docs-badge pg-docs-badge-opt", "optional"));
    }
    if (p.rest) {
      head.appendChild(makeEl(doc, "span", "pg-docs-badge pg-docs-badge-opt", "rest"));
    }
    if (p.type) {
      head.appendChild(renderInlineTypeCode(doc, p.type));
    }
    li.appendChild(head);
    if (p.description) {
      li.appendChild(makeEl(doc, "p", "pg-docs-param-desc", p.description));
    }
    list.appendChild(li);
  }
  wrap.appendChild(list);
  return wrap;
}

function renderReturnsSection(doc, returns) {
  if (!Array.isArray(returns) || returns.length === 0) return null;
  const wrap = makeEl(doc, "div", "pg-docs-subblock");
  wrap.appendChild(makeEl(doc, "div", "pg-docs-sublabel", "Returns"));

  const list = makeEl(doc, "ul", "pg-docs-return-list");
  for (const r of returns) {
    const li = makeEl(doc, "li", "pg-docs-return-item");
    if (r.type) {
      li.appendChild(renderInlineTypeCode(doc, r.type));
    }
    if (r.description) {
      appendText(li, ` — ${r.description}`, doc);
    }
    list.appendChild(li);
  }
  wrap.appendChild(list);
  return wrap;
}

function renderOverloadsSection(doc, overloads) {
  if (!Array.isArray(overloads) || overloads.length === 0) return null;
  const wrap = makeEl(doc, "div", "pg-docs-subblock");
  wrap.appendChild(makeEl(doc, "div", "pg-docs-sublabel", "Overloads"));

  for (let idx = 0; idx < overloads.length; idx++) {
    const ov = overloads[idx];
    const item = makeEl(doc, "div", "pg-docs-overload-item");
    item.appendChild(makeEl(doc, "code", "pg-docs-overload-label", `${idx + 1}. ${ov.signatureLabel}`));
    if (ov.summary) {
      item.appendChild(makeEl(doc, "p", "pg-docs-param-desc", ov.summary));
    }
    const pSec = renderParamsSection(doc, ov.params);
    if (pSec) item.appendChild(pSec);
    const rSec = renderReturnsSection(doc, ov.returns);
    if (rSec) item.appendChild(rSec);
    wrap.appendChild(item);
  }
  return wrap;
}

function renderThrowsSection(doc, throwsList) {
  if (!Array.isArray(throwsList) || throwsList.length === 0) return null;
  const wrap = makeEl(doc, "div", "pg-docs-subblock pg-docs-throws");
  wrap.appendChild(makeEl(doc, "div", "pg-docs-sublabel", "Exceptions (@throws)"));

  const list = makeEl(doc, "ul", "pg-docs-throws-list");
  for (const t of throwsList) {
    const li = makeEl(doc, "li", "pg-docs-throws-item");
    li.appendChild(makeEl(doc, "code", "pg-docs-throws-type", t.type || "Error"));
    if (t.description) {
      appendText(li, ` — ${t.description}`, doc);
    }
    list.appendChild(li);
  }
  wrap.appendChild(list);
  return wrap;
}

function renderExamplesSection(doc, examples, onCopyText, onInsertCode) {
  if (!Array.isArray(examples) || examples.length === 0) return null;
  const wrap = makeEl(doc, "div", "pg-docs-subblock");
  wrap.appendChild(makeEl(doc, "div", "pg-docs-sublabel", examples.length === 1 ? "Example" : "Examples"));

  for (let i = 0; i < examples.length; i++) {
    const ex = examples[i];
    const card = makeEl(doc, "div", "pg-docs-example");
    const bar = makeEl(doc, "div", "pg-docs-example-bar");
    bar.appendChild(makeEl(doc, "span", "pg-docs-example-title", examples.length > 1 ? `Example ${i + 1}` : "TypeScript"));

    const actions = makeEl(doc, "div", "pg-docs-example-actions");
    actions.appendChild(
      makeButton(doc, "pg-btn pg-btn-sm", "Copy", () => {
        if (typeof onCopyText === "function") onCopyText(ex);
      }, "Copy example code"),
    );
    actions.appendChild(
      makeButton(doc, "pg-btn pg-btn-sm pg-btn-primary", "Insert", () => {
        if (typeof onInsertCode === "function") onInsertCode(ex, "cursor");
      }, "Insert example into active editor"),
    );
    bar.appendChild(actions);
    card.appendChild(bar);
    card.appendChild(renderCodeBlock(doc, ex, "pg-docs-code pg-docs-example-code"));
    wrap.appendChild(card);
  }

  return wrap;
}

function renderMemberCard(doc, member, isFocusedMember, onCopyText, onInsertCode) {
  const card = makeEl(doc, "article", isFocusedMember ? "pg-docs-member is-focused" : "pg-docs-member");
  if (!card.dataset) card.dataset = {};
  card.dataset.member = member.name;

  const head = makeEl(doc, "div", "pg-docs-member-head");
  const badges = makeEl(doc, "div", "pg-docs-badges");
  const kindPill = makeEl(doc, "span", "pg-docs-kind-pill", member.kind);
  if (!kindPill.dataset) kindPill.dataset = {};
  kindPill.dataset.kind = member.kind;
  badges.appendChild(kindPill);

  if (member.isStatic) {
    badges.appendChild(makeEl(doc, "span", "pg-docs-badge pg-docs-badge-opt", "static"));
  }
  if (member.isReadonly) {
    badges.appendChild(makeEl(doc, "span", "pg-docs-badge pg-docs-badge-opt", "readonly"));
  }
  if (member.isOptional) {
    badges.appendChild(makeEl(doc, "span", "pg-docs-badge pg-docs-badge-opt", "optional"));
  }

  head.appendChild(badges);
  head.appendChild(makeEl(doc, "h4", "pg-docs-member-name", member.name));
  card.appendChild(head);

  if (Array.isArray(member.signatures) && member.signatures.length > 0) {
    card.appendChild(renderCodeBlock(doc, member.signatures.join("\n")));
  }
  if (member.summary) {
    card.appendChild(makeEl(doc, "p", "pg-docs-summary", member.summary));
  }

  const ovSec = renderOverloadsSection(doc, member.overloads);
  if (ovSec) {
    card.appendChild(ovSec);
  } else {
    const pSec = renderParamsSection(doc, member.params);
    if (pSec) card.appendChild(pSec);
    const rSec = renderReturnsSection(doc, member.returns);
    if (rSec) card.appendChild(rSec);
  }

  const tSec = renderThrowsSection(doc, member.throws);
  if (tSec) card.appendChild(tSec);

  const exSec = renderExamplesSection(doc, member.examples, onCopyText, onInsertCode);
  if (exSec) card.appendChild(exSec);

  return card;
}

function renderSymbolCard(doc, specifier, sym, focusSymbol, focusMember, onCopyText, onInsertCode) {
  const isFocusedSym = Boolean(focusSymbol && sym.name === focusSymbol);
  const card = makeEl(doc, "article", isFocusedSym ? "pg-docs-symbol-card is-focused" : "pg-docs-symbol-card");
  if (!card.dataset) card.dataset = {};
  card.dataset.symbol = sym.name;

  const head = makeEl(doc, "div", "pg-docs-symbol-head");
  const titleGroup = makeEl(doc, "div", "pg-docs-symbol-title-group");

  const kindPill = makeEl(doc, "span", "pg-docs-kind-pill", sym.kind);
  if (!kindPill.dataset) kindPill.dataset = {};
  kindPill.dataset.kind = sym.kind;
  titleGroup.appendChild(kindPill);
  titleGroup.appendChild(makeEl(doc, "h3", "pg-docs-sym-name", sym.name));
  head.appendChild(titleGroup);

  if (specifier !== "globals") {
    const importSnippet = buildImportSnippet(specifier, sym.name, sym.kind);
    const actions = makeEl(doc, "div", "pg-docs-symbol-actions");
    actions.appendChild(
      makeButton(doc, "pg-btn pg-btn-sm", "Copy import", () => {
        if (typeof onCopyText === "function") onCopyText(importSnippet);
      }, `Copy import for ${sym.name}`),
    );
    actions.appendChild(
      makeButton(doc, "pg-btn pg-btn-sm", "+ Import", () => {
        if (typeof onInsertCode === "function") onInsertCode(importSnippet, "import");
      }, `Insert import for ${sym.name} into active editor`),
    );
    head.appendChild(actions);
  }
  card.appendChild(head);

  if (Array.isArray(sym.signatures) && sym.signatures.length > 0) {
    card.appendChild(renderCodeBlock(doc, sym.signatures.join("\n")));
  }

  if (sym.summary) {
    card.appendChild(makeEl(doc, "p", "pg-docs-summary", sym.summary));
  }

  const ovSec = renderOverloadsSection(doc, sym.overloads);
  if (ovSec) {
    card.appendChild(ovSec);
  } else {
    const pSec = renderParamsSection(doc, sym.params);
    if (pSec) card.appendChild(pSec);
    const rSec = renderReturnsSection(doc, sym.returns);
    if (rSec) card.appendChild(rSec);
  }

  const tSec = renderThrowsSection(doc, sym.throws);
  if (tSec) card.appendChild(tSec);

  const exSec = renderExamplesSection(doc, sym.examples, onCopyText, onInsertCode);
  if (exSec) card.appendChild(exSec);

  if (Array.isArray(sym.members) && sym.members.length > 0) {
    const details = makeEl(doc, "details", "pg-docs-members");
    const shouldOpen = Boolean(isFocusedSym && focusMember);
    if (shouldOpen) {
      details.open = true;
      setAttr(details, "open", "");
    }

    const summaryEl = makeEl(
      doc,
      "summary",
      "pg-docs-members-summary",
      `Members (${sym.members.length})`,
    );
    details.appendChild(summaryEl);

    const list = makeEl(doc, "div", "pg-docs-members-list");
    for (const member of sym.members) {
      const isFocusedMem = Boolean(isFocusedSym && focusMember && member.name === focusMember);
      list.appendChild(renderMemberCard(doc, member, isFocusedMem, onCopyText, onInsertCode));
    }
    details.appendChild(list);
    card.appendChild(details);
  }

  return card;
}

function renderSearchResults(container, docsIndex, query, onSelectModule, doc) {
  const matches = filterDocsIndex(docsIndex, query);
  const maxShown = 60;
  const shown = matches.slice(0, maxShown);

  const countLabel =
    matches.length === 0
      ? `No matches found for "${query.trim()}".`
      : matches.length > maxShown
        ? `Showing top ${maxShown} of ${matches.length} matches for "${query.trim()}"`
        : `${matches.length} ${matches.length === 1 ? "match" : "matches"} for "${query.trim()}"`;

  container.appendChild(makeEl(doc, "div", "pg-docs-search-meta", countLabel));

  if (matches.length === 0) {
    container.appendChild(
      makeEl(
        doc,
        "p",
        "pg-empty-hint",
        "Try searching a module (vael:html, plist), symbol (blake3, TaggedError), method (querySelector, resolveUrl), or error code (VAEL_ENV).",
      ),
    );
    return;
  }

  const list = makeEl(doc, "div", "pg-docs-search-list");
  for (const m of shown) {
    const title = m.memberName
      ? `${m.symbolName}.${m.memberName}`
      : m.symbolName || m.moduleTitle;
    const item = makeButton(
      doc,
      "pg-docs-search-item",
      null,
      () => {
        if (typeof onSelectModule === "function") {
          onSelectModule(m.moduleSpec, m.symbolName, m.memberName);
        }
      },
      `Open ${m.moduleSpec}${m.symbolName ? ` ${title}` : ""}`,
    );

    const top = makeEl(doc, "div", "pg-docs-search-item-head");
    top.appendChild(makeEl(doc, "span", "pg-docs-search-mod", m.moduleSpec));
    top.appendChild(makeEl(doc, "span", "pg-docs-search-title", title));

    const kindPill = makeEl(doc, "span", "pg-docs-kind-pill", m.kind);
    if (!kindPill.dataset) kindPill.dataset = {};
    kindPill.dataset.kind = m.kind;
    top.appendChild(kindPill);

    if (m.matchReason === "throws") {
      top.appendChild(makeEl(doc, "span", "pg-docs-badge pg-docs-badge-err", "@throws"));
    }

    item.appendChild(top);
    if (m.summary) {
      item.appendChild(makeEl(doc, "div", "pg-docs-search-summary", m.summary));
    }
    list.appendChild(item);
  }
  container.appendChild(list);
}

/**
 * Renders either search results (when `searchQuery` is non-empty) or the selected module's
 * full API reference inside `container` using zero `innerHTML`.
 * @param {HTMLElement} container
 * @param {{
 *   docsIndex: object,
 *   selectedModule?: string | null,
 *   searchQuery?: string,
 *   focusSymbol?: string | null,
 *   focusMember?: string | null,
 *   onSelectModule?: (specifier: string, symbolName?: string | null, memberName?: string | null) => void,
 *   onCopyText?: (text: string) => void,
 *   onInsertCode?: (snippet: string, mode: "import" | "cursor") => void,
 * }} options
 * @param {Document} [doc]
 */
export function renderDocsPanel(container, options = {}, doc = document) {
  if (!container) return;
  clearChildren(container);

  const {
    docsIndex,
    selectedModule = null,
    searchQuery = "",
    focusSymbol = null,
    focusMember = null,
    onSelectModule,
    onCopyText,
    onInsertCode,
  } = options;

  if (!docsIndex) {
    container.appendChild(makeEl(doc, "p", "pg-empty-hint", "Documentation index not loaded."));
    return;
  }

  if (typeof searchQuery === "string" && searchQuery.trim().length > 0) {
    renderSearchResults(container, docsIndex, searchQuery, onSelectModule, doc);
    return;
  }

  const mod = findModuleEntry(docsIndex, selectedModule);
  if (!mod) {
    container.appendChild(makeEl(doc, "p", "pg-empty-hint", "No modules available."));
    return;
  }

  const headerCard = makeEl(doc, "section", "pg-docs-header-card");
  const headerTop = makeEl(doc, "div", "pg-docs-header-top");
  headerTop.appendChild(makeEl(doc, "h2", "pg-docs-mod-title", mod.title || mod.specifier));

  const symbols = Array.isArray(mod.symbols) ? mod.symbols : [];
  headerTop.appendChild(
    makeEl(doc, "span", "pg-docs-badge", `${symbols.length} ${symbols.length === 1 ? "symbol" : "symbols"}`),
  );
  headerCard.appendChild(headerTop);

  if (mod.summary) {
    headerCard.appendChild(makeEl(doc, "p", "pg-docs-summary", mod.summary));
  }

  if (mod.notes) {
    const noteBox = makeEl(doc, "div", "pg-docs-note");
    noteBox.appendChild(makeEl(doc, "strong", "", "Wasm note: "));
    appendText(noteBox, mod.notes, doc);
    headerCard.appendChild(noteBox);
  }

  if (mod.specifier !== "globals") {
    const modImport = buildImportSnippet(mod.specifier);
    const actionRow = makeEl(doc, "div", "pg-docs-header-actions");
    actionRow.appendChild(makeEl(doc, "code", "pg-docs-import-preview", modImport));
    const btnGroup = makeEl(doc, "div", "pg-docs-header-btns");
    btnGroup.appendChild(
      makeButton(doc, "pg-btn pg-btn-sm", "Copy import", () => {
        if (typeof onCopyText === "function") onCopyText(modImport);
      }, `Copy import for ${mod.specifier}`),
    );
    btnGroup.appendChild(
      makeButton(doc, "pg-btn pg-btn-sm pg-btn-primary", "Insert import", () => {
        if (typeof onInsertCode === "function") onInsertCode(modImport, "import");
      }, `Insert import for ${mod.specifier} into active editor`),
    );
    actionRow.appendChild(btnGroup);
    headerCard.appendChild(actionRow);
  }

  if (symbols.length > 1) {
    const toc = makeEl(doc, "div", "pg-docs-toc");
    for (const sym of symbols) {
      const jumpBtn = makeButton(
        doc,
        "pg-docs-toc-btn",
        sym.name,
        () => {
          const cards = container.children || [];
          for (const child of cards) {
            if (child.dataset && child.dataset.symbol === sym.name) {
              if (typeof child.scrollIntoView === "function") {
                child.scrollIntoView({ behavior: "smooth", block: "nearest" });
              }
              break;
            }
          }
        },
        `Jump to ${sym.name}`,
      );
      toc.appendChild(jumpBtn);
    }
    headerCard.appendChild(toc);
  }

  container.appendChild(headerCard);

  for (const sym of symbols) {
    container.appendChild(
      renderSymbolCard(doc, mod.specifier, sym, focusSymbol, focusMember, onCopyText, onInsertCode),
    );
  }
}
