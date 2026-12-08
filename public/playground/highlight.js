/**
 * Zero-dependency, strict-CSP syntax highlighter for VaelJS Wasm Playground.
 * Never uses innerHTML; renders only <span> / text nodes via textContent.
 */

export const MAX_HIGHLIGHT_CHARS = 262_144;

const TS_EXTENSIONS = new Set([".ts", ".mts", ".vts", ".cts", ".tsx", ".js", ".mjs", ".vjs", ".cjs", ".jsx"]);
const JSON_EXTENSIONS = new Set([".json", ".jsonc"]);
const TEMPLATE_EXTENSIONS = new Set([".tmpl", ".tpl", ".gotmpl", ".html", ".htm", ".xml", ".svg"]);

const TS_KEYWORDS = new Set([
  "async",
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
  "export",
  "extends",
  "finally",
  "for",
  "from",
  "function",
  "get",
  "if",
  "import",
  "in",
  "instanceof",
  "let",
  "new",
  "of",
  "return",
  "set",
  "static",
  "super",
  "switch",
  "this",
  "throw",
  "try",
  "var",
  "void",
  "while",
  "with",
  "yield",
]);

const TS_TYPE_KEYWORDS = new Set([
  "abstract",
  "as",
  "asserts",
  "declare",
  "enum",
  "implements",
  "infer",
  "interface",
  "is",
  "keyof",
  "module",
  "namespace",
  "override",
  "private",
  "protected",
  "public",
  "readonly",
  "satisfies",
  "type",
  "typeof",
]);

const TS_LITERALS = new Set(["true", "false", "null", "undefined", "NaN", "Infinity"]);

const REGEX_PRECEDING_KEYWORDS = new Set([
  "return",
  "throw",
  "case",
  "default",
  "delete",
  "void",
  "typeof",
  "instanceof",
  "in",
  "of",
  "new",
  "await",
  "yield",
  "else",
  "do",
  "export",
]);

const TMPL_KEYWORDS = new Set([
  "block",
  "define",
  "else",
  "end",
  "if",
  "range",
  "template",
  "with",
]);

const TMPL_LITERALS = new Set(["true", "false", "nil"]);

const PASCAL_TYPE_RE = /^[A-Z][A-Za-z0-9_$]*[a-z][A-Za-z0-9_$]*$/;
const TS_NUM_RE = /(?:0[xX][0-9a-fA-F_]+n?|0[bB][01_]+n?|0[oO][0-7_]+n?|(?:[0-9][0-9_]*(?:\.[0-9_]*)?|\.[0-9][0-9_]*)(?:[eE][+-]?[0-9_]+)?n?)/y;
const JSON_NUM_RE = /-?(?:0|[1-9][0-9]*)(?:\.[0-9]+)?(?:[eE][+-]?[0-9]+)?/y;
const IDENT_RE = /[a-zA-Z_$][a-zA-Z0-9_$]*/y;
const TS_MULTI_OP_RE = /(?:>>>=|<<=|>>=|\*\*=|===|!==|>>>|\.\.\.|=>|&&=|\|\|=|\?\?=|&&|\|\||\?\?|\?\.|<=|>=|==|!=|\+\+|--|\*\*|<<|>>|\+=|-=|\*=|\/=|%=|&=|\|=|\^=)/y;
const TMPL_PATH_RE = /[.$][a-zA-Z0-9_.]*/y;
const HTML_TAG_NAME_RE = /[a-zA-Z][a-zA-Z0-9:-]*/y;
const HTML_ATTR_RE = /[a-zA-Z_:][a-zA-Z0-9_.:-]*/y;
const HTML_TAG_START_RE = /<\/?[a-zA-Z]/y;

function execAt(re, str, index) {
  re.lastIndex = index;
  return re.exec(str);
}

function isAsciiAlpha(ch) {
  const c = ch.charCodeAt(0);
  return (c >= 65 && c <= 90) || (c >= 97 && c <= 122);
}

function isWhitespace(ch) {
  return ch === " " || ch === "\t" || ch === "\n" || ch === "\r" || ch === "\f" || ch === "\v";
}

function isIdentStart(ch) {
  const c = ch.charCodeAt(0);
  return (c >= 65 && c <= 90) || (c >= 97 && c <= 122) || c === 95 || c === 36;
}

function pushToken(tokens, type, value) {
  if (!value) return;
  const last = tokens.length > 0 ? tokens[tokens.length - 1] : null;
  if (last && last.type === type) {
    last.value += value;
  } else {
    tokens.push({ type, value });
  }
}

function scanQuotedString(code, start, quote, allowMultiline) {
  let i = start + 1;
  while (i < code.length) {
    const ch = code[i];
    if (ch === "\\") {
      i += i + 1 < code.length ? 2 : 1;
      continue;
    }
    if (ch === quote) {
      return i + 1;
    }
    if (!allowMultiline && (ch === "\n" || ch === "\r")) {
      return i;
    }
    i++;
  }
  return i;
}

function scanRegexLiteral(code, start) {
  let i = start + 1;
  let inClass = false;
  while (i < code.length) {
    const ch = code[i];
    if (ch === "\n" || ch === "\r") {
      return -1;
    }
    if (ch === "\\") {
      if (i + 1 >= code.length || code[i + 1] === "\n" || code[i + 1] === "\r") {
        return -1;
      }
      i += 2;
      continue;
    }
    if (ch === "[" && !inClass) {
      inClass = true;
      i++;
      continue;
    }
    if (ch === "]" && inClass) {
      inClass = false;
      i++;
      continue;
    }
    if (ch === "/" && !inClass) {
      i++;
      while (i < code.length && isAsciiAlpha(code[i])) {
        i++;
      }
      return i;
    }
    i++;
  }
  return -1;
}

function tokenizeTs(code) {
  const tokens = [];
  // Explicit stack avoids JS call-stack recursion on deeply nested template literals (`${...`).
  const stack = [
    {
      kind: "ts",
      stopAtClosingBrace: false,
      braceDepth: 0,
      canStartRegex: true,
      afterDot: false,
    },
  ];
  let i = 0;

  while (stack.length > 0) {
    const frame = stack[stack.length - 1];

    if (frame.kind === "tmpl") {
      if (i >= code.length) {
        if (i > frame.chunkStart) {
          pushToken(tokens, "str", code.slice(frame.chunkStart, i));
        }
        stack.pop();
        if (stack.length > 0) {
          const parent = stack[stack.length - 1];
          parent.canStartRegex = false;
          parent.afterDot = false;
        }
        continue;
      }

      const ch = code[i];
      if (ch === "\\") {
        i += i + 1 < code.length ? 2 : 1;
        continue;
      }
      if (ch === "`") {
        i++;
        pushToken(tokens, "str", code.slice(frame.chunkStart, i));
        stack.pop();
        if (stack.length > 0) {
          const parent = stack[stack.length - 1];
          parent.canStartRegex = false;
          parent.afterDot = false;
        }
        continue;
      }
      if (ch === "$" && code[i + 1] === "{") {
        if (i > frame.chunkStart) {
          pushToken(tokens, "str", code.slice(frame.chunkStart, i));
        }
        pushToken(tokens, "punc", "${");
        i += 2;
        stack.push({
          kind: "ts",
          stopAtClosingBrace: true,
          braceDepth: 0,
          canStartRegex: true,
          afterDot: false,
        });
        continue;
      }
      i++;
      continue;
    }

    if (i >= code.length) {
      stack.pop();
      if (stack.length > 0) {
        const parent = stack[stack.length - 1];
        parent.chunkStart = i;
      }
      continue;
    }

    const ch = code[i];

    if (frame.stopAtClosingBrace && ch === "}" && frame.braceDepth === 0) {
      stack.pop();
      const parent = stack[stack.length - 1];
      pushToken(tokens, "punc", "}");
      i++;
      parent.chunkStart = i;
      continue;
    }

    // Whitespace
    if (isWhitespace(ch)) {
      let end = i + 1;
      while (end < code.length && isWhitespace(code[end])) end++;
      pushToken(tokens, "plain", code.slice(i, end));
      i = end;
      continue;
    }

    // Line comment
    if (ch === "/" && code[i + 1] === "/") {
      let end = i + 2;
      while (end < code.length && code[end] !== "\n" && code[end] !== "\r") end++;
      pushToken(tokens, "cmt", code.slice(i, end));
      i = end;
      continue;
    }

    // Block comment
    if (ch === "/" && code[i + 1] === "*") {
      const close = code.indexOf("*/", i + 2);
      const end = close === -1 ? code.length : close + 2;
      pushToken(tokens, "cmt", code.slice(i, end));
      i = end;
      continue;
    }

    // Regex literal
    if (ch === "/" && frame.canStartRegex) {
      const regexEnd = scanRegexLiteral(code, i);
      if (regexEnd !== -1) {
        pushToken(tokens, "regex", code.slice(i, regexEnd));
        i = regexEnd;
        frame.canStartRegex = false;
        frame.afterDot = false;
        continue;
      }
    }

    // Quoted strings
    if (ch === "'" || ch === '"') {
      const end = scanQuotedString(code, i, ch, false);
      pushToken(tokens, "str", code.slice(i, end));
      i = end;
      frame.canStartRegex = false;
      frame.afterDot = false;
      continue;
    }

    // Template literal
    if (ch === "`") {
      stack.push({
        kind: "tmpl",
        chunkStart: i,
      });
      i++;
      continue;
    }

    // Numbers (avoid stealing '.' from '...' or '?.')
    if (
      (ch >= "0" && ch <= "9") ||
      (ch === "." && i + 1 < code.length && code[i + 1] >= "0" && code[i + 1] <= "9" && !frame.afterDot)
    ) {
      const match = execAt(TS_NUM_RE, code, i);
      if (match) {
        pushToken(tokens, "num", match[0]);
        i += match[0].length;
        frame.canStartRegex = false;
        frame.afterDot = false;
        continue;
      }
    }

    // Identifiers, keywords, types, functions
    if (isIdentStart(ch)) {
      const match = execAt(IDENT_RE, code, i);
      const word = match ? match[0] : ch;
      let j = i + word.length;
      while (j < code.length && (code[j] === " " || code[j] === "\t")) j++;
      const followedByCall = code[j] === "(";

      if (!frame.afterDot && TS_KEYWORDS.has(word)) {
        pushToken(tokens, "kw", word);
        frame.canStartRegex = REGEX_PRECEDING_KEYWORDS.has(word);
      } else if (!frame.afterDot && TS_TYPE_KEYWORDS.has(word)) {
        pushToken(tokens, "type-kw", word);
        frame.canStartRegex = word === "typeof";
      } else if (!frame.afterDot && TS_LITERALS.has(word)) {
        pushToken(tokens, "lit", word);
        frame.canStartRegex = false;
      } else if (PASCAL_TYPE_RE.test(word) || word === "JSON") {
        pushToken(tokens, "type", word);
        frame.canStartRegex = false;
      } else if (followedByCall) {
        pushToken(tokens, "fn", word);
        frame.canStartRegex = false;
      } else if (frame.afterDot) {
        pushToken(tokens, "prop", word);
        frame.canStartRegex = false;
      } else {
        pushToken(tokens, "plain", word);
        frame.canStartRegex = false;
      }

      i += word.length;
      frame.afterDot = false;
      continue;
    }

    // Multi-char operators
    const multiOp = execAt(TS_MULTI_OP_RE, code, i);
    if (multiOp) {
      const op = multiOp[0];
      pushToken(tokens, op === "..." ? "punc" : "op", op);
      i += op.length;
      frame.afterDot = op === "?.";
      frame.canStartRegex = op !== "++" && op !== "--";
      continue;
    }

    // Single-char punctuation / operators
    if (ch === "{") {
      frame.braceDepth++;
      pushToken(tokens, "punc", ch);
      frame.canStartRegex = true;
      frame.afterDot = false;
      i++;
      continue;
    }
    if (ch === "}") {
      if (frame.braceDepth > 0) frame.braceDepth--;
      pushToken(tokens, "punc", ch);
      frame.canStartRegex = false;
      frame.afterDot = false;
      i++;
      continue;
    }
    if (ch === "(" || ch === "[" || ch === "," || ch === ";") {
      pushToken(tokens, "punc", ch);
      frame.canStartRegex = true;
      frame.afterDot = false;
      i++;
      continue;
    }
    if (ch === ")" || ch === "]") {
      pushToken(tokens, "punc", ch);
      frame.canStartRegex = false;
      frame.afterDot = false;
      i++;
      continue;
    }
    if (ch === ".") {
      pushToken(tokens, "punc", ch);
      frame.canStartRegex = false;
      frame.afterDot = true;
      i++;
      continue;
    }
    if ("+-*/%!~<>=&|^?:".includes(ch)) {
      pushToken(tokens, "op", ch);
      frame.canStartRegex = true;
      frame.afterDot = false;
      i++;
      continue;
    }

    pushToken(tokens, "plain", ch);
    frame.afterDot = false;
    i++;
  }

  return tokens;
}

function tokenizeJson(code) {
  const tokens = [];
  let i = 0;
  while (i < code.length) {
    const ch = code[i];

    if (isWhitespace(ch)) {
      let end = i + 1;
      while (end < code.length && isWhitespace(code[end])) end++;
      pushToken(tokens, "plain", code.slice(i, end));
      i = end;
      continue;
    }

    // JSONC line comments
    if (ch === "/" && code[i + 1] === "/") {
      let end = i + 2;
      while (end < code.length && code[end] !== "\n" && code[end] !== "\r") end++;
      pushToken(tokens, "cmt", code.slice(i, end));
      i = end;
      continue;
    }

    // JSONC block comments
    if (ch === "/" && code[i + 1] === "*") {
      const close = code.indexOf("*/", i + 2);
      const end = close === -1 ? code.length : close + 2;
      pushToken(tokens, "cmt", code.slice(i, end));
      i = end;
      continue;
    }

    // Strings (property keys if followed by ':')
    if (ch === '"') {
      const end = scanQuotedString(code, i, '"', false);
      let j = end;
      while (j < code.length && isWhitespace(code[j])) j++;
      const type = code[j] === ":" ? "prop" : "str";
      pushToken(tokens, type, code.slice(i, end));
      i = end;
      continue;
    }

    // Numbers
    if (ch === "-" || (ch >= "0" && ch <= "9")) {
      const match = execAt(JSON_NUM_RE, code, i);
      if (match) {
        pushToken(tokens, "num", match[0]);
        i += match[0].length;
        continue;
      }
    }

    // Literals
    if (isIdentStart(ch)) {
      const match = execAt(IDENT_RE, code, i);
      const word = match ? match[0] : ch;
      if (word === "true" || word === "false" || word === "null") {
        pushToken(tokens, "lit", word);
      } else {
        pushToken(tokens, "plain", word);
      }
      i += word.length;
      continue;
    }

    if ("{}[]:,".includes(ch)) {
      pushToken(tokens, "punc", ch);
      i++;
      continue;
    }

    pushToken(tokens, "plain", ch);
    i++;
  }
  return tokens;
}

function scanGoTemplateAction(code, start, tokens) {
  let i = start;
  const openTrim = code.startsWith("{{-", i);
  const openLen = openTrim ? 3 : 2;

  // Check for Go template comment: {{/* ... */}} or {{- /* ... */ -}}
  let afterOpen = i + openLen;
  while (afterOpen < code.length && (code[afterOpen] === " " || code[afterOpen] === "\t")) {
    afterOpen++;
  }
  if (code.startsWith("/*", afterOpen)) {
    const endComment = code.indexOf("*/", afterOpen + 2);
    if (endComment !== -1) {
      let closeIdx = endComment + 2;
      while (closeIdx < code.length && (code[closeIdx] === " " || code[closeIdx] === "\t")) {
        closeIdx++;
      }
      if (code.startsWith("-}}", closeIdx)) {
        pushToken(tokens, "cmt", code.slice(i, closeIdx + 3));
        return closeIdx + 3;
      }
      if (code.startsWith("}}", closeIdx)) {
        pushToken(tokens, "cmt", code.slice(i, closeIdx + 2));
        return closeIdx + 2;
      }
    }
  }

  pushToken(tokens, "tmpl-delim", code.slice(i, i + openLen));
  i += openLen;

  while (i < code.length) {
    if (code.startsWith("-}}", i)) {
      pushToken(tokens, "tmpl-delim", "-}}");
      return i + 3;
    }
    if (code.startsWith("}}", i)) {
      pushToken(tokens, "tmpl-delim", "}}");
      return i + 2;
    }

    const ch = code[i];
    if (isWhitespace(ch)) {
      let end = i + 1;
      while (end < code.length && isWhitespace(code[end])) end++;
      pushToken(tokens, "plain", code.slice(i, end));
      i = end;
      continue;
    }

    if (ch === '"' || ch === "'" || ch === "`") {
      const end = scanQuotedString(code, i, ch, ch === "`");
      pushToken(tokens, "str", code.slice(i, end));
      i = end;
      continue;
    }

    if (ch === "|") {
      pushToken(tokens, "op", ch);
      i++;
      continue;
    }

    if (ch === "." || ch === "$") {
      const pathMatch = execAt(TMPL_PATH_RE, code, i);
      if (pathMatch) {
        pushToken(tokens, "prop", pathMatch[0]);
        i += pathMatch[0].length;
        continue;
      }
    }

    if ((ch >= "0" && ch <= "9") || (ch === "-" && code[i + 1] >= "0" && code[i + 1] <= "9")) {
      const numMatch = execAt(JSON_NUM_RE, code, i);
      if (numMatch) {
        pushToken(tokens, "num", numMatch[0]);
        i += numMatch[0].length;
        continue;
      }
    }

    if (isIdentStart(ch)) {
      const match = execAt(IDENT_RE, code, i);
      const word = match ? match[0] : ch;
      if (TMPL_KEYWORDS.has(word)) {
        pushToken(tokens, "kw", word);
      } else if (TMPL_LITERALS.has(word)) {
        pushToken(tokens, "lit", word);
      } else {
        pushToken(tokens, "fn", word);
      }
      i += word.length;
      continue;
    }

    if (code.startsWith(":=", i)) {
      pushToken(tokens, "op", ":=");
      i += 2;
      continue;
    }
    if ("(),".includes(ch)) {
      pushToken(tokens, "punc", ch);
      i++;
      continue;
    }
    if ("=<>!+-*/".includes(ch)) {
      pushToken(tokens, "op", ch);
      i++;
      continue;
    }

    pushToken(tokens, "plain", ch);
    i++;
  }

  return i;
}

function scanHtmlTag(code, start, tokens) {
  let i = start;
  const isClose = code[i + 1] === "/";
  const prefix = isClose ? "</" : "<";
  pushToken(tokens, "punc", prefix);
  i += prefix.length;

  const nameMatch = execAt(HTML_TAG_NAME_RE, code, i);
  if (nameMatch) {
    pushToken(tokens, "tag", nameMatch[0]);
    i += nameMatch[0].length;
  }

  while (i < code.length) {
    if (code.startsWith("{{", i)) {
      i = scanGoTemplateAction(code, i, tokens);
      continue;
    }
    if (code.startsWith("/>", i)) {
      pushToken(tokens, "punc", "/>");
      return i + 2;
    }
    if (code[i] === ">") {
      pushToken(tokens, "punc", ">");
      return i + 1;
    }
    const ch = code[i];
    if (isWhitespace(ch)) {
      let end = i + 1;
      while (end < code.length && isWhitespace(code[end])) end++;
      pushToken(tokens, "plain", code.slice(i, end));
      i = end;
      continue;
    }
    if (ch === '"' || ch === "'") {
      const end = scanQuotedString(code, i, ch, true);
      pushToken(tokens, "str", code.slice(i, end));
      i = end;
      continue;
    }
    if (ch === "=") {
      pushToken(tokens, "op", "=");
      i++;
      continue;
    }
    const attrMatch = execAt(HTML_ATTR_RE, code, i);
    if (attrMatch) {
      pushToken(tokens, "prop", attrMatch[0]);
      i += attrMatch[0].length;
      continue;
    }
    pushToken(tokens, "plain", ch);
    i++;
  }

  return i;
}

function tokenizeTemplate(code) {
  const tokens = [];
  let i = 0;

  while (i < code.length) {
    if (code.startsWith("{{", i)) {
      i = scanGoTemplateAction(code, i, tokens);
      continue;
    }

    if (code.startsWith("<!--", i)) {
      const close = code.indexOf("-->", i + 4);
      const end = close === -1 ? code.length : close + 3;
      pushToken(tokens, "cmt", code.slice(i, end));
      i = end;
      continue;
    }

    if (code[i] === "<") {
      HTML_TAG_START_RE.lastIndex = i;
      if (HTML_TAG_START_RE.test(code)) {
        i = scanHtmlTag(code, i, tokens);
        continue;
      }
    }

    // Consume plain text until next {{ or <
    let next = i + 1;
    while (next < code.length && code[next] !== "{" && code[next] !== "<") {
      next++;
    }
    pushToken(tokens, "plain", code.slice(i, next));
    i = next;
  }

  return tokens;
}

/**
 * Detects language identifier from a virtual file path.
 * @param {string} filePath
 * @returns {"ts" | "json" | "template" | "plain"}
 */
export function detectLanguage(filePath) {
  if (typeof filePath !== "string" || !filePath) return "plain";
  const clean = filePath.split(/[?#]/, 1)[0].trim().toLowerCase();
  const lastSlash = clean.lastIndexOf("/");
  const baseName = lastSlash === -1 ? clean : clean.slice(lastSlash + 1);
  const dot = baseName.lastIndexOf(".");
  if (dot <= 0) return "plain";
  const ext = baseName.slice(dot);
  if (TS_EXTENSIONS.has(ext)) return "ts";
  if (JSON_EXTENSIONS.has(ext)) return "json";
  if (TEMPLATE_EXTENSIONS.has(ext)) return "template";
  return "plain";
}

/**
 * Tokenizes source text into `{ type, value }` segments preserving exact characters.
 * @param {string} code
 * @param {"ts" | "json" | "template" | "plain"} lang
 * @returns {Array<{ type: string, value: string }>}
 */
export function tokenize(code, lang) {
  if (typeof code !== "string" || code.length === 0) return [];
  if (code.length > MAX_HIGHLIGHT_CHARS || lang === "plain") {
    return [{ type: "plain", value: code }];
  }
  if (lang === "ts") return tokenizeTs(code);
  if (lang === "json") return tokenizeJson(code);
  if (lang === "template") return tokenizeTemplate(code);
  return [{ type: "plain", value: code }];
}

/**
 * Renders syntax-highlighted DOM nodes into `container` without innerHTML.
 * Only creates <span> elements (and text nodes when supported by `doc`) via textContent.
 * @param {HTMLElement} container
 * @param {string} code
 * @param {string} filePath
 * @param {Document} [doc]
 */
export function renderHighlightedCode(container, code, filePath, doc = document) {
  while (container.firstChild) {
    container.removeChild(container.firstChild);
  }
  const source = typeof code === "string" ? code : String(code ?? "");
  if (!source) return;

  const canCreateTextNode = typeof doc.createTextNode === "function";
  if (source.length > MAX_HIGHLIGHT_CHARS) {
    if (canCreateTextNode) {
      container.appendChild(doc.createTextNode(source));
    } else {
      const span = doc.createElement("span");
      span.textContent = source;
      container.appendChild(span);
    }
    return;
  }

  const lang = detectLanguage(filePath);
  const tokens = tokenize(source, lang);
  const useFragment = typeof doc.createDocumentFragment === "function";
  const target = useFragment ? doc.createDocumentFragment() : container;

  for (const token of tokens) {
    if (token.type === "plain") {
      if (canCreateTextNode) {
        target.appendChild(doc.createTextNode(token.value));
      } else {
        const span = doc.createElement("span");
        span.textContent = token.value;
        target.appendChild(span);
      }
      continue;
    }
    const span = doc.createElement("span");
    span.className = `pg-hl-${token.type}`;
    span.textContent = token.value;
    target.appendChild(span);
  }

  if (useFragment) {
    container.appendChild(target);
  }
}
