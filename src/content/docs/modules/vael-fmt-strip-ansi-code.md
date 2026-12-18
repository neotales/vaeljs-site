---
title: "vael:fmt/strip-ansi-code"
description: "Strip ANSI escape sequences from strings."
---

Strip ANSI escape sequences from strings.

Available in both `vjs` (`vaeljs`) and `vjs-lite` (`vaeljs-lite`) runtimes.
Removes CSI, OSC, and SGR escape sequences while preserving visible text
and whitespace.

<div class="vael-api-header-card">
  <div class="vael-api-header-row">
    <span class="vael-api-spec"><code>import ... from "vael:fmt/strip-ansi-code"</code></span>
    <div class="vael-api-pills"><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span> <span class="vael-pill vael-pill-v8">vjs (V8)</span> <span class="vael-pill vael-pill-lite">vjs-lite (QuickJS)</span></div>
  </div>
  <div class="vael-api-feature"><strong>Cargo feature:</strong> <code>vael-fmt</code> (enabled by default in <code>vaeljs-core</code> and <code>vaeljs-lite-core</code>)</div>

</div>

## Example

```ts
import { stripAnsiCode } from "vael:fmt/strip-ansi-code";

const colored = "\x1b[31mError\x1b[0m: Something failed";
console.log(stripAnsiCode(colored)); // "Error: Something failed"
```

<div class="vael-api-toc">
<div class="vael-api-toc-title">API Symbols</div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Functions (1)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#stripansicode"><div class="vael-api-toc-name"><code>stripAnsiCode</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Remove ANSI escape/control sequences and terminal control characters from <code>text</code>. Complete escape/control sequences, unterminated introdu...</div></a>
</div></div>
</div>

## Functions

### stripAnsiCode

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> stripAnsiCode(text: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span>;</code></pre>

Remove ANSI escape/control sequences and terminal control characters from
`text`. Complete escape/control sequences, unterminated introducers, bare
ESC, and bare C1 controls (`0x80..0x9F`) are removed. The text controls
TAB (`\x09`), LF (`\x0A`), CR (`\x0D`), BS (`\x08`), and DEL (`\x7F`) are
preserved; other C0 controls are removed.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>text</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Input string potentially containing ANSI escape sequences.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Plain string with ANSI escape sequences removed.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>text</code> is not a string.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { stripAnsiCode } from "vael:fmt/strip-ansi-code";

console.log(stripAnsiCode("\x1b[1m\x1b[32mOK\x1b[0m")); // "OK"
```
