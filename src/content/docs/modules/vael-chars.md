---
title: "vael:chars"
description: "Unicode scalar character classification and single-code-point case conversion predicates."
---

Unicode scalar character classification and single-code-point case conversion predicates.

Available in both `vjs` (`vaeljs`) and `vjs-lite` (`vaeljs-lite`) runtimes.
All classification predicates are total and never throw.

Predicates take a numeric Unicode scalar value, not a string: string input
always returns `false`. Iterate strings with `for...of` / spread or
`codePointAt(i)` and pass the number; `charCodeAt(i)` gives a UTF-16 code
unit and misclassifies astral code points. For scanning or transforming text,
use `vael:slices` `CharSlice`; `vael:chars` is per-code-point and pays one
native call per character.

<div class="vael-api-header-card">
  <div class="vael-api-header-row">
    <span class="vael-api-spec"><code>import ... from "vael:chars"</code></span>
    <div class="vael-api-pills"><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span> <span class="vael-pill vael-pill-v8">vjs (V8)</span> <span class="vael-pill vael-pill-lite">vjs-lite (QuickJS)</span></div>
  </div>
  <div class="vael-api-feature"><strong>Cargo feature:</strong> <code>vael-chars</code> (enabled by default in <code>vaeljs-core</code> and <code>vaeljs-lite-core</code>)</div>

</div>

## Example

```ts
import { isDigit, isLetter, isSpace, toLower, toUpper } from "vael:chars";

console.log(isLetter("A".codePointAt(0))); // true
console.log(isDigit("7".codePointAt(0)));  // true
console.log(isSpace(" ".codePointAt(0)));  // true
console.log(String.fromCodePoint(toUpper(0x61), toLower(0x5a))); // "Az"
```

<div class="vael-api-toc">
<div class="vael-api-toc-title">API Symbols</div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Functions (15)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#ischar"><div class="vael-api-toc-name"><code>isChar</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Return <code>true</code> if <code>value</code> is a Unicode scalar value (integer in <code>0..=0x10FFFF</code> excluding UTF-16 surrogates <code>0xD800..=0xDFFF</code>).</div></a>
<a class="vael-api-toc-item" href="#isascii"><div class="vael-api-toc-name"><code>isAscii</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Return <code>true</code> if <code>value</code> is an ASCII scalar value (<code>0..=0x7F</code>). Total predicate.</div></a>
<a class="vael-api-toc-item" href="#islatin1"><div class="vael-api-toc-name"><code>isLatin1</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Return <code>true</code> if <code>value</code> is a Latin-1 scalar value (<code>0..=0xFF</code>). Total predicate.</div></a>
<a class="vael-api-toc-item" href="#iscontrol"><div class="vael-api-toc-name"><code>isControl</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Return <code>true</code> if <code>value</code> is a Unicode control character (category <code>Cc</code>). Total predicate.</div></a>
<a class="vael-api-toc-item" href="#isdigit"><div class="vael-api-toc-name"><code>isDigit</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Return <code>true</code> if <code>value</code> is a decimal digit (Unicode category <code>Nd</code>). Total predicate.</div></a>
<a class="vael-api-toc-item" href="#isletter"><div class="vael-api-toc-name"><code>isLetter</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Return <code>true</code> if <code>value</code> is a Unicode letter (category <code>L</code>: <code>Lu | Ll | Lt | Lm | Lo</code>). Total predicate.</div></a>
<a class="vael-api-toc-item" href="#isletterordigit"><div class="vael-api-toc-name"><code>isLetterOrDigit</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Return <code>true</code> if <code>value</code> is a Unicode letter (<code>L</code>) or decimal digit (<code>Nd</code>). Total predicate.</div></a>
<a class="vael-api-toc-item" href="#islower"><div class="vael-api-toc-name"><code>isLower</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Return <code>true</code> if <code>value</code> is a lowercase letter (Unicode category <code>Ll</code>). Total predicate.</div></a>
<a class="vael-api-toc-item" href="#isupper"><div class="vael-api-toc-name"><code>isUpper</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Return <code>true</code> if <code>value</code> is an uppercase letter (Unicode category <code>Lu</code>). Total predicate.</div></a>
<a class="vael-api-toc-item" href="#ispunc"><div class="vael-api-toc-name"><code>isPunc</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Return <code>true</code> if <code>value</code> is Unicode punctuation (category <code>P</code>). Total predicate.</div></a>
<a class="vael-api-toc-item" href="#ispunct"><div class="vael-api-toc-name"><code>isPunct</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Alias of <code>isPunc</code> with the Go/Rust <code>IsPunct</code> spelling.</div></a>
<a class="vael-api-toc-item" href="#isspace"><div class="vael-api-toc-name"><code>isSpace</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Return <code>true</code> if <code>value</code> is whitespace (<code>\t</code>, <code>\n</code>, <code>\v</code>, <code>\f</code>, <code>\r</code>, space, <code>U+0085</code>, or Unicode categories <code>Zs</code>, <code>Zl</code>, <code>Zp</code>).</div></a>
<a class="vael-api-toc-item" href="#issymbol"><div class="vael-api-toc-name"><code>isSymbol</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Return <code>true</code> if <code>value</code> is a Unicode symbol (category <code>S</code>, including emoji). Total predicate.</div></a>
<a class="vael-api-toc-item" href="#tolower"><div class="vael-api-toc-name"><code>toLower</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Map a Unicode scalar value to its Unicode 16.0 simple lowercase equivalent.</div></a>
<a class="vael-api-toc-item" href="#toupper"><div class="vael-api-toc-name"><code>toUpper</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Map a Unicode scalar value to its Unicode 16.0 simple uppercase equivalent.</div></a>
</div></div>
</div>

## Functions

### isChar

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> isChar(value: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">boolean</span>;</code></pre>

Return `true` if `value` is a Unicode scalar value (integer in `0..=0x10FFFF`
excluding UTF-16 surrogates `0xD800..=0xDFFF`).

Total predicate: non-numbers, `NaN`, infinities, fractions, and out-of-range
values return `false`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Candidate value to test.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code> — <code>true</code> when <code>value</code> is a valid Unicode scalar code point.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { isChar } from "vael:chars";

console.log(isChar(0x1f680)); // true
console.log(isChar(0xd800));  // false (surrogate)
```

### isAscii

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> isAscii(value: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">boolean</span>;</code></pre>

Return `true` if `value` is an ASCII scalar value (`0..=0x7F`). Total predicate.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Candidate value to test.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code> — <code>true</code> when <code>value</code> is an integer in <code>0..=0x7F</code>.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { isAscii } from "vael:chars";

console.log(isAscii(0x41)); // true
console.log(isAscii(0xe9)); // false
```

### isLatin1

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> isLatin1(value: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">boolean</span>;</code></pre>

Return `true` if `value` is a Latin-1 scalar value (`0..=0xFF`). Total predicate.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Candidate value to test.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code> — <code>true</code> when <code>value</code> is an integer in <code>0..=0xFF</code>.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { isLatin1 } from "vael:chars";

console.log(isLatin1(0xe9)); // true ("é")
console.log(isLatin1(0x100)); // false
```

### isControl

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> isControl(value: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">boolean</span>;</code></pre>

Return `true` if `value` is a Unicode control character (category `Cc`). Total predicate.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Candidate value to test.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code> — <code>true</code> when <code>value</code> is a Unicode control scalar.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { isControl } from "vael:chars";

console.log(isControl(0x0a)); // true ("\n")
console.log(isControl(0x20)); // false (" ")
```

### isDigit

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> isDigit(value: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">boolean</span>;</code></pre>

Return `true` if `value` is a decimal digit (Unicode category `Nd`). Total predicate.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Candidate value to test.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code> — <code>true</code> when <code>value</code> is a Unicode decimal digit scalar.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { isDigit } from "vael:chars";

console.log(isDigit("9".codePointAt(0))); // true
console.log(isDigit("a".codePointAt(0))); // false
```

### isLetter

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> isLetter(value: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">boolean</span>;</code></pre>

Return `true` if `value` is a Unicode letter (category `L`: `Lu | Ll | Lt | Lm | Lo`). Total predicate.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Candidate value to test.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code> — <code>true</code> when <code>value</code> is a Unicode letter scalar.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { isLetter } from "vael:chars";

console.log(isLetter("λ".codePointAt(0))); // true
console.log(isLetter("5".codePointAt(0))); // false
```

### isLetterOrDigit

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> isLetterOrDigit(value: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">boolean</span>;</code></pre>

Return `true` if `value` is a Unicode letter (`L`) or decimal digit (`Nd`). Total predicate.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Candidate value to test.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code> — <code>true</code> when <code>value</code> is a Unicode letter or decimal digit scalar.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { isLetterOrDigit } from "vael:chars";

console.log(isLetterOrDigit("7".codePointAt(0))); // true
console.log(isLetterOrDigit("-".codePointAt(0))); // false
```

### isLower

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> isLower(value: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">boolean</span>;</code></pre>

Return `true` if `value` is a lowercase letter (Unicode category `Ll`). Total predicate.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Candidate value to test.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code> — <code>true</code> when <code>value</code> is a Unicode lowercase letter scalar.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { isLower } from "vael:chars";

console.log(isLower("a".codePointAt(0))); // true
console.log(isLower("A".codePointAt(0))); // false
```

### isUpper

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> isUpper(value: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">boolean</span>;</code></pre>

Return `true` if `value` is an uppercase letter (Unicode category `Lu`). Total predicate.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Candidate value to test.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code> — <code>true</code> when <code>value</code> is a Unicode uppercase letter scalar.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { isUpper } from "vael:chars";

console.log(isUpper("A".codePointAt(0))); // true
console.log(isUpper("a".codePointAt(0))); // false
```

### isPunc

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> isPunc(value: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">boolean</span>;</code></pre>

Return `true` if `value` is Unicode punctuation (category `P`). Total predicate.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Candidate value to test.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code> — <code>true</code> when <code>value</code> is a Unicode punctuation scalar.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { isPunc } from "vael:chars";

console.log(isPunc("!".codePointAt(0))); // true
console.log(isPunc("a".codePointAt(0))); // false
```

### isPunct

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> isPunct(value: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">boolean</span>;</code></pre>

Alias of `isPunc` with the Go/Rust `IsPunct` spelling.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Candidate value to test.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code> — <code>true</code> when <code>value</code> is a Unicode punctuation scalar.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { isPunct } from "vael:chars";

console.log(isPunct("!".codePointAt(0))); // true
```

### isSpace

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> isSpace(value: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">boolean</span>;</code></pre>

Return `true` if `value` is whitespace (`\t`, `\n`, `\v`, `\f`, `\r`, space,
`U+0085`, or Unicode categories `Zs`, `Zl`, `Zp`).

Follows Go `unicode.IsSpace` semantics: `U+FEFF` and `U+200B` return `false`.
This is not ECMAScript `\s` or `String.prototype.trim`: it disagrees with
`String.prototype.trim` and `vael:strings.trim` on U+0085 (whitespace here,
not in `trim`) and U+FEFF (whitespace in `trim`, not here). See
`vael:strings`.
Total predicate.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Candidate value to test.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code> — <code>true</code> when <code>value</code> is a Unicode whitespace scalar.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { isSpace } from "vael:chars";

console.log(isSpace("\t".codePointAt(0))); // true
console.log(isSpace(0x200b)); // false
```

### isSymbol

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> isSymbol(value: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">boolean</span>;</code></pre>

Return `true` if `value` is a Unicode symbol (category `S`, including emoji). Total predicate.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Candidate value to test.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code> — <code>true</code> when <code>value</code> is a Unicode symbol scalar.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { isSymbol } from "vael:chars";

console.log(isSymbol("+".codePointAt(0))); // true
console.log(isSymbol("a".codePointAt(0))); // false
```

### toLower

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> toLower(value: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">number</span>;</code></pre>

Map a Unicode scalar value to its Unicode 16.0 simple lowercase equivalent.

A code point whose unconditional `SpecialCasing.txt` mapping expands to
more than one code point is returned unchanged. Because of that rule 28
code points with a one-code-point simple mapping are also returned unchanged,
including `U+0130` and the Greek polytonic letters `U+1F80..=U+1F87`,
`U+1F90..=U+1F97`, `U+1FA0..=U+1FA7`, `U+1FB3`, `U+1FC3`, and `U+1FF3`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Unicode scalar value (<code>0..=0x10FFFF</code>, excluding surrogates).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code> — Lowercase Unicode scalar code point.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>value</code> is not a number.</li><li><code>RangeError</code> — when <code>value</code> is not a Unicode scalar value.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { toLower } from "vael:chars";

console.log(String.fromCodePoint(toLower(0x41))); // "a"
```

### toUpper

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> toUpper(value: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">number</span>;</code></pre>

Map a Unicode scalar value to its Unicode 16.0 simple uppercase equivalent.

A code point whose unconditional `SpecialCasing.txt` mapping expands to
more than one code point, such as `U+00DF` (`ß`), is returned unchanged;
the same rule applies to 27 polytonic Greek code points with simple
uppercase mappings (see `toLower`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Unicode scalar value (<code>0..=0x10FFFF</code>, excluding surrogates).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code> — Uppercase Unicode scalar code point.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>value</code> is not a number.</li><li><code>RangeError</code> — when <code>value</code> is not a Unicode scalar value.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { toUpper } from "vael:chars";

console.log(String.fromCodePoint(toUpper(0x61))); // "A"
```
