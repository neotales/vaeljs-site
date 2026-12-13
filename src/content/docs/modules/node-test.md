---
title: "node:test"
description: "Node-compatible test registration, hooks, subtests, and function mocking."
---

Node-compatible test registration, hooks, subtests, and function mocking.

<div class="vael-api-header-card">
  <div class="vael-api-header-row">
    <span class="vael-api-spec"><code>import ... from "node:test"</code></span>
    <div class="vael-api-pills"><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span> <span class="vael-pill vael-pill-v8">vjs (V8)</span> <span class="vael-pill vael-pill-lite">vjs-lite (QuickJS)</span></div>
  </div>
  <div class="vael-api-feature"><strong>Cargo feature:</strong> <code>node-compat</code> (enabled by default; disable with <code>--no-node-compat</code>)</div>
  <div class="vael-api-note">Node-compatible test registration, hooks, subtests, and function mocking integrated into CLI <code>test</code> runs on <code>vjs</code> and native <code>vjs-lite</code>; not available on <code>wasm32</code>.</div>
</div>

<div class="vael-api-toc">
<div class="vael-api-toc-title">API Symbols</div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Interfaces (10)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#testoptions"><div class="vael-api-toc-name"><code>TestOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#testcontext"><div class="vael-api-toc-name"><code>TestContext</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#registertest"><div class="vael-api-toc-name"><code>RegisterTest</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#testregistration"><div class="vael-api-toc-name"><code>TestRegistration</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#suitecontext"><div class="vael-api-toc-name"><code>SuiteContext</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#registersuite"><div class="vael-api-toc-name"><code>RegisterSuite</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#suiteregistration"><div class="vael-api-toc-name"><code>SuiteRegistration</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#mockcall"><div class="vael-api-toc-name"><code>MockCall</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#mockcontext"><div class="vael-api-toc-name"><code>MockContext</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#mocktracker"><div class="vael-api-toc-name"><code>MockTracker</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></span></div><div class="vael-api-toc-desc"></div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Type Aliases (5)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#hookoptions"><div class="vael-api-toc-name"><code>HookOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#testfn"><div class="vael-api-toc-name"><code>TestFn</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#suitefn"><div class="vael-api-toc-name"><code>SuiteFn</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#hook"><div class="vael-api-toc-name"><code>Hook</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#mocked"><div class="vael-api-toc-name"><code>Mocked</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></span></div><div class="vael-api-toc-desc"></div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Constants (9)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#test"><div class="vael-api-toc-name"><code>test</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#it"><div class="vael-api-toc-name"><code>it</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#describe"><div class="vael-api-toc-name"><code>describe</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></span></div><div class="vael-api-toc-desc">Register a suite and collect its children synchronously.</div></a>
<a class="vael-api-toc-item" href="#suite"><div class="vael-api-toc-name"><code>suite</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#before"><div class="vael-api-toc-name"><code>before</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#after"><div class="vael-api-toc-name"><code>after</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#beforeeach"><div class="vael-api-toc-name"><code>beforeEach</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#aftereach"><div class="vael-api-toc-name"><code>afterEach</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#mock"><div class="vael-api-toc-name"><code>mock</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></span></div><div class="vael-api-toc-desc"></div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Default Export (1)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#default-export-1"><div class="vael-api-toc-name"><code>default export</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></span></div><div class="vael-api-toc-desc">Default export of <code>node:test</code>.</div></a>
</div></div>
</div>

## Interfaces

### TestOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> TestOptions {
  skip?: <span class="vael-tok-kw">boolean</span> | <span class="vael-tok-kw">string</span>;
  todo?: <span class="vael-tok-kw">boolean</span> | <span class="vael-tok-kw">string</span>;
  only?: <span class="vael-tok-kw">boolean</span>;
  timeout?: <span class="vael-tok-kw">number</span>;
  concurrency?: <span class="vael-tok-kw">boolean</span> | <span class="vael-tok-kw">number</span>;
  signal?: AbortSignal;
}</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>skip</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span> | <span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></td></tr><tr><td><code>todo</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span> | <span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></td></tr><tr><td><code>only</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></td></tr><tr><td><code>timeout</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Deadline in milliseconds; zero disables it.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></td></tr><tr><td><code>concurrency</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span> | <span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></td></tr><tr><td><code>signal</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">AbortSignal</code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></td></tr></tbody></table></div>

### TestContext

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> TestContext {
  <span class="vael-tok-kw">readonly</span> name: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> signal: AbortSignal;
  <span class="vael-tok-kw">readonly</span> assert: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:assert/strict&quot;</span>).<span class="vael-tok-kw">default</span>;
  <span class="vael-tok-kw">readonly</span> mock: <a class="vael-type-link" href="#mocktracker">MockTracker</a>;
  test: <a class="vael-type-link" href="#testregistration">TestRegistration</a>;
  skip(message?: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">void</span>;
  todo(message?: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">void</span>;
  diagnostic(message: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">void</span>;
  plan(count: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">void</span>;
  before: <a class="vael-type-link" href="#hook">Hook</a>;
  after: <a class="vael-type-link" href="#hook">Hook</a>;
  beforeEach: <a class="vael-type-link" href="#hook">Hook</a>;
  afterEach: <a class="vael-type-link" href="#hook">Hook</a>;
}</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>name</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></td></tr><tr><td><code>signal</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline">AbortSignal</code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></td></tr><tr><td><code>assert</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:assert/strict&quot;</span>).<span class="vael-tok-kw">default</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></td></tr><tr><td><code>mock</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#mocktracker">MockTracker</a></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></td></tr><tr><td><code>test</code> </td><td><code class="vael-type-inline"><a class="vael-type-link" href="#testregistration">TestRegistration</a></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></td></tr><tr><td><code>before</code> </td><td><code class="vael-type-inline"><a class="vael-type-link" href="#hook">Hook</a></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></td></tr><tr><td><code>after</code> </td><td><code class="vael-type-inline"><a class="vael-type-link" href="#hook">Hook</a></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></td></tr><tr><td><code>beforeEach</code> </td><td><code class="vael-type-inline"><a class="vael-type-link" href="#hook">Hook</a></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></td></tr><tr><td><code>afterEach</code> </td><td><code class="vael-type-inline"><a class="vael-type-link" href="#hook">Hook</a></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### TestContext.skip

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span></div>
<pre class="vael-sig"><code>skip(message?: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">void</span>;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>message</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import test from "node:test";
test("optional", (t) => { t.skip("fixture unavailable"); });
```

#### TestContext.todo

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span></div>
<pre class="vael-sig"><code>todo(message?: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">void</span>;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>message</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import test from "node:test";
test("pending case", (t) => { t.todo("not implemented"); });
```

#### TestContext.diagnostic

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span></div>
<pre class="vael-sig"><code>diagnostic(message: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">void</span>;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>message</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import test from "node:test";
test("trace", (t) => t.diagnostic("finished setup"));
```

#### TestContext.plan

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span></div>
<pre class="vael-sig"><code>plan(count: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Checks the number of calls through `t.assert` plus completed subtests when this test finishes.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>count</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import test from "node:test";
test("counted assertion", (t) => { t.plan(1); t.assert.ok(true); });
```

### RegisterTest

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> RegisterTest&lt;Result = <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;&gt; {
  (name: <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#testoptions">TestOptions</a>, fn?: <a class="vael-type-link" href="#testfn">TestFn</a>): Result;
  (name: <span class="vael-tok-kw">string</span>, fn: <a class="vael-type-link" href="#testfn">TestFn</a>): Result;
  (fn: <a class="vael-type-link" href="#testfn">TestFn</a>): Result;
  (options: <a class="vael-type-link" href="#testoptions">TestOptions</a>, fn: <a class="vael-type-link" href="#testfn">TestFn</a>): Result;
}</code></pre>

<div class="vael-api-sublabel">Call Signature</div>
<pre class="vael-sig"><code>(name: <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#testoptions">TestOptions</a>, fn?: <a class="vael-type-link" href="#testfn">TestFn</a>): Result;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#testoptions">TestOptions</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>fn</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#testfn">TestFn</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">Result</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import test from "node:test";
test("bounded", { timeout: 100 }, (t) => t.assert.ok(true));
```

<div class="vael-api-sublabel">Call Signature</div>
<pre class="vael-sig"><code>(name: <span class="vael-tok-kw">string</span>, fn: <a class="vael-type-link" href="#testfn">TestFn</a>): Result;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>fn</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#testfn">TestFn</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">Result</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import test from "node:test";
test("named", (t) => t.assert.ok(true));
```

<div class="vael-api-sublabel">Call Signature</div>
<pre class="vael-sig"><code>(fn: <a class="vael-type-link" href="#testfn">TestFn</a>): Result;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>fn</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#testfn">TestFn</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">Result</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import test from "node:test";
test(function named(t) { t.assert.ok(true); });
```

<div class="vael-api-sublabel">Call Signature</div>
<pre class="vael-sig"><code>(options: <a class="vael-type-link" href="#testoptions">TestOptions</a>, fn: <a class="vael-type-link" href="#testfn">TestFn</a>): Result;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#testoptions">TestOptions</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>fn</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#testfn">TestFn</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">Result</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import test from "node:test";
test({ timeout: 100 }, (t) => t.assert.ok(true));
```

### TestRegistration

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> TestRegistration&lt;Result = <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;&gt; <span class="vael-tok-kw">extends</span> <a class="vael-type-link" href="#registertest">RegisterTest</a>&lt;Result&gt; {
  skip: <a class="vael-type-link" href="#registertest">RegisterTest</a>&lt;Result&gt;;
  todo: <a class="vael-type-link" href="#registertest">RegisterTest</a>&lt;Result&gt;;
  only: <a class="vael-type-link" href="#registertest">RegisterTest</a>&lt;Result&gt;;
}</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>skip</code> </td><td><code class="vael-type-inline"><a class="vael-type-link" href="#registertest">RegisterTest</a>&lt;Result&gt;</code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></td></tr><tr><td><code>todo</code> </td><td><code class="vael-type-inline"><a class="vael-type-link" href="#registertest">RegisterTest</a>&lt;Result&gt;</code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></td></tr><tr><td><code>only</code> </td><td><code class="vael-type-inline"><a class="vael-type-link" href="#registertest">RegisterTest</a>&lt;Result&gt;</code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></td></tr></tbody></table></div>

### SuiteContext

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> SuiteContext {
  <span class="vael-tok-kw">readonly</span> name: <span class="vael-tok-kw">string</span>;
}</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>name</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></td></tr></tbody></table></div>

### RegisterSuite

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> RegisterSuite {
  (name: <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#testoptions">TestOptions</a>, fn?: <a class="vael-type-link" href="#suitefn">SuiteFn</a>): <span class="vael-tok-kw">void</span>;
  (name: <span class="vael-tok-kw">string</span>, fn: <a class="vael-type-link" href="#suitefn">SuiteFn</a>): <span class="vael-tok-kw">void</span>;
  (fn: <a class="vael-type-link" href="#suitefn">SuiteFn</a>): <span class="vael-tok-kw">void</span>;
  (options: <a class="vael-type-link" href="#testoptions">TestOptions</a>, fn: <a class="vael-type-link" href="#suitefn">SuiteFn</a>): <span class="vael-tok-kw">void</span>;
}</code></pre>

<div class="vael-api-sublabel">Call Signature</div>
<pre class="vael-sig"><code>(name: <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#testoptions">TestOptions</a>, fn?: <a class="vael-type-link" href="#suitefn">SuiteFn</a>): <span class="vael-tok-kw">void</span>;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#testoptions">TestOptions</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>fn</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#suitefn">SuiteFn</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { describe } from "node:test";
describe("optional", { skip: true }, () => {});
```

<div class="vael-api-sublabel">Call Signature</div>
<pre class="vael-sig"><code>(name: <span class="vael-tok-kw">string</span>, fn: <a class="vael-type-link" href="#suitefn">SuiteFn</a>): <span class="vael-tok-kw">void</span>;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>fn</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#suitefn">SuiteFn</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import test, { describe } from "node:test";
describe("parser", () => { test("accepts text", (t) => t.assert.ok(true)); });
```

<div class="vael-api-sublabel">Call Signature</div>
<pre class="vael-sig"><code>(fn: <a class="vael-type-link" href="#suitefn">SuiteFn</a>): <span class="vael-tok-kw">void</span>;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>fn</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#suitefn">SuiteFn</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { suite } from "node:test";
suite(function parser() {});
```

<div class="vael-api-sublabel">Call Signature</div>
<pre class="vael-sig"><code>(options: <a class="vael-type-link" href="#testoptions">TestOptions</a>, fn: <a class="vael-type-link" href="#suitefn">SuiteFn</a>): <span class="vael-tok-kw">void</span>;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#testoptions">TestOptions</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>fn</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#suitefn">SuiteFn</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { suite } from "node:test";
suite({ timeout: 100 }, function parser() {});
```

### SuiteRegistration

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> SuiteRegistration <span class="vael-tok-kw">extends</span> <a class="vael-type-link" href="#registersuite">RegisterSuite</a> {
  skip: <a class="vael-type-link" href="#registersuite">RegisterSuite</a>;
  todo: <a class="vael-type-link" href="#registersuite">RegisterSuite</a>;
  only: <a class="vael-type-link" href="#registersuite">RegisterSuite</a>;
}</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>skip</code> </td><td><code class="vael-type-inline"><a class="vael-type-link" href="#registersuite">RegisterSuite</a></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></td></tr><tr><td><code>todo</code> </td><td><code class="vael-type-inline"><a class="vael-type-link" href="#registersuite">RegisterSuite</a></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></td></tr><tr><td><code>only</code> </td><td><code class="vael-type-inline"><a class="vael-type-link" href="#registersuite">RegisterSuite</a></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></td></tr></tbody></table></div>

### MockCall

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> MockCall&lt;F <span class="vael-tok-kw">extends</span> (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">any</span>&gt; {
  arguments: Parameters&lt;F&gt;;
  <span class="vael-tok-kw">this</span>: <span class="vael-tok-kw">unknown</span>;
  target: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Function" target="_blank" rel="noopener">Function</a> | <span class="vael-tok-kw">undefined</span>;
  result: ReturnType&lt;F&gt; | <span class="vael-tok-kw">undefined</span>;
  error: <span class="vael-tok-kw">unknown</span>;
  stack: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a>;
}</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>arguments</code> </td><td><code class="vael-type-inline">Parameters&lt;F&gt;</code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></td></tr><tr><td><code>this</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></td></tr><tr><td><code>target</code> </td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Function" target="_blank" rel="noopener">Function</a> | <span class="vael-tok-kw">undefined</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></td></tr><tr><td><code>result</code> </td><td><code class="vael-type-inline">ReturnType&lt;F&gt; | <span class="vael-tok-kw">undefined</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></td></tr><tr><td><code>error</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></td></tr><tr><td><code>stack</code> </td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></td></tr></tbody></table></div>

### MockContext

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> MockContext&lt;F <span class="vael-tok-kw">extends</span> (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">any</span>&gt; {
  <span class="vael-tok-kw">readonly</span> calls: <a class="vael-type-link" href="#mockcall">MockCall</a>&lt;F&gt;[];
  callCount(): <span class="vael-tok-kw">number</span>;
  mockImplementation(fn: F): <span class="vael-tok-kw">void</span>;
  mockImplementationOnce(fn: F, index?: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">void</span>;
  resetCalls(): <span class="vael-tok-kw">void</span>;
  restore(): <span class="vael-tok-kw">void</span>;
}</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>calls</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#mockcall">MockCall</a>&lt;F&gt;[]</code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### MockContext.callCount

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span></div>
<pre class="vael-sig"><code>callCount(): <span class="vael-tok-kw">number</span>;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { mock } from "node:test";
const fn = mock.fn(() => 1);
fn();
console.log(fn.mock.callCount());
```

#### MockContext.mockImplementation

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span></div>
<pre class="vael-sig"><code>mockImplementation(fn: F): <span class="vael-tok-kw">void</span>;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>fn</code></td><td><code class="vael-type-inline">F</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { mock } from "node:test";
const fn = mock.fn(() => 1);
fn.mock.mockImplementation(() => 2);
```

#### MockContext.mockImplementationOnce

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span></div>
<pre class="vael-sig"><code>mockImplementationOnce(fn: F, index?: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">void</span>;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>fn</code></td><td><code class="vael-type-inline">F</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>index</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { mock } from "node:test";
const fn = mock.fn(() => 1);
fn.mock.mockImplementationOnce(() => 2);
```

#### MockContext.resetCalls

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span></div>
<pre class="vael-sig"><code>resetCalls(): <span class="vael-tok-kw">void</span>;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { mock } from "node:test";
const fn = mock.fn(() => 1);
fn();
fn.mock.resetCalls();
```

#### MockContext.restore

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span></div>
<pre class="vael-sig"><code>restore(): <span class="vael-tok-kw">void</span>;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { mock } from "node:test";
const service = { value: () => 1 };
mock.method(service, "value", () => 2).mock.restore();
```

### MockTracker

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> MockTracker {
  fn&lt;F <span class="vael-tok-kw">extends</span> (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">any</span>&gt;(original?: F, implementation?: F, options?: { times?: <span class="vael-tok-kw">number</span> }): <a class="vael-type-link" href="#mocked">Mocked</a>&lt;F&gt;;
  method&lt;T <span class="vael-tok-kw">extends</span> object, K <span class="vael-tok-kw">extends</span> <span class="vael-tok-kw">keyof</span> T, F <span class="vael-tok-kw">extends</span> Extract&lt;T[K], (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">any</span>&gt;&gt;(
      object: T, key: K, implementation?: F, options?: { times?: <span class="vael-tok-kw">number</span> },
    ): <a class="vael-type-link" href="#mocked">Mocked</a>&lt;F&gt;;
  getter&lt;T <span class="vael-tok-kw">extends</span> object, K <span class="vael-tok-kw">extends</span> <span class="vael-tok-kw">keyof</span> T&gt;(object: T, key: K, fn?: () =&gt; T[K]): <a class="vael-type-link" href="#mocked">Mocked</a>&lt;() =&gt; T[K]&gt;;
  setter&lt;T <span class="vael-tok-kw">extends</span> object, K <span class="vael-tok-kw">extends</span> <span class="vael-tok-kw">keyof</span> T&gt;(object: T, key: K, fn?: (value: T[K]) =&gt; <span class="vael-tok-kw">void</span>): <a class="vael-type-link" href="#mocked">Mocked</a>&lt;(value: T[K]) =&gt; <span class="vael-tok-kw">void</span>&gt;;
  restoreAll(): <span class="vael-tok-kw">void</span>;
  reset(): <span class="vael-tok-kw">void</span>;
}</code></pre>

<div class="vael-api-sublabel">Methods</div>

#### MockTracker.fn

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span></div>
<pre class="vael-sig"><code>fn&lt;F <span class="vael-tok-kw">extends</span> (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">any</span>&gt;(original?: F, implementation?: F, options?: { times?: <span class="vael-tok-kw">number</span> }): <a class="vael-type-link" href="#mocked">Mocked</a>&lt;F&gt;;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>original</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">F</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>implementation</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">F</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">{ times?: <span class="vael-tok-kw">number</span> }</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#mocked">Mocked</a>&lt;F&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { mock } from "node:test";
const fn = mock.fn(() => 1);
console.log(fn());
```

#### MockTracker.method

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span></div>
<pre class="vael-sig"><code>method&lt;T <span class="vael-tok-kw">extends</span> object, K <span class="vael-tok-kw">extends</span> <span class="vael-tok-kw">keyof</span> T, F <span class="vael-tok-kw">extends</span> Extract&lt;T[K], (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">any</span>&gt;&gt;(
  object: T, key: K, implementation?: F, options?: { times?: <span class="vael-tok-kw">number</span> },
): <a class="vael-type-link" href="#mocked">Mocked</a>&lt;F&gt;;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>object</code></td><td><code class="vael-type-inline">T</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>key</code></td><td><code class="vael-type-inline">K</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>implementation</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">F</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">{ times?: <span class="vael-tok-kw">number</span> }</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#mocked">Mocked</a>&lt;F&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import test from "node:test";
test("mock method", (t) => {
 const service = { value: () => 1 };
 t.mock.method(service, "value", () => 2);
 t.assert.equal(service.value(), 2);
});
```

#### MockTracker.getter

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span></div>
<pre class="vael-sig"><code>getter&lt;T <span class="vael-tok-kw">extends</span> object, K <span class="vael-tok-kw">extends</span> <span class="vael-tok-kw">keyof</span> T&gt;(object: T, key: K, fn?: () =&gt; T[K]): <a class="vael-type-link" href="#mocked">Mocked</a>&lt;() =&gt; T[K]&gt;;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>object</code></td><td><code class="vael-type-inline">T</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>key</code></td><td><code class="vael-type-inline">K</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>fn</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">() =&gt; T[K]</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#mocked">Mocked</a>&lt;() =&gt; T[K]&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import test from "node:test";
test("mock getter", (t) => {
 const service = { get value() { return 1; } };
 t.mock.getter(service, "value", () => 2);
 t.assert.equal(service.value, 2);
});
```

#### MockTracker.setter

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span></div>
<pre class="vael-sig"><code>setter&lt;T <span class="vael-tok-kw">extends</span> object, K <span class="vael-tok-kw">extends</span> <span class="vael-tok-kw">keyof</span> T&gt;(object: T, key: K, fn?: (value: T[K]) =&gt; <span class="vael-tok-kw">void</span>): <a class="vael-type-link" href="#mocked">Mocked</a>&lt;(value: T[K]) =&gt; <span class="vael-tok-kw">void</span>&gt;;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>object</code></td><td><code class="vael-type-inline">T</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>key</code></td><td><code class="vael-type-inline">K</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>fn</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">(value: T[K]) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#mocked">Mocked</a>&lt;(value: T[K]) =&gt; <span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import test from "node:test";
test("record assignment", (t) => {
 const service = { set value(_value: number) {} };
 const setter = t.mock.setter(service, "value");
 service.value = 2;
 t.assert.equal(setter.mock.callCount(), 1);
});
```

#### MockTracker.restoreAll

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span></div>
<pre class="vael-sig"><code>restoreAll(): <span class="vael-tok-kw">void</span>;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { mock } from "node:test";
const service = { value: () => 1 };
mock.method(service, "value", () => 2);
mock.restoreAll();
```

#### MockTracker.reset

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span></div>
<pre class="vael-sig"><code>reset(): <span class="vael-tok-kw">void</span>;</code></pre>

Restore implementations and stop tracking the existing mocks.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { mock } from "node:test";
mock.fn(() => 1);
mock.reset();
```

## Type Aliases

### HookOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> HookOptions = <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#picktype-keys" target="_blank" rel="noopener">Pick</a>&lt;<a class="vael-type-link" href="#testoptions">TestOptions</a>, <span class="vael-tok-str">&quot;timeout&quot;</span>&gt;;</code></pre>

### TestFn

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> TestFn = (context: <a class="vael-type-link" href="#testcontext">TestContext</a>, done: (error?: <span class="vael-tok-kw">unknown</span>) =&gt; <span class="vael-tok-kw">void</span>) =&gt; <span class="vael-tok-kw">unknown</span>;</code></pre>

### SuiteFn

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> SuiteFn = (context: <a class="vael-type-link" href="#suitecontext">SuiteContext</a>) =&gt; <span class="vael-tok-kw">undefined</span>;</code></pre>

### Hook

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> Hook = (fn: <a class="vael-type-link" href="#testfn">TestFn</a>, options?: <a class="vael-type-link" href="#hookoptions">HookOptions</a>) =&gt; <span class="vael-tok-kw">void</span>;</code></pre>

### Mocked

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> Mocked&lt;F <span class="vael-tok-kw">extends</span> (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">any</span>&gt; = F &amp; { mock: <a class="vael-type-link" href="#mockcontext">MockContext</a>&lt;F&gt; };</code></pre>

## Constants

### test

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> test: <a class="vael-type-link" href="#testregistration">TestRegistration</a> &amp; {
  test: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#test">test</a>;
  it: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#it">it</a>;
  describe: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#describe">describe</a>;
  suite: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#suite">suite</a>;
  mock: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#mock">mock</a>;
  before: <a class="vael-type-link" href="#hook">Hook</a>;
  after: <a class="vael-type-link" href="#hook">Hook</a>;
  beforeEach: <a class="vael-type-link" href="#hook">Hook</a>;
  afterEach: <a class="vael-type-link" href="#hook">Hook</a>;
};</code></pre>

### it

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> it: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#test">test</a>;</code></pre>

### describe

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> describe: <a class="vael-type-link" href="#suiteregistration">SuiteRegistration</a>;</code></pre>

Register a suite and collect its children synchronously.

### suite

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> suite: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#describe">describe</a>;</code></pre>

### before

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> before: <a class="vael-type-link" href="#hook">Hook</a>;</code></pre>

### after

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> after: <a class="vael-type-link" href="#hook">Hook</a>;</code></pre>

### beforeEach

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> beforeEach: <a class="vael-type-link" href="#hook">Hook</a>;</code></pre>

### afterEach

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> afterEach: <a class="vael-type-link" href="#hook">Hook</a>;</code></pre>

### mock

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> mock: <a class="vael-type-link" href="#mocktracker">MockTracker</a>;</code></pre>

## Default Export

### default export

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">default</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">default</span> test;</code></pre>

Default export of `node:test`.
