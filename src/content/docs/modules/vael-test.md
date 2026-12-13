---
title: "vael:test"
description: "Sequential registration-based test runner and reporting API."
---

Sequential registration-based test runner and reporting API.

Available in both `vjs` (`vaeljs`) and `vjs-lite` (`vaeljs-lite`) runtimes.
Note that `TestOptions.timeout` requires host timers (enabled by default in
`vjs` and native `vjs-lite`; throws `VAEL_TEST_NO_TIMER` when timers are
disabled or on `wasm32`).

<div class="vael-api-header-card">
  <div class="vael-api-header-row">
    <span class="vael-api-spec"><code>import ... from "vael:test"</code></span>
    <div class="vael-api-pills"><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span> <span class="vael-pill vael-pill-v8">vjs (V8)</span> <span class="vael-pill vael-pill-lite">vjs-lite (QuickJS)</span></div>
  </div>
  <div class="vael-api-feature"><strong>Cargo feature:</strong> Always enabled in <code>vaeljs-core</code>; <code>vael-test</code> (default) in <code>vaeljs-lite-core</code></div>
  <div class="vael-api-note">The <code>{ timeout }</code> test option is supported in both <code>vjs</code> and native <code>vjs-lite</code> (<code>timers</code> feature); <code>wasm32</code> and <code>--no-default-features</code> builds without <code>timers</code> reject <code>{ timeout }</code> with <code>VAEL_TEST_NO_TIMER</code>.</div>
</div>

## Example

```ts
import assert from "vael:assert";
import test, { run } from "vael:test";

test("addition works", () => {
  assert.strictEquals(2 + 2, 4);
});

const report = await run({ throwOnFailure: false });
console.log(report.passed, report.total);
```

<div class="vael-api-toc">
<div class="vael-api-toc-title">API Symbols</div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Functions (2)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#test"><div class="vael-api-toc-name"><code>test</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Register a pending test case (fails the run because no callback was supplied).</div></a>
<a class="vael-api-toc-item" href="#run"><div class="vael-api-toc-name"><code>run</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Execute queued tests in registration order and return the cumulative <code>TestReport</code>.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Classes (1)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#testfailureerror"><div class="vael-api-toc-name"><code>TestFailureError</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Error thrown by <code>run()</code> when <code>throwOnFailure</code> is <code>true</code> and any test failed, was pending, or left unhandled/unsettled work.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Interfaces (3)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#testoptions"><div class="vael-api-toc-name"><code>TestOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Options accepted by <code>test(name, fn, options)</code>.</div></a>
<a class="vael-api-toc-item" href="#runoptions"><div class="vael-api-toc-name"><code>RunOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Options accepted by <code>run(options)</code>.</div></a>
<a class="vael-api-toc-item" href="#testreport"><div class="vael-api-toc-name"><code>TestReport</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Cumulative summary returned by <code>run(options)</code>.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Type Aliases (1)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#testerrorcode"><div class="vael-api-toc-name"><code>TestErrorCode</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Error codes thrown by <code>vael:test</code> operations on <code>Error.code</code>.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Constants (1)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#max_tests"><div class="vael-api-toc-name"><code>MAX_TESTS</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Maximum number of tests that can be registered in one runtime (<code>10_000</code>).</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Default Export (1)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#default-export-1"><div class="vael-api-toc-name"><code>default export</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Default export: the <code>test</code> registration function.</div></a>
</div></div>
</div>

## Functions

### test

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> test(name: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">void</span>;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> test(name: <span class="vael-tok-kw">string</span>, fn: () =&gt; <span class="vael-tok-kw">unknown</span>, options?: <a class="vael-type-link" href="#testoptions">TestOptions</a>): <span class="vael-tok-kw">void</span>;</code></pre>

Register a pending test case (fails the run because no callback was supplied).

Register a test case to execute on the next `run()`.

Generator functions are rejected with `VAEL_TEST_UNSUPPORTED`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Non-blank test name.</td></tr><tr><td><code>fn</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">() =&gt; <span class="vael-tok-kw">unknown</span></code></td><td>Synchronous or async test body.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#testoptions">TestOptions</a></code></td><td>Optional registration options (<code>{ timeout }</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on invalid <code>name</code>.<br><br>on invalid arguments or unknown options.</li><li><code>Error</code> — with <code>code</code> <code>&quot;VAEL_TEST_DURING_RUN&quot;</code> or <code>&quot;VAEL_TEST_LIMIT&quot;</code>.<br><br>with <code>code</code> <code>&quot;VAEL_TEST_DURING_RUN&quot;</code>, <code>&quot;VAEL_TEST_LIMIT&quot;</code>, <code>&quot;VAEL_TEST_UNSUPPORTED&quot;</code>, or <code>&quot;VAEL_TEST_NO_TIMER&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import assert from "vael:assert";
import { test } from "vael:test";

test("adds numbers", () => {
  assert.strictEquals(1 + 2, 3);
});
```

```ts
import assert from "vael:assert";
import { test } from "vael:test";

test("completes within timeout", async () => {
  const value = await Promise.resolve("ok");
  assert.strictEquals(value, "ok");
}, { timeout: 5000 });
```

```ts
import { test } from "vael:test";

// Register a pending test (marks the run failed until implemented)
test("todo: handle edge case");
```

```ts
import assert from "vael:assert";
import { test } from "vael:test";

test("async work resolves", async () => {
  const value = await Promise.resolve(123);
  assert.strictEquals(value, 123);
});
```

### run

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> run(options?: <a class="vael-type-link" href="#runoptions">RunOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#testreport">TestReport</a>&gt;;</code></pre>

Execute queued tests in registration order and return the cumulative
`TestReport`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#runoptions">RunOptions</a></code></td><td>Optional <code>{ throwOnFailure, settle }</code> flags.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#testreport">TestReport</a>&gt;</code> — Promise resolving to the cumulative <code>TestReport</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on invalid options.</li><li><code>Error</code> — with <code>code = &quot;VAEL_TEST_ALREADY_RUNNING&quot;</code> if re-entered.</li><li><code>TestFailureError</code> — (<code>code = &quot;VAEL_TEST_FAILURES&quot;</code>) when <code>throwOnFailure</code> is <code>true</code> and any failure, pending test, unhandled rejection, or unsettled work was recorded.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { run } from "vael:test";

const report = await run({ throwOnFailure: false });
console.log(report.passed, report.failed);
```

## Classes

### TestFailureError

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> TestFailureError <span class="vael-tok-kw">extends</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> {
  <span class="vael-tok-kw">override</span> name: <span class="vael-tok-str">&quot;TestFailureError&quot;</span>;
  code: <span class="vael-tok-str">&quot;VAEL_TEST_FAILURES&quot;</span>;
  failures: <span class="vael-tok-kw">string</span>[];
  <span class="vael-tok-kw">constructor</span>(message: <span class="vael-tok-kw">string</span>, failures: <span class="vael-tok-kw">string</span>[]);
}</code></pre>

Error thrown by `run()` when `throwOnFailure` is `true` and any test
failed, was pending, or left unhandled/unsettled work.

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code><span class="vael-tok-kw">constructor</span>(message: <span class="vael-tok-kw">string</span>, failures: <span class="vael-tok-kw">string</span>[]);</code></pre>

Construct a `TestFailureError`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>message</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Summary failure message.</td></tr><tr><td><code>failures</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span>[]</code></td><td>Individual formatted failure strings.</td></tr></tbody></table></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { TestFailureError } from "vael:test";

const err = new TestFailureError("1 test failed", ["math: expected 4, got 5"]);
console.log(err.code, err.failures.length); // "VAEL_TEST_FAILURES" 1
```

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>name</code> </td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;TestFailureError&quot;</span></code></td><td>Error name (<code>&quot;TestFailureError&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>code</code> </td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;VAEL_TEST_FAILURES&quot;</span></code></td><td>Machine-readable error code (<code>&quot;VAEL_TEST_FAILURES&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>failures</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span>[]</code></td><td>Formatted failure messages.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr></tbody></table></div>

## Interfaces

### TestOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> TestOptions {
  timeout?: <span class="vael-tok-kw">number</span>;
}</code></pre>

Options accepted by `test(name, fn, options)`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>timeout</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Per-test timeout in milliseconds (<code>1..=2_147_483_647</code>, default <code>30_000</code> in <code>vjs</code> V8).<br><br>Supported in <code>vjs</code> and native <code>vjs-lite</code> builds with <code>timers</code>; throws <code>VAEL_TEST_NO_TIMER</code> when host timers are absent (such as <code>wasm32</code> or builds without <code>timers</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr></tbody></table></div>

### RunOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> RunOptions {
  throwOnFailure?: <span class="vael-tok-kw">boolean</span>;
  settle?: <span class="vael-tok-kw">boolean</span>;
}</code></pre>

Options accepted by `run(options)`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>throwOnFailure</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Throw <code>TestFailureError</code> (<code>code = &quot;VAEL_TEST_FAILURES&quot;</code>) if the cumulative report contains any failure, pending test, unhandled rejection, or unsettled event-loop work (default: <code>true</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>settle</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Run a bounded event-loop settle drain after tests finish (default: <code>false</code>). Intended for the runtime's final pass after entry module evaluation.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr></tbody></table></div>

### TestReport

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> TestReport {
  total: <span class="vael-tok-kw">number</span>;
  passed: <span class="vael-tok-kw">number</span>;
  failed: <span class="vael-tok-kw">number</span>;
  pending: <span class="vael-tok-kw">number</span>;
  skipped: <span class="vael-tok-kw">number</span>;
  unhandled: <span class="vael-tok-kw">number</span>;
  unsettled: <span class="vael-tok-kw">number</span>;
  failures: <span class="vael-tok-kw">string</span>[];
}</code></pre>

Cumulative summary returned by `run(options)`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>total</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Total number of registered tests executed.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>passed</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Count of passing tests.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>failed</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Count of failing tests.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>pending</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Count of pending tests (registered without a callback).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>skipped</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Count of skipped, filtered, or todo tests from the managed <code>node:test</code> adapter.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>unhandled</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Count of unhandled Promise rejections observed during the run.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>unsettled</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Count of unsettled async test promises.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>failures</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span>[]</code></td><td>Formatted failure messages for all failing/pending/unhandled items.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr></tbody></table></div>

## Type Aliases

### TestErrorCode

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> TestErrorCode =
  | <span class="vael-tok-str">&quot;VAEL_TEST_FAILURES&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_TEST_DURING_RUN&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_TEST_ALREADY_RUNNING&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_TEST_LIMIT&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_TEST_UNSUPPORTED&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_TEST_NO_TIMER&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_TEST_PENDING&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_TEST_CYCLE&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_TEST_CHAIN&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_TEST_OBSERVE&quot;</span>;</code></pre>

Error codes thrown by `vael:test` operations on `Error.code`.

## Constants

### MAX_TESTS

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> MAX_TESTS: <span class="vael-tok-num">10000</span>;</code></pre>

Maximum number of tests that can be registered in one runtime (`10_000`).

## Default Export

### default export

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">default</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">default</span> test;</code></pre>

Default export: the `test` registration function.
