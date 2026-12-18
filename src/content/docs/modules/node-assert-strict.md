---
title: "node:assert/strict"
description: "Node-compatible strict-mode assertion utilities (`node:assert/strict`)."
---

Node-compatible strict-mode assertion utilities (`node:assert/strict`).

Available in both `vjs` and `vjs-lite` runtimes. Enabled by default unless
`--no-node-compat` is passed. In strict mode, `equal`/`notEqual` and
`deepEqual`/`notDeepEqual` behave identically to `strictEqual`/`notStrictEqual`
and `deepStrictEqual`/`notDeepStrictEqual`.

<div class="vael-api-header-card">
  <div class="vael-api-header-row">
    <span class="vael-api-spec"><code>import ... from "node:assert/strict"</code></span>
    <div class="vael-api-pills"><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span> <span class="vael-pill vael-pill-v8">vjs (V8)</span> <span class="vael-pill vael-pill-lite">vjs-lite (QuickJS)</span></div>
  </div>
  <div class="vael-api-feature"><strong>Cargo feature:</strong> <code>node-compat</code> (enabled by default; disable with <code>--no-node-compat</code>)</div>

</div>

## Example

```ts
import assert from "node:assert/strict";

assert.equal(1 + 1, 2);
assert.deepEqual({ a: 1 }, { a: 1 });
```

<div class="vael-api-toc">
<div class="vael-api-toc-title">API Symbols</div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Functions (18)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#ok"><div class="vael-api-toc-name"><code>ok</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Assert that <code>value</code> is truthy (<code>Boolean(value) === true</code>).</div></a>
<a class="vael-api-toc-item" href="#equal"><div class="vael-api-toc-name"><code>equal</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Assert strict equality as determined by <code>Object.is(actual, expected)</code>.</div></a>
<a class="vael-api-toc-item" href="#notequal"><div class="vael-api-toc-name"><code>notEqual</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Assert strict inequality (<code>!Object.is(actual, expected)</code>).</div></a>
<a class="vael-api-toc-item" href="#strictequal"><div class="vael-api-toc-name"><code>strictEqual</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Assert strict equality as determined by <code>Object.is(actual, expected)</code>.</div></a>
<a class="vael-api-toc-item" href="#notstrictequal"><div class="vael-api-toc-name"><code>notStrictEqual</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Assert strict inequality (<code>!Object.is(actual, expected)</code>).</div></a>
<a class="vael-api-toc-item" href="#deepequal"><div class="vael-api-toc-name"><code>deepEqual</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Assert strict deep equality between <code>actual</code> and <code>expected</code>.</div></a>
<a class="vael-api-toc-item" href="#notdeepequal"><div class="vael-api-toc-name"><code>notDeepEqual</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Assert that <code>actual</code> and <code>expected</code> are not deeply strictly equal.</div></a>
<a class="vael-api-toc-item" href="#deepstrictequal"><div class="vael-api-toc-name"><code>deepStrictEqual</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Assert strict deep equality between <code>actual</code> and <code>expected</code>.</div></a>
<a class="vael-api-toc-item" href="#notdeepstrictequal"><div class="vael-api-toc-name"><code>notDeepStrictEqual</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Assert that <code>actual</code> and <code>expected</code> are not deeply strictly equal.</div></a>
<a class="vael-api-toc-item" href="#throws"><div class="vael-api-toc-name"><code>throws</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Assert that synchronous <code>fn</code> throws an error matching optional <code>error</code> predicate.</div></a>
<a class="vael-api-toc-item" href="#doesnotthrow"><div class="vael-api-toc-name"><code>doesNotThrow</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Assert that synchronous <code>fn</code> does not throw an error.</div></a>
<a class="vael-api-toc-item" href="#rejects"><div class="vael-api-toc-name"><code>rejects</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Assert that <code>fn</code> (or <code>Promise</code> <code>fn</code>) rejects with an error matching optional <code>error</code> predicate.</div></a>
<a class="vael-api-toc-item" href="#doesnotreject"><div class="vael-api-toc-name"><code>doesNotReject</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Assert that <code>fn</code> (or <code>Promise</code> <code>fn</code>) does not reject.</div></a>
<a class="vael-api-toc-item" href="#match"><div class="vael-api-toc-name"><code>match</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Assert that <code>string</code> matches the regular expression <code>regexp</code>.</div></a>
<a class="vael-api-toc-item" href="#doesnotmatch"><div class="vael-api-toc-name"><code>doesNotMatch</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Assert that <code>string</code> does not match the regular expression <code>regexp</code>.</div></a>
<a class="vael-api-toc-item" href="#partialdeepstrictequal"><div class="vael-api-toc-name"><code>partialDeepStrictEqual</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.23</span></span></div><div class="vael-api-toc-desc">Assert that <code>actual</code> partially deep-strict-equals <code>expected</code>.</div></a>
<a class="vael-api-toc-item" href="#iferror"><div class="vael-api-toc-name"><code>ifError</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Throw <code>value</code> if <code>value</code> is not <code>undefined</code> and not <code>null</code>.</div></a>
<a class="vael-api-toc-item" href="#fail"><div class="vael-api-toc-name"><code>fail</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Unconditionally throw an <code>AssertionError</code> (or <code>message</code> if it is an <code>Error</code>).</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Classes (2)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#assertionerror"><div class="vael-api-toc-name"><code>AssertionError</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Error thrown when a <code>node:assert/strict</code> assertion fails.</div></a>
<a class="vael-api-toc-item" href="#assert"><div class="vael-api-toc-name"><code>Assert</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.23</span></span></div><div class="vael-api-toc-desc">Configurable assertion object (<code>new assert.Assert(options)</code>).</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Interfaces (3)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#assertionerroroptions"><div class="vael-api-toc-name"><code>AssertionErrorOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Options accepted by <code>new AssertionError(options)</code>.</div></a>
<a class="vael-api-toc-item" href="#nodestrictassert"><div class="vael-api-toc-name"><code>NodeStrictAssert</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Callable strict <code>assert</code> interface exposing all strict assertion helpers.</div></a>
<a class="vael-api-toc-item" href="#assertoptions"><div class="vael-api-toc-name"><code>AssertOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.23</span></span></div><div class="vael-api-toc-desc">Options accepted by the <code>Assert</code> constructor.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Type Aliases (1)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#assertpredicate"><div class="vael-api-toc-name"><code>AssertPredicate</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Predicate or matcher accepted by <code>throws</code>, <code>doesNotThrow</code>, <code>rejects</code>, and <code>doesNotReject</code>.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Constants (1)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#strict"><div class="vael-api-toc-name"><code>strict</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Self-reference to the strict-mode <code>assert</code> namespace.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Default Export (1)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#default-export-1"><div class="vael-api-toc-name"><code>default export</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Default export: callable strict-mode <code>assert</code> function with all assertion methods attached.</div></a>
</div></div>
</div>

## Functions

### ok

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> ok(value: <span class="vael-tok-kw">unknown</span>, message?: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a>): <span class="vael-tok-kw">asserts</span> value;</code></pre>

Assert that `value` is truthy (`Boolean(value) === true`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td>Value tested for truthiness.</td></tr><tr><td><code>message</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a></code></td><td>Optional failure message or <code>Error</code> instance.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">asserts</span> value</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>AssertionError</code> — when <code>value</code> is falsy.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { ok } from "node:assert/strict";

ok(2 * 3 === 6);
```

### equal

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> equal&lt;T&gt;(
  actual: <span class="vael-tok-kw">unknown</span>,
  expected: T,
  message?: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a>,
): <span class="vael-tok-kw">asserts</span> actual <span class="vael-tok-kw">is</span> T;</code></pre>

Assert strict equality as determined by `Object.is(actual, expected)`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>actual</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td>Observed value.</td></tr><tr><td><code>expected</code></td><td><code class="vael-type-inline">T</code></td><td>Expected value.</td></tr><tr><td><code>message</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a></code></td><td>Optional failure message or <code>Error</code> instance.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">asserts</span> actual <span class="vael-tok-kw">is</span> T</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>AssertionError</code> — when <code>!Object.is(actual, expected)</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { equal } from "node:assert/strict";

equal(42, 42);
```

### notEqual

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> notEqual(actual: <span class="vael-tok-kw">unknown</span>, expected: <span class="vael-tok-kw">unknown</span>, message?: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a>): <span class="vael-tok-kw">void</span>;</code></pre>

Assert strict inequality (`!Object.is(actual, expected)`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>actual</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td>Observed value.</td></tr><tr><td><code>expected</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td>Value that <code>actual</code> must not match under <code>Object.is</code>.</td></tr><tr><td><code>message</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a></code></td><td>Optional failure message or <code>Error</code> instance.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>AssertionError</code> — when <code>Object.is(actual, expected)</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { notEqual } from "node:assert/strict";

notEqual("42", 42);
```

### strictEqual

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> strictEqual&lt;T&gt;(
  actual: <span class="vael-tok-kw">unknown</span>,
  expected: T,
  message?: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a>,
): <span class="vael-tok-kw">asserts</span> actual <span class="vael-tok-kw">is</span> T;</code></pre>

Assert strict equality as determined by `Object.is(actual, expected)`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>actual</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td>Observed value.</td></tr><tr><td><code>expected</code></td><td><code class="vael-type-inline">T</code></td><td>Expected value.</td></tr><tr><td><code>message</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a></code></td><td>Optional failure message or <code>Error</code> instance.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">asserts</span> actual <span class="vael-tok-kw">is</span> T</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>AssertionError</code> — when <code>!Object.is(actual, expected)</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { strictEqual } from "node:assert/strict";

strictEqual("vael", "vael");
```

### notStrictEqual

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> notStrictEqual(actual: <span class="vael-tok-kw">unknown</span>, expected: <span class="vael-tok-kw">unknown</span>, message?: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a>): <span class="vael-tok-kw">void</span>;</code></pre>

Assert strict inequality (`!Object.is(actual, expected)`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>actual</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td>Observed value.</td></tr><tr><td><code>expected</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td>Value that <code>actual</code> must not match under <code>Object.is</code>.</td></tr><tr><td><code>message</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a></code></td><td>Optional failure message or <code>Error</code> instance.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>AssertionError</code> — when <code>Object.is(actual, expected)</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { notStrictEqual } from "node:assert/strict";

notStrictEqual(1, 2);
```

### deepEqual

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> deepEqual&lt;T&gt;(
  actual: <span class="vael-tok-kw">unknown</span>,
  expected: T,
  message?: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a>,
): <span class="vael-tok-kw">asserts</span> actual <span class="vael-tok-kw">is</span> T;</code></pre>

Assert strict deep equality between `actual` and `expected`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>actual</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td>Observed value.</td></tr><tr><td><code>expected</code></td><td><code class="vael-type-inline">T</code></td><td>Expected value.</td></tr><tr><td><code>message</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a></code></td><td>Optional failure message or <code>Error</code> instance.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">asserts</span> actual <span class="vael-tok-kw">is</span> T</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>AssertionError</code> — when values are not deeply strictly equal.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { deepEqual } from "node:assert/strict";

deepEqual({ a: [1, 2] }, { a: [1, 2] });
```

### notDeepEqual

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> notDeepEqual(actual: <span class="vael-tok-kw">unknown</span>, expected: <span class="vael-tok-kw">unknown</span>, message?: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a>): <span class="vael-tok-kw">void</span>;</code></pre>

Assert that `actual` and `expected` are not deeply strictly equal.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>actual</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td>Observed value.</td></tr><tr><td><code>expected</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td>Value that <code>actual</code> must not deeply strictly equal.</td></tr><tr><td><code>message</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a></code></td><td>Optional failure message or <code>Error</code> instance.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>AssertionError</code> — when values are deeply strictly equal.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { notDeepEqual } from "node:assert/strict";

notDeepEqual({ a: 1 }, { a: "1" });
```

### deepStrictEqual

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> deepStrictEqual&lt;T&gt;(
  actual: <span class="vael-tok-kw">unknown</span>,
  expected: T,
  message?: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a>,
): <span class="vael-tok-kw">asserts</span> actual <span class="vael-tok-kw">is</span> T;</code></pre>

Assert strict deep equality between `actual` and `expected`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>actual</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td>Observed value.</td></tr><tr><td><code>expected</code></td><td><code class="vael-type-inline">T</code></td><td>Expected value.</td></tr><tr><td><code>message</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a></code></td><td>Optional failure message or <code>Error</code> instance.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">asserts</span> actual <span class="vael-tok-kw">is</span> T</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>AssertionError</code> — when values are not deeply strictly equal.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { deepStrictEqual } from "node:assert/strict";

deepStrictEqual({ ok: true }, { ok: true });
```

### notDeepStrictEqual

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> notDeepStrictEqual(
  actual: <span class="vael-tok-kw">unknown</span>,
  expected: <span class="vael-tok-kw">unknown</span>,
  message?: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a>,
): <span class="vael-tok-kw">void</span>;</code></pre>

Assert that `actual` and `expected` are not deeply strictly equal.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>actual</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td>Observed value.</td></tr><tr><td><code>expected</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td>Value that <code>actual</code> must not deeply strictly equal.</td></tr><tr><td><code>message</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a></code></td><td>Optional failure message or <code>Error</code> instance.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>AssertionError</code> — when values are deeply strictly equal.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { notDeepStrictEqual } from "node:assert/strict";

notDeepStrictEqual([1, 2], [1, 3]);
```

### throws

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> throws(fn: () =&gt; <span class="vael-tok-kw">unknown</span>, error?: <a class="vael-type-link" href="#assertpredicate">AssertPredicate</a>, message?: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a>): <span class="vael-tok-kw">void</span>;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> throws(fn: () =&gt; <span class="vael-tok-kw">unknown</span>, message: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a>): <span class="vael-tok-kw">void</span>;</code></pre>

Assert that synchronous `fn` throws an error matching optional `error` predicate.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>throws(fn, error?, message?)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>fn</code></td><td><code class="vael-type-inline">() =&gt; <span class="vael-tok-kw">unknown</span></code></td><td>Function expected to throw.</td></tr><tr><td><code>error</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#assertpredicate">AssertPredicate</a></code></td><td>Optional <code>RegExp</code>, constructor, predicate function, or property pattern.</td></tr><tr><td><code>message</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a></code></td><td>Optional failure message or <code>Error</code> instance.</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>throws(fn, message)</code></div><p>Assert that synchronous <code>fn</code> throws an error, failing with <code>message</code>.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>fn</code></td><td><code class="vael-type-inline">() =&gt; <span class="vael-tok-kw">unknown</span></code></td><td>Function expected to throw.</td></tr><tr><td><code>message</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a></code></td><td>Failure message when <code>fn</code> does not throw.</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>AssertionError</code> — when <code>fn</code> does not throw or the error does not match.</li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { throws } from "node:assert/strict";

throws(() => {
  throw new TypeError("invalid");
}, TypeError);
```

```ts
import { throws } from "node:assert/strict";

throws(() => {
  throw new Error("boom");
}, "Expected throw");
```

### doesNotThrow

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> doesNotThrow(
  fn: () =&gt; <span class="vael-tok-kw">unknown</span>,
  error?: <a class="vael-type-link" href="#assertpredicate">AssertPredicate</a>,
  message?: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a>,
): <span class="vael-tok-kw">void</span>;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> doesNotThrow(fn: () =&gt; <span class="vael-tok-kw">unknown</span>, message: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a>): <span class="vael-tok-kw">void</span>;</code></pre>

Assert that synchronous `fn` does not throw an error.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>doesNotThrow(fn, error?, message?)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>fn</code></td><td><code class="vael-type-inline">() =&gt; <span class="vael-tok-kw">unknown</span></code></td><td>Function expected to return without throwing.</td></tr><tr><td><code>error</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#assertpredicate">AssertPredicate</a></code></td><td>Optional error class or <code>RegExp</code> that must not be thrown.</td></tr><tr><td><code>message</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a></code></td><td>Optional failure message or <code>Error</code> instance.</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>doesNotThrow(fn, message)</code></div><p>Assert that synchronous <code>fn</code> does not throw an error, failing with <code>message</code>.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>fn</code></td><td><code class="vael-type-inline">() =&gt; <span class="vael-tok-kw">unknown</span></code></td><td>Function expected to return without throwing.</td></tr><tr><td><code>message</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a></code></td><td>Failure message when <code>fn</code> throws.</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>AssertionError</code> — when <code>fn</code> throws a matching error.</li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { doesNotThrow } from "node:assert/strict";

doesNotThrow(() => JSON.parse('{"ok":true}'), SyntaxError);
```

```ts
import { doesNotThrow } from "node:assert/strict";

doesNotThrow(() => 1 + 1, "Unexpected throw");
```

### rejects

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> rejects(
  fn: (() =&gt; <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;) | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;,
  error?: <a class="vael-type-link" href="#assertpredicate">AssertPredicate</a>,
  message?: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a>,
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> rejects(
  fn: (() =&gt; <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;) | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;,
  message: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a>,
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Assert that `fn` (or `Promise` `fn`) rejects with an error matching optional `error` predicate.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>rejects(fn, error?, message?)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>fn</code></td><td><code class="vael-type-inline">(() =&gt; <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;) | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;</code></td><td>Async function or <code>Promise</code> expected to reject.</td></tr><tr><td><code>error</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#assertpredicate">AssertPredicate</a></code></td><td>Optional <code>RegExp</code>, constructor, predicate function, or property pattern.</td></tr><tr><td><code>message</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a></code></td><td>Optional failure message or <code>Error</code> instance.</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code> — Promise that resolves when rejection matches or rejects with <code>AssertionError</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>rejects(fn, message)</code></div><p>Assert that <code>fn</code> rejects, failing with <code>message</code>.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>fn</code></td><td><code class="vael-type-inline">(() =&gt; <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;) | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;</code></td><td>Async function or <code>Promise</code> expected to reject.</td></tr><tr><td><code>message</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a></code></td><td>Failure message when <code>fn</code> fulfills.</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code> — Promise that resolves on rejection or rejects with <code>AssertionError</code>.</div></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { rejects } from "node:assert/strict";

await rejects(async () => {
  throw new RangeError("bad range");
}, RangeError);
```

```ts
import { rejects } from "node:assert/strict";

await rejects(Promise.reject(new Error("fail")), "Expected rejection");
```

### doesNotReject

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> doesNotReject(
  fn: (() =&gt; <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;) | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;,
  error?: <a class="vael-type-link" href="#assertpredicate">AssertPredicate</a>,
  message?: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a>,
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> doesNotReject(
  fn: (() =&gt; <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;) | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;,
  message: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a>,
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Assert that `fn` (or `Promise` `fn`) does not reject.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>doesNotReject(fn, error?, message?)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>fn</code></td><td><code class="vael-type-inline">(() =&gt; <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;) | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;</code></td><td>Async function or <code>Promise</code> expected to fulfill.</td></tr><tr><td><code>error</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#assertpredicate">AssertPredicate</a></code></td><td>Optional error class or <code>RegExp</code> that must not be rejected with.</td></tr><tr><td><code>message</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a></code></td><td>Optional failure message or <code>Error</code> instance.</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code> — Promise that resolves when <code>fn</code> fulfills or rejects with <code>AssertionError</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>doesNotReject(fn, message)</code></div><p>Assert that <code>fn</code> does not reject, failing with <code>message</code>.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>fn</code></td><td><code class="vael-type-inline">(() =&gt; <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;) | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;</code></td><td>Async function or <code>Promise</code> expected to fulfill.</td></tr><tr><td><code>message</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a></code></td><td>Failure message when <code>fn</code> rejects.</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code> — Promise that resolves when <code>fn</code> fulfills or rejects with <code>AssertionError</code>.</div></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { doesNotReject } from "node:assert/strict";

await doesNotReject(async () => "ok", TypeError);
```

```ts
import { doesNotReject } from "node:assert/strict";

await doesNotReject(Promise.resolve(42), "Unexpected rejection");
```

### match

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> match(<span class="vael-tok-kw">string</span>: <span class="vael-tok-kw">string</span>, regexp: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp" target="_blank" rel="noopener">RegExp</a>, message?: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a>): <span class="vael-tok-kw">void</span>;</code></pre>

Assert that `string` matches the regular expression `regexp`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>string</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>String to test.</td></tr><tr><td><code>regexp</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp" target="_blank" rel="noopener">RegExp</a></code></td><td>Regular expression expected to match.</td></tr><tr><td><code>message</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a></code></td><td>Optional failure message or <code>Error</code> instance.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>AssertionError</code> — when <code>string</code> is not a string or does not match <code>regexp</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { match } from "node:assert/strict";

match("vaeljs", /^vael/);
```

### doesNotMatch

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> doesNotMatch(<span class="vael-tok-kw">string</span>: <span class="vael-tok-kw">string</span>, regexp: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp" target="_blank" rel="noopener">RegExp</a>, message?: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a>): <span class="vael-tok-kw">void</span>;</code></pre>

Assert that `string` does not match the regular expression `regexp`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>string</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>String to test.</td></tr><tr><td><code>regexp</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp" target="_blank" rel="noopener">RegExp</a></code></td><td>Regular expression expected not to match.</td></tr><tr><td><code>message</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a></code></td><td>Optional failure message or <code>Error</code> instance.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>AssertionError</code> — when <code>string</code> matches <code>regexp</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { doesNotMatch } from "node:assert/strict";

doesNotMatch("vaeljs", /\d+/);
```

### partialDeepStrictEqual

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.23</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> partialDeepStrictEqual(
  actual: <span class="vael-tok-kw">unknown</span>,
  expected: <span class="vael-tok-kw">unknown</span>,
  message?: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a>,
): <span class="vael-tok-kw">void</span>;</code></pre>

Assert that `actual` partially deep-strict-equals `expected`.

Every own enumerable property of `expected` must match the corresponding
property of `actual`; `actual` may carry additional properties. Arrays in
`expected` match a prefix of `actual`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>actual</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td>Value under test.</td></tr><tr><td><code>expected</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td>Expected partial shape.</td></tr><tr><td><code>message</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a></code></td><td>Optional failure message or <code>Error</code> instance.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>AssertionError</code> — when the partial comparison fails.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { partialDeepStrictEqual } from "node:assert/strict";

partialDeepStrictEqual({ a: 1, b: 2 }, { a: 1 });
```

### ifError

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> ifError(value: <span class="vael-tok-kw">unknown</span>): <span class="vael-tok-kw">asserts</span> value <span class="vael-tok-kw">is</span> <span class="vael-tok-kw">null</span> | <span class="vael-tok-kw">undefined</span>;</code></pre>

Throw `value` if `value` is not `undefined` and not `null`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td>Error value to check.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">asserts</span> value <span class="vael-tok-kw">is</span> <span class="vael-tok-kw">null</span> | <span class="vael-tok-kw">undefined</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { ifError } from "node:assert/strict";

ifError(null);
ifError(undefined);
```

### fail

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> fail(message?: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a>): <span class="vael-tok-kw">never</span>;</code></pre>

Unconditionally throw an `AssertionError` (or `message` if it is an `Error`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>message</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a></code></td><td>Optional error message or <code>Error</code> instance.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">never</span></code> — Never returns normally.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>AssertionError</code> — always (or the passed <code>Error</code>).</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { fail } from "node:assert/strict";

try {
  fail("unreachable branch");
} catch (err) {
  console.log((err as Error).name);
}
```

## Classes

### AssertionError

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> AssertionError <span class="vael-tok-kw">extends</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> {
  <span class="vael-tok-kw">override</span> name: <span class="vael-tok-str">&quot;AssertionError&quot;</span>;
  code: <span class="vael-tok-str">&quot;ERR_ASSERTION&quot;</span>;
  actual: <span class="vael-tok-kw">unknown</span>;
  expected: <span class="vael-tok-kw">unknown</span>;
  operator: <span class="vael-tok-kw">string</span>;
  generatedMessage: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">constructor</span>(options?: <a class="vael-type-link" href="#assertionerroroptions">AssertionErrorOptions</a>);
}</code></pre>

Error thrown when a `node:assert/strict` assertion fails.

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code><span class="vael-tok-kw">constructor</span>(options?: <a class="vael-type-link" href="#assertionerroroptions">AssertionErrorOptions</a>);</code></pre>

Construct an `AssertionError`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#assertionerroroptions">AssertionErrorOptions</a></code></td><td>Optional failure metadata.</td></tr></tbody></table></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { AssertionError } from "node:assert/strict";

const err = new AssertionError({
  actual: "1",
  expected: 1,
  operator: "strictEqual",
});
console.log(err.code, err.name); // "ERR_ASSERTION", "AssertionError"
```

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>name</code> </td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;AssertionError&quot;</span></code></td><td>Error name (<code>&quot;AssertionError&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>code</code> </td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;ERR_ASSERTION&quot;</span></code></td><td>Machine-readable error code (<code>&quot;ERR_ASSERTION&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>actual</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td>Observed value, when applicable.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>expected</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td>Expected value, when applicable.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>operator</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Assertion operator string.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>generatedMessage</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether the message was auto-generated rather than user-provided.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

### Assert

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.23</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> Assert {
  <span class="vael-tok-kw">constructor</span>(options?: <a class="vael-type-link" href="#assertoptions">AssertOptions</a>);
  <span class="vael-tok-kw">readonly</span> AssertionError: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#assertionerror">AssertionError</a>;
  <span class="vael-tok-kw">readonly</span> equal: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#equal">equal</a>;
  <span class="vael-tok-kw">readonly</span> deepEqual: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#deepequal">deepEqual</a>;
  <span class="vael-tok-kw">readonly</span> notEqual: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#notequal">notEqual</a>;
  <span class="vael-tok-kw">readonly</span> notDeepEqual: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#notdeepequal">notDeepEqual</a>;
  <span class="vael-tok-kw">readonly</span> ok: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#ok">ok</a>;
  <span class="vael-tok-kw">readonly</span> strictEqual: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#strictequal">strictEqual</a>;
  <span class="vael-tok-kw">readonly</span> notStrictEqual: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#notstrictequal">notStrictEqual</a>;
  <span class="vael-tok-kw">readonly</span> deepStrictEqual: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#deepstrictequal">deepStrictEqual</a>;
  <span class="vael-tok-kw">readonly</span> notDeepStrictEqual: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#notdeepstrictequal">notDeepStrictEqual</a>;
  <span class="vael-tok-kw">readonly</span> partialDeepStrictEqual: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#partialdeepstrictequal">partialDeepStrictEqual</a>;
  <span class="vael-tok-kw">readonly</span> throws: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#throws">throws</a>;
  <span class="vael-tok-kw">readonly</span> doesNotThrow: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#doesnotthrow">doesNotThrow</a>;
  <span class="vael-tok-kw">readonly</span> rejects: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#rejects">rejects</a>;
  <span class="vael-tok-kw">readonly</span> doesNotReject: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#doesnotreject">doesNotReject</a>;
  <span class="vael-tok-kw">readonly</span> match: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#match">match</a>;
  <span class="vael-tok-kw">readonly</span> doesNotMatch: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#doesnotmatch">doesNotMatch</a>;
  <span class="vael-tok-kw">readonly</span> ifError: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#iferror">ifError</a>;
  <span class="vael-tok-kw">readonly</span> fail: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#fail">fail</a>;
}</code></pre>

Configurable assertion object (`new assert.Assert(options)`).

<div class="vael-api-sublabel">Example</div>

```ts
import { Assert } from "node:assert/strict";

const strictAssert = new Assert({ strict: true });
strictAssert.strictEqual(1, 1);
```

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code><span class="vael-tok-kw">constructor</span>(options?: <a class="vael-type-link" href="#assertoptions">AssertOptions</a>);</code></pre>

Create a configurable assertion object.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#assertoptions">AssertOptions</a></code></td><td>Mode options (<code>strict</code>, <code>skipPrototype</code>, <code>diff</code>).</td></tr></tbody></table></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Assert } from "node:assert/strict";

const loose = new Assert();
loose.deepEqual({ a: 1 }, { a: 1 });
```

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>AssertionError</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#assertionerror">AssertionError</a></code></td><td><code>AssertionError</code> constructor.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.23</span></td></tr><tr><td><code>equal</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#equal">equal</a></code></td><td>Mode-bound loose/strict equality.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.23</span></td></tr><tr><td><code>deepEqual</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#deepequal">deepEqual</a></code></td><td>Mode-bound loose/strict deep equality.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.23</span></td></tr><tr><td><code>notEqual</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#notequal">notEqual</a></code></td><td>Mode-bound loose/strict inequality.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.23</span></td></tr><tr><td><code>notDeepEqual</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#notdeepequal">notDeepEqual</a></code></td><td>Mode-bound loose/strict deep inequality.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.23</span></td></tr><tr><td><code>ok</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#ok">ok</a></code></td><td>Truthiness assertion.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.23</span></td></tr><tr><td><code>strictEqual</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#strictequal">strictEqual</a></code></td><td>Strict equality assertion.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.23</span></td></tr><tr><td><code>notStrictEqual</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#notstrictequal">notStrictEqual</a></code></td><td>Strict inequality assertion.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.23</span></td></tr><tr><td><code>deepStrictEqual</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#deepstrictequal">deepStrictEqual</a></code></td><td>Strict deep equality assertion.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.23</span></td></tr><tr><td><code>notDeepStrictEqual</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#notdeepstrictequal">notDeepStrictEqual</a></code></td><td>Strict deep inequality assertion.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.23</span></td></tr><tr><td><code>partialDeepStrictEqual</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#partialdeepstrictequal">partialDeepStrictEqual</a></code></td><td>Partial strict deep-equality assertion.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.23</span></td></tr><tr><td><code>throws</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#throws">throws</a></code></td><td>Synchronous throw assertion.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.23</span></td></tr><tr><td><code>doesNotThrow</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#doesnotthrow">doesNotThrow</a></code></td><td>Synchronous non-throw assertion.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.23</span></td></tr><tr><td><code>rejects</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#rejects">rejects</a></code></td><td>Asynchronous rejection assertion.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.23</span></td></tr><tr><td><code>doesNotReject</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#doesnotreject">doesNotReject</a></code></td><td>Asynchronous fulfillment assertion.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.23</span></td></tr><tr><td><code>match</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#match">match</a></code></td><td>Regular-expression match assertion.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.23</span></td></tr><tr><td><code>doesNotMatch</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#doesnotmatch">doesNotMatch</a></code></td><td>Regular-expression non-match assertion.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.23</span></td></tr><tr><td><code>ifError</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#iferror">ifError</a></code></td><td>Throw non-nullish values.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.23</span></td></tr><tr><td><code>fail</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#fail">fail</a></code></td><td>Unconditional failure helper.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.23</span></td></tr></tbody></table></div>

## Interfaces

### AssertionErrorOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> AssertionErrorOptions {
  message?: <span class="vael-tok-kw">string</span>;
  actual?: <span class="vael-tok-kw">unknown</span>;
  expected?: <span class="vael-tok-kw">unknown</span>;
  operator?: <span class="vael-tok-kw">string</span>;
  stackStartFn?: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">unknown</span>;
}</code></pre>

Options accepted by `new AssertionError(options)`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>message</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Custom failure message (overrides generated diff message).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>actual</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td>Observed value.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>expected</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td>Expected value.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>operator</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Assertion operator name.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>stackStartFn</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">(...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">unknown</span></code></td><td>Stack trace starting function excluded from stack frames.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

### NodeStrictAssert

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> NodeStrictAssert {
  (value: <span class="vael-tok-kw">unknown</span>, message?: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a>): <span class="vael-tok-kw">asserts</span> value;
  <span class="vael-tok-kw">readonly</span> AssertionError: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#assertionerror">AssertionError</a>;
  <span class="vael-tok-kw">readonly</span> ok: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#ok">ok</a>;
  <span class="vael-tok-kw">readonly</span> equal: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#equal">equal</a>;
  <span class="vael-tok-kw">readonly</span> notEqual: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#notequal">notEqual</a>;
  <span class="vael-tok-kw">readonly</span> strictEqual: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#strictequal">strictEqual</a>;
  <span class="vael-tok-kw">readonly</span> notStrictEqual: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#notstrictequal">notStrictEqual</a>;
  <span class="vael-tok-kw">readonly</span> deepEqual: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#deepequal">deepEqual</a>;
  <span class="vael-tok-kw">readonly</span> notDeepEqual: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#notdeepequal">notDeepEqual</a>;
  <span class="vael-tok-kw">readonly</span> deepStrictEqual: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#deepstrictequal">deepStrictEqual</a>;
  <span class="vael-tok-kw">readonly</span> notDeepStrictEqual: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#notdeepstrictequal">notDeepStrictEqual</a>;
  <span class="vael-tok-kw">readonly</span> throws: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#throws">throws</a>;
  <span class="vael-tok-kw">readonly</span> doesNotThrow: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#doesnotthrow">doesNotThrow</a>;
  <span class="vael-tok-kw">readonly</span> rejects: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#rejects">rejects</a>;
  <span class="vael-tok-kw">readonly</span> doesNotReject: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#doesnotreject">doesNotReject</a>;
  <span class="vael-tok-kw">readonly</span> match: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#match">match</a>;
  <span class="vael-tok-kw">readonly</span> doesNotMatch: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#doesnotmatch">doesNotMatch</a>;
  <span class="vael-tok-kw">readonly</span> ifError: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#iferror">ifError</a>;
  <span class="vael-tok-kw">readonly</span> fail: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#fail">fail</a>;
  <span class="vael-tok-kw">readonly</span> strict: <a class="vael-type-link" href="#nodestrictassert">NodeStrictAssert</a>;
  <span class="vael-tok-kw">readonly</span> partialDeepStrictEqual: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#partialdeepstrictequal">partialDeepStrictEqual</a>;
  <span class="vael-tok-kw">readonly</span> Assert: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#assert">Assert</a>;
}</code></pre>

Callable strict `assert` interface exposing all strict assertion helpers.

<div class="vael-api-sublabel">Call Signature</div>
<pre class="vael-sig"><code>(value: <span class="vael-tok-kw">unknown</span>, message?: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a>): <span class="vael-tok-kw">asserts</span> value;</code></pre>

Assert that `value` is truthy.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td>Value tested for truthiness.</td></tr><tr><td><code>message</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a></code></td><td>Optional failure message or <code>Error</code> instance to throw.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">asserts</span> value</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>AssertionError</code> — when <code>value</code> is falsy.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import assert from "node:assert/strict";

const token: string | undefined = "abc";
assert(token, "Missing token");
console.log(token.length);
```

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>AssertionError</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#assertionerror">AssertionError</a></code></td><td><code>AssertionError</code> constructor.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>ok</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#ok">ok</a></code></td><td>Alias for <code>assert(value, message)</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>equal</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#equal">equal</a></code></td><td>Strict equality assertion (<code>Object.is</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>notEqual</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#notequal">notEqual</a></code></td><td>Strict inequality assertion (<code>!Object.is</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>strictEqual</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#strictequal">strictEqual</a></code></td><td>Strict equality assertion (<code>Object.is</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>notStrictEqual</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#notstrictequal">notStrictEqual</a></code></td><td>Strict inequality assertion (<code>!Object.is</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>deepEqual</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#deepequal">deepEqual</a></code></td><td>Strict deep equality assertion.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>notDeepEqual</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#notdeepequal">notDeepEqual</a></code></td><td>Strict deep inequality assertion.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>deepStrictEqual</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#deepstrictequal">deepStrictEqual</a></code></td><td>Strict deep equality assertion.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>notDeepStrictEqual</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#notdeepstrictequal">notDeepStrictEqual</a></code></td><td>Strict deep inequality assertion.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>throws</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#throws">throws</a></code></td><td>Synchronous throw assertion.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>doesNotThrow</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#doesnotthrow">doesNotThrow</a></code></td><td>Synchronous non-throw assertion.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>rejects</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#rejects">rejects</a></code></td><td>Asynchronous rejection assertion.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>doesNotReject</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#doesnotreject">doesNotReject</a></code></td><td>Asynchronous fulfillment assertion.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>match</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#match">match</a></code></td><td>Regular expression match assertion.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>doesNotMatch</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#doesnotmatch">doesNotMatch</a></code></td><td>Regular expression non-match assertion.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>ifError</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#iferror">ifError</a></code></td><td>Throw <code>value</code> if it is neither <code>null</code> nor <code>undefined</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>fail</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#fail">fail</a></code></td><td>Unconditional assertion failure helper.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>strict</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#nodestrictassert">NodeStrictAssert</a></code></td><td>Self-reference to strict assertion mode.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>partialDeepStrictEqual</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#partialdeepstrictequal">partialDeepStrictEqual</a></code></td><td>Partial strict deep-equality assertion.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.23</span></td></tr><tr><td><code>Assert</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#assert">Assert</a></code></td><td>Configurable <code>Assert</code> constructor.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.23</span></td></tr></tbody></table></div>

### AssertOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.23</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> AssertOptions {
  strict?: <span class="vael-tok-kw">boolean</span>;
  skipPrototype?: <span class="vael-tok-kw">boolean</span>;
  diff?: <span class="vael-tok-kw">string</span>;
}</code></pre>

Options accepted by the `Assert` constructor.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>strict</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Use strict-mode equality semantics.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.23</span></td></tr><tr><td><code>skipPrototype</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Ignore prototype differences in deep comparisons.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.23</span></td></tr><tr><td><code>diff</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Failure-message diff style recorded on <code>AssertionError.diff</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.23</span></td></tr></tbody></table></div>

## Type Aliases

### AssertPredicate

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> AssertPredicate =
  | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp" target="_blank" rel="noopener">RegExp</a>
  | (abstract <span class="vael-tok-kw">new</span> (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">any</span>)
  | ((thrown: <span class="vael-tok-kw">unknown</span>) =&gt; <span class="vael-tok-kw">boolean</span>)
  | <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;;</code></pre>

Predicate or matcher accepted by `throws`, `doesNotThrow`, `rejects`, and `doesNotReject`.

## Constants

### strict

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> strict: <a class="vael-type-link" href="#nodestrictassert">NodeStrictAssert</a>;</code></pre>

Self-reference to the strict-mode `assert` namespace.

## Default Export

### default export

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">default</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">const</span> _default: <a class="vael-type-link" href="#nodestrictassert">NodeStrictAssert</a>;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">default</span> _default;</code></pre>

Default export: callable strict-mode `assert` function with all assertion methods attached.
