---
title: "vael:slices"
description: "Mutable and read-only live views over arrays, typed arrays, and Unicode code-point slices."
---

Mutable and read-only live views over arrays, typed arrays, and Unicode code-point slices.

Available in both `vjs` (`vaeljs`) and `vjs-lite` (`vaeljs-lite`) runtimes.
Provides zero-copy `[start, end)` views over `Array` and typed arrays
(`Slice`, `ReadOnlySlice`) as well as Unicode code-point views over
`Uint32Array` (`CharSlice`, `ReadOnlyCharSlice`).

<div class="vael-api-header-card">
  <div class="vael-api-header-row">
    <span class="vael-api-spec"><code>import ... from "vael:slices"</code></span>
    <div class="vael-api-pills"><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span> <span class="vael-pill vael-pill-v8">vjs (V8)</span> <span class="vael-pill vael-pill-lite">vjs-lite (QuickJS)</span></div>
  </div>
  <div class="vael-api-feature"><strong>Cargo feature:</strong> <code>vael-slices</code> (enabled by default in <code>vaeljs-core</code> and <code>vaeljs-lite-core</code>; requires <code>vael-chars</code>)</div>

</div>

## Example

```ts
import { CharSlice, slice } from "vael:slices";

const nums = [10, 20, 30, 40];
const middle = slice(nums, 1, 3);
middle.set(0, 99);
console.log(nums); // [10, 99, 30, 40]

const chars = CharSlice.fromString("hello");
chars.slice(0, 1).toUpper();
console.log(chars.toString()); // "Hello"
```

<div class="vael-api-toc">
<div class="vael-api-toc-title">API Symbols</div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Functions (5)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#slice"><div class="vael-api-toc-name"><code>slice</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Create a mutable live <code>Slice</code> over <code>target[start..end)</code>.</div></a>
<a class="vael-api-toc-item" href="#readonlyslice"><div class="vael-api-toc-name"><code>readonlySlice</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Create a read-only live <code>ReadOnlySlice</code> over <code>target[start..end)</code>.</div></a>
<a class="vael-api-toc-item" href="#charslice"><div class="vael-api-toc-name"><code>charSlice</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Create a mutable <code>CharSlice</code> over <code>buffer[start..end)</code>.</div></a>
<a class="vael-api-toc-item" href="#readonlycharslice"><div class="vael-api-toc-name"><code>readonlyCharSlice</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Create a read-only <code>ReadOnlyCharSlice</code> over <code>buffer[start..end)</code>.</div></a>
<a class="vael-api-toc-item" href="#isslice"><div class="vael-api-toc-name"><code>isSlice</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Return <code>true</code> when <code>value</code> is any <code>Slice</code>, <code>ReadOnlySlice</code>, <code>CharSlice</code>, or <code>ReadOnlyCharSlice</code> view.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Classes (4)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#slice-1"><div class="vael-api-toc-name"><code>Slice</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Mutable live view over a fixed <code>[start, end)</code> range of an <code>Array</code> or genuine typed array.</div></a>
<a class="vael-api-toc-item" href="#readonlyslice-1"><div class="vael-api-toc-name"><code>ReadOnlySlice</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Read-only live view over a fixed <code>[start, end)</code> range of an <code>Array</code> or genuine typed array.</div></a>
<a class="vael-api-toc-item" href="#charslice-1"><div class="vael-api-toc-name"><code>CharSlice</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Mutable live view over Unicode code points in a caller-owned <code>Uint32Array</code>.</div></a>
<a class="vael-api-toc-item" href="#readonlycharslice-1"><div class="vael-api-toc-name"><code>ReadOnlyCharSlice</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Read-only live view over Unicode code points in a caller-owned <code>Uint32Array</code>.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Type Aliases (4)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#typedarray"><div class="vael-api-toc-name"><code>TypedArray</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Genuine typed array types accepted by <code>Slice</code> and <code>ReadOnlySlice</code> (excludes <code>DataView</code> and proxies of typed arrays).</div></a>
<a class="vael-api-toc-item" href="#slicetarget"><div class="vael-api-toc-name"><code>SliceTarget</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Valid live target for <code>Slice</code> and <code>ReadOnlySlice</code>.</div></a>
<a class="vael-api-toc-item" href="#sliceelement"><div class="vael-api-toc-name"><code>SliceElement</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Element type yielded by reading or iterating <code>Slice&lt;T&gt;</code> / <code>ReadOnlySlice&lt;T&gt;</code>.</div></a>
<a class="vael-api-toc-item" href="#slicecopy-1"><div class="vael-api-toc-name"><code>SliceCopy</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Snapshot type returned by <code>copy()</code>/<code>toArray()</code>: a new plain array for array/readonly-array targets, or a new intrinsic base typed array....</div></a>
</div></div>
</div>

## Functions

### slice

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> slice&lt;T <span class="vael-tok-kw">extends</span> <a class="vael-type-link" href="#slicetarget">SliceTarget</a>&gt;(target: T, start?: <span class="vael-tok-kw">number</span>, end?: <span class="vael-tok-kw">number</span>): <a class="vael-type-link" href="#slice-1">Slice</a>&lt;T&gt;;</code></pre>

Create a mutable live `Slice` over `target[start..end)`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>target</code></td><td><code class="vael-type-inline">T</code></td><td>Live <code>Array</code> or genuine typed array.</td></tr><tr><td><code>start</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Inclusive start index (default <code>0</code>).</td></tr><tr><td><code>end</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Exclusive end index (default <code>target.length</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#slice-1">Slice</a>&lt;T&gt;</code> — Mutable <code>Slice&lt;T&gt;</code> view.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>target</code> is invalid or a bound is not a number.</li><li><code>RangeError</code> — when bounds are invalid or out of range.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { slice } from "vael:slices";

const buf = new Uint8Array([1, 2, 3, 4]);
const head = slice(buf, 0, 2);
head.set(1, 20);
console.log(buf[1]); // 20
```

### readonlySlice

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> readonlySlice&lt;T <span class="vael-tok-kw">extends</span> <a class="vael-type-link" href="#slicetarget">SliceTarget</a>&gt;(
  target: T,
  start?: <span class="vael-tok-kw">number</span>,
  end?: <span class="vael-tok-kw">number</span>,
): <a class="vael-type-link" href="#readonlyslice-1">ReadOnlySlice</a>&lt;T&gt;;</code></pre>

Create a read-only live `ReadOnlySlice` over `target[start..end)`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>target</code></td><td><code class="vael-type-inline">T</code></td><td>Live <code>Array</code> or genuine typed array.</td></tr><tr><td><code>start</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Inclusive start index (default <code>0</code>).</td></tr><tr><td><code>end</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Exclusive end index (default <code>target.length</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#readonlyslice-1">ReadOnlySlice</a>&lt;T&gt;</code> — Read-only <code>ReadOnlySlice&lt;T&gt;</code> view.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>target</code> is invalid or a bound is not a number.</li><li><code>RangeError</code> — when bounds are invalid or out of range.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { readonlySlice } from "vael:slices";

const ro = readonlySlice([10, 20, 30, 40], 1, 3);
console.log(ro.at(0), ro.length); // 20 2
```

### charSlice

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> charSlice(buffer: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint32Array" target="_blank" rel="noopener">Uint32Array</a>, start?: <span class="vael-tok-kw">number</span>, end?: <span class="vael-tok-kw">number</span>): <a class="vael-type-link" href="#charslice-1">CharSlice</a>;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> charSlice(text: <span class="vael-tok-kw">string</span>, start?: <span class="vael-tok-kw">number</span>, end?: <span class="vael-tok-kw">number</span>): <a class="vael-type-link" href="#charslice-1">CharSlice</a>;</code></pre>

Create a mutable `CharSlice` over `buffer[start..end)`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>charSlice(buffer, start?, end?)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>buffer</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint32Array" target="_blank" rel="noopener">Uint32Array</a></code></td><td>Genuine <code>Uint32Array</code> of Unicode code points.</td></tr><tr><td><code>start</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Inclusive start code-point index (default <code>0</code>).</td></tr><tr><td><code>end</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Exclusive end code-point index (default <code>buffer.length</code>).</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#charslice-1">CharSlice</a></code> — Mutable <code>CharSlice</code> view.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>charSlice(text, start?, end?)</code></div><p>Create a mutable <code>CharSlice</code> by allocating a code-point buffer from <code>text</code>.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>text</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Source string.</td></tr><tr><td><code>start</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Inclusive start code-point index (default <code>0</code>).</td></tr><tr><td><code>end</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Exclusive end code-point index (default code-point length).</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#charslice-1">CharSlice</a></code> — Mutable <code>CharSlice</code> view over the new buffer.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>buffer</code> is invalid or a bound is not a number.<br><br>when <code>text</code> is not a string or a bound is not a number.</li><li><code>RangeError</code> — when bounds are invalid or out of range.</li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { charSlice } from "vael:slices";

const buf = new Uint32Array([0x61, 0x62, 0x63]);
charSlice(buf, 0, 2).toUpper();
console.log(charSlice(buf).toString()); // "ABc"
```

```ts
import { charSlice } from "vael:slices";

console.log(charSlice("abc").toString()); // "abc"
```

### readonlyCharSlice

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> readonlyCharSlice(
  buffer: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint32Array" target="_blank" rel="noopener">Uint32Array</a>,
  start?: <span class="vael-tok-kw">number</span>,
  end?: <span class="vael-tok-kw">number</span>,
): <a class="vael-type-link" href="#readonlycharslice-1">ReadOnlyCharSlice</a>;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> readonlyCharSlice(
  text: <span class="vael-tok-kw">string</span>,
  start?: <span class="vael-tok-kw">number</span>,
  end?: <span class="vael-tok-kw">number</span>,
): <a class="vael-type-link" href="#readonlycharslice-1">ReadOnlyCharSlice</a>;</code></pre>

Create a read-only `ReadOnlyCharSlice` over `buffer[start..end)`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>readonlyCharSlice(buffer, start?, end?)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>buffer</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint32Array" target="_blank" rel="noopener">Uint32Array</a></code></td><td>Genuine <code>Uint32Array</code> of Unicode code points.</td></tr><tr><td><code>start</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Inclusive start code-point index (default <code>0</code>).</td></tr><tr><td><code>end</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Exclusive end code-point index (default <code>buffer.length</code>).</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#readonlycharslice-1">ReadOnlyCharSlice</a></code> — Read-only <code>ReadOnlyCharSlice</code> view.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>readonlyCharSlice(text, start?, end?)</code></div><p>Create a read-only <code>ReadOnlyCharSlice</code> from a string.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>text</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Source string.</td></tr><tr><td><code>start</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Inclusive start code-point index (default <code>0</code>).</td></tr><tr><td><code>end</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Exclusive end code-point index (default code-point length).</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#readonlycharslice-1">ReadOnlyCharSlice</a></code> — Read-only character view over a newly allocated buffer.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>buffer</code> is invalid or a bound is not a number.<br><br>when <code>text</code> is not a string or a bound is not a number.</li><li><code>RangeError</code> — when bounds are invalid or out of range.</li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { readonlyCharSlice } from "vael:slices";

const buf = new Uint32Array([0x76, 0x61, 0x65, 0x6c]);
console.log(readonlyCharSlice(buf, 0, 2).toString()); // "va"
```

```ts
import { readonlyCharSlice } from "vael:slices";

console.log(readonlyCharSlice("abc").toString()); // "abc"
```

### isSlice

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> isSlice(value: <span class="vael-tok-kw">unknown</span>): <span class="vael-tok-kw">boolean</span>;</code></pre>

Return `true` when `value` is any `Slice`, `ReadOnlySlice`, `CharSlice`,
or `ReadOnlyCharSlice` view.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td>Value to test.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code> — Whether <code>value</code> is a slice view.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { isSlice, slice } from "vael:slices";

console.log(isSlice(slice([1, 2]))); // true
```

## Classes

### Slice

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> Slice&lt;T <span class="vael-tok-kw">extends</span> <a class="vael-type-link" href="#slicetarget">SliceTarget</a> = <a class="vael-type-link" href="#slicetarget">SliceTarget</a>&gt; {
  <span class="vael-tok-kw">constructor</span>(target: T, start?: <span class="vael-tok-kw">number</span>, end?: <span class="vael-tok-kw">number</span>);
  <span class="vael-tok-kw">readonly</span> length: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> isEmpty: <span class="vael-tok-kw">boolean</span>;
  at(index: <span class="vael-tok-kw">number</span>): <a class="vael-type-link" href="#sliceelement">SliceElement</a>&lt;T&gt;;
  set(index: <span class="vael-tok-kw">number</span>, value: <a class="vael-type-link" href="#sliceelement">SliceElement</a>&lt;T&gt;): <span class="vael-tok-kw">this</span>;
  slice(start?: <span class="vael-tok-kw">number</span>, end?: <span class="vael-tok-kw">number</span>): <a class="vael-type-link" href="#slice-1">Slice</a>&lt;T&gt;;
  copy(): <a class="vael-type-link" href="#slicecopy-1">SliceCopy</a>&lt;T&gt;;
  toArray(): <a class="vael-type-link" href="#slicecopy-1">SliceCopy</a>&lt;T&gt;;
  indexOf(value: <a class="vael-type-link" href="#sliceelement">SliceElement</a>&lt;T&gt;): <span class="vael-tok-kw">number</span>;
  includes(value: <a class="vael-type-link" href="#sliceelement">SliceElement</a>&lt;T&gt;): <span class="vael-tok-kw">boolean</span>;
  [Symbol.iterator](): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator" target="_blank" rel="noopener">IterableIterator</a>&lt;<a class="vael-type-link" href="#sliceelement">SliceElement</a>&lt;T&gt;&gt;;
}</code></pre>

Mutable live view over a fixed `[start, end)` range of an `Array` or genuine
typed array.

Construction, `slice`, `at`, `set`, `indexOf`, `includes`, and iteration do
not copy; `copy()`/`toArray()` are the explicit snapshot operations.

Differences from `Array`/`%TypedArray%`: there are no index properties
(`view[0]` is `undefined`; use `at(index)`); `length` is a getter, not an
own data property; negative indices and out-of-range bounds throw
`RangeError` instead of clamping or counting from the end; `set(index,
value)` writes one element and returns `this` (not `%TypedArray%.prototype.set`);
holes read as `undefined` and `indexOf` does not skip them; views keep
fixed index bounds across target `splice`/`unshift`/length changes.

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code><span class="vael-tok-kw">constructor</span>(target: T, start?: <span class="vael-tok-kw">number</span>, end?: <span class="vael-tok-kw">number</span>);</code></pre>

Construct a mutable live view over `target[start..end)`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>target</code></td><td><code class="vael-type-inline">T</code></td><td>Live <code>Array</code> or genuine typed array.</td></tr><tr><td><code>start</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Inclusive start index (integer <code>&gt;= 0</code>, default <code>0</code>).</td></tr><tr><td><code>end</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Exclusive end index (integer <code>&lt;= target.length</code>, default <code>target.length</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>target</code> is invalid or a bound is not a number.</li><li><code>RangeError</code> — when bounds are non-integer, negative, reversed, or out of range.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Slice } from "vael:slices";

const items = [10, 20, 30, 40];
const view = new Slice(items, 1, 3);
console.log(view.at(0), view.length); // 20 2
```

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>length</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Fixed number of elements in the view.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>isEmpty</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether <code>length === 0</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### Slice.at

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>at(index: <span class="vael-tok-kw">number</span>): <a class="vael-type-link" href="#sliceelement">SliceElement</a>&lt;T&gt;;</code></pre>

Read the element at view index `index`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>index</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Zero-based view element index, <code>0 &lt;= index &lt; length</code>.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#sliceelement">SliceElement</a>&lt;T&gt;</code> — Element at <code>index</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>index</code> is not a number.</li><li><code>RangeError</code> — when <code>index</code> is not an integer with <code>0 &lt;= index &lt; length</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { slice } from "vael:slices";

const view = slice([10, 20, 30], 1);
console.log(view.at(0)); // 20
```

#### Slice.set

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>set(index: <span class="vael-tok-kw">number</span>, value: <a class="vael-type-link" href="#sliceelement">SliceElement</a>&lt;T&gt;): <span class="vael-tok-kw">this</span>;</code></pre>

Write `value` through to the underlying target at view index `index`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>index</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Zero-based view element index, <code>0 &lt;= index &lt; length</code>.</td></tr><tr><td><code>value</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#sliceelement">SliceElement</a>&lt;T&gt;</code></td><td>New element value to write to the underlying target.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code> — <code>this</code> for chaining.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>index</code> is not a number or target rejects write.</li><li><code>RangeError</code> — when <code>index</code> is not an integer with <code>0 &lt;= index &lt; length</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { slice } from "vael:slices";

const arr = [1, 2, 3];
slice(arr, 1, 3).set(0, 99);
console.log(arr); // [1, 99, 3]
```

#### Slice.slice

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>slice(start?: <span class="vael-tok-kw">number</span>, end?: <span class="vael-tok-kw">number</span>): <a class="vael-type-link" href="#slice-1">Slice</a>&lt;T&gt;;</code></pre>

Return a nested mutable view over `[start, end)` relative to this view.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>start</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Inclusive start index relative to this view (default <code>0</code>).</td></tr><tr><td><code>end</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Exclusive end index relative to this view (default <code>this.length</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#slice-1">Slice</a>&lt;T&gt;</code> — Nested mutable <code>Slice&lt;T&gt;</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when a bound is not a number.</li><li><code>RangeError</code> — when bounds are invalid or out of range.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { slice } from "vael:slices";

const view = slice([10, 20, 30, 40], 1, 4);
const sub = view.slice(1, 2);
console.log(sub.at(0)); // 30
```

#### Slice.copy

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>copy(): <a class="vael-type-link" href="#slicecopy-1">SliceCopy</a>&lt;T&gt;;</code></pre>

Copy the current view range into a new `Array` or typed array of the same kind.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#slicecopy-1">SliceCopy</a>&lt;T&gt;</code> — Fresh snapshot copy of this slice's elements. Bulk snapshot and scan operations on an <code>Array</code> view refuse spans longer than <code>1 &lt;&lt; 24</code> elements with a <code>RangeError</code>; view creation and <code>at</code> stay O(1). A typed-array target detached or shrunk below the fixed range also throws <code>RangeError</code>.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { slice } from "vael:slices";

const snapshot = slice(new Uint8Array([1, 2, 3, 4]), 1, 3).copy();
console.log(snapshot); // Uint8Array(2) [ 2, 3 ]
```

#### Slice.toArray

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>toArray(): <a class="vael-type-link" href="#slicecopy-1">SliceCopy</a>&lt;T&gt;;</code></pre>

Alias of `copy()` matching the character-view snapshot method.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#slicecopy-1">SliceCopy</a>&lt;T&gt;</code> — New snapshot array or intrinsic typed array.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>RangeError</code> — when the target no longer covers the fixed range, or when an Array view exceeds the bounded bulk span.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { slice } from "vael:slices";

const view = slice([1, 2, 3]);
console.log(view.toArray()); // [1, 2, 3]
```

#### Slice.indexOf

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>indexOf(value: <a class="vael-type-link" href="#sliceelement">SliceElement</a>&lt;T&gt;): <span class="vael-tok-kw">number</span>;</code></pre>

Return the first view index strictly equal (`===`) to `value`, or `-1`.
Array views longer than `1 << 24` elements throw `RangeError`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#sliceelement">SliceElement</a>&lt;T&gt;</code></td><td>Element value to search for.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code> — First matching index in <code>0 &lt;= index &lt; length</code>, or <code>-1</code>.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { slice } from "vael:slices";

const view = slice(["a", "b", "c", "b"], 1);
console.log(view.indexOf("b")); // 0
```

#### Slice.includes

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>includes(value: <a class="vael-type-link" href="#sliceelement">SliceElement</a>&lt;T&gt;): <span class="vael-tok-kw">boolean</span>;</code></pre>

Return `true` if any view element matches `value` under SameValueZero (`NaN` matches).
Array views longer than `1 << 24` elements throw `RangeError`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#sliceelement">SliceElement</a>&lt;T&gt;</code></td><td>Element value to search for.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code> — <code>true</code> if present in this view.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { slice } from "vael:slices";

const view = slice([1, Number.NaN, 3], 0, 2);
console.log(view.includes(Number.NaN)); // true
```

#### Slice.[Symbol.iterator]

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>[Symbol.iterator](): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator" target="_blank" rel="noopener">IterableIterator</a>&lt;<a class="vael-type-link" href="#sliceelement">SliceElement</a>&lt;T&gt;&gt;;</code></pre>

Iterate current elements in view order.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator" target="_blank" rel="noopener">IterableIterator</a>&lt;<a class="vael-type-link" href="#sliceelement">SliceElement</a>&lt;T&gt;&gt;</code> — Iterator over elements in view order.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { slice } from "vael:slices";

for (const n of slice([10, 20, 30, 40], 1, 3)) {
  console.log(n);
}
```

### ReadOnlySlice

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> ReadOnlySlice&lt;T <span class="vael-tok-kw">extends</span> <a class="vael-type-link" href="#slicetarget">SliceTarget</a> = <a class="vael-type-link" href="#slicetarget">SliceTarget</a>&gt; {
  <span class="vael-tok-kw">constructor</span>(target: T, start?: <span class="vael-tok-kw">number</span>, end?: <span class="vael-tok-kw">number</span>);
  <span class="vael-tok-kw">readonly</span> length: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> isEmpty: <span class="vael-tok-kw">boolean</span>;
  at(index: <span class="vael-tok-kw">number</span>): <a class="vael-type-link" href="#sliceelement">SliceElement</a>&lt;T&gt;;
  slice(start?: <span class="vael-tok-kw">number</span>, end?: <span class="vael-tok-kw">number</span>): <a class="vael-type-link" href="#readonlyslice-1">ReadOnlySlice</a>&lt;T&gt;;
  copy(): <a class="vael-type-link" href="#slicecopy-1">SliceCopy</a>&lt;T&gt;;
  toArray(): <a class="vael-type-link" href="#slicecopy-1">SliceCopy</a>&lt;T&gt;;
  indexOf(value: <a class="vael-type-link" href="#sliceelement">SliceElement</a>&lt;T&gt;): <span class="vael-tok-kw">number</span>;
  includes(value: <a class="vael-type-link" href="#sliceelement">SliceElement</a>&lt;T&gt;): <span class="vael-tok-kw">boolean</span>;
  [Symbol.iterator](): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator" target="_blank" rel="noopener">IterableIterator</a>&lt;<a class="vael-type-link" href="#sliceelement">SliceElement</a>&lt;T&gt;&gt;;
}</code></pre>

Read-only live view over a fixed `[start, end)` range of an `Array` or
genuine typed array.

Reads observe writes made through the target or another view.

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code><span class="vael-tok-kw">constructor</span>(target: T, start?: <span class="vael-tok-kw">number</span>, end?: <span class="vael-tok-kw">number</span>);</code></pre>

Construct a read-only live view over `target[start..end)`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>target</code></td><td><code class="vael-type-inline">T</code></td><td>Live <code>Array</code> or genuine typed array.</td></tr><tr><td><code>start</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Inclusive start index (integer <code>&gt;= 0</code>, default <code>0</code>).</td></tr><tr><td><code>end</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Exclusive end index (integer <code>&lt;= target.length</code>, default <code>target.length</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>target</code> is invalid or a bound is not a number.</li><li><code>RangeError</code> — when bounds are non-integer, negative, reversed, or out of range.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { ReadOnlySlice } from "vael:slices";

const ro = new ReadOnlySlice([10, 20, 30], 0, 2);
console.log(ro.length, ro.at(1)); // 2 20
```

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>length</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Fixed number of elements in the view.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>isEmpty</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether <code>length === 0</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### ReadOnlySlice.at

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>at(index: <span class="vael-tok-kw">number</span>): <a class="vael-type-link" href="#sliceelement">SliceElement</a>&lt;T&gt;;</code></pre>

Read the element at view index `index`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>index</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Zero-based view element index, <code>0 &lt;= index &lt; length</code>.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#sliceelement">SliceElement</a>&lt;T&gt;</code> — Element at <code>index</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>index</code> is not a number.</li><li><code>RangeError</code> — when <code>index</code> is out of range.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { readonlySlice } from "vael:slices";

const ro = readonlySlice([5, 6, 7], 1);
console.log(ro.at(0)); // 6
```

#### ReadOnlySlice.slice

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>slice(start?: <span class="vael-tok-kw">number</span>, end?: <span class="vael-tok-kw">number</span>): <a class="vael-type-link" href="#readonlyslice-1">ReadOnlySlice</a>&lt;T&gt;;</code></pre>

Return a nested read-only view over `[start, end)` relative to this view.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>start</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Inclusive start index relative to this view (default <code>0</code>).</td></tr><tr><td><code>end</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Exclusive end index relative to this view (default <code>this.length</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#readonlyslice-1">ReadOnlySlice</a>&lt;T&gt;</code> — Nested <code>ReadOnlySlice&lt;T&gt;</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when a bound is not a number.</li><li><code>RangeError</code> — when bounds are invalid or out of range.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { readonlySlice } from "vael:slices";

const ro = readonlySlice([1, 2, 3, 4]);
console.log(ro.slice(1, 3).copy()); // [2, 3]
```

#### ReadOnlySlice.copy

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>copy(): <a class="vael-type-link" href="#slicecopy-1">SliceCopy</a>&lt;T&gt;;</code></pre>

Copy the current view range into a new `Array` or typed array of the same kind.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#slicecopy-1">SliceCopy</a>&lt;T&gt;</code> — Fresh snapshot copy of this slice's elements. Bulk snapshot and scan operations on an <code>Array</code> view refuse spans longer than <code>1 &lt;&lt; 24</code> elements with a <code>RangeError</code>; view creation and <code>at</code> stay O(1). A typed-array target detached or shrunk below the fixed range also throws <code>RangeError</code>.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { readonlySlice } from "vael:slices";

const copy = readonlySlice([10, 20, 30], 0, 2).copy();
console.log(copy); // [10, 20]
```

#### ReadOnlySlice.toArray

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>toArray(): <a class="vael-type-link" href="#slicecopy-1">SliceCopy</a>&lt;T&gt;;</code></pre>

Alias of `copy()` matching the character-view snapshot method.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#slicecopy-1">SliceCopy</a>&lt;T&gt;</code> — New snapshot array or intrinsic typed array.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>RangeError</code> — when the target no longer covers the fixed range, or when an Array view exceeds the bounded bulk span.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { slice } from "vael:slices";

const view = slice([1, 2, 3]);
console.log(view.toArray()); // [1, 2, 3]
```

#### ReadOnlySlice.indexOf

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>indexOf(value: <a class="vael-type-link" href="#sliceelement">SliceElement</a>&lt;T&gt;): <span class="vael-tok-kw">number</span>;</code></pre>

Return the first view index strictly equal (`===`) to `value`, or `-1`.
Array views longer than `1 << 24` elements throw `RangeError`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#sliceelement">SliceElement</a>&lt;T&gt;</code></td><td>Element value to search for.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code> — First matching index in <code>0 &lt;= index &lt; length</code>, or <code>-1</code>.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { readonlySlice } from "vael:slices";

const ro = readonlySlice([10, 20, 30]);
console.log(ro.indexOf(20)); // 1
```

#### ReadOnlySlice.includes

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>includes(value: <a class="vael-type-link" href="#sliceelement">SliceElement</a>&lt;T&gt;): <span class="vael-tok-kw">boolean</span>;</code></pre>

Return `true` if any view element matches `value` under SameValueZero (`NaN` matches).
Array views longer than `1 << 24` elements throw `RangeError`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#sliceelement">SliceElement</a>&lt;T&gt;</code></td><td>Element value to search for.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code> — <code>true</code> if present in this view.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { readonlySlice } from "vael:slices";

const ro = readonlySlice(["x", "y", "z"]);
console.log(ro.includes("y")); // true
```

#### ReadOnlySlice.[Symbol.iterator]

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>[Symbol.iterator](): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator" target="_blank" rel="noopener">IterableIterator</a>&lt;<a class="vael-type-link" href="#sliceelement">SliceElement</a>&lt;T&gt;&gt;;</code></pre>

Iterate current elements in view order.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator" target="_blank" rel="noopener">IterableIterator</a>&lt;<a class="vael-type-link" href="#sliceelement">SliceElement</a>&lt;T&gt;&gt;</code> — Iterator over elements in view order.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { readonlySlice } from "vael:slices";

const items = [...readonlySlice([1, 2, 3], 1)];
console.log(items); // [2, 3]
```

### CharSlice

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> CharSlice {
  <span class="vael-tok-kw">constructor</span>(buffer: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint32Array" target="_blank" rel="noopener">Uint32Array</a>, start?: <span class="vael-tok-kw">number</span>, end?: <span class="vael-tok-kw">number</span>);
  <span class="vael-tok-kw">static</span> fromString(text: <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#charslice-1">CharSlice</a>;
  <span class="vael-tok-kw">readonly</span> length: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> isEmpty: <span class="vael-tok-kw">boolean</span>;
  at(index: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">number</span>;
  set(index: <span class="vael-tok-kw">number</span>, value: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">this</span>;
  slice(start?: <span class="vael-tok-kw">number</span>, end?: <span class="vael-tok-kw">number</span>): <a class="vael-type-link" href="#charslice-1">CharSlice</a>;
  toUpper(): <span class="vael-tok-kw">this</span>;
  applySimpleUpper(): <span class="vael-tok-kw">this</span>;
  toLower(): <span class="vael-tok-kw">this</span>;
  applySimpleLower(): <span class="vael-tok-kw">this</span>;
  toString(): <span class="vael-tok-kw">string</span>;
  toArray(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint32Array" target="_blank" rel="noopener">Uint32Array</a>;
  copy(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint32Array" target="_blank" rel="noopener">Uint32Array</a>;
  indexOf(value: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">number</span>;
  includes(value: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">boolean</span>;
  [Symbol.iterator](): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator" target="_blank" rel="noopener">IterableIterator</a>&lt;<span class="vael-tok-kw">number</span>&gt;;
}</code></pre>

Mutable live view over Unicode code points in a caller-owned `Uint32Array`.

`toUpper()`/`toLower()` apply Unicode 16.0 simple, non-expanding mappings:
`"straße"` becomes `"STRAßE"`, Greek final sigma and Turkish dotted-I are
not contextually remapped, and `İ` is left unchanged. Use
`toString().toUpperCase()` for full `String` mappings. There are no index
properties (use `at(index)`), and `length` is a getter. Snapshot with
`toArray()` or `copy()`.

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code><span class="vael-tok-kw">constructor</span>(buffer: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint32Array" target="_blank" rel="noopener">Uint32Array</a>, start?: <span class="vael-tok-kw">number</span>, end?: <span class="vael-tok-kw">number</span>);</code></pre>

Construct a `CharSlice` over `buffer[start..end)`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>buffer</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint32Array" target="_blank" rel="noopener">Uint32Array</a></code></td><td>Genuine <code>Uint32Array</code> holding Unicode code points.</td></tr><tr><td><code>start</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Inclusive start code-point index (default <code>0</code>).</td></tr><tr><td><code>end</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Exclusive end code-point index (default <code>buffer.length</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>buffer</code> is not a genuine <code>Uint32Array</code> or a bound is not a number.</li><li><code>RangeError</code> — when bounds are invalid or out of range.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { CharSlice } from "vael:slices";

const buf = new Uint32Array([0x68, 0x69]);
const cs = new CharSlice(buf);
console.log(cs.toString()); // "hi"
```

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>length</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Fixed number of code points in the view.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>isEmpty</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether <code>length === 0</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### CharSlice.fromString

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-kind">static</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">static</span> fromString(text: <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#charslice-1">CharSlice</a>;</code></pre>

Allocate a `Uint32Array` of code points from `text` (combining surrogate
pairs) and return a `CharSlice` over it.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>text</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Source JavaScript string.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#charslice-1">CharSlice</a></code> — Mutable <code>CharSlice</code> backed by a newly allocated <code>Uint32Array</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>text</code> is not a string.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { CharSlice } from "vael:slices";

const cs = CharSlice.fromString("abc");
console.log(cs.toUpper().toString()); // "ABC"
```

#### CharSlice.at

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>at(index: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">number</span>;</code></pre>

Read the code point at view index `index`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>index</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Zero-based code-point index in <code>0 &lt;= index &lt; length</code>.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code> — Numeric Unicode code point at <code>index</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>index</code> is not a number.</li><li><code>RangeError</code> — when <code>index</code> is out of range.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { CharSlice } from "vael:slices";

const cs = CharSlice.fromString("abc");
console.log(cs.at(0)); // 0x61
```

#### CharSlice.set

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>set(index: <span class="vael-tok-kw">number</span>, value: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">this</span>;</code></pre>

Write a Unicode code point (or lone surrogate code unit) `value`
(`0..=0x10FFFF`) at view index `index`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>index</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Zero-based code-point index, <code>0 &lt;= index &lt; length</code>.</td></tr><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Integer in <code>0..=0x10FFFF</code>; surrogates are stored so lone surrogates round-trip through <code>toString()</code>.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code> — <code>this</code> for chaining.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>index</code> or <code>value</code> is not a number.</li><li><code>RangeError</code> — when <code>index</code> or <code>value</code> is out of range, or the underlying buffer was detached/shrunk past the view.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { CharSlice } from "vael:slices";

const cs = CharSlice.fromString("cat");
cs.set(0, "b".codePointAt(0)!);
console.log(cs.toString()); // "bat"
```

#### CharSlice.slice

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>slice(start?: <span class="vael-tok-kw">number</span>, end?: <span class="vael-tok-kw">number</span>): <a class="vael-type-link" href="#charslice-1">CharSlice</a>;</code></pre>

Return a nested mutable `CharSlice` over `[start, end)` relative to this view.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>start</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Inclusive start index relative to this view (default <code>0</code>).</td></tr><tr><td><code>end</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Exclusive end index relative to this view (default <code>this.length</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#charslice-1">CharSlice</a></code> — Nested mutable <code>CharSlice</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when a bound is not a number.</li><li><code>RangeError</code> — when bounds are invalid or out of range.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { CharSlice } from "vael:slices";

const cs = CharSlice.fromString("hello");
cs.slice(0, 1).toUpper();
console.log(cs.toString()); // "Hello"
```

#### CharSlice.toUpper

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>toUpper(): <span class="vael-tok-kw">this</span>;</code></pre>

Map every Unicode scalar value in place using `vael:chars` `toUpper`.
Expanding mappings and surrogates are left unchanged.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code> — <code>this</code> for chaining.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>RangeError</code> — when the underlying buffer was detached or shrunk past the view.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { CharSlice } from "vael:slices";

const cs = CharSlice.fromString("vael");
console.log(cs.toUpper().toString()); // "VAEL"
```

#### CharSlice.applySimpleUpper

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>applySimpleUpper(): <span class="vael-tok-kw">this</span>;</code></pre>

Alias of `toUpper()` naming the simple-mapping semantics.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code> — <code>this</code> for chaining.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>RangeError</code> — when the underlying buffer was detached or shrunk past the view.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { CharSlice } from "vael:slices";

const cs = CharSlice.fromString("abc");
console.log(cs.applySimpleUpper().toString()); // "ABC"
```

#### CharSlice.toLower

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>toLower(): <span class="vael-tok-kw">this</span>;</code></pre>

Map every Unicode scalar value in place using `vael:chars` `toLower`.
Expanding mappings and surrogates are left unchanged.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code> — <code>this</code> for chaining.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>RangeError</code> — when the underlying buffer was detached or shrunk past the view.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { CharSlice } from "vael:slices";

const cs = CharSlice.fromString("VAEL");
console.log(cs.toLower().toString()); // "vael"
```

#### CharSlice.applySimpleLower

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>applySimpleLower(): <span class="vael-tok-kw">this</span>;</code></pre>

Alias of `toLower()` naming the simple-mapping semantics.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code> — <code>this</code> for chaining.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>RangeError</code> — when the underlying buffer was detached or shrunk past the view.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { CharSlice } from "vael:slices";

const cs = CharSlice.fromString("ABC");
console.log(cs.applySimpleLower().toString()); // "abc"
```

#### CharSlice.toString

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>toString(): <span class="vael-tok-kw">string</span>;</code></pre>

Build a new JavaScript string from the view's code points.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Decoded string representing the slice's code points.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>RangeError</code> — when the underlying buffer was detached or shrunk past the view, or a value exceeds <code>0x10FFFF</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { CharSlice } from "vael:slices";

const cs = CharSlice.fromString("hello");
console.log(cs.slice(1, 4).toString()); // "ell"
```

#### CharSlice.toArray

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>toArray(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint32Array" target="_blank" rel="noopener">Uint32Array</a>;</code></pre>

Copy the view's code points into a new `Uint32Array`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint32Array" target="_blank" rel="noopener">Uint32Array</a></code> — New <code>Uint32Array</code> snapshot of code points.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>RangeError</code> — when the underlying buffer was detached or shrunk past the view.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { CharSlice } from "vael:slices";

const codes = CharSlice.fromString("AB").toArray();
console.log(codes); // Uint32Array(2) [ 65, 66 ]
```

#### CharSlice.copy

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>copy(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint32Array" target="_blank" rel="noopener">Uint32Array</a>;</code></pre>

Snapshot alias of `toArray()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint32Array" target="_blank" rel="noopener">Uint32Array</a></code> — New <code>Uint32Array</code> snapshot of code points.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>RangeError</code> — when the underlying buffer was detached or shrunk past the view.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { CharSlice } from "vael:slices";

const copy = CharSlice.fromString("ab").copy();
console.log(copy); // Uint32Array(2) [ 97, 98 ]
```

#### CharSlice.indexOf

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>indexOf(value: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">number</span>;</code></pre>

Return the first view index whose code point is strictly equal to `value`, or `-1`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Code point value to search for.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code> — Zero-based index or <code>-1</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>RangeError</code> — when the underlying buffer was detached or shrunk past the view.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { CharSlice } from "vael:slices";

console.log(CharSlice.fromString("abc").indexOf(98)); // 1
```

#### CharSlice.includes

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>includes(value: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">boolean</span>;</code></pre>

Return whether any code point equals `value` under SameValueZero.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Code point value to search for.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code> — <code>true</code> when present.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>RangeError</code> — when the underlying buffer was detached or shrunk past the view.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { CharSlice } from "vael:slices";

console.log(CharSlice.fromString("abc").includes(99)); // true
```

#### CharSlice.[Symbol.iterator]

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>[Symbol.iterator](): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator" target="_blank" rel="noopener">IterableIterator</a>&lt;<span class="vael-tok-kw">number</span>&gt;;</code></pre>

Iterate code points in view order.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator" target="_blank" rel="noopener">IterableIterator</a>&lt;<span class="vael-tok-kw">number</span>&gt;</code> — Iterator over numeric code points.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { CharSlice } from "vael:slices";

for (const cp of CharSlice.fromString("ab")) {
  console.log(cp);
}
```

### ReadOnlyCharSlice

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> ReadOnlyCharSlice {
  <span class="vael-tok-kw">constructor</span>(buffer: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint32Array" target="_blank" rel="noopener">Uint32Array</a>, start?: <span class="vael-tok-kw">number</span>, end?: <span class="vael-tok-kw">number</span>);
  <span class="vael-tok-kw">static</span> fromString(text: <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#readonlycharslice-1">ReadOnlyCharSlice</a>;
  <span class="vael-tok-kw">readonly</span> length: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> isEmpty: <span class="vael-tok-kw">boolean</span>;
  at(index: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">number</span>;
  slice(start?: <span class="vael-tok-kw">number</span>, end?: <span class="vael-tok-kw">number</span>): <a class="vael-type-link" href="#readonlycharslice-1">ReadOnlyCharSlice</a>;
  toString(): <span class="vael-tok-kw">string</span>;
  toArray(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint32Array" target="_blank" rel="noopener">Uint32Array</a>;
  copy(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint32Array" target="_blank" rel="noopener">Uint32Array</a>;
  indexOf(value: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">number</span>;
  includes(value: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">boolean</span>;
  [Symbol.iterator](): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator" target="_blank" rel="noopener">IterableIterator</a>&lt;<span class="vael-tok-kw">number</span>&gt;;
}</code></pre>

Read-only live view over Unicode code points in a caller-owned `Uint32Array`.

No index properties (use `at(index)`); `length` is a getter. Snapshot with
`toArray()` or `copy()`, identify with `Object.prototype.toString`/`isSlice`.

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code><span class="vael-tok-kw">constructor</span>(buffer: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint32Array" target="_blank" rel="noopener">Uint32Array</a>, start?: <span class="vael-tok-kw">number</span>, end?: <span class="vael-tok-kw">number</span>);</code></pre>

Construct a `ReadOnlyCharSlice` over `buffer[start..end)`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>buffer</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint32Array" target="_blank" rel="noopener">Uint32Array</a></code></td><td>Genuine <code>Uint32Array</code> holding Unicode code points.</td></tr><tr><td><code>start</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Inclusive start code-point index (default <code>0</code>).</td></tr><tr><td><code>end</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Exclusive end code-point index (default <code>buffer.length</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>buffer</code> is not a genuine <code>Uint32Array</code> or a bound is not a number.</li><li><code>RangeError</code> — when bounds are invalid or out of range.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { ReadOnlyCharSlice } from "vael:slices";

const buf = new Uint32Array([0x41, 0x42, 0x43]);
const ro = new ReadOnlyCharSlice(buf, 1, 3);
console.log(ro.toString()); // "BC"
```

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>length</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Fixed number of code points in the view.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>isEmpty</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether <code>length === 0</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### ReadOnlyCharSlice.fromString

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-kind">static</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">static</span> fromString(text: <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#readonlycharslice-1">ReadOnlyCharSlice</a>;</code></pre>

Allocate a `Uint32Array` of code points from `text` and return a `ReadOnlyCharSlice` over it.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>text</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Source JavaScript string.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#readonlycharslice-1">ReadOnlyCharSlice</a></code> — Read-only <code>ReadOnlyCharSlice</code> backed by a newly allocated <code>Uint32Array</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>text</code> is not a string.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { ReadOnlyCharSlice } from "vael:slices";

const ro = ReadOnlyCharSlice.fromString("hello");
console.log(ro.length); // 5
```

#### ReadOnlyCharSlice.at

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>at(index: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">number</span>;</code></pre>

Read the code point at view index `index`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>index</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Zero-based code-point index in <code>0 &lt;= index &lt; length</code>.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code> — Numeric Unicode code point at <code>index</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>index</code> is not a number.</li><li><code>RangeError</code> — when <code>index</code> is out of range.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { ReadOnlyCharSlice } from "vael:slices";

const ro = ReadOnlyCharSlice.fromString("xyz");
console.log(ro.at(1)); // 0x79
```

#### ReadOnlyCharSlice.slice

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>slice(start?: <span class="vael-tok-kw">number</span>, end?: <span class="vael-tok-kw">number</span>): <a class="vael-type-link" href="#readonlycharslice-1">ReadOnlyCharSlice</a>;</code></pre>

Return a nested `ReadOnlyCharSlice` over `[start, end)` relative to this view.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>start</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Inclusive start index relative to this view (default <code>0</code>).</td></tr><tr><td><code>end</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Exclusive end index relative to this view (default <code>this.length</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#readonlycharslice-1">ReadOnlyCharSlice</a></code> — Nested <code>ReadOnlyCharSlice</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when a bound is not a number.</li><li><code>RangeError</code> — when bounds are invalid or out of range.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { ReadOnlyCharSlice } from "vael:slices";

const ro = ReadOnlyCharSlice.fromString("abcdef");
console.log(ro.slice(2, 5).toString()); // "cde"
```

#### ReadOnlyCharSlice.toString

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>toString(): <span class="vael-tok-kw">string</span>;</code></pre>

Build a new JavaScript string from the view's code points.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Decoded string representing the slice's code points.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>RangeError</code> — when the underlying buffer was detached or shrunk past the view, or a value exceeds <code>0x10FFFF</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { ReadOnlyCharSlice } from "vael:slices";

const ro = ReadOnlyCharSlice.fromString("vael");
console.log(ro.toString()); // "vael"
```

#### ReadOnlyCharSlice.toArray

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>toArray(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint32Array" target="_blank" rel="noopener">Uint32Array</a>;</code></pre>

Copy the view's code points into a new `Uint32Array`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint32Array" target="_blank" rel="noopener">Uint32Array</a></code> — New <code>Uint32Array</code> snapshot of code points.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>RangeError</code> — when the underlying buffer was detached or shrunk past the view.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { ReadOnlyCharSlice } from "vael:slices";

const arr = ReadOnlyCharSlice.fromString("hi").toArray();
console.log(arr); // Uint32Array(2) [ 104, 105 ]
```

#### ReadOnlyCharSlice.copy

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>copy(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint32Array" target="_blank" rel="noopener">Uint32Array</a>;</code></pre>

Snapshot alias of `toArray()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint32Array" target="_blank" rel="noopener">Uint32Array</a></code> — New <code>Uint32Array</code> snapshot of code points.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>RangeError</code> — when the underlying buffer was detached or shrunk past the view.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { CharSlice } from "vael:slices";

const copy = CharSlice.fromString("ab").copy();
console.log(copy); // Uint32Array(2) [ 97, 98 ]
```

#### ReadOnlyCharSlice.indexOf

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>indexOf(value: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">number</span>;</code></pre>

Return the first view index whose code point is strictly equal to `value`, or `-1`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Code point value to search for.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code> — Zero-based index or <code>-1</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>RangeError</code> — when the underlying buffer was detached or shrunk past the view.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { CharSlice } from "vael:slices";

console.log(CharSlice.fromString("abc").indexOf(98)); // 1
```

#### ReadOnlyCharSlice.includes

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>includes(value: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">boolean</span>;</code></pre>

Return whether any code point equals `value` under SameValueZero.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Code point value to search for.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code> — <code>true</code> when present.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>RangeError</code> — when the underlying buffer was detached or shrunk past the view.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { CharSlice } from "vael:slices";

console.log(CharSlice.fromString("abc").includes(99)); // true
```

#### ReadOnlyCharSlice.[Symbol.iterator]

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>[Symbol.iterator](): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator" target="_blank" rel="noopener">IterableIterator</a>&lt;<span class="vael-tok-kw">number</span>&gt;;</code></pre>

Iterate code points in view order.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator" target="_blank" rel="noopener">IterableIterator</a>&lt;<span class="vael-tok-kw">number</span>&gt;</code> — Iterator over numeric code points.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { ReadOnlyCharSlice } from "vael:slices";

const cps = [...ReadOnlyCharSlice.fromString("ok")];
console.log(cps); // [111, 107]
```

## Type Aliases

### TypedArray

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> TypedArray =
  | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Int8Array" target="_blank" rel="noopener">Int8Array</a>
  | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>
  | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8ClampedArray" target="_blank" rel="noopener">Uint8ClampedArray</a>
  | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Int16Array" target="_blank" rel="noopener">Int16Array</a>
  | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint16Array" target="_blank" rel="noopener">Uint16Array</a>
  | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Int32Array" target="_blank" rel="noopener">Int32Array</a>
  | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint32Array" target="_blank" rel="noopener">Uint32Array</a>
  | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Float32Array" target="_blank" rel="noopener">Float32Array</a>
  | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Float64Array" target="_blank" rel="noopener">Float64Array</a>
  | Float16Array
  | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/BigInt64Array" target="_blank" rel="noopener">BigInt64Array</a>
  | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/BigUint64Array" target="_blank" rel="noopener">BigUint64Array</a>;</code></pre>

Genuine typed array types accepted by `Slice` and `ReadOnlySlice` (excludes
`DataView` and proxies of typed arrays).

### SliceTarget

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> SliceTarget&lt;E = <span class="vael-tok-kw">unknown</span>&gt; = E[] | <span class="vael-tok-kw">readonly</span> E[] | <a class="vael-type-link" href="#typedarray">TypedArray</a>;</code></pre>

Valid live target for `Slice` and `ReadOnlySlice`.

### SliceElement

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> SliceElement&lt;T <span class="vael-tok-kw">extends</span> <a class="vael-type-link" href="#slicetarget">SliceTarget</a>&gt; =
  T <span class="vael-tok-kw">extends</span> <span class="vael-tok-kw">readonly</span> (<span class="vael-tok-kw">infer</span> E)[]
    ? E
    : T <span class="vael-tok-kw">extends</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/BigInt64Array" target="_blank" rel="noopener">BigInt64Array</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/BigUint64Array" target="_blank" rel="noopener">BigUint64Array</a>
      ? <span class="vael-tok-kw">bigint</span>
      : <span class="vael-tok-kw">number</span>;</code></pre>

Element type yielded by reading or iterating `Slice<T>` / `ReadOnlySlice<T>`.

### SliceCopy

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> SliceCopy&lt;T <span class="vael-tok-kw">extends</span> <a class="vael-type-link" href="#slicetarget">SliceTarget</a>&gt; =
  T <span class="vael-tok-kw">extends</span> <span class="vael-tok-kw">readonly</span> (<span class="vael-tok-kw">infer</span> E)[]
    ? E[]
    : T <span class="vael-tok-kw">extends</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Int8Array" target="_blank" rel="noopener">Int8Array</a>
      ? <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Int8Array" target="_blank" rel="noopener">Int8Array</a>
      : T <span class="vael-tok-kw">extends</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>
        ? <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>
        : T <span class="vael-tok-kw">extends</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8ClampedArray" target="_blank" rel="noopener">Uint8ClampedArray</a>
          ? <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8ClampedArray" target="_blank" rel="noopener">Uint8ClampedArray</a>
          : T <span class="vael-tok-kw">extends</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Int16Array" target="_blank" rel="noopener">Int16Array</a>
            ? <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Int16Array" target="_blank" rel="noopener">Int16Array</a>
            : T <span class="vael-tok-kw">extends</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint16Array" target="_blank" rel="noopener">Uint16Array</a>
              ? <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint16Array" target="_blank" rel="noopener">Uint16Array</a>
              : T <span class="vael-tok-kw">extends</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Int32Array" target="_blank" rel="noopener">Int32Array</a>
                ? <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Int32Array" target="_blank" rel="noopener">Int32Array</a>
                : T <span class="vael-tok-kw">extends</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint32Array" target="_blank" rel="noopener">Uint32Array</a>
                  ? <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint32Array" target="_blank" rel="noopener">Uint32Array</a>
                  : T <span class="vael-tok-kw">extends</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Float32Array" target="_blank" rel="noopener">Float32Array</a>
                    ? <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Float32Array" target="_blank" rel="noopener">Float32Array</a>
                    : T <span class="vael-tok-kw">extends</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Float64Array" target="_blank" rel="noopener">Float64Array</a>
                      ? <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Float64Array" target="_blank" rel="noopener">Float64Array</a>
                      : T <span class="vael-tok-kw">extends</span> Float16Array
                        ? Float16Array
                        : T <span class="vael-tok-kw">extends</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/BigInt64Array" target="_blank" rel="noopener">BigInt64Array</a>
                          ? <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/BigInt64Array" target="_blank" rel="noopener">BigInt64Array</a>
                          : T <span class="vael-tok-kw">extends</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/BigUint64Array" target="_blank" rel="noopener">BigUint64Array</a>
                            ? <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/BigUint64Array" target="_blank" rel="noopener">BigUint64Array</a>
                            : <a class="vael-type-link" href="#typedarray">TypedArray</a>;</code></pre>

Snapshot type returned by `copy()`/`toArray()`: a new plain array for
array/readonly-array targets, or a new intrinsic base typed array. Typed
array subclasses are not preserved and `Symbol.species` is never consulted.
