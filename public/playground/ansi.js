/**
 * Safe ANSI SGR-to-DOM renderer.
 * Never uses innerHTML; every text segment is inserted via textContent on <span>.
 */

const SGR_REGEX = /\x1b\[([0-9;]*)m/g;

function clampByte(n) {
  if (!Number.isFinite(n)) return 0;
  return Math.max(0, Math.min(255, Math.trunc(n)));
}

function color256ToRgb(idx) {
  const n = clampByte(idx);
  const base16 = [
    [24, 24, 27],
    [220, 76, 76],
    [76, 195, 138],
    [224, 184, 92],
    [104, 136, 224],
    [182, 147, 247],
    [68, 178, 145],
    [218, 228, 222],
    [110, 128, 118],
    [244, 114, 114],
    [123, 224, 173],
    [243, 217, 145],
    [140, 168, 244],
    [206, 178, 252],
    [108, 212, 176],
    [244, 248, 245],
  ];
  if (n < 16) {
    return `rgb(${base16[n][0]}, ${base16[n][1]}, ${base16[n][2]})`;
  }
  if (n < 232) {
    const c = n - 16;
    const b = c % 6;
    const g = Math.floor(c / 6) % 6;
    const r = Math.floor(c / 36);
    const scale = (v) => (v === 0 ? 0 : 55 + v * 40);
    return `rgb(${scale(r)}, ${scale(g)}, ${scale(b)})`;
  }
  const gray = 8 + (n - 232) * 10;
  return `rgb(${gray}, ${gray}, ${gray})`;
}

function createInitialState() {
  return {
    bold: false,
    dim: false,
    italic: false,
    underline: false,
    strikethrough: false,
    fgClass: "",
    bgClass: "",
    fgInline: "",
    bgInline: "",
  };
}

function applySgrParams(state, rawParams) {
  const parts = rawParams === "" ? [0] : rawParams.split(";").map((s) => (s === "" ? 0 : Number.parseInt(s, 10)));
  for (let i = 0; i < parts.length; i++) {
    const code = Number.isNaN(parts[i]) ? 0 : parts[i];
    if (code === 0) {
      Object.assign(state, createInitialState());
    } else if (code === 1) {
      state.bold = true;
    } else if (code === 2) {
      state.dim = true;
    } else if (code === 3) {
      state.italic = true;
    } else if (code === 4) {
      state.underline = true;
    } else if (code === 9) {
      state.strikethrough = true;
    } else if (code === 22) {
      state.bold = false;
      state.dim = false;
    } else if (code === 23) {
      state.italic = false;
    } else if (code === 24) {
      state.underline = false;
    } else if (code === 29) {
      state.strikethrough = false;
    } else if ((code >= 30 && code <= 37) || (code >= 90 && code <= 97)) {
      state.fgClass = `ansi-fg-${code}`;
      state.fgInline = "";
    } else if (code === 39) {
      state.fgClass = "";
      state.fgInline = "";
    } else if ((code >= 40 && code <= 47) || (code >= 100 && code <= 107)) {
      state.bgClass = `ansi-bg-${code}`;
      state.bgInline = "";
    } else if (code === 49) {
      state.bgClass = "";
      state.bgInline = "";
    } else if (code === 38 || code === 48) {
      const isFg = code === 38;
      const mode = parts[i + 1];
      if (mode === 5 && i + 2 < parts.length) {
        const rgb = color256ToRgb(parts[i + 2]);
        if (isFg) {
          state.fgClass = "";
          state.fgInline = rgb;
        } else {
          state.bgClass = "";
          state.bgInline = rgb;
        }
        i += 2;
      } else if (mode === 2 && i + 4 < parts.length) {
        const rgb = `rgb(${clampByte(parts[i + 2])}, ${clampByte(parts[i + 3])}, ${clampByte(parts[i + 4])})`;
        if (isFg) {
          state.fgClass = "";
          state.fgInline = rgb;
        } else {
          state.bgClass = "";
          state.bgInline = rgb;
        }
        i += 4;
      }
    }
  }
}

function buildStyledSpan(doc, text, state) {
  const span = doc.createElement("span");
  span.textContent = text;

  const classes = [];
  if (state.bold) classes.push("ansi-bold");
  if (state.dim) classes.push("ansi-dim");
  if (state.italic) classes.push("ansi-italic");
  if (state.underline) classes.push("ansi-underline");
  if (state.strikethrough) classes.push("ansi-strike");
  if (state.fgClass) classes.push(state.fgClass);
  if (state.bgClass) classes.push(state.bgClass);
  if (classes.length > 0) {
    span.className = classes.join(" ");
  }

  if (state.fgInline) span.style.color = state.fgInline;
  if (state.bgInline) span.style.backgroundColor = state.bgInline;

  return span;
}

/**
 * Parses ANSI SGR codes in `text` and appends safe <span> nodes to `container`.
 * All text is assigned via `.textContent` — never `.innerHTML`.
 */
export function renderAnsiToDom(container, text, doc = document) {
  while (container.firstChild) {
    container.removeChild(container.firstChild);
  }
  if (!text) return;

  const state = createInitialState();
  SGR_REGEX.lastIndex = 0;
  let lastIndex = 0;
  let match;

  while ((match = SGR_REGEX.exec(text)) !== null) {
    if (match.index > lastIndex) {
      const chunk = text.slice(lastIndex, match.index);
      container.appendChild(buildStyledSpan(doc, chunk, state));
    }
    applySgrParams(state, match[1]);
    lastIndex = SGR_REGEX.lastIndex;
  }

  if (lastIndex < text.length) {
    container.appendChild(buildStyledSpan(doc, text.slice(lastIndex), state));
  }
}
