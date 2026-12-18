---
title: "vael:strings"
description: "Unicode 16.0 case-folding string comparisons and code-point trimming."
---

Unicode 16.0 case-folding string comparisons and code-point trimming.

Available in both `vjs` (`vaeljs`) and `vjs-lite` (`vaeljs-lite`) runtimes.
Implements locale-independent Go `strings.EqualFold` semantics over UTF-16
strings and code-point-based trimming.

Fold-equivalence is wider than ASCII case-insensitivity: `ſ` (U+017F) folds
to `s`, `K` (U+212A Kelvin sign) folds to `k`, `Å` (U+212B) folds to `å`,
and `µ` (U+00B5) folds to `μ`. Do not use fold comparison for allow-lists,
identifiers, or authentication unless `{ asciiOnly: true }` is set. No
Unicode normalization is applied: `equalFold("é", "e\u0301")` is `false`;
normalize with `String.prototype.normalize("NFC")` first when canonically
equivalent input is expected.

Differences from `String.prototype`: `trim`, `trimStart`, and `trimEnd`
treat `chars` as a set of code points (not a prefix), e.g.
`trim("xyhelloyx", "xy") === "hello"` and `trim(text, "")` trims nothing;
`indexOfFold`/`lastIndexOfFold` reject non-integer `fromIndex` values with
`RangeError` instead of coercing; and a non-empty search never starts inside
a surrogate pair.

<div class="vael-api-header-card">
  <div class="vael-api-header-row">
    <span class="vael-api-spec"><code>import ... from "vael:strings"</code></span>
    <div class="vael-api-pills"><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span> <span class="vael-pill vael-pill-v8">vjs (V8)</span> <span class="vael-pill vael-pill-lite">vjs-lite (QuickJS)</span></div>
  </div>
  <div class="vael-api-feature"><strong>Cargo feature:</strong> <code>vael-strings</code> (enabled by default in <code>vaeljs-core</code> and <code>vaeljs-lite-core</code>)</div>

</div>

## Example

```ts
import { equalFold, indexOfFold, trim } from "vael:strings";

console.log(equalFold("GoLang", "golang")); // true
console.log(indexOfFold("Hello World", "WORLD")); // 6
console.log(trim("///path/to/file///", "/")); // "path/to/file"
```

<div class="vael-api-toc">
<div class="vael-api-toc-title">API Symbols</div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Functions (8)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#equalfold"><div class="vael-api-toc-name"><code>equalFold</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Compare <code>text</code> and <code>other</code> under locale-independent Unicode 16.0 simple case folding (Go <code>strings.EqualFold</code> semantics over UTF-16 code u...</div></a>
<a class="vael-api-toc-item" href="#startswithfold"><div class="vael-api-toc-name"><code>startsWithFold</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Return <code>true</code> if <code>text</code> starts with <code>prefix</code> under Unicode 16.0 simple case folding. No Unicode normalization is applied. Fold-equivalenc...</div></a>
<a class="vael-api-toc-item" href="#endswithfold"><div class="vael-api-toc-name"><code>endsWithFold</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Return <code>true</code> if <code>text</code> ends with <code>suffix</code> under Unicode 16.0 simple case folding. No Unicode normalization is applied. Fold-equivalence...</div></a>
<a class="vael-api-toc-item" href="#indexoffold"><div class="vael-api-toc-name"><code>indexOfFold</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Return the UTF-16 code-unit index of the first occurrence of <code>search</code> in <code>text</code> at or after <code>fromIndex</code> under Unicode 16.0 simple case fo...</div></a>
<a class="vael-api-toc-item" href="#lastindexoffold"><div class="vael-api-toc-name"><code>lastIndexOfFold</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Return the UTF-16 code-unit index of the last occurrence of <code>search</code> in <code>text</code> starting at or before <code>fromIndex</code> under Unicode 16.0 simpl...</div></a>
<a class="vael-api-toc-item" href="#trim"><div class="vael-api-toc-name"><code>trim</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Remove leading and trailing code points contained in <code>chars</code> (or standard ECMAScript <code>String.prototype.trim</code> whitespace when <code>chars</code> is o...</div></a>
<a class="vael-api-toc-item" href="#trimstart"><div class="vael-api-toc-name"><code>trimStart</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Remove leading code points contained in <code>chars</code> (or ECMAScript whitespace when <code>chars</code> is omitted).</div></a>
<a class="vael-api-toc-item" href="#trimend"><div class="vael-api-toc-name"><code>trimEnd</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Remove trailing code points contained in <code>chars</code> (or ECMAScript whitespace when <code>chars</code> is omitted).</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Interfaces (1)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#foldoptions"><div class="vael-api-toc-name"><code>FoldOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Options accepted by the fold comparison and prefix/suffix helpers.</div></a>
</div></div>
</div>

## Functions

### equalFold

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> equalFold(text: <span class="vael-tok-kw">string</span>, other: <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#foldoptions">FoldOptions</a>): <span class="vael-tok-kw">boolean</span>;</code></pre>

Compare `text` and `other` under locale-independent Unicode 16.0 simple
case folding (Go `strings.EqualFold` semantics over UTF-16 code units).

Lone surrogates fold to themselves and never match half of a surrogate pair.
Fold-equivalence includes confusable look-alikes (`ſ` matches `s`); pass
`{ asciiOnly: true }` for an ASCII-strict comparison. No Unicode
normalization is applied; normalize both strings first if canonically
equivalent input must match.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>text</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>First string to compare.</td></tr><tr><td><code>other</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Second string to compare.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#foldoptions">FoldOptions</a></code></td><td>Optional <code>{ asciiOnly?: boolean }</code> comparison settings.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code> — <code>true</code> if <code>text</code> and <code>other</code> are equal under Unicode simple case folding.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>text</code> or <code>other</code> is not a string, or <code>options</code> is not a plain object or <code>asciiOnly</code> is not a boolean.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { equalFold } from "vael:strings";

console.log(equalFold("Kelvin", "Kelvin")); // true
```

### startsWithFold

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> startsWithFold(text: <span class="vael-tok-kw">string</span>, prefix: <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#foldoptions">FoldOptions</a>): <span class="vael-tok-kw">boolean</span>;</code></pre>

Return `true` if `text` starts with `prefix` under Unicode 16.0 simple case
folding. No Unicode normalization is applied. Fold-equivalence includes
confusable look-alikes; pass `{ asciiOnly: true }` for an ASCII-strict
prefix check.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>text</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Input string.</td></tr><tr><td><code>prefix</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Prefix string to match.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#foldoptions">FoldOptions</a></code></td><td>Optional <code>{ asciiOnly?: boolean }</code> comparison settings.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code> — <code>true</code> if <code>text</code> starts with <code>prefix</code> under case folding.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>text</code> or <code>prefix</code> is not a string, or <code>options</code> is invalid.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { startsWithFold } from "vael:strings";

console.log(startsWithFold("Bearer token", "bearer ")); // true
```

### endsWithFold

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> endsWithFold(text: <span class="vael-tok-kw">string</span>, suffix: <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#foldoptions">FoldOptions</a>): <span class="vael-tok-kw">boolean</span>;</code></pre>

Return `true` if `text` ends with `suffix` under Unicode 16.0 simple case
folding. No Unicode normalization is applied. Fold-equivalence includes
confusable look-alikes; pass `{ asciiOnly: true }` for an ASCII-strict
suffix check.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>text</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Input string.</td></tr><tr><td><code>suffix</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Suffix string to match.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#foldoptions">FoldOptions</a></code></td><td>Optional <code>{ asciiOnly?: boolean }</code> comparison settings.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code> — <code>true</code> if <code>text</code> ends with <code>suffix</code> under case folding.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>text</code> or <code>suffix</code> is not a string, or <code>options</code> is invalid.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { endsWithFold } from "vael:strings";

console.log(endsWithFold("README.MD", ".md")); // true
```

### indexOfFold

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> indexOfFold(text: <span class="vael-tok-kw">string</span>, search: <span class="vael-tok-kw">string</span>, fromIndex?: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">number</span>;</code></pre>

Return the UTF-16 code-unit index of the first occurrence of `search` in
`text` at or after `fromIndex` under Unicode 16.0 simple case folding, or
`-1` if not found.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>text</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Input string to search.</td></tr><tr><td><code>search</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Substring to locate.</td></tr><tr><td><code>fromIndex</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Optional UTF-16 code-unit offset (clamped at <code>0</code> and <code>text.length</code>; <code>Infinity</code> / <code>-Infinity</code> clamp, <code>NaN</code> and fractions throw <code>RangeError</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code> — UTF-16 code-unit index of the first match, or <code>-1</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>text</code> or <code>search</code> is not a string, or <code>fromIndex</code> is defined and not a number.</li><li><code>RangeError</code> — when <code>fromIndex</code> is <code>NaN</code> or a non-integer finite number.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { indexOfFold } from "vael:strings";

console.log(indexOfFold("alpha BETA beta", "beta", 7)); // 11
```

### lastIndexOfFold

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> lastIndexOfFold(text: <span class="vael-tok-kw">string</span>, search: <span class="vael-tok-kw">string</span>, fromIndex?: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">number</span>;</code></pre>

Return the UTF-16 code-unit index of the last occurrence of `search` in
`text` starting at or before `fromIndex` under Unicode 16.0 simple case
folding, or `-1` if not found.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>text</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Input string to search.</td></tr><tr><td><code>search</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Substring to locate.</td></tr><tr><td><code>fromIndex</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Optional UTF-16 code-unit offset (defaults to <code>text.length</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code> — UTF-16 code-unit index of the last match, or <code>-1</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>text</code> or <code>search</code> is not a string, or <code>fromIndex</code> is defined and not a number.</li><li><code>RangeError</code> — when <code>fromIndex</code> is <code>NaN</code> or a non-integer finite number.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { lastIndexOfFold } from "vael:strings";

console.log(lastIndexOfFold("foo FOO foo", "FOO", 7)); // 4
```

### trim

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> trim(text: <span class="vael-tok-kw">string</span>, chars?: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span>;</code></pre>

Remove leading and trailing code points contained in `chars` (or standard
ECMAScript `String.prototype.trim` whitespace when `chars` is omitted).

Preserves lone surrogates in the retained interior.

`chars` is a cutset of code points, not a prefix or suffix:
`trim("xyhelloyx", "xy") === "hello"`, and `trim(text, "")` trims nothing.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>text</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Input string to trim.</td></tr><tr><td><code>chars</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Optional cutset string of code points to strip from both ends.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Trimmed string.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>text</code> is not a string, or <code>chars</code> is defined and not a string.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { trim } from "vael:strings";

console.log(trim("--hello--", "-")); // "hello"
console.log(trim("xyhelloyx", "xy")); // "hello"
```

### trimStart

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> trimStart(text: <span class="vael-tok-kw">string</span>, chars?: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span>;</code></pre>

Remove leading code points contained in `chars` (or ECMAScript whitespace
when `chars` is omitted).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>text</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Input string to trim.</td></tr><tr><td><code>chars</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Optional cutset string of code points to strip from the start.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — String with matching leading code points removed.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>text</code> is not a string, or <code>chars</code> is defined and not a string.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { trimStart } from "vael:strings";

console.log(trimStart("///usr/bin", "/")); // "usr/bin"
```

### trimEnd

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> trimEnd(text: <span class="vael-tok-kw">string</span>, chars?: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span>;</code></pre>

Remove trailing code points contained in `chars` (or ECMAScript whitespace
when `chars` is omitted).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>text</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Input string to trim.</td></tr><tr><td><code>chars</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Optional cutset string of code points to strip from the end.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — String with matching trailing code points removed.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>text</code> is not a string, or <code>chars</code> is defined and not a string.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { trimEnd } from "vael:strings";

console.log(trimEnd("hello!!!", "!")); // "hello"
```

## Interfaces

### FoldOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> FoldOptions {
  asciiOnly?: <span class="vael-tok-kw">boolean</span>;
}</code></pre>

Options accepted by the fold comparison and prefix/suffix helpers.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>asciiOnly</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Reject any non-ASCII code unit (<code>&gt;= 0x80</code>) before folding. Defaults to <code>false</code>. Enable for ASCII-strict allow-lists and identifiers.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr></tbody></table></div>
