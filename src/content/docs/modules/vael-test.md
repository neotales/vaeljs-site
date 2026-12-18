---
title: "vael:test"
description: "Sequential registration-based test runner and reporting API."
---

Sequential registration-based test runner and reporting API.

Available in both `vjs` (`vaeljs`) and `vjs-lite` (`vaeljs-lite`) runtimes.
The default per-test timeout is 30 seconds in builds with host timers
(enabled by default in `vjs` and native `vjs-lite`). Without host timers
(`wasm32` or builds without `timers`), an explicit `timeout` option throws
`VAEL_TEST_NO_TIMER` at registration and an async test result fails closed
with `VAEL_TEST_NO_TIMER` instead of hanging; synchronous tests still run.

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
<div class="vael-api-toc-cat">Interfaces (4)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#testoptions"><div class="vael-api-toc-name"><code>TestOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Options accepted by <code>test(name, fn, options)</code>.</div></a>
<a class="vael-api-toc-item" href="#testcontext"><div class="vael-api-toc-name"><code>TestContext</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Context passed to a test callback.</div></a>
<a class="vael-api-toc-item" href="#runoptions"><div class="vael-api-toc-name"><code>RunOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Options accepted by <code>run(options)</code>.</div></a>
<a class="vael-api-toc-item" href="#testreport"><div class="vael-api-toc-name"><code>TestReport</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Cumulative summary returned by <code>run(options)</code>.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Type Aliases (2)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#testerrorcode"><div class="vael-api-toc-name"><code>TestErrorCode</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Error codes thrown by <code>vael:test</code> operations on <code>Error.code</code>.</div></a>
<a class="vael-api-toc-item" href="#testcallback"><div class="vael-api-toc-name"><code>TestCallback</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Test callback. Zero-argument functions are assignable to this signature.</div></a>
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
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> test(name: <span class="vael-tok-kw">string</span>, fn: <a class="vael-type-link" href="#testcallback">TestCallback</a>, options?: <a class="vael-type-link" href="#testoptions">TestOptions</a>): <span class="vael-tok-kw">void</span>;</code></pre>

Register a pending test case (fails the run because no callback was supplied).

Register a test case to execute on the next `run()`.

Generator functions are rejected with `VAEL_TEST_UNSUPPORTED`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Non-blank test name.</td></tr><tr><td><code>fn</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#testcallback">TestCallback</a></code></td><td>Synchronous or async test body.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#testoptions">TestOptions</a></code></td><td>Optional registration options (<code>{ timeout, skip, settle }</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on invalid <code>name</code>.<br><br>on invalid arguments or unknown options.</li><li><code>Error</code> — with <code>code</code> <code>&quot;VAEL_TEST_DURING_RUN&quot;</code> or <code>&quot;VAEL_TEST_LIMIT&quot;</code>.<br><br>with <code>code</code> <code>&quot;VAEL_TEST_DURING_RUN&quot;</code>, <code>&quot;VAEL_TEST_LIMIT&quot;</code>, <code>&quot;VAEL_TEST_UNSUPPORTED&quot;</code>, or <code>&quot;VAEL_TEST_NO_TIMER&quot;</code>.</li><li><code>RangeError</code> — when <code>timeout</code> is not a positive integer in range.</li></ul></div>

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

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#runoptions">RunOptions</a></code></td><td>Optional <code>{ throwOnFailure, settle, settleMs }</code> flags.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#testreport">TestReport</a>&gt;</code> — Promise resolving to the cumulative <code>TestReport</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on invalid options.</li><li><code>RangeError</code> — when <code>settleMs</code> or <code>settle.ms</code> is out of range.</li><li><code>Error</code> — with <code>code = &quot;VAEL_TEST_ALREADY_RUNNING&quot;</code> if re-entered.</li><li><code>TestFailureError</code> — (<code>code = &quot;VAEL_TEST_FAILURES&quot;</code>) when <code>throwOnFailure</code> is <code>true</code> and any failure, pending test, unhandled rejection, or unsettled work was recorded.</li></ul></div>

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
  skip?: <span class="vael-tok-kw">boolean</span> | <span class="vael-tok-kw">string</span>;
  settle?: <span class="vael-tok-kw">boolean</span>;
}</code></pre>

Options accepted by `test(name, fn, options)`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>timeout</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Per-test timeout in milliseconds (<code>1..=2_147_483_647</code>, default <code>30_000</code> when host timers are available). A non-integer or out-of-range value throws <code>RangeError</code>.<br><br>Supported in <code>vjs</code> and native <code>vjs-lite</code> builds with <code>timers</code>; throws <code>VAEL_TEST_NO_TIMER</code> when host timers are absent (such as <code>wasm32</code> or builds without <code>timers</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>skip</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span> | <span class="vael-tok-kw">string</span></code></td><td>Skip this test without running its callback; <code>true</code> or a string reason counts as skipped in <code>TestReport.skipped</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>settle</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>When <code>false</code>, exempts only unsettled work created while this test runs from the final event-loop settle check (default: <code>true</code>). A sibling test that does not opt out still fails the run if it leaves refed work.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr></tbody></table></div>

### TestContext

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> TestContext {
  <span class="vael-tok-kw">readonly</span> name: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> signal: {
      <span class="vael-tok-kw">readonly</span> aborted: <span class="vael-tok-kw">boolean</span>;
      <span class="vael-tok-kw">readonly</span> reason: <span class="vael-tok-kw">unknown</span>;
      addEventListener(<span class="vael-tok-kw">type</span>: <span class="vael-tok-str">&quot;abort&quot;</span>, listener: (event: { <span class="vael-tok-kw">type</span>: <span class="vael-tok-str">&quot;abort&quot;</span>; target: <span class="vael-tok-kw">unknown</span> }) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">void</span>;
      removeEventListener(<span class="vael-tok-kw">type</span>: <span class="vael-tok-str">&quot;abort&quot;</span>, listener: (event: { <span class="vael-tok-kw">type</span>: <span class="vael-tok-str">&quot;abort&quot;</span>; target: <span class="vael-tok-kw">unknown</span> }) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">void</span>;
    };
  diagnostic(message: <span class="vael-tok-kw">unknown</span>): <span class="vael-tok-kw">void</span>;
}</code></pre>

Context passed to a test callback.

A zero-argument callback remains assignable. `signal` is a minimal abort
controller surface, not a platform `AbortSignal`: it has `aborted`,
`reason`, `addEventListener("abort", listener)`, and
`removeEventListener`. It does not implement `throwIfAborted`, `any`, or
the event-target inheritance chain. The runner aborts it when the test
settles or times out.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>name</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>The registered test name, TAP-escaped.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>signal</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline">{
      <span class="vael-tok-kw">readonly</span> aborted: <span class="vael-tok-kw">boolean</span>;
      <span class="vael-tok-kw">readonly</span> reason: <span class="vael-tok-kw">unknown</span>;
      addEventListener(<span class="vael-tok-kw">type</span>: <span class="vael-tok-str">&quot;abort&quot;</span>, listener: (event: { <span class="vael-tok-kw">type</span>: <span class="vael-tok-str">&quot;abort&quot;</span>; target: <span class="vael-tok-kw">unknown</span> }) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">void</span>;
      removeEventListener(<span class="vael-tok-kw">type</span>: <span class="vael-tok-str">&quot;abort&quot;</span>, listener: (event: { <span class="vael-tok-kw">type</span>: <span class="vael-tok-str">&quot;abort&quot;</span>; target: <span class="vael-tok-kw">unknown</span> }) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">void</span>;
    }</code></td><td>Abort signal for this test. <code>aborted</code> becomes true when the test settles or times out. Only the <code>&quot;abort&quot;</code> event is delivered, and listeners are invoked as functions rather than through <code>EventTarget</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### TestContext.diagnostic

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>diagnostic(message: <span class="vael-tok-kw">unknown</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Write one TAP diagnostic line. Control characters are escaped and the
line is bounded by the diagnostic byte budget.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>message</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import test from "vael:test";

test("notes a detail", (ctx) => {
  ctx.diagnostic("checked the fixture");
});
```

### RunOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> RunOptions {
  throwOnFailure?: <span class="vael-tok-kw">boolean</span>;
  settle?: <span class="vael-tok-kw">boolean</span> | { <span class="vael-tok-kw">readonly</span> ms?: <span class="vael-tok-kw">number</span> };
  settleMs?: <span class="vael-tok-kw">number</span>;
  filter?: <span class="vael-tok-kw">string</span>;
}</code></pre>

Options accepted by `run(options)`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>throwOnFailure</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Throw <code>TestFailureError</code> (<code>code = &quot;VAEL_TEST_FAILURES&quot;</code>) if the cumulative report contains any failure, pending test, unhandled rejection, or unsettled event-loop work (default: <code>true</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>settle</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span> | { <span class="vael-tok-kw">readonly</span> ms?: <span class="vael-tok-kw">number</span> }</code></td><td>Run a bounded event-loop settle drain after tests finish (default: <code>false</code>). Intended for the runtime's final pass after entry module evaluation. An object form <code>{ ms }</code> selects the drain budget in milliseconds.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>settleMs</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Settle drain budget in milliseconds (<code>1..=60_000</code>, default <code>100</code>). Setting this implies <code>settle: true</code> unless <code>settle</code> is explicitly <code>false</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>filter</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Run only tests whose name contains this substring; non-matching tests are reported as skipped (<code># SKIP filter</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr></tbody></table></div>

### TestReport

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> TestReport {
  total: <span class="vael-tok-kw">number</span>;
  passed: <span class="vael-tok-kw">number</span>;
  failed: <span class="vael-tok-kw">number</span>;
  pending: <span class="vael-tok-kw">number</span>;
  skipped: <span class="vael-tok-kw">number</span>;
  unhandled: <span class="vael-tok-kw">number</span>;
  unsettled: <span class="vael-tok-num">0</span> | <span class="vael-tok-num">1</span>;
  failures: <span class="vael-tok-kw">string</span>[];
  suppressed: <span class="vael-tok-kw">number</span>;
}</code></pre>

Cumulative summary returned by `run(options)`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>total</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Total number of registered tests executed.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>passed</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Count of passing tests.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>failed</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Count of failing tests.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>pending</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Count of pending tests (registered without a callback).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>skipped</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Count of skipped, filtered, or todo tests from the managed <code>node:test</code> adapter or <code>test.skip</code>/<code>test.todo</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>unhandled</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Count of unhandled Promise rejections observed during the run.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>unsettled</code> </td><td><code class="vael-type-inline"><span class="vael-tok-num">0</span> | <span class="vael-tok-num">1</span></code></td><td><code>1</code> when the bounded event-loop settle drain still reported work, otherwise <code>0</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>failures</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span>[]</code></td><td>Formatted failure messages for all retained failing/pending/unhandled items; bounded in count and bytes.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>suppressed</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Count of failure lines omitted after the retention budget was reached.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr></tbody></table></div>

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
  | <span class="vael-tok-str">&quot;VAEL_TEST_TIMEOUT&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_TEST_CYCLE&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_TEST_CHAIN&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_TEST_OBSERVE&quot;</span>;</code></pre>

Error codes thrown by `vael:test` operations on `Error.code`.

### TestCallback

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> TestCallback = (ctx?: <a class="vael-type-link" href="#testcontext">TestContext</a>) =&gt; <span class="vael-tok-kw">void</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Test callback. Zero-argument functions are assignable to this signature.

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
