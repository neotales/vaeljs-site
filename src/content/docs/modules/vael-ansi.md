---
title: "vael:ansi"
description: "Terminal ANSI escape sequences, SGR text styling, cursor and screen control, OSC 8 hyperlinks, synchronized output, and ANSI-aware text l..."
---

Terminal ANSI escape sequences, SGR text styling, cursor and screen control,
OSC 8 hyperlinks, synchronized output, and ANSI-aware text layout utilities.

Available in both `vjs` (`vaeljs`) and `vjs-lite` (`vaeljs-lite`) runtimes.
Style wrappers properly restore outer SGR attributes across nested calls,
control-sequence sanitizers strip embedded control characters from titles
and hyperlink URLs, and width/truncation/wrapping helpers measure Unicode
display columns accurately without counting ANSI escape sequences.

<div class="vael-api-header-card">
  <div class="vael-api-header-row">
    <span class="vael-api-spec"><code>import ... from "vael:ansi"</code></span>
    <div class="vael-api-pills"><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span> <span class="vael-pill vael-pill-v8">vjs (V8)</span> <span class="vael-pill vael-pill-lite">vjs-lite (QuickJS)</span></div>
  </div>
  <div class="vael-api-feature"><strong>Cargo feature:</strong> <code>vael-ansi</code> (enabled by default in <code>vaeljs-core</code> and <code>vaeljs-lite-core</code>)</div>

</div>

## Example

```ts
import { bold, green, hex, style, visibleWidth, wrap } from "vael:ansi";

console.log(bold(green("OK")) + " deployment complete");
console.log(hex("#ff8800", "Warning"));
console.log(style("Banner", { bold: true, fg: "brightWhite", bg: "blue" }));
console.log(visibleWidth(green("hello"))); // 5
console.log(wrap(green("hello world"), 6));
```

<div class="vael-api-toc">
<div class="vael-api-toc-title">API Symbols</div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Functions (96)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#bold"><div class="vael-api-toc-name"><code>bold</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Wrap <code>text</code> in bold SGR codes (<code>\x1b[1m...\x1b[22m</code>), restoring outer bold/dim state if nested.</div></a>
<a class="vael-api-toc-item" href="#dim"><div class="vael-api-toc-name"><code>dim</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Wrap <code>text</code> in dim/faint SGR codes (<code>\x1b[2m...\x1b[22m</code>).</div></a>
<a class="vael-api-toc-item" href="#italic"><div class="vael-api-toc-name"><code>italic</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Wrap <code>text</code> in italic SGR codes (<code>\x1b[3m...\x1b[23m</code>).</div></a>
<a class="vael-api-toc-item" href="#underline"><div class="vael-api-toc-name"><code>underline</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Wrap <code>text</code> in underline SGR codes (<code>\x1b[4m...\x1b[24m</code>).</div></a>
<a class="vael-api-toc-item" href="#blink"><div class="vael-api-toc-name"><code>blink</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Wrap <code>text</code> in blink SGR codes (<code>\x1b[5m...\x1b[25m</code>).</div></a>
<a class="vael-api-toc-item" href="#inverse"><div class="vael-api-toc-name"><code>inverse</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Wrap <code>text</code> in inverse/reverse-video SGR codes (<code>\x1b[7m...\x1b[27m</code>).</div></a>
<a class="vael-api-toc-item" href="#hidden"><div class="vael-api-toc-name"><code>hidden</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Wrap <code>text</code> in hidden/conceal SGR codes (<code>\x1b[8m...\x1b[28m</code>).</div></a>
<a class="vael-api-toc-item" href="#strikethrough"><div class="vael-api-toc-name"><code>strikethrough</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Wrap <code>text</code> in strikethrough SGR codes (<code>\x1b[9m...\x1b[29m</code>).</div></a>
<a class="vael-api-toc-item" href="#overline"><div class="vael-api-toc-name"><code>overline</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Wrap <code>text</code> in overline SGR codes (<code>\x1b[53m...\x1b[55m</code>).</div></a>
<a class="vael-api-toc-item" href="#reset"><div class="vael-api-toc-name"><code>reset</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Wrap <code>text</code> with full SGR reset (<code>\x1b[0m...\x1b[0m</code>).</div></a>
<a class="vael-api-toc-item" href="#black"><div class="vael-api-toc-name"><code>black</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Style <code>text</code> with black foreground color (SGR 30).</div></a>
<a class="vael-api-toc-item" href="#red"><div class="vael-api-toc-name"><code>red</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Style <code>text</code> with red foreground color (SGR 31).</div></a>
<a class="vael-api-toc-item" href="#green"><div class="vael-api-toc-name"><code>green</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Style <code>text</code> with green foreground color (SGR 32).</div></a>
<a class="vael-api-toc-item" href="#yellow"><div class="vael-api-toc-name"><code>yellow</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Style <code>text</code> with yellow foreground color (SGR 33).</div></a>
<a class="vael-api-toc-item" href="#blue"><div class="vael-api-toc-name"><code>blue</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Style <code>text</code> with blue foreground color (SGR 34).</div></a>
<a class="vael-api-toc-item" href="#magenta"><div class="vael-api-toc-name"><code>magenta</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Style <code>text</code> with magenta foreground color (SGR 35).</div></a>
<a class="vael-api-toc-item" href="#cyan"><div class="vael-api-toc-name"><code>cyan</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Style <code>text</code> with cyan foreground color (SGR 36).</div></a>
<a class="vael-api-toc-item" href="#white"><div class="vael-api-toc-name"><code>white</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Style <code>text</code> with white foreground color (SGR 37).</div></a>
<a class="vael-api-toc-item" href="#gray"><div class="vael-api-toc-name"><code>gray</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Style <code>text</code> with gray (bright black) foreground color (SGR 90).</div></a>
<a class="vael-api-toc-item" href="#brightblack"><div class="vael-api-toc-name"><code>brightBlack</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Style <code>text</code> with bright black foreground color (SGR 90).</div></a>
<a class="vael-api-toc-item" href="#brightred"><div class="vael-api-toc-name"><code>brightRed</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Style <code>text</code> with bright red foreground color (SGR 91).</div></a>
<a class="vael-api-toc-item" href="#brightgreen"><div class="vael-api-toc-name"><code>brightGreen</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Style <code>text</code> with bright green foreground color (SGR 92).</div></a>
<a class="vael-api-toc-item" href="#brightyellow"><div class="vael-api-toc-name"><code>brightYellow</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Style <code>text</code> with bright yellow foreground color (SGR 93).</div></a>
<a class="vael-api-toc-item" href="#brightblue"><div class="vael-api-toc-name"><code>brightBlue</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Style <code>text</code> with bright blue foreground color (SGR 94).</div></a>
<a class="vael-api-toc-item" href="#brightmagenta"><div class="vael-api-toc-name"><code>brightMagenta</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Style <code>text</code> with bright magenta foreground color (SGR 95).</div></a>
<a class="vael-api-toc-item" href="#brightcyan"><div class="vael-api-toc-name"><code>brightCyan</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Style <code>text</code> with bright cyan foreground color (SGR 96).</div></a>
<a class="vael-api-toc-item" href="#brightwhite"><div class="vael-api-toc-name"><code>brightWhite</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Style <code>text</code> with bright white foreground color (SGR 97).</div></a>
<a class="vael-api-toc-item" href="#bgblack"><div class="vael-api-toc-name"><code>bgBlack</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Style <code>text</code> with black background color (SGR 40).</div></a>
<a class="vael-api-toc-item" href="#bgred"><div class="vael-api-toc-name"><code>bgRed</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Style <code>text</code> with red background color (SGR 41).</div></a>
<a class="vael-api-toc-item" href="#bggreen"><div class="vael-api-toc-name"><code>bgGreen</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Style <code>text</code> with green background color (SGR 42).</div></a>
<a class="vael-api-toc-item" href="#bgyellow"><div class="vael-api-toc-name"><code>bgYellow</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Style <code>text</code> with yellow background color (SGR 43).</div></a>
<a class="vael-api-toc-item" href="#bgblue"><div class="vael-api-toc-name"><code>bgBlue</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Style <code>text</code> with blue background color (SGR 44).</div></a>
<a class="vael-api-toc-item" href="#bgmagenta"><div class="vael-api-toc-name"><code>bgMagenta</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Style <code>text</code> with magenta background color (SGR 45).</div></a>
<a class="vael-api-toc-item" href="#bgcyan"><div class="vael-api-toc-name"><code>bgCyan</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Style <code>text</code> with cyan background color (SGR 46).</div></a>
<a class="vael-api-toc-item" href="#bgwhite"><div class="vael-api-toc-name"><code>bgWhite</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Style <code>text</code> with white background color (SGR 47).</div></a>
<a class="vael-api-toc-item" href="#bgbrightblack"><div class="vael-api-toc-name"><code>bgBrightBlack</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Style <code>text</code> with bright black background color (SGR 100).</div></a>
<a class="vael-api-toc-item" href="#bgbrightred"><div class="vael-api-toc-name"><code>bgBrightRed</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Style <code>text</code> with bright red background color (SGR 101).</div></a>
<a class="vael-api-toc-item" href="#bgbrightgreen"><div class="vael-api-toc-name"><code>bgBrightGreen</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Style <code>text</code> with bright green background color (SGR 102).</div></a>
<a class="vael-api-toc-item" href="#bgbrightyellow"><div class="vael-api-toc-name"><code>bgBrightYellow</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Style <code>text</code> with bright yellow background color (SGR 103).</div></a>
<a class="vael-api-toc-item" href="#bgbrightblue"><div class="vael-api-toc-name"><code>bgBrightBlue</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Style <code>text</code> with bright blue background color (SGR 104).</div></a>
<a class="vael-api-toc-item" href="#bgbrightmagenta"><div class="vael-api-toc-name"><code>bgBrightMagenta</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Style <code>text</code> with bright magenta background color (SGR 105).</div></a>
<a class="vael-api-toc-item" href="#bgbrightcyan"><div class="vael-api-toc-name"><code>bgBrightCyan</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Style <code>text</code> with bright cyan background color (SGR 106).</div></a>
<a class="vael-api-toc-item" href="#bgbrightwhite"><div class="vael-api-toc-name"><code>bgBrightWhite</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Style <code>text</code> with bright white background color (SGR 107).</div></a>
<a class="vael-api-toc-item" href="#rgb256"><div class="vael-api-toc-name"><code>rgb256</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Style <code>text</code> with an ANSI 256-color palette foreground index (<code>0..=255</code>).</div></a>
<a class="vael-api-toc-item" href="#bgrgb256"><div class="vael-api-toc-name"><code>bgRgb256</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Style <code>text</code> with an ANSI 256-color palette background index (<code>0..=255</code>).</div></a>
<a class="vael-api-toc-item" href="#rgb24"><div class="vael-api-toc-name"><code>rgb24</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Style <code>text</code> with a 24-bit RGB truecolor foreground (<code>\x1b[38;2;r;g;bm</code>).</div></a>
<a class="vael-api-toc-item" href="#bgrgb24"><div class="vael-api-toc-name"><code>bgRgb24</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Style <code>text</code> with a 24-bit RGB truecolor background (<code>\x1b[48;2;r;g;bm</code>).</div></a>
<a class="vael-api-toc-item" href="#hex"><div class="vael-api-toc-name"><code>hex</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Style <code>text</code> with a 24-bit foreground color parsed from <code>#rgb</code> or <code>#rrggbb</code>.</div></a>
<a class="vael-api-toc-item" href="#bghex"><div class="vael-api-toc-name"><code>bgHex</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Style <code>text</code> with a 24-bit background color parsed from <code>#rgb</code> or <code>#rrggbb</code>.</div></a>
<a class="vael-api-toc-item" href="#fg"><div class="vael-api-toc-name"><code>fg</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Apply a foreground color specification to <code>text</code>. The color may be a named 16-color identifier, an ANSI 256-color index, an RGB triple, o...</div></a>
<a class="vael-api-toc-item" href="#bg"><div class="vael-api-toc-name"><code>bg</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Apply a background color specification to <code>text</code>.</div></a>
<a class="vael-api-toc-item" href="#rgb"><div class="vael-api-toc-name"><code>rgb</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Apply a 24-bit RGB foreground color from an options object to <code>text</code>.</div></a>
<a class="vael-api-toc-item" href="#style"><div class="vael-api-toc-name"><code>style</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Apply multiple SGR attributes and foreground/background colors to <code>text</code> in a single builder call.</div></a>
<a class="vael-api-toc-item" href="#cursorup"><div class="vael-api-toc-name"><code>cursorUp</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Move the cursor up by <code>n</code> rows (<code>\x1b[&lt;n&gt;A</code>).</div></a>
<a class="vael-api-toc-item" href="#cursordown"><div class="vael-api-toc-name"><code>cursorDown</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Move the cursor down by <code>n</code> rows (<code>\x1b[&lt;n&gt;B</code>).</div></a>
<a class="vael-api-toc-item" href="#cursorforward"><div class="vael-api-toc-name"><code>cursorForward</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Move the cursor forward (right) by <code>n</code> columns (<code>\x1b[&lt;n&gt;C</code>).</div></a>
<a class="vael-api-toc-item" href="#cursorback"><div class="vael-api-toc-name"><code>cursorBack</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Move the cursor back (left) by <code>n</code> columns (<code>\x1b[&lt;n&gt;D</code>).</div></a>
<a class="vael-api-toc-item" href="#cursornextline"><div class="vael-api-toc-name"><code>cursorNextLine</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Move the cursor down <code>n</code> lines to column 1 (<code>\x1b[&lt;n&gt;E</code>).</div></a>
<a class="vael-api-toc-item" href="#cursorprevline"><div class="vael-api-toc-name"><code>cursorPrevLine</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Move the cursor up <code>n</code> lines to column 1 (<code>\x1b[&lt;n&gt;F</code>).</div></a>
<a class="vael-api-toc-item" href="#cursorhorizontalabsolute"><div class="vael-api-toc-name"><code>cursorHorizontalAbsolute</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Move the cursor to 1-based column <code>col</code> on the current line (<code>\x1b[&lt;col&gt;G</code>).</div></a>
<a class="vael-api-toc-item" href="#cursorto"><div class="vael-api-toc-name"><code>cursorTo</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Position the cursor at 1-based column <code>col</code> and optional 1-based <code>row</code> (<code>\x1b[&lt;col&gt;G</code> or <code>\x1b[&lt;row&gt;;&lt;col&gt;H</code>).</div></a>
<a class="vael-api-toc-item" href="#cursormove"><div class="vael-api-toc-name"><code>cursorMove</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Move the cursor relative to its current position by <code>dx</code> columns and <code>dy</code> rows (<code>dy</code> defaults to <code>0</code>).</div></a>
<a class="vael-api-toc-item" href="#cursorhome"><div class="vael-api-toc-name"><code>cursorHome</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Move the cursor to the top-left home position (<code>\x1b[H</code>).</div></a>
<a class="vael-api-toc-item" href="#cursorsave"><div class="vael-api-toc-name"><code>cursorSave</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Save the current cursor position (<code>\x1b7</code> / DECSC or <code>\x1b[s</code>).</div></a>
<a class="vael-api-toc-item" href="#cursorrestore"><div class="vael-api-toc-name"><code>cursorRestore</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Restore the previously saved cursor position (<code>\x1b8</code> / DECRC or <code>\x1b[u</code>).</div></a>
<a class="vael-api-toc-item" href="#cursorhide"><div class="vael-api-toc-name"><code>cursorHide</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Hide the terminal cursor (<code>\x1b[?25l</code>).</div></a>
<a class="vael-api-toc-item" href="#cursorshow"><div class="vael-api-toc-name"><code>cursorShow</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Show the terminal cursor (<code>\x1b[?25h</code>).</div></a>
<a class="vael-api-toc-item" href="#cursorshape"><div class="vael-api-toc-name"><code>cursorShape</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Set the terminal cursor shape via DECSCUSR (<code>\x1b[&lt;shape&gt; q</code>).</div></a>
<a class="vael-api-toc-item" href="#erasescreen"><div class="vael-api-toc-name"><code>eraseScreen</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Erase the entire screen (<code>\x1b[2J</code>).</div></a>
<a class="vael-api-toc-item" href="#erasescreentoend"><div class="vael-api-toc-name"><code>eraseScreenToEnd</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Erase from the cursor to the end of the screen (<code>\x1b[0J</code> or <code>\x1b[J</code>).</div></a>
<a class="vael-api-toc-item" href="#erasescreentostart"><div class="vael-api-toc-name"><code>eraseScreenToStart</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Erase from the start of the screen to the cursor (<code>\x1b[1J</code>).</div></a>
<a class="vael-api-toc-item" href="#erasescrollback"><div class="vael-api-toc-name"><code>eraseScrollback</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Erase the terminal scrollback buffer (<code>\x1b[3J</code>).</div></a>
<a class="vael-api-toc-item" href="#clearscreen"><div class="vael-api-toc-name"><code>clearScreen</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Clear the screen and move the cursor home (<code>\x1b[2J\x1b[3J\x1b[H</code> or <code>\x1b[2J\x1b[H</code>).</div></a>
<a class="vael-api-toc-item" href="#eraseline"><div class="vael-api-toc-name"><code>eraseLine</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Erase the entire current line (<code>\x1b[2K</code>).</div></a>
<a class="vael-api-toc-item" href="#eraselinetoend"><div class="vael-api-toc-name"><code>eraseLineToEnd</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Erase from the cursor to the end of the current line (<code>\x1b[0K</code> or <code>\x1b[K</code>).</div></a>
<a class="vael-api-toc-item" href="#eraselinetostart"><div class="vael-api-toc-name"><code>eraseLineToStart</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Erase from the start of the current line to the cursor (<code>\x1b[1K</code>).</div></a>
<a class="vael-api-toc-item" href="#eraselines"><div class="vael-api-toc-name"><code>eraseLines</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Erase <code>n</code> lines starting from the current line upward and return the cursor to column 1.</div></a>
<a class="vael-api-toc-item" href="#scrollup"><div class="vael-api-toc-name"><code>scrollUp</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Scroll the viewport up by <code>n</code> lines (<code>\x1b[&lt;n&gt;S</code>).</div></a>
<a class="vael-api-toc-item" href="#scrolldown"><div class="vael-api-toc-name"><code>scrollDown</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Scroll the viewport down by <code>n</code> lines (<code>\x1b[&lt;n&gt;T</code>).</div></a>
<a class="vael-api-toc-item" href="#enteraltscreen"><div class="vael-api-toc-name"><code>enterAltScreen</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Switch to the terminal alternate screen buffer (<code>\x1b[?1049h</code>).</div></a>
<a class="vael-api-toc-item" href="#exitaltscreen"><div class="vael-api-toc-name"><code>exitAltScreen</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Return from the terminal alternate screen buffer (<code>\x1b[?1049l</code>).</div></a>
<a class="vael-api-toc-item" href="#enablelinewrap"><div class="vael-api-toc-name"><code>enableLineWrap</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Enable automatic terminal line wrapping (<code>\x1b[?7h</code>).</div></a>
<a class="vael-api-toc-item" href="#disablelinewrap"><div class="vael-api-toc-name"><code>disableLineWrap</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Disable automatic terminal line wrapping (<code>\x1b[?7l</code>).</div></a>
<a class="vael-api-toc-item" href="#settitle"><div class="vael-api-toc-name"><code>setTitle</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Build an OSC 0/2 terminal title sequence (<code>\x1b]0;&lt;title&gt;\x07</code> or ST), stripping control characters from <code>title</code> to prevent terminal inje...</div></a>
<a class="vael-api-toc-item" href="#hyperlink"><div class="vael-api-toc-name"><code>hyperlink</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Build an OSC 8 clickable terminal hyperlink sequence, stripping control, C1, bidi, and ANSI escape characters from <code>url</code>, optional <code>id</code>...</div></a>
<a class="vael-api-toc-item" href="#syncoutput"><div class="vael-api-toc-name"><code>syncOutput</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Wrap <code>content</code> in DEC 2026 synchronized output markers (<code>\x1b[?2026h&lt;content&gt;\x1b[?2026l</code>).</div></a>
<a class="vael-api-toc-item" href="#syncoutputstart"><div class="vael-api-toc-name"><code>syncOutputStart</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Begin a DEC 2026 synchronized output frame (<code>\x1b[?2026h</code>).</div></a>
<a class="vael-api-toc-item" href="#syncoutputend"><div class="vael-api-toc-name"><code>syncOutputEnd</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">End a DEC 2026 synchronized output frame (<code>\x1b[?2026l</code>).</div></a>
<a class="vael-api-toc-item" href="#beep"><div class="vael-api-toc-name"><code>beep</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Return the terminal audible/visual bell character (<code>&quot;\x07&quot;</code>).</div></a>
<a class="vael-api-toc-item" href="#stripansi"><div class="vael-api-toc-name"><code>stripAnsi</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Remove all ANSI CSI, OSC, DCS/SOS/PM/APC, SGR, and 8-bit C1 escape and control sequences from <code>text</code>. Unlike byte-preserving strippers, a...</div></a>
<a class="vael-api-toc-item" href="#visiblewidth"><div class="vael-api-toc-name"><code>visibleWidth</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Compute the visible terminal column width of <code>text</code>, ignoring ANSI escape sequences and measuring grapheme clusters: combining marks and...</div></a>
<a class="vael-api-toc-item" href="#truncate"><div class="vael-api-toc-name"><code>truncate</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Truncate <code>input</code> to fit within <code>maxWidth</code> visible columns while preserving ANSI escape sequences. <code>ellipsis</code> is appended inside any activ...</div></a>
<a class="vael-api-toc-item" href="#wrap"><div class="vael-api-toc-name"><code>wrap</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Word-wrap <code>input</code> to <code>maxWidth</code> visible columns while preserving active ANSI SGR styles and OSC 8 hyperlinks across line breaks (closing...</div></a>
<a class="vael-api-toc-item" href="#detectcolorlevel"><div class="vael-api-toc-name"><code>detectColorLevel</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Detect the terminal's supported ANSI color level (<code>0</code>..<code>3</code>) from runtime environment and TTY capabilities. The result is cached per realm...</div></a>
<a class="vael-api-toc-item" href="#iscolorenabled"><div class="vael-api-toc-name"><code>isColorEnabled</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Return <code>true</code> when ANSI color output is enabled in the current environment (<code>detectColorLevel() &gt; 0</code>).</div></a>
<a class="vael-api-toc-item" href="#setcolorlevel"><div class="vael-api-toc-name"><code>setColorLevel</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Override the detected color level for this realm, or pass <code>undefined</code> to clear the override and recompute from the environment on the nex...</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Interfaces (4)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#styleoptions"><div class="vael-api-toc-name"><code>StyleOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Combined SGR styling options accepted by <code>style</code>.</div></a>
<a class="vael-api-toc-item" href="#truncateoptions"><div class="vael-api-toc-name"><code>TruncateOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Options accepted by <code>truncate</code>.</div></a>
<a class="vael-api-toc-item" href="#hyperlinkoptions"><div class="vael-api-toc-name"><code>HyperlinkOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Options accepted by <code>hyperlink</code>.</div></a>
<a class="vael-api-toc-item" href="#wrapoptions"><div class="vael-api-toc-name"><code>WrapOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Options accepted by <code>wrap</code>.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Type Aliases (4)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#colorlevelvalue"><div class="vael-api-toc-name"><code>ColorLevelValue</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Supported terminal color capability levels returned by <code>detectColorLevel</code> and exposed on <code>ColorLevel</code>.</div></a>
<a class="vael-api-toc-item" href="#cursorshapevalue"><div class="vael-api-toc-name"><code>CursorShapeValue</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">DECSCUSR cursor shape values accepted by <code>cursorShape</code> and exposed on <code>CursorShape</code>.</div></a>
<a class="vael-api-toc-item" href="#ansicolorname"><div class="vael-api-toc-name"><code>AnsiColorName</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Named 16-color ANSI palette identifiers accepted by <code>StyleOptions.fg</code> and <code>StyleOptions.bg</code>.</div></a>
<a class="vael-api-toc-item" href="#ansicolorvalue"><div class="vael-api-toc-name"><code>AnsiColorValue</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Color specification accepted by <code>StyleOptions.fg</code> and <code>StyleOptions.bg</code>: a named 16-color identifier, an ANSI 256-color index (<code>0..=255</code>)...</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Constants (8)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#esc"><div class="vael-api-toc-name"><code>ESC</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">ASCII Escape character (<code>&quot;\x1b&quot;</code>).</div></a>
<a class="vael-api-toc-item" href="#csi"><div class="vael-api-toc-name"><code>CSI</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Control Sequence Introducer (<code>&quot;\x1b[&quot;</code>).</div></a>
<a class="vael-api-toc-item" href="#osc"><div class="vael-api-toc-name"><code>OSC</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Operating System Command introducer (<code>&quot;\x1b]&quot;</code>).</div></a>
<a class="vael-api-toc-item" href="#st"><div class="vael-api-toc-name"><code>ST</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">String Terminator (<code>&quot;\x1b\\&quot;</code>).</div></a>
<a class="vael-api-toc-item" href="#bel"><div class="vael-api-toc-name"><code>BEL</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">ASCII Bell character (<code>&quot;\x07&quot;</code>).</div></a>
<a class="vael-api-toc-item" href="#reset-1"><div class="vael-api-toc-name"><code>RESET</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">SGR full attribute reset sequence (<code>&quot;\x1b[0m&quot;</code>).</div></a>
<a class="vael-api-toc-item" href="#colorlevel"><div class="vael-api-toc-name"><code>ColorLevel</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Terminal color support levels returned by <code>detectColorLevel</code>.</div></a>
<a class="vael-api-toc-item" href="#cursorshape-1"><div class="vael-api-toc-name"><code>CursorShape</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">DECSCUSR terminal cursor shape constants accepted by <code>cursorShape</code>.</div></a>
</div></div>
</div>

## Functions

### bold

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> bold(text: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span>;</code></pre>

Wrap `text` in bold SGR codes (`\x1b[1m...\x1b[22m`), restoring outer
bold/dim state if nested.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>text</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Input string to style.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Styled string.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>text</code> is not a string.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { bold } from "vael:ansi";

console.log(bold("Important"));
```

### dim

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> dim(text: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span>;</code></pre>

Wrap `text` in dim/faint SGR codes (`\x1b[2m...\x1b[22m`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>text</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Input string to style.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Styled string.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>text</code> is not a string.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { dim } from "vael:ansi";

console.log(dim("secondary note"));
```

### italic

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> italic(text: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span>;</code></pre>

Wrap `text` in italic SGR codes (`\x1b[3m...\x1b[23m`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>text</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Input string to style.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Styled string.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>text</code> is not a string.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { italic } from "vael:ansi";

console.log(italic("emphasis"));
```

### underline

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> underline(text: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span>;</code></pre>

Wrap `text` in underline SGR codes (`\x1b[4m...\x1b[24m`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>text</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Input string to style.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Styled string.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>text</code> is not a string.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { underline } from "vael:ansi";

console.log(underline("Section Title"));
```

### blink

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> blink(text: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span>;</code></pre>

Wrap `text` in blink SGR codes (`\x1b[5m...\x1b[25m`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>text</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Input string to style.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Styled string.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>text</code> is not a string.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { blink } from "vael:ansi";

console.log(blink("ATTENTION"));
```

### inverse

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> inverse(text: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span>;</code></pre>

Wrap `text` in inverse/reverse-video SGR codes (`\x1b[7m...\x1b[27m`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>text</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Input string to style.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Styled string.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>text</code> is not a string.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { inverse } from "vael:ansi";

console.log(inverse(" SELECTED "));
```

### hidden

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> hidden(text: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span>;</code></pre>

Wrap `text` in hidden/conceal SGR codes (`\x1b[8m...\x1b[28m`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>text</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Input string to style.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Styled string.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>text</code> is not a string.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { hidden } from "vael:ansi";

console.log(hidden("secret"));
```

### strikethrough

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> strikethrough(text: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span>;</code></pre>

Wrap `text` in strikethrough SGR codes (`\x1b[9m...\x1b[29m`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>text</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Input string to style.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Styled string.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>text</code> is not a string.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { strikethrough } from "vael:ansi";

console.log(strikethrough("deprecated"));
```

### overline

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> overline(text: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span>;</code></pre>

Wrap `text` in overline SGR codes (`\x1b[53m...\x1b[55m`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>text</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Input string to style.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Styled string.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>text</code> is not a string.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { overline } from "vael:ansi";

console.log(overline("header"));
```

### reset

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> reset(text: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span>;</code></pre>

Wrap `text` with full SGR reset (`\x1b[0m...\x1b[0m`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>text</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Input string to wrap with reset sequences.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Reset-wrapped string.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>text</code> is not a string.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { reset } from "vael:ansi";

console.log(reset("plain text"));
```

### black

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> black(text: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span>;</code></pre>

Style `text` with black foreground color (SGR 30).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>text</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Input string to style.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Styled string.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>text</code> is not a string.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { black } from "vael:ansi";

console.log(black("ink"));
```

### red

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> red(text: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span>;</code></pre>

Style `text` with red foreground color (SGR 31).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>text</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Input string to style.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Styled string.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>text</code> is not a string.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { red } from "vael:ansi";

console.log(red("ERROR"));
```

### green

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> green(text: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span>;</code></pre>

Style `text` with green foreground color (SGR 32).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>text</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Input string to style.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Styled string.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>text</code> is not a string.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { green } from "vael:ansi";

console.log(green("PASS"));
```

### yellow

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> yellow(text: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span>;</code></pre>

Style `text` with yellow foreground color (SGR 33).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>text</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Input string to style.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Styled string.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>text</code> is not a string.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { yellow } from "vael:ansi";

console.log(yellow("WARN"));
```

### blue

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> blue(text: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span>;</code></pre>

Style `text` with blue foreground color (SGR 34).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>text</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Input string to style.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Styled string.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>text</code> is not a string.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { blue } from "vael:ansi";

console.log(blue("INFO"));
```

### magenta

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> magenta(text: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span>;</code></pre>

Style `text` with magenta foreground color (SGR 35).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>text</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Input string to style.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Styled string.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>text</code> is not a string.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { magenta } from "vael:ansi";

console.log(magenta("DEBUG"));
```

### cyan

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> cyan(text: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span>;</code></pre>

Style `text` with cyan foreground color (SGR 36).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>text</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Input string to style.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Styled string.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>text</code> is not a string.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { cyan } from "vael:ansi";

console.log(cyan("https://vaeljs.com"));
```

### white

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> white(text: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span>;</code></pre>

Style `text` with white foreground color (SGR 37).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>text</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Input string to style.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Styled string.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>text</code> is not a string.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { white } from "vael:ansi";

console.log(white("foreground"));
```

### gray

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> gray(text: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span>;</code></pre>

Style `text` with gray (bright black) foreground color (SGR 90).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>text</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Input string to style.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Styled string.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>text</code> is not a string.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { gray } from "vael:ansi";

console.log(gray("muted"));
```

### brightBlack

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> brightBlack(text: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span>;</code></pre>

Style `text` with bright black foreground color (SGR 90).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>text</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Input string to style.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Styled string.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>text</code> is not a string.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { brightBlack } from "vael:ansi";

console.log(brightBlack("comment"));
```

### brightRed

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> brightRed(text: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span>;</code></pre>

Style `text` with bright red foreground color (SGR 91).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>text</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Input string to style.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Styled string.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>text</code> is not a string.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { brightRed } from "vael:ansi";

console.log(brightRed("FAIL"));
```

### brightGreen

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> brightGreen(text: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span>;</code></pre>

Style `text` with bright green foreground color (SGR 92).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>text</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Input string to style.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Styled string.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>text</code> is not a string.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { brightGreen } from "vael:ansi";

console.log(brightGreen("OK"));
```

### brightYellow

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> brightYellow(text: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span>;</code></pre>

Style `text` with bright yellow foreground color (SGR 93).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>text</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Input string to style.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Styled string.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>text</code> is not a string.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { brightYellow } from "vael:ansi";

console.log(brightYellow("NOTICE"));
```

### brightBlue

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> brightBlue(text: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span>;</code></pre>

Style `text` with bright blue foreground color (SGR 94).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>text</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Input string to style.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Styled string.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>text</code> is not a string.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { brightBlue } from "vael:ansi";

console.log(brightBlue("link"));
```

### brightMagenta

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> brightMagenta(text: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span>;</code></pre>

Style `text` with bright magenta foreground color (SGR 95).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>text</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Input string to style.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Styled string.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>text</code> is not a string.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { brightMagenta } from "vael:ansi";

console.log(brightMagenta("tag"));
```

### brightCyan

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> brightCyan(text: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span>;</code></pre>

Style `text` with bright cyan foreground color (SGR 96).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>text</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Input string to style.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Styled string.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>text</code> is not a string.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { brightCyan } from "vael:ansi";

console.log(brightCyan("hint"));
```

### brightWhite

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> brightWhite(text: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span>;</code></pre>

Style `text` with bright white foreground color (SGR 97).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>text</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Input string to style.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Styled string.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>text</code> is not a string.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { brightWhite } from "vael:ansi";

console.log(brightWhite("heading"));
```

### bgBlack

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> bgBlack(text: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span>;</code></pre>

Style `text` with black background color (SGR 40).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>text</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Input string to style.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Styled string.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>text</code> is not a string.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { bgBlack, white } from "vael:ansi";

console.log(bgBlack(white("badge")));
```

### bgRed

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> bgRed(text: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span>;</code></pre>

Style `text` with red background color (SGR 41).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>text</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Input string to style.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Styled string.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>text</code> is not a string.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { bgRed, white } from "vael:ansi";

console.log(bgRed(white(" ERR ")));
```

### bgGreen

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> bgGreen(text: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span>;</code></pre>

Style `text` with green background color (SGR 42).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>text</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Input string to style.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Styled string.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>text</code> is not a string.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { bgGreen, black } from "vael:ansi";

console.log(bgGreen(black(" PASS ")));
```

### bgYellow

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> bgYellow(text: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span>;</code></pre>

Style `text` with yellow background color (SGR 43).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>text</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Input string to style.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Styled string.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>text</code> is not a string.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { bgYellow, black } from "vael:ansi";

console.log(bgYellow(black(" WARN ")));
```

### bgBlue

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> bgBlue(text: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span>;</code></pre>

Style `text` with blue background color (SGR 44).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>text</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Input string to style.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Styled string.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>text</code> is not a string.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { bgBlue, white } from "vael:ansi";

console.log(bgBlue(white(" INFO ")));
```

### bgMagenta

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> bgMagenta(text: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span>;</code></pre>

Style `text` with magenta background color (SGR 45).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>text</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Input string to style.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Styled string.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>text</code> is not a string.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { bgMagenta, white } from "vael:ansi";

console.log(bgMagenta(white(" TAG ")));
```

### bgCyan

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> bgCyan(text: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span>;</code></pre>

Style `text` with cyan background color (SGR 46).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>text</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Input string to style.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Styled string.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>text</code> is not a string.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { bgCyan, black } from "vael:ansi";

console.log(bgCyan(black(" NOTE ")));
```

### bgWhite

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> bgWhite(text: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span>;</code></pre>

Style `text` with white background color (SGR 47).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>text</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Input string to style.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Styled string.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>text</code> is not a string.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { bgWhite, black } from "vael:ansi";

console.log(bgWhite(black(" LABEL ")));
```

### bgBrightBlack

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> bgBrightBlack(text: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span>;</code></pre>

Style `text` with bright black background color (SGR 100).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>text</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Input string to style.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Styled string.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>text</code> is not a string.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { bgBrightBlack } from "vael:ansi";

console.log(bgBrightBlack(" chip "));
```

### bgBrightRed

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> bgBrightRed(text: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span>;</code></pre>

Style `text` with bright red background color (SGR 101).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>text</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Input string to style.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Styled string.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>text</code> is not a string.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { bgBrightRed, black } from "vael:ansi";

console.log(bgBrightRed(black(" ALERT ")));
```

### bgBrightGreen

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> bgBrightGreen(text: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span>;</code></pre>

Style `text` with bright green background color (SGR 102).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>text</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Input string to style.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Styled string.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>text</code> is not a string.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { bgBrightGreen, black } from "vael:ansi";

console.log(bgBrightGreen(black(" DONE ")));
```

### bgBrightYellow

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> bgBrightYellow(text: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span>;</code></pre>

Style `text` with bright yellow background color (SGR 103).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>text</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Input string to style.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Styled string.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>text</code> is not a string.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { bgBrightYellow, black } from "vael:ansi";

console.log(bgBrightYellow(black(" HIGHLIGHT ")));
```

### bgBrightBlue

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> bgBrightBlue(text: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span>;</code></pre>

Style `text` with bright blue background color (SGR 104).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>text</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Input string to style.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Styled string.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>text</code> is not a string.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { bgBrightBlue, black } from "vael:ansi";

console.log(bgBrightBlue(black(" STEP ")));
```

### bgBrightMagenta

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> bgBrightMagenta(text: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span>;</code></pre>

Style `text` with bright magenta background color (SGR 105).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>text</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Input string to style.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Styled string.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>text</code> is not a string.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { bgBrightMagenta, black } from "vael:ansi";

console.log(bgBrightMagenta(black(" META ")));
```

### bgBrightCyan

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> bgBrightCyan(text: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span>;</code></pre>

Style `text` with bright cyan background color (SGR 106).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>text</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Input string to style.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Styled string.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>text</code> is not a string.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { bgBrightCyan, black } from "vael:ansi";

console.log(bgBrightCyan(black(" TIP ")));
```

### bgBrightWhite

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> bgBrightWhite(text: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span>;</code></pre>

Style `text` with bright white background color (SGR 107).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>text</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Input string to style.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Styled string.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>text</code> is not a string.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { bgBrightWhite, black } from "vael:ansi";

console.log(bgBrightWhite(black(" INVERTED ")));
```

### rgb256

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> rgb256(code: <span class="vael-tok-kw">number</span>, text: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span>;</code></pre>

Style `text` with an ANSI 256-color palette foreground index (`0..=255`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>code</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Palette index integer in <code>0..=255</code>.</td></tr><tr><td><code>text</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Input string to style.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Styled string (<code>\x1b[38;5;&lt;code&gt;m...\x1b[39m</code>).</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>code</code> is not a number or <code>text</code> is not a string.</li><li><code>RangeError</code> — when <code>code</code> is not an integer in <code>0..=255</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { rgb256 } from "vael:ansi";

console.log(rgb256(208, "Orange"));
```

### bgRgb256

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> bgRgb256(code: <span class="vael-tok-kw">number</span>, text: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span>;</code></pre>

Style `text` with an ANSI 256-color palette background index (`0..=255`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>code</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Palette index integer in <code>0..=255</code>.</td></tr><tr><td><code>text</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Input string to style.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Styled string (<code>\x1b[48;5;&lt;code&gt;m...\x1b[49m</code>).</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>code</code> is not a number or <code>text</code> is not a string.</li><li><code>RangeError</code> — when <code>code</code> is not an integer in <code>0..=255</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { bgRgb256 } from "vael:ansi";

console.log(bgRgb256(24, "Status"));
```

### rgb24

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> rgb24(r: <span class="vael-tok-kw">number</span>, g: <span class="vael-tok-kw">number</span>, b: <span class="vael-tok-kw">number</span>, text: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span>;</code></pre>

Style `text` with a 24-bit RGB truecolor foreground (`\x1b[38;2;r;g;bm`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>r</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Red channel integer in <code>0..=255</code>.</td></tr><tr><td><code>g</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Green channel integer in <code>0..=255</code>.</td></tr><tr><td><code>b</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Blue channel integer in <code>0..=255</code>.</td></tr><tr><td><code>text</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Input string to style.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Styled string.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when any channel is not a number or <code>text</code> is not a string.</li><li><code>RangeError</code> — when any channel is not an integer in <code>0..=255</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { rgb24 } from "vael:ansi";

console.log(rgb24(255, 136, 0, "Truecolor"));
```

### bgRgb24

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> bgRgb24(r: <span class="vael-tok-kw">number</span>, g: <span class="vael-tok-kw">number</span>, b: <span class="vael-tok-kw">number</span>, text: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span>;</code></pre>

Style `text` with a 24-bit RGB truecolor background (`\x1b[48;2;r;g;bm`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>r</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Red channel integer in <code>0..=255</code>.</td></tr><tr><td><code>g</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Green channel integer in <code>0..=255</code>.</td></tr><tr><td><code>b</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Blue channel integer in <code>0..=255</code>.</td></tr><tr><td><code>text</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Input string to style.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Styled string.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when any channel is not a number or <code>text</code> is not a string.</li><li><code>RangeError</code> — when any channel is not an integer in <code>0..=255</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { bgRgb24 } from "vael:ansi";

console.log(bgRgb24(30, 60, 90, "Header"));
```

### hex

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> hex(color: <span class="vael-tok-kw">string</span>, text: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span>;</code></pre>

Style `text` with a 24-bit foreground color parsed from `#rgb` or `#rrggbb`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>color</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Hex color string (<code>&quot;#f0a&quot;</code> or <code>&quot;#112233&quot;</code>, leading <code>#</code> optional if supported or required <code>#rgb</code>/<code>#rrggbb</code>).</td></tr><tr><td><code>text</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Input string to style.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Styled string.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>color</code> or <code>text</code> is not a string.</li><li><code>RangeError</code> — when <code>color</code> is not a valid hex color.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { hex } from "vael:ansi";

console.log(hex("#ff8800", "Warm"));
```

### bgHex

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> bgHex(color: <span class="vael-tok-kw">string</span>, text: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span>;</code></pre>

Style `text` with a 24-bit background color parsed from `#rgb` or `#rrggbb`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>color</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Hex color string (<code>&quot;#f0a&quot;</code> or <code>&quot;#112233&quot;</code>).</td></tr><tr><td><code>text</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Input string to style.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Styled string.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>color</code> or <code>text</code> is not a string.</li><li><code>RangeError</code> — when <code>color</code> is not a valid hex color.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { bgHex } from "vael:ansi";

console.log(bgHex("#113355", "Panel"));
```

### fg

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> fg(color: <a class="vael-type-link" href="#ansicolorvalue">AnsiColorValue</a>, text: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span>;</code></pre>

Apply a foreground color specification to `text`. The color may be a named
16-color identifier, an ANSI 256-color index, an RGB triple, or a
`#rgb`/`#rrggbb` hex string.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>color</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#ansicolorvalue">AnsiColorValue</a></code></td><td>Foreground color specification.</td></tr><tr><td><code>text</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Text to style.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Styled text, restoring the outer foreground afterwards.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when the color or text has the wrong type.</li><li><code>RangeError</code> — when the color is invalid.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { fg } from "vael:ansi";

console.log(fg("red", "error"));
```

### bg

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> bg(color: <a class="vael-type-link" href="#ansicolorvalue">AnsiColorValue</a>, text: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span>;</code></pre>

Apply a background color specification to `text`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>color</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#ansicolorvalue">AnsiColorValue</a></code></td><td>Background color specification.</td></tr><tr><td><code>text</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Text to style.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Styled text, restoring the outer background afterwards.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when the color or text has the wrong type.</li><li><code>RangeError</code> — when the color is invalid.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { bg } from "vael:ansi";

console.log(bg("blue", "notice"));
```

### rgb

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> rgb(spec: { r: <span class="vael-tok-kw">number</span>; g: <span class="vael-tok-kw">number</span>; b: <span class="vael-tok-kw">number</span> }, text: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span>;</code></pre>

Apply a 24-bit RGB foreground color from an options object to `text`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>spec</code></td><td><code class="vael-type-inline">{ r: <span class="vael-tok-kw">number</span>; g: <span class="vael-tok-kw">number</span>; b: <span class="vael-tok-kw">number</span> }</code></td><td>RGB object with <code>r</code>, <code>g</code>, and <code>b</code> bytes (<code>0..=255</code>).</td></tr><tr><td><code>text</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Text to style.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Styled text, restoring the outer foreground afterwards.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>spec</code> is not an object or <code>text</code> is not a string.</li><li><code>RangeError</code> — when a channel is not a byte.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { rgb } from "vael:ansi";

console.log(rgb({ r: 255, g: 136, b: 0 }, "warn"));
```

### style

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> style(text: <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#styleoptions">StyleOptions</a>): <span class="vael-tok-kw">string</span>;</code></pre>

Apply multiple SGR attributes and foreground/background colors to `text`
in a single builder call.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>text</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Input string to style.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#styleoptions">StyleOptions</a></code></td><td>Optional SGR attribute flags and <code>fg</code>/<code>bg</code> colors.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Styled string (or <code>text</code> unchanged when <code>options</code> is <code>undefined</code>).</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>text</code> is not a string or <code>options</code> is provided and not an object.</li><li><code>RangeError</code> — when a color specification in <code>options</code> is invalid.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { style } from "vael:ansi";

console.log(style("Alert", { bold: true, underline: true, fg: "brightWhite", bg: "#aa0000" }));
```

### cursorUp

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> cursorUp(n?: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">string</span>;</code></pre>

Move the cursor up by `n` rows (`\x1b[<n>A`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>n</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Number of rows to move (defaults to <code>1</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — CSI cursor-up escape sequence.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>n</code> is defined and not a number.</li><li><code>RangeError</code> — when <code>n</code> is negative, <code>NaN</code>, infinite, or non-integer.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { cursorUp } from "vael:ansi";

console.log(cursorUp(2).length > 0);
```

### cursorDown

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> cursorDown(n?: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">string</span>;</code></pre>

Move the cursor down by `n` rows (`\x1b[<n>B`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>n</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Number of rows to move (defaults to <code>1</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — CSI cursor-down escape sequence.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>n</code> is defined and not a number.</li><li><code>RangeError</code> — when <code>n</code> is negative, <code>NaN</code>, infinite, or non-integer.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { cursorDown } from "vael:ansi";

console.log(JSON.stringify(cursorDown(3))); // "\\u001b[3B"
```

### cursorForward

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> cursorForward(n?: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">string</span>;</code></pre>

Move the cursor forward (right) by `n` columns (`\x1b[<n>C`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>n</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Number of columns to move (defaults to <code>1</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — CSI cursor-forward escape sequence.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>n</code> is defined and not a number.</li><li><code>RangeError</code> — when <code>n</code> is negative, <code>NaN</code>, infinite, or non-integer.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { cursorForward } from "vael:ansi";

console.log(JSON.stringify(cursorForward(4))); // "\\u001b[4C"
```

### cursorBack

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> cursorBack(n?: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">string</span>;</code></pre>

Move the cursor back (left) by `n` columns (`\x1b[<n>D`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>n</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Number of columns to move (defaults to <code>1</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — CSI cursor-back escape sequence.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>n</code> is defined and not a number.</li><li><code>RangeError</code> — when <code>n</code> is negative, <code>NaN</code>, infinite, or non-integer.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { cursorBack } from "vael:ansi";

console.log(JSON.stringify(cursorBack(2))); // "\\u001b[2D"
```

### cursorNextLine

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> cursorNextLine(n?: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">string</span>;</code></pre>

Move the cursor down `n` lines to column 1 (`\x1b[<n>E`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>n</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Number of lines to move (defaults to <code>1</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — CSI cursor-next-line escape sequence.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>n</code> is defined and not a number.</li><li><code>RangeError</code> — when <code>n</code> is negative, <code>NaN</code>, infinite, or non-integer.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { cursorNextLine } from "vael:ansi";

console.log(JSON.stringify(cursorNextLine(2))); // "\\u001b[2E"
```

### cursorPrevLine

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> cursorPrevLine(n?: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">string</span>;</code></pre>

Move the cursor up `n` lines to column 1 (`\x1b[<n>F`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>n</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Number of lines to move (defaults to <code>1</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — CSI cursor-previous-line escape sequence.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>n</code> is defined and not a number.</li><li><code>RangeError</code> — when <code>n</code> is negative, <code>NaN</code>, infinite, or non-integer.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { cursorPrevLine } from "vael:ansi";

console.log(JSON.stringify(cursorPrevLine(1))); // "\\u001b[1F"
```

### cursorHorizontalAbsolute

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> cursorHorizontalAbsolute(col?: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">string</span>;</code></pre>

Move the cursor to 1-based column `col` on the current line (`\x1b[<col>G`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>col</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>1-based column index (defaults to <code>1</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — CSI cursor-horizontal-absolute escape sequence.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>col</code> is defined and not a number.</li><li><code>RangeError</code> — when <code>col</code> is <code>&lt; 1</code>, <code>NaN</code>, infinite, or non-integer.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { cursorHorizontalAbsolute } from "vael:ansi";

console.log(JSON.stringify(cursorHorizontalAbsolute(10))); // "\\u001b[10G"
```

### cursorTo

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> cursorTo(col: <span class="vael-tok-kw">number</span>, row?: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">string</span>;</code></pre>

Position the cursor at 1-based column `col` and optional 1-based `row`
(`\x1b[<col>G` or `\x1b[<row>;<col>H`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>col</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>1-based column index.</td></tr><tr><td><code>row</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Optional 1-based row index.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — CSI cursor positioning escape sequence.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>col</code> or defined <code>row</code> is not a number.</li><li><code>RangeError</code> — when coordinates are <code>&lt; 1</code>, <code>NaN</code>, infinite, or non-integer.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { cursorTo } from "vael:ansi";

console.log(JSON.stringify(cursorTo(5, 2))); // "\\u001b[2;5H"
```

### cursorMove

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> cursorMove(dx: <span class="vael-tok-kw">number</span>, dy?: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">string</span>;</code></pre>

Move the cursor relative to its current position by `dx` columns and `dy`
rows (`dy` defaults to `0`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>dx</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Relative horizontal offset (positive right, negative left).</td></tr><tr><td><code>dy</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Optional relative vertical offset (positive down, negative up; defaults to <code>0</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Concatenated CSI cursor movement sequences (empty string if both are <code>0</code>).</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>dx</code> or defined <code>dy</code> is not a number.</li><li><code>RangeError</code> — when <code>dx</code> or <code>dy</code> is <code>NaN</code>, infinite, or non-integer.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { cursorMove } from "vael:ansi";

console.log(JSON.stringify(cursorMove(3, -1))); // "\\u001b[3C\\u001b[1A"
```

### cursorHome

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> cursorHome(): <span class="vael-tok-kw">string</span>;</code></pre>

Move the cursor to the top-left home position (`\x1b[H`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — CSI cursor-home escape sequence.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { cursorHome } from "vael:ansi";

console.log(JSON.stringify(cursorHome())); // "\\u001b[H"
```

### cursorSave

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> cursorSave(): <span class="vael-tok-kw">string</span>;</code></pre>

Save the current cursor position (`\x1b7` / DECSC or `\x1b[s`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Cursor-save escape sequence.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { cursorRestore, cursorSave, cursorTo } from "vael:ansi";

const seq = cursorSave() + cursorTo(1, 1) + "Header" + cursorRestore();
console.log(seq.length > 0);
```

### cursorRestore

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> cursorRestore(): <span class="vael-tok-kw">string</span>;</code></pre>

Restore the previously saved cursor position (`\x1b8` / DECRC or `\x1b[u`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Cursor-restore escape sequence.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { cursorRestore, cursorSave } from "vael:ansi";

const frame = cursorSave() + "status" + cursorRestore();
console.log(frame.includes("status"));
```

### cursorHide

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> cursorHide(): <span class="vael-tok-kw">string</span>;</code></pre>

Hide the terminal cursor (`\x1b[?25l`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — DEC private mode hide-cursor escape sequence.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { cursorHide, cursorShow } from "vael:ansi";

const spinnerFrame = cursorHide() + "Loading..." + cursorShow();
console.log(spinnerFrame.includes("Loading..."));
```

### cursorShow

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> cursorShow(): <span class="vael-tok-kw">string</span>;</code></pre>

Show the terminal cursor (`\x1b[?25h`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — DEC private mode show-cursor escape sequence.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { cursorShow } from "vael:ansi";

console.log(JSON.stringify(cursorShow())); // "\\u001b[?25h"
```

### cursorShape

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> cursorShape(shape?: <a class="vael-type-link" href="#cursorshapevalue">CursorShapeValue</a>): <span class="vael-tok-kw">string</span>;</code></pre>

Set the terminal cursor shape via DECSCUSR (`\x1b[<shape> q`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>shape</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#cursorshapevalue">CursorShapeValue</a></code></td><td>Cursor shape value (<code>0..=6</code>, defaults to <code>0</code> / <code>CursorShape.DEFAULT</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — DECSCUSR escape sequence.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>shape</code> is defined and not a number.</li><li><code>RangeError</code> — when <code>shape</code> is not an integer in <code>0..=6</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { CursorShape, cursorShape } from "vael:ansi";

console.log(JSON.stringify(cursorShape(CursorShape.BAR))); // "\\u001b[6 q"
```

### eraseScreen

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> eraseScreen(): <span class="vael-tok-kw">string</span>;</code></pre>

Erase the entire screen (`\x1b[2J`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — CSI erase-screen escape sequence.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { eraseScreen } from "vael:ansi";

console.log(JSON.stringify(eraseScreen())); // "\\u001b[2J"
```

### eraseScreenToEnd

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> eraseScreenToEnd(): <span class="vael-tok-kw">string</span>;</code></pre>

Erase from the cursor to the end of the screen (`\x1b[0J` or `\x1b[J`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — CSI erase-to-end-of-screen escape sequence.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { eraseScreenToEnd } from "vael:ansi";

console.log(eraseScreenToEnd().startsWith("\x1b["));
```

### eraseScreenToStart

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> eraseScreenToStart(): <span class="vael-tok-kw">string</span>;</code></pre>

Erase from the start of the screen to the cursor (`\x1b[1J`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — CSI erase-to-start-of-screen escape sequence.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { eraseScreenToStart } from "vael:ansi";

console.log(JSON.stringify(eraseScreenToStart())); // "\\u001b[1J"
```

### eraseScrollback

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> eraseScrollback(): <span class="vael-tok-kw">string</span>;</code></pre>

Erase the terminal scrollback buffer (`\x1b[3J`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — CSI erase-scrollback escape sequence.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { eraseScrollback } from "vael:ansi";

console.log(JSON.stringify(eraseScrollback())); // "\\u001b[3J"
```

### clearScreen

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> clearScreen(): <span class="vael-tok-kw">string</span>;</code></pre>

Clear the screen and move the cursor home (`\x1b[2J\x1b[3J\x1b[H` or `\x1b[2J\x1b[H`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Screen-clear escape sequence.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { clearScreen } from "vael:ansi";

console.log(clearScreen().endsWith("\x1b[H")); // true
```

### eraseLine

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> eraseLine(): <span class="vael-tok-kw">string</span>;</code></pre>

Erase the entire current line (`\x1b[2K`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — CSI erase-line escape sequence.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { eraseLine } from "vael:ansi";

console.log(JSON.stringify(eraseLine())); // "\\u001b[2K"
```

### eraseLineToEnd

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> eraseLineToEnd(): <span class="vael-tok-kw">string</span>;</code></pre>

Erase from the cursor to the end of the current line (`\x1b[0K` or `\x1b[K`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — CSI erase-to-end-of-line escape sequence.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { eraseLineToEnd } from "vael:ansi";

console.log(eraseLineToEnd().startsWith("\x1b["));
```

### eraseLineToStart

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> eraseLineToStart(): <span class="vael-tok-kw">string</span>;</code></pre>

Erase from the start of the current line to the cursor (`\x1b[1K`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — CSI erase-to-start-of-line escape sequence.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { eraseLineToStart } from "vael:ansi";

console.log(JSON.stringify(eraseLineToStart())); // "\\u001b[1K"
```

### eraseLines

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> eraseLines(n: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">string</span>;</code></pre>

Erase `n` lines starting from the current line upward and return the cursor
to column 1.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>n</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Number of lines to erase (non-negative integer).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Escape sequence erasing <code>n</code> lines.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>n</code> is not a number.</li><li><code>RangeError</code> — when <code>n</code> is negative, <code>NaN</code>, infinite, or non-integer.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { eraseLines } from "vael:ansi";

console.log(eraseLines(3).length > 0); // true
```

### scrollUp

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> scrollUp(n?: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">string</span>;</code></pre>

Scroll the viewport up by `n` lines (`\x1b[<n>S`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>n</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Number of lines to scroll (defaults to <code>1</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — CSI scroll-up escape sequence.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>n</code> is defined and not a number.</li><li><code>RangeError</code> — when <code>n</code> is negative, <code>NaN</code>, infinite, or non-integer.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { scrollUp } from "vael:ansi";

console.log(JSON.stringify(scrollUp(2))); // "\\u001b[2S"
```

### scrollDown

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> scrollDown(n?: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">string</span>;</code></pre>

Scroll the viewport down by `n` lines (`\x1b[<n>T`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>n</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Number of lines to scroll (defaults to <code>1</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — CSI scroll-down escape sequence.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>n</code> is defined and not a number.</li><li><code>RangeError</code> — when <code>n</code> is negative, <code>NaN</code>, infinite, or non-integer.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { scrollDown } from "vael:ansi";

console.log(JSON.stringify(scrollDown(2))); // "\\u001b[2T"
```

### enterAltScreen

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> enterAltScreen(): <span class="vael-tok-kw">string</span>;</code></pre>

Switch to the terminal alternate screen buffer (`\x1b[?1049h`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Alternate screen enter escape sequence.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { enterAltScreen, exitAltScreen } from "vael:ansi";

const session = enterAltScreen() + "TUI View" + exitAltScreen();
console.log(session.includes("TUI View"));
```

### exitAltScreen

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> exitAltScreen(): <span class="vael-tok-kw">string</span>;</code></pre>

Return from the terminal alternate screen buffer (`\x1b[?1049l`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Alternate screen exit escape sequence.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { exitAltScreen } from "vael:ansi";

console.log(JSON.stringify(exitAltScreen())); // "\\u001b[?1049l"
```

### enableLineWrap

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> enableLineWrap(): <span class="vael-tok-kw">string</span>;</code></pre>

Enable automatic terminal line wrapping (`\x1b[?7h`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — DEC private mode enable-line-wrap escape sequence.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { enableLineWrap } from "vael:ansi";

console.log(JSON.stringify(enableLineWrap())); // "\\u001b[?7h"
```

### disableLineWrap

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> disableLineWrap(): <span class="vael-tok-kw">string</span>;</code></pre>

Disable automatic terminal line wrapping (`\x1b[?7l`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — DEC private mode disable-line-wrap escape sequence.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { disableLineWrap } from "vael:ansi";

console.log(JSON.stringify(disableLineWrap())); // "\\u001b[?7l"
```

### setTitle

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> setTitle(title: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span>;</code></pre>

Build an OSC 0/2 terminal title sequence (`\x1b]0;<title>\x07` or ST),
stripping control characters from `title` to prevent terminal injection.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>title</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Desired terminal title string.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Sanitized OSC title escape sequence.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>title</code> is not a string.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { setTitle } from "vael:ansi";

console.log(setTitle("VaelJS Build").includes("VaelJS Build")); // true
```

### hyperlink

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> hyperlink(text: <span class="vael-tok-kw">string</span>, url: <span class="vael-tok-kw">string</span>, id?: <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#hyperlinkoptions">HyperlinkOptions</a>): <span class="vael-tok-kw">string</span>;</code></pre>

Build an OSC 8 clickable terminal hyperlink sequence, stripping control,
C1, bidi, and ANSI escape characters from `url`, optional `id`, and the
label `text` by default to prevent terminal injection. Pass
`{ rawLabel: true }` to emit a pre-sanitized/styled label verbatim.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>text</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Visible link label text (sanitized unless <code>rawLabel</code> is set).</td></tr><tr><td><code>url</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Target hyperlink URL.</td></tr><tr><td><code>id</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Optional OSC 8 <code>id</code> parameter grouping multi-span links.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#hyperlinkoptions">HyperlinkOptions</a></code></td><td>Optional label handling settings.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Sanitized OSC 8 hyperlink sequence wrapping the label.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>text</code>, <code>url</code>, defined <code>id</code>, or <code>options</code> is invalid.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { hyperlink } from "vael:ansi";

console.log(hyperlink("VaelJS", "https://vaeljs.com"));
```

### syncOutput

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> syncOutput(content: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span>;</code></pre>

Wrap `content` in DEC 2026 synchronized output markers
(`\x1b[?2026h<content>\x1b[?2026l`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>content</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Frame payload to bracket in synchronized output markers.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Bracketed output string.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>content</code> is not a string.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { syncOutput } from "vael:ansi";

console.log(syncOutput("Frame 1").includes("Frame 1")); // true
```

### syncOutputStart

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> syncOutputStart(): <span class="vael-tok-kw">string</span>;</code></pre>

Begin a DEC 2026 synchronized output frame (`\x1b[?2026h`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Synchronized output start escape sequence.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { syncOutputEnd, syncOutputStart } from "vael:ansi";

const frame = syncOutputStart() + "tick" + syncOutputEnd();
console.log(frame.includes("tick")); // true
```

### syncOutputEnd

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> syncOutputEnd(): <span class="vael-tok-kw">string</span>;</code></pre>

End a DEC 2026 synchronized output frame (`\x1b[?2026l`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Synchronized output end escape sequence.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { syncOutputEnd } from "vael:ansi";

console.log(JSON.stringify(syncOutputEnd())); // "\\u001b[?2026l"
```

### beep

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> beep(): <span class="vael-tok-kw">string</span>;</code></pre>

Return the terminal audible/visual bell character (`"\x07"`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — ASCII BEL sequence.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { beep } from "vael:ansi";

console.log(beep() === "\x07"); // true
```

### stripAnsi

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> stripAnsi(text: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span>;</code></pre>

Remove all ANSI CSI, OSC, DCS/SOS/PM/APC, SGR, and 8-bit C1 escape and
control sequences from `text`. Unlike byte-preserving strippers, an
unterminated escape introducer is dropped (its payload remains as literal
text). Complete escape/control sequences and bare ESC/C1 controls
(`0x80..0x9F`) are removed. The text controls TAB (`\x09`), LF (`\x0A`),
CR (`\x0D`), BS (`\x08`), and DEL (`\x7F`) are preserved; other C0
controls are removed so output is terminal-safe. `hyperlink` and
`setTitle` additionally sanitize every C0/DEL/C1 and bidi control from
their dynamic fields.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>text</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Input string potentially containing ANSI escape sequences.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Plain string without ANSI escape sequences.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>text</code> is not a string.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { red, stripAnsi } from "vael:ansi";

console.log(stripAnsi(red("Hello"))); // "Hello"
```

### visibleWidth

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> visibleWidth(text: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">number</span>;</code></pre>

Compute the visible terminal column width of `text`, ignoring ANSI escape
sequences and measuring grapheme clusters: combining marks and ZWJ/skin
tone/keycap/flag sequences count as one cluster, wide CJK/emoji count as
width `2`, and TAB counts as width `0` (pre-expand tabs if you need tab
stops).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>text</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Input string (may contain ANSI escape sequences).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code> — Non-negative display column width.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>text</code> is not a string.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { bold, visibleWidth } from "vael:ansi";

console.log(visibleWidth(bold("hi"))); // 2
```

### truncate

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> truncate(input: <span class="vael-tok-kw">string</span>, maxWidth: <span class="vael-tok-kw">number</span>, options?: <a class="vael-type-link" href="#truncateoptions">TruncateOptions</a>): <span class="vael-tok-kw">string</span>;</code></pre>

Truncate `input` to fit within `maxWidth` visible columns while preserving
ANSI escape sequences. `ellipsis` is appended inside any active SGR style
and active SGR/OSC 8 state is closed afterwards; if `maxWidth` is no wider
than `ellipsis`, the input is clipped to `maxWidth` columns without an
ellipsis instead of returning an empty string. TAB counts as width `0`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>input</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Input string (may contain ANSI escape sequences).</td></tr><tr><td><code>maxWidth</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Maximum visible column width (<code>&gt;= 0</code>).</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#truncateoptions">TruncateOptions</a></code></td><td>Optional truncation settings (<code>ellipsis</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Truncated string whose visible width is <code>&lt;= maxWidth</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>input</code> is not a string, <code>maxWidth</code> is not a number, or <code>options</code> is invalid.</li><li><code>RangeError</code> — when <code>maxWidth</code> is negative, <code>NaN</code>, infinite, or non-integer.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { green, truncate } from "vael:ansi";

console.log(truncate(green("hello world"), 8));
```

### wrap

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> wrap(input: <span class="vael-tok-kw">string</span>, maxWidth: <span class="vael-tok-kw">number</span>, options?: <a class="vael-type-link" href="#wrapoptions">WrapOptions</a>): <span class="vael-tok-kw">string</span>;</code></pre>

Word-wrap `input` to `maxWidth` visible columns while preserving active
ANSI SGR styles and OSC 8 hyperlinks across line breaks (closing before and
re-opening after each break). Words longer than `maxWidth` are split by
default (`hard: true`) on grapheme-cluster boundaries. TAB counts as width
`0`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>input</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Input string (may contain ANSI escape sequences).</td></tr><tr><td><code>maxWidth</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Maximum visible column width per line (<code>&gt;= 1</code>).</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#wrapoptions">WrapOptions</a></code></td><td>Optional wrapping settings (<code>hard</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Wrapped multi-line string.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>input</code> is not a string, <code>maxWidth</code> is not a number, or <code>options</code> is invalid.</li><li><code>RangeError</code> — when <code>maxWidth</code> is <code>&lt; 1</code>, <code>NaN</code>, infinite, or non-integer.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { cyan, wrap } from "vael:ansi";

console.log(wrap(cyan("alpha beta gamma"), 10));
```

### detectColorLevel

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> detectColorLevel(): <a class="vael-type-link" href="#colorlevelvalue">ColorLevelValue</a>;</code></pre>

Detect the terminal's supported ANSI color level (`0`..`3`) from runtime
environment and TTY capabilities. The result is cached per realm until
`setColorLevel` is called. `TERM=dumb` is case-insensitive; `CLICOLOR`,
`CLICOLOR_FORCE`, `ANSICON`, and `ConEmuANSI` are also honored.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#colorlevelvalue">ColorLevelValue</a></code> — Detected <code>ColorLevelValue</code> (<code>0</code>, <code>1</code>, <code>2</code>, or <code>3</code>).</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { ColorLevel, detectColorLevel } from "vael:ansi";

if (detectColorLevel() >= ColorLevel.TRUECOLOR) {
  console.log("24-bit RGB supported");
}
```

### isColorEnabled

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> isColorEnabled(): <span class="vael-tok-kw">boolean</span>;</code></pre>

Return `true` when ANSI color output is enabled in the current environment
(`detectColorLevel() > 0`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code> — Whether ANSI color output is enabled.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { green, isColorEnabled } from "vael:ansi";

const label = isColorEnabled() ? green("OK") : "OK";
console.log(label);
```

### setColorLevel

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> setColorLevel(level: <a class="vael-type-link" href="#colorlevelvalue">ColorLevelValue</a> | <span class="vael-tok-kw">undefined</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Override the detected color level for this realm, or pass `undefined` to
clear the override and recompute from the environment on the next call.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>level</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#colorlevelvalue">ColorLevelValue</a> | <span class="vael-tok-kw">undefined</span></code></td><td>Color level (<code>0</code>..<code>3</code>), or <code>undefined</code> to reset.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>level</code> is defined and not a number.</li><li><code>RangeError</code> — when <code>level</code> is not an integer between <code>0</code> and <code>3</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { ColorLevel, detectColorLevel, setColorLevel } from "vael:ansi";

setColorLevel(ColorLevel.BASIC);
console.log(detectColorLevel()); // 1
setColorLevel(undefined);
```

## Interfaces

### StyleOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> StyleOptions {
  bold?: <span class="vael-tok-kw">boolean</span>;
  dim?: <span class="vael-tok-kw">boolean</span>;
  italic?: <span class="vael-tok-kw">boolean</span>;
  underline?: <span class="vael-tok-kw">boolean</span>;
  blink?: <span class="vael-tok-kw">boolean</span>;
  inverse?: <span class="vael-tok-kw">boolean</span>;
  hidden?: <span class="vael-tok-kw">boolean</span>;
  strikethrough?: <span class="vael-tok-kw">boolean</span>;
  overline?: <span class="vael-tok-kw">boolean</span>;
  fg?: <a class="vael-type-link" href="#ansicolorvalue">AnsiColorValue</a>;
  bg?: <a class="vael-type-link" href="#ansicolorvalue">AnsiColorValue</a>;
}</code></pre>

Combined SGR styling options accepted by `style`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>bold</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Apply bold / increased intensity (SGR 1).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>dim</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Apply dim / faint intensity (SGR 2).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>italic</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Apply italic emphasis (SGR 3).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>underline</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Apply underline (SGR 4).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>blink</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Apply slow blink (SGR 5).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>inverse</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Swap foreground and background colors (SGR 7).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>hidden</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Conceal text (SGR 8).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>strikethrough</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Apply strikethrough (SGR 9).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>overline</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Apply overline (SGR 53).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>fg</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#ansicolorvalue">AnsiColorValue</a></code></td><td>Foreground color specification.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>bg</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#ansicolorvalue">AnsiColorValue</a></code></td><td>Background color specification.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

### TruncateOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> TruncateOptions {
  ellipsis?: <span class="vael-tok-kw">string</span>;
}</code></pre>

Options accepted by `truncate`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>ellipsis</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Trailing indicator appended when text exceeds <code>maxWidth</code>. Defaults to <code>&quot;…&quot;</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

### HyperlinkOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> HyperlinkOptions {
  rawLabel?: <span class="vael-tok-kw">boolean</span>;
}</code></pre>

Options accepted by `hyperlink`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>rawLabel</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Emit the label verbatim instead of stripping ANSI/control/format characters from it. Defaults to <code>false</code> (label sanitized).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

### WrapOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> WrapOptions {
  hard?: <span class="vael-tok-kw">boolean</span>;
}</code></pre>

Options accepted by `wrap`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>hard</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Break words longer than <code>maxWidth</code> mid-word instead of overflowing. Defaults to <code>true</code>; pass <code>false</code> to allow long words to exceed <code>maxWidth</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

## Type Aliases

### ColorLevelValue

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> ColorLevelValue = <span class="vael-tok-num">0</span> | <span class="vael-tok-num">1</span> | <span class="vael-tok-num">2</span> | <span class="vael-tok-num">3</span>;</code></pre>

Supported terminal color capability levels returned by `detectColorLevel`
and exposed on `ColorLevel`.

- `0` (`NONE`): no color support
- `1` (`BASIC`): 16-color ANSI SGR
- `2` (`ANSI256`): 256-color palette
- `3` (`TRUECOLOR`): 24-bit RGB truecolor

### CursorShapeValue

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> CursorShapeValue = <span class="vael-tok-num">0</span> | <span class="vael-tok-num">1</span> | <span class="vael-tok-num">2</span> | <span class="vael-tok-num">3</span> | <span class="vael-tok-num">4</span> | <span class="vael-tok-num">5</span> | <span class="vael-tok-num">6</span>;</code></pre>

DECSCUSR cursor shape values accepted by `cursorShape` and exposed on
`CursorShape`.

### AnsiColorName

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> AnsiColorName =
  | <span class="vael-tok-str">&quot;black&quot;</span>
  | <span class="vael-tok-str">&quot;red&quot;</span>
  | <span class="vael-tok-str">&quot;green&quot;</span>
  | <span class="vael-tok-str">&quot;yellow&quot;</span>
  | <span class="vael-tok-str">&quot;blue&quot;</span>
  | <span class="vael-tok-str">&quot;magenta&quot;</span>
  | <span class="vael-tok-str">&quot;cyan&quot;</span>
  | <span class="vael-tok-str">&quot;white&quot;</span>
  | <span class="vael-tok-str">&quot;gray&quot;</span>
  | <span class="vael-tok-str">&quot;brightBlack&quot;</span>
  | <span class="vael-tok-str">&quot;brightRed&quot;</span>
  | <span class="vael-tok-str">&quot;brightGreen&quot;</span>
  | <span class="vael-tok-str">&quot;brightYellow&quot;</span>
  | <span class="vael-tok-str">&quot;brightBlue&quot;</span>
  | <span class="vael-tok-str">&quot;brightMagenta&quot;</span>
  | <span class="vael-tok-str">&quot;brightCyan&quot;</span>
  | <span class="vael-tok-str">&quot;brightWhite&quot;</span>;</code></pre>

Named 16-color ANSI palette identifiers accepted by `StyleOptions.fg` and
`StyleOptions.bg`.

### AnsiColorValue

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> AnsiColorValue = <a class="vael-type-link" href="#ansicolorname">AnsiColorName</a> | <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">readonly</span> [<span class="vael-tok-kw">number</span>, <span class="vael-tok-kw">number</span>, <span class="vael-tok-kw">number</span>] | `#${<span class="vael-tok-kw">string</span>}`;</code></pre>

Color specification accepted by `StyleOptions.fg` and `StyleOptions.bg`:
a named 16-color identifier, an ANSI 256-color index (`0..=255`), an RGB
triple `[r, g, b]` (`0..=255`), or a `#rgb` / `#rrggbb` hex string.

## Constants

### ESC

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> ESC: <span class="vael-tok-str">&quot;\x1b&quot;</span>;</code></pre>

ASCII Escape character (`"\x1b"`).

### CSI

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> CSI: <span class="vael-tok-str">&quot;\x1b[&quot;</span>;</code></pre>

Control Sequence Introducer (`"\x1b["`).

### OSC

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> OSC: <span class="vael-tok-str">&quot;\x1b]&quot;</span>;</code></pre>

Operating System Command introducer (`"\x1b]"`).

### ST

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> ST: <span class="vael-tok-str">&quot;\x1b\\&quot;</span>;</code></pre>

String Terminator (`"\x1b\\"`).

### BEL

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> BEL: <span class="vael-tok-str">&quot;\x07&quot;</span>;</code></pre>

ASCII Bell character (`"\x07"`).

### RESET

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> RESET: <span class="vael-tok-str">&quot;\x1b[0m&quot;</span>;</code></pre>

SGR full attribute reset sequence (`"\x1b[0m"`).

### ColorLevel

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> ColorLevel: {
  <span class="vael-tok-kw">readonly</span> NONE: <span class="vael-tok-num">0</span>;
  <span class="vael-tok-kw">readonly</span> BASIC: <span class="vael-tok-num">1</span>;
  <span class="vael-tok-kw">readonly</span> ANSI256: <span class="vael-tok-num">2</span>;
  <span class="vael-tok-kw">readonly</span> TRUECOLOR: <span class="vael-tok-num">3</span>;
};</code></pre>

Terminal color support levels returned by `detectColorLevel`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>NONE</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-num">0</span></code></td><td>No color support (<code>0</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>BASIC</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-num">1</span></code></td><td>Basic 16-color ANSI support (<code>1</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>ANSI256</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-num">2</span></code></td><td>256-color palette support (<code>2</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>TRUECOLOR</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-num">3</span></code></td><td>24-bit RGB truecolor support (<code>3</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

### CursorShape

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> CursorShape: {
  <span class="vael-tok-kw">readonly</span> DEFAULT: <span class="vael-tok-num">0</span>;
  <span class="vael-tok-kw">readonly</span> BLOCK_BLINK: <span class="vael-tok-num">1</span>;
  <span class="vael-tok-kw">readonly</span> BLOCK: <span class="vael-tok-num">2</span>;
  <span class="vael-tok-kw">readonly</span> UNDERLINE_BLINK: <span class="vael-tok-num">3</span>;
  <span class="vael-tok-kw">readonly</span> UNDERLINE: <span class="vael-tok-num">4</span>;
  <span class="vael-tok-kw">readonly</span> BAR_BLINK: <span class="vael-tok-num">5</span>;
  <span class="vael-tok-kw">readonly</span> BAR: <span class="vael-tok-num">6</span>;
};</code></pre>

DECSCUSR terminal cursor shape constants accepted by `cursorShape`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>DEFAULT</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-num">0</span></code></td><td>Terminal default cursor (<code>0</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>BLOCK_BLINK</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-num">1</span></code></td><td>Blinking block cursor (<code>1</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>BLOCK</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-num">2</span></code></td><td>Steady block cursor (<code>2</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>UNDERLINE_BLINK</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-num">3</span></code></td><td>Blinking underline cursor (<code>3</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>UNDERLINE</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-num">4</span></code></td><td>Steady underline cursor (<code>4</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>BAR_BLINK</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-num">5</span></code></td><td>Blinking bar / I-beam cursor (<code>5</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>BAR</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-num">6</span></code></td><td>Steady bar / I-beam cursor (<code>6</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>
