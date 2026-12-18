---
title: "vael:assert"
description: "Structural equality, identity, error, and rejection assertions."
---

Structural equality, identity, error, and rejection assertions.

Available in both `vjs` (`vaeljs`) and `vjs-lite` (`vaeljs-lite`) runtimes.
Exports a callable default `assert` function with assertion methods attached.

Strict contract (not a Node `node:assert` drop-in): assertions take
`(actual, expected, message?)` with `message` as a string, enforce exact
argument arity with `TypeError`, and accept only an error constructor or a
`RegExp` as `expected` (`throws(fn, string)` is rejected — pass the message
third). `assert` requires at least one argument.

<div class="vael-api-header-card">
  <div class="vael-api-header-row">
    <span class="vael-api-spec"><code>import ... from "vael:assert"</code></span>
    <div class="vael-api-pills"><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span> <span class="vael-pill vael-pill-v8">vjs (V8)</span> <span class="vael-pill vael-pill-lite">vjs-lite (QuickJS)</span></div>
  </div>
  <div class="vael-api-feature"><strong>Cargo feature:</strong> Always enabled in <code>vaeljs-core</code>; <code>vael-assert</code> (default) in <code>vaeljs-lite-core</code></div>

</div>

## Example

```ts
import assert from "vael:assert";

assert.strictEquals(1 + 1, 2);
assert.equals({ a: [1, 2] }, { a: [1, 2] });
assert.throws(() => {
  throw new RangeError("bad index");
}, RangeError);
```

<div class="vael-api-toc">
<div class="vael-api-toc-title">API Symbols</div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Functions (9)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#equals"><div class="vael-api-toc-name"><code>equals</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Assert strict structural equality between <code>actual</code> and <code>expected</code>.</div></a>
<a class="vael-api-toc-item" href="#notequals"><div class="vael-api-toc-name"><code>notEquals</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Assert that <code>actual</code> and <code>expected</code> are not structurally equal.</div></a>
<a class="vael-api-toc-item" href="#strictequals"><div class="vael-api-toc-name"><code>strictEquals</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Assert identity equality under <code>Object.is(actual, expected)</code>.</div></a>
<a class="vael-api-toc-item" href="#notstrictequals"><div class="vael-api-toc-name"><code>notStrictEquals</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Assert that <code>actual</code> and <code>expected</code> differ under <code>Object.is(actual, expected)</code>.</div></a>
<a class="vael-api-toc-item" href="#fail"><div class="vael-api-toc-name"><code>fail</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Unconditionally throw an <code>AssertionError</code> (<code>code = &quot;VAEL_ASSERT&quot;</code>).</div></a>
<a class="vael-api-toc-item" href="#throws"><div class="vael-api-toc-name"><code>throws</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Assert that synchronous <code>callback</code> throws an instance of <code>expected</code>, returning the thrown value.</div></a>
<a class="vael-api-toc-item" href="#doesnotthrow"><div class="vael-api-toc-name"><code>doesNotThrow</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Assert that synchronous <code>callback</code> returns without throwing, returning its result.</div></a>
<a class="vael-api-toc-item" href="#rejects"><div class="vael-api-toc-name"><code>rejects</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Assert that <code>callback</code> rejects (or throws synchronously) with an instance of <code>expected</code>, resolving with the rejection reason.</div></a>
<a class="vael-api-toc-item" href="#doesnotreject"><div class="vael-api-toc-name"><code>doesNotReject</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Assert that <code>callback</code> returns a Promise or thenable that fulfills without throwing or rejecting, resolving with its fulfillment value.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Classes (1)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#assertionerror"><div class="vael-api-toc-name"><code>AssertionError</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Error thrown when a <code>vael:assert</code> assertion fails.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Interfaces (2)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#assertionerroroptions"><div class="vael-api-toc-name"><code>AssertionErrorOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Options accepted by <code>new AssertionError(message, options)</code>.</div></a>
<a class="vael-api-toc-item" href="#vaelassert"><div class="vael-api-toc-name"><code>VaelAssert</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Callable <code>assert</code> object exposing all assertion helpers as properties.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Type Aliases (1)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#synccallback"><div class="vael-api-toc-name"><code>SyncCallback</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Callback that must not return a <code>PromiseLike</code>; async functions are rejected at the type level for synchronous assertions.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Constants (2)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#assert"><div class="vael-api-toc-name"><code>assert</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Assert that <code>value</code> is truthy.</div></a>
<a class="vael-api-toc-item" href="#ok"><div class="vael-api-toc-name"><code>ok</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Alias for <code>assert</code> (identical function object).</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Default Export (1)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#default-export-1"><div class="vael-api-toc-name"><code>default export</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Default export: the callable <code>assert</code> function with all assertion properties.</div></a>
</div></div>
</div>

## Functions

### equals

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> equals(actual: <span class="vael-tok-kw">unknown</span>, expected: <span class="vael-tok-kw">unknown</span>, message?: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Assert strict structural equality between `actual` and `expected`.

Prototypes must match; `NaN` equals `NaN`; `-0` differs from `0`; `Map` and
`Set` ignore iteration order; cycles are handled.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>actual</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td>Observed value.</td></tr><tr><td><code>expected</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td>Expected value.</td></tr><tr><td><code>message</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Optional failure message.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>message</code> is not a string or arity is wrong.</li><li><code>AssertionError</code> — (<code>code = &quot;VAEL_ASSERT&quot;</code>) when values differ.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { equals } from "vael:assert";

equals(new Set([1, 2]), new Set([2, 1]));
```

### notEquals

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> notEquals(actual: <span class="vael-tok-kw">unknown</span>, expected: <span class="vael-tok-kw">unknown</span>, message?: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Assert that `actual` and `expected` are not structurally equal.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>actual</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td>Observed value.</td></tr><tr><td><code>expected</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td>Value that <code>actual</code> must not structurally equal.</td></tr><tr><td><code>message</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Optional failure message.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>message</code> is not a string or arity is wrong.</li><li><code>AssertionError</code> — (<code>code = &quot;VAEL_ASSERT&quot;</code>) when values are structurally equal.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { notEquals } from "vael:assert";

notEquals({ a: 1 }, { a: 2 });
```

### strictEquals

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> strictEquals(actual: <span class="vael-tok-kw">unknown</span>, expected: <span class="vael-tok-kw">unknown</span>, message?: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Assert identity equality under `Object.is(actual, expected)`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>actual</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td>Observed value.</td></tr><tr><td><code>expected</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td>Expected value.</td></tr><tr><td><code>message</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Optional failure message.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>message</code> is not a string or arity is wrong.</li><li><code>AssertionError</code> — (<code>code = &quot;VAEL_ASSERT&quot;</code>) when <code>Object.is(actual, expected)</code> is false.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { strictEquals } from "vael:assert";

strictEquals(Number.NaN, Number.NaN);
```

### notStrictEquals

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> notStrictEquals(actual: <span class="vael-tok-kw">unknown</span>, expected: <span class="vael-tok-kw">unknown</span>, message?: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Assert that `actual` and `expected` differ under `Object.is(actual, expected)`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>actual</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td>Observed value.</td></tr><tr><td><code>expected</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td>Value that <code>actual</code> must not match under <code>Object.is</code>.</td></tr><tr><td><code>message</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Optional failure message.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>message</code> is not a string or arity is wrong.</li><li><code>AssertionError</code> — (<code>code = &quot;VAEL_ASSERT&quot;</code>) when <code>Object.is(actual, expected)</code> is true.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { notStrictEquals } from "vael:assert";

notStrictEquals(-0, 0);
```

### fail

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> fail(message?: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">never</span>;</code></pre>

Unconditionally throw an `AssertionError` (`code = "VAEL_ASSERT"`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>message</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Optional failure message.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">never</span></code> — Never returns normally.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>message</code> is not a string or arity is wrong.</li><li><code>AssertionError</code> — always.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { fail } from "vael:assert";

function assertNever(mode: never): never {
  fail(`Unexpected mode: ${String(mode)}`);
}
```

### throws

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> throws&lt;E&gt;(
  callback: <a class="vael-type-link" href="#synccallback">SyncCallback</a>,
  expected: abstract <span class="vael-tok-kw">new</span> (...args: <span class="vael-tok-kw">any</span>[]) =&gt; E,
  message?: <span class="vael-tok-kw">string</span>,
): E;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> throws(
  callback: <a class="vael-type-link" href="#synccallback">SyncCallback</a>,
  expected?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp" target="_blank" rel="noopener">RegExp</a> | <span class="vael-tok-kw">null</span>,
  message?: <span class="vael-tok-kw">string</span>,
): <span class="vael-tok-kw">unknown</span>;</code></pre>

Assert that synchronous `callback` throws an instance of `expected`,
returning the thrown value.

Returning a native `Promise` throws `TypeError` (use `rejects` instead).

Assert that synchronous `callback` throws (optionally matching `expected`
`RegExp`), returning the thrown value.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>callback</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#synccallback">SyncCallback</a></code></td><td>Synchronous function expected to throw.</td></tr><tr><td><code>expected</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">(abstract <span class="vael-tok-kw">new</span> (...args: <span class="vael-tok-kw">any</span>[]) =&gt; E) | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp" target="_blank" rel="noopener">RegExp</a> | <span class="vael-tok-kw">null</span></code></td><td>Constructor function or class the thrown value must match via <code>instanceof</code>.<br><br>Optional <code>RegExp</code> matched against the thrown value or error message.</td></tr><tr><td><code>message</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Optional failure message.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><ul class="vael-api-throws"><li><code class="vael-type-inline">E</code> — The thrown error instance.</li><li><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code> — The thrown value.</li></ul></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on invalid arguments or Promise-returning callback.</li><li><code>AssertionError</code> — (<code>code = &quot;VAEL_ASSERT&quot;</code>) when <code>callback</code> does not throw or mismatches.</li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { throws } from "vael:assert";

const err = throws(() => JSON.parse("{"), SyntaxError);
console.log(err.name);
```

```ts
import { throws } from "vael:assert";

throws(() => {
  throw new Error("missing token");
}, /missing token/);
```

### doesNotThrow

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> doesNotThrow&lt;T&gt;(callback: <a class="vael-type-link" href="#synccallback">SyncCallback</a>&lt;T&gt;, message?: <span class="vael-tok-kw">string</span>): T;</code></pre>

Assert that synchronous `callback` returns without throwing, returning its
result.

Returning a native `Promise` throws `TypeError` (use `doesNotReject` instead).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>callback</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#synccallback">SyncCallback</a>&lt;T&gt;</code></td><td>Synchronous function expected not to throw.</td></tr><tr><td><code>message</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Optional failure message.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">T</code> — The value returned by <code>callback</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on invalid arguments or Promise-returning callback.</li><li><code>AssertionError</code> — (<code>code = &quot;VAEL_ASSERT&quot;</code>) when <code>callback</code> throws.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { doesNotThrow } from "vael:assert";

const parsed = doesNotThrow(() => JSON.parse('{"ok":true}'));
console.log(parsed.ok); // true
```

### rejects

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> rejects&lt;E&gt;(
  callback: () =&gt; <span class="vael-tok-kw">unknown</span>,
  expected: abstract <span class="vael-tok-kw">new</span> (...args: <span class="vael-tok-kw">any</span>[]) =&gt; E,
  message?: <span class="vael-tok-kw">string</span>,
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;E&gt;;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> rejects(
  callback: () =&gt; <span class="vael-tok-kw">unknown</span>,
  expected?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp" target="_blank" rel="noopener">RegExp</a> | <span class="vael-tok-kw">null</span>,
  message?: <span class="vael-tok-kw">string</span>,
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;;</code></pre>

Assert that `callback` rejects (or throws synchronously) with an instance of
`expected`, resolving with the rejection reason.

Assert that `callback` rejects (or throws synchronously), optionally
matching `expected` `RegExp`, resolving with the rejection reason.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>callback</code></td><td><code class="vael-type-inline">() =&gt; <span class="vael-tok-kw">unknown</span></code></td><td>Function returning a Promise/thenable expected to reject.</td></tr><tr><td><code>expected</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">(abstract <span class="vael-tok-kw">new</span> (...args: <span class="vael-tok-kw">any</span>[]) =&gt; E) | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp" target="_blank" rel="noopener">RegExp</a> | <span class="vael-tok-kw">null</span></code></td><td>Constructor function or class the rejection reason must match via <code>instanceof</code>.<br><br>Optional <code>RegExp</code> matched against the rejection reason.</td></tr><tr><td><code>message</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Optional failure message.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><ul class="vael-api-throws"><li><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;E&gt;</code> — Rejects with <code>AssertionError</code> (<code>code = &quot;VAEL_ASSERT&quot;</code>) when <code>callback</code> fulfills, returns non-thenable, or mismatches.</li><li><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;</code> — Rejects with <code>AssertionError</code> (<code>code = &quot;VAEL_ASSERT&quot;</code>) when <code>callback</code> fulfills, returns non-thenable, or mismatches.</li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { rejects } from "vael:assert";

await rejects(async () => {
  throw new TypeError("bad input");
}, TypeError);
```

```ts
import { rejects } from "vael:assert";

await rejects(() => Promise.reject(new Error("connection refused")), /refused/);
```

### doesNotReject

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> doesNotReject&lt;T&gt;(callback: () =&gt; <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">PromiseLike</a>&lt;T&gt;, message?: <span class="vael-tok-kw">string</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;T&gt;;</code></pre>

Assert that `callback` returns a Promise or thenable that fulfills without
throwing or rejecting, resolving with its fulfillment value.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>callback</code></td><td><code class="vael-type-inline">() =&gt; <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">PromiseLike</a>&lt;T&gt;</code></td><td>Function returning a Promise/thenable expected to fulfill.</td></tr><tr><td><code>message</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Optional failure message.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;T&gt;</code> — Rejects with <code>AssertionError</code> (<code>code = &quot;VAEL_ASSERT&quot;</code>) when <code>callback</code> throws, rejects, or returns non-thenable.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { doesNotReject } from "vael:assert";

const value = await doesNotReject(async () => 42);
console.log(value); // 42
```

## Classes

### AssertionError

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> AssertionError <span class="vael-tok-kw">extends</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> {
  <span class="vael-tok-kw">override</span> name: <span class="vael-tok-str">&quot;AssertionError&quot;</span>;
  code: <span class="vael-tok-str">&quot;VAEL_ASSERT&quot;</span>;
  operator: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> _tag: <span class="vael-tok-str">&quot;AssertionError&quot;</span>;
  actual?: <span class="vael-tok-kw">unknown</span>;
  expected?: <span class="vael-tok-kw">unknown</span>;
  <span class="vael-tok-kw">constructor</span>(message?: <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#assertionerroroptions">AssertionErrorOptions</a>);
  <span class="vael-tok-kw">constructor</span>(options?: <a class="vael-type-link" href="#assertionerroroptions">AssertionErrorOptions</a>);
}</code></pre>

Error thrown when a `vael:assert` assertion fails.

Carries `code = "VAEL_ASSERT"`, `name = "AssertionError"`, and `operator`.

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code><span class="vael-tok-kw">constructor</span>(message?: <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#assertionerroroptions">AssertionErrorOptions</a>);
<span class="vael-tok-kw">constructor</span>(options?: <a class="vael-type-link" href="#assertionerroroptions">AssertionErrorOptions</a>);</code></pre>

Construct an `AssertionError`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>new AssertionError(message?, options?)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>message</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Optional failure message.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#assertionerroroptions">AssertionErrorOptions</a></code></td><td>Optional operator, actual, and expected metadata.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>new AssertionError(options?)</code></div><p>Node-style options-object constructor form.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#assertionerroroptions">AssertionErrorOptions</a></code></td><td>Failure message and comparison metadata.</td></tr></tbody></table></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { AssertionError } from "vael:assert";

const err = new AssertionError("mismatch", {
  operator: "strictEquals",
  actual: 1,
  expected: 2,
});
console.log(err.code, err.operator); // "VAEL_ASSERT" "strictEquals"
```

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>name</code> </td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;AssertionError&quot;</span></code></td><td>Error name (<code>&quot;AssertionError&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>code</code> </td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;VAEL_ASSERT&quot;</span></code></td><td>Machine-readable error code (<code>&quot;VAEL_ASSERT&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>operator</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Assertion operator name.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>_tag</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;AssertionError&quot;</span></code></td><td>Discriminant tag (<code>&quot;AssertionError&quot;</code>), branded as a <code>TaggedError</code> so <code>isTaggedError</code>, <code>matchError</code>, <code>findCause</code>, and <code>formatError</code> accept it.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>actual</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td>Observed value, if applicable.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>expected</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td>Expected value or matcher, if applicable.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr></tbody></table></div>

## Interfaces

### AssertionErrorOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> AssertionErrorOptions {
  message?: <span class="vael-tok-kw">string</span>;
  operator?: <span class="vael-tok-kw">string</span>;
  actual?: <span class="vael-tok-kw">unknown</span>;
  expected?: <span class="vael-tok-kw">unknown</span>;
}</code></pre>

Options accepted by `new AssertionError(message, options)`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>message</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Optional failure message when using the Node-style single-options form.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>operator</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Assertion operator name (defaults to <code>&quot;assert&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>actual</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td>Observed value, if applicable.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>expected</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td>Expected value or matcher, if applicable.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr></tbody></table></div>

### VaelAssert

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> VaelAssert {
  (value: <span class="vael-tok-kw">unknown</span>, message?: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">asserts</span> value;
  <span class="vael-tok-kw">readonly</span> AssertionError: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#assertionerror">AssertionError</a>;
  <span class="vael-tok-kw">readonly</span> ok: <a class="vael-type-link" href="#vaelassert">VaelAssert</a>;
  <span class="vael-tok-kw">readonly</span> equals: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#equals">equals</a>;
  <span class="vael-tok-kw">readonly</span> notEquals: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#notequals">notEquals</a>;
  <span class="vael-tok-kw">readonly</span> strictEquals: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#strictequals">strictEquals</a>;
  <span class="vael-tok-kw">readonly</span> notStrictEquals: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#notstrictequals">notStrictEquals</a>;
  <span class="vael-tok-kw">readonly</span> fail: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#fail">fail</a>;
  <span class="vael-tok-kw">readonly</span> throws: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#throws">throws</a>;
  <span class="vael-tok-kw">readonly</span> doesNotThrow: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#doesnotthrow">doesNotThrow</a>;
  <span class="vael-tok-kw">readonly</span> rejects: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#rejects">rejects</a>;
  <span class="vael-tok-kw">readonly</span> doesNotReject: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#doesnotreject">doesNotReject</a>;
}</code></pre>

Callable `assert` object exposing all assertion helpers as properties.

<div class="vael-api-sublabel">Call Signature</div>
<pre class="vael-sig"><code>(value: <span class="vael-tok-kw">unknown</span>, message?: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">asserts</span> value;</code></pre>

Assert that `value` is truthy.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td>Value tested for truthiness.</td></tr><tr><td><code>message</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Optional failure message.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">asserts</span> value</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>message</code> is not a string or arity is wrong.</li><li><code>AssertionError</code> — (<code>code = &quot;VAEL_ASSERT&quot;</code>) when <code>value</code> is falsy.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import assert from "vael:assert";

const port: number | undefined = 8080;
assert(port !== undefined, "port is required");
console.log(port);
```

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>AssertionError</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#assertionerror">AssertionError</a></code></td><td><code>AssertionError</code> constructor reference.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>ok</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#vaelassert">VaelAssert</a></code></td><td>Alias for <code>assert</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>equals</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#equals">equals</a></code></td><td>Structural equality assertion helper.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>notEquals</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#notequals">notEquals</a></code></td><td>Structural inequality assertion helper.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>strictEquals</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#strictequals">strictEquals</a></code></td><td><code>Object.is</code> identity equality assertion helper.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>notStrictEquals</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#notstrictequals">notStrictEquals</a></code></td><td><code>Object.is</code> identity inequality assertion helper.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>fail</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#fail">fail</a></code></td><td>Unconditional failure helper.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>throws</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#throws">throws</a></code></td><td>Synchronous throw assertion helper.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>doesNotThrow</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#doesnotthrow">doesNotThrow</a></code></td><td>Synchronous non-throw assertion helper.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>rejects</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#rejects">rejects</a></code></td><td>Asynchronous rejection assertion helper.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>doesNotReject</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#doesnotreject">doesNotReject</a></code></td><td>Asynchronous fulfillment assertion helper.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr></tbody></table></div>

## Type Aliases

### SyncCallback

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> SyncCallback&lt;T = <span class="vael-tok-kw">unknown</span>&gt; = () =&gt; T <span class="vael-tok-kw">extends</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">PromiseLike</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; ? <span class="vael-tok-kw">never</span> : T;</code></pre>

Callback that must not return a `PromiseLike`; async functions are rejected
at the type level for synchronous assertions.

## Constants

### assert

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> assert: <a class="vael-type-link" href="#vaelassert">VaelAssert</a>;</code></pre>

Assert that `value` is truthy.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>message</code> is not a string or arity is wrong.</li><li><code>AssertionError</code> — (<code>code = &quot;VAEL_ASSERT&quot;</code>) when <code>value</code> is falsy.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { assert } from "vael:assert";

assert(2 > 1, "math should hold");
```

### ok

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> ok: <a class="vael-type-link" href="#vaelassert">VaelAssert</a>;</code></pre>

Alias for `assert` (identical function object).

## Default Export

### default export

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">default</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">default</span> assert;</code></pre>

Default export: the callable `assert` function with all assertion properties.
