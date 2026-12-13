---
title: "node:vm"
description: "Synchronous JavaScript compilation and execution. QuickJS also supports fresh same-heap realms; V8 rejects cross-realm operations with..."
---

Synchronous JavaScript compilation and execution. QuickJS also supports fresh
same-heap realms; V8 rejects cross-realm operations with `ERR_NOT_IMPLEMENTED`.
This is not a security sandbox. Objects and callbacks carry their own authority.

<div class="vael-api-header-card">
  <div class="vael-api-header-row">
    <span class="vael-api-spec"><code>import ... from "node:vm"</code></span>
    <div class="vael-api-pills"><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.15</span> <span class="vael-pill vael-pill-v8">vjs (V8)</span> <span class="vael-pill vael-pill-lite">vjs-lite (QuickJS)</span></div>
  </div>
  <div class="vael-api-feature"><strong>Cargo feature:</strong> <code>node-compat</code> (enabled by default; disable with <code>--no-node-compat</code>)</div>
  <div class="vael-api-note">Main-realm <code>Script</code>, <code>runInThisContext</code>, and <code>compileFunction</code> on <code>vjs</code> and native <code>vjs-lite</code>, plus bounded QuickJS guest realms (<code>createContext</code>, <code>runInContext</code>, <code>runInNewContext</code>, <code>DONT_CONTEXTIFY</code>; up to 32 contexts per runtime, 4,096 bridged keys). V8 guest realms throw <code>ERR_NOT_IMPLEMENTED</code>. Not a hostile-code security boundary; not available on <code>wasm32</code>.</div>
</div>

<div class="vael-api-toc">
<div class="vael-api-toc-title">API Symbols</div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Functions (7)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#createscript"><div class="vael-api-toc-name"><code>createScript</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#createcontext"><div class="vael-api-toc-name"><code>createContext</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></span></div><div class="vael-api-toc-desc">Returns the same sandbox. QuickJS only; 32 lifetime realms per runtime.</div></a>
<a class="vael-api-toc-item" href="#iscontext"><div class="vael-api-toc-name"><code>isContext</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#runinthiscontext"><div class="vael-api-toc-name"><code>runInThisContext</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#runincontext"><div class="vael-api-toc-name"><code>runInContext</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#runinnewcontext"><div class="vael-api-toc-name"><code>runInNewContext</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></span></div><div class="vael-api-toc-desc">Each new QuickJS context uses one of 32 lifetime realm slots per runtime, even if the script throws. Once exhausted, new contexts throw...</div></a>
<a class="vael-api-toc-item" href="#compilefunction"><div class="vael-api-toc-name"><code>compileFunction</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></span></div><div class="vael-api-toc-desc"></div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Classes (1)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#script"><div class="vael-api-toc-name"><code>Script</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></span></div><div class="vael-api-toc-desc">Compile immediately without executing the source.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Interfaces (5)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#contextoptions"><div class="vael-api-toc-name"><code>ContextOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#scriptoptions"><div class="vael-api-toc-name"><code>ScriptOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#runningscriptoptions"><div class="vael-api-toc-name"><code>RunningScriptOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#runningscriptinnewcontextoptions"><div class="vael-api-toc-name"><code>RunningScriptInNewContextOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#compilefunctionoptions"><div class="vael-api-toc-name"><code>CompileFunctionOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></span></div><div class="vael-api-toc-desc"></div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Constants (1)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#constants-1"><div class="vael-api-toc-name"><code>constants</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></span></div><div class="vael-api-toc-desc"></div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Default Export (1)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#default-export-1"><div class="vael-api-toc-name"><code>default export</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></span></div><div class="vael-api-toc-desc">Default export of <code>node:vm</code>.</div></a>
</div></div>
</div>

## Functions

### createScript

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.15</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> createScript(code: <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#scriptoptions">ScriptOptions</a> | <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#script">Script</a>;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>code</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#scriptoptions">ScriptOptions</a> | <span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#script">Script</a></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createScript } from "node:vm";
const script = createScript("40 + 2");
```

### createContext

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.15</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> createContext&lt;T <span class="vael-tok-kw">extends</span> object&gt;(sandbox: T, options?: <a class="vael-type-link" href="#contextoptions">ContextOptions</a>): T;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> createContext(sandbox?: <span class="vael-tok-kw">typeof</span> constants.DONT_CONTEXTIFY, options?: <a class="vael-type-link" href="#contextoptions">ContextOptions</a>): object;</code></pre>

Returns the same sandbox. QuickJS only; 32 lifetime realms per runtime.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>sandbox</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">T | <span class="vael-tok-kw">typeof</span> constants.DONT_CONTEXTIFY</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#contextoptions">ContextOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><ul class="vael-api-throws"><li><code class="vael-type-inline">T</code></li><li><code class="vael-type-inline">object</code></li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { createContext } from "node:vm";
const sandbox = createContext({ n: 41 }); // QuickJS
```

```ts
import { constants, createContext } from "node:vm";
const global = createContext(constants.DONT_CONTEXTIFY); // QuickJS
```

### isContext

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.15</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> isContext(value: object): <span class="vael-tok-kw">boolean</span>;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline">object</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { isContext } from "node:vm";
isContext({}); // false
```

### runInThisContext

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.15</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> runInThisContext(code: <span class="vael-tok-kw">string</span>, options?: (<a class="vael-type-link" href="#scriptoptions">ScriptOptions</a> &amp; <a class="vael-type-link" href="#runningscriptoptions">RunningScriptOptions</a>) | <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">any</span>;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>code</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">(<a class="vael-type-link" href="#scriptoptions">ScriptOptions</a> &amp; <a class="vael-type-link" href="#runningscriptoptions">RunningScriptOptions</a>) | <span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">any</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { runInThisContext } from "node:vm";
runInThisContext("40 + 2", { timeout: 100 });
```

### runInContext

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.15</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> runInContext(
  code: <span class="vael-tok-kw">string</span>,
  context: object,
  options?: (<a class="vael-type-link" href="#scriptoptions">ScriptOptions</a> &amp; <a class="vael-type-link" href="#runningscriptoptions">RunningScriptOptions</a>) | <span class="vael-tok-kw">string</span>,
): <span class="vael-tok-kw">any</span>;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>code</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>context</code></td><td><code class="vael-type-inline">object</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">(<a class="vael-type-link" href="#scriptoptions">ScriptOptions</a> &amp; <a class="vael-type-link" href="#runningscriptoptions">RunningScriptOptions</a>) | <span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">any</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createContext, runInContext } from "node:vm";
runInContext("n + 1", createContext({ n: 41 })); // QuickJS
```

### runInNewContext

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.15</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> runInNewContext(
  code: <span class="vael-tok-kw">string</span>,
  sandbox?: object | <span class="vael-tok-kw">typeof</span> constants.DONT_CONTEXTIFY,
  options?: (<a class="vael-type-link" href="#scriptoptions">ScriptOptions</a> &amp; <a class="vael-type-link" href="#runningscriptinnewcontextoptions">RunningScriptInNewContextOptions</a>) | <span class="vael-tok-kw">string</span>,
): <span class="vael-tok-kw">any</span>;</code></pre>

Each new QuickJS context uses one of 32 lifetime realm slots per runtime,
even if the script throws. Once exhausted, new contexts throw
`ERR_VM_CONTEXT_LIMIT`. Use `createContext` and `runInContext` to reuse a context.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>code</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>sandbox</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">object | <span class="vael-tok-kw">typeof</span> constants.DONT_CONTEXTIFY</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">(<a class="vael-type-link" href="#scriptoptions">ScriptOptions</a> &amp; <a class="vael-type-link" href="#runningscriptinnewcontextoptions">RunningScriptInNewContextOptions</a>) | <span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">any</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { runInNewContext } from "node:vm";
runInNewContext("n + 1", { n: 41 }); // QuickJS
```

### compileFunction

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.15</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> compileFunction(
  code: <span class="vael-tok-kw">string</span>,
  params?: <span class="vael-tok-kw">string</span>[],
  options?: <a class="vael-type-link" href="#compilefunctionoptions">CompileFunctionOptions</a>,
): (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">any</span>;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>code</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>params</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span>[]</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#compilefunctionoptions">CompileFunctionOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">(...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">any</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { compileFunction } from "node:vm";
compileFunction("return n + 1", ["n"])(41);
```

## Classes

### Script

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.15</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> Script {
  <span class="vael-tok-kw">constructor</span>(code: <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#scriptoptions">ScriptOptions</a> | <span class="vael-tok-kw">string</span>);
  <span class="vael-tok-kw">readonly</span> cachedDataRejected?: <span class="vael-tok-kw">true</span>;
  runInThisContext(options?: <a class="vael-type-link" href="#runningscriptoptions">RunningScriptOptions</a>): <span class="vael-tok-kw">any</span>;
  runInContext(context: object, options?: <a class="vael-type-link" href="#runningscriptoptions">RunningScriptOptions</a>): <span class="vael-tok-kw">any</span>;
  runInNewContext(
      sandbox?: object | <span class="vael-tok-kw">typeof</span> constants.DONT_CONTEXTIFY,
      options?: <a class="vael-type-link" href="#runningscriptinnewcontextoptions">RunningScriptInNewContextOptions</a>,
    ): <span class="vael-tok-kw">any</span>;
  createCachedData(): <a class="vael-type-link" href="/modules/node-buffer/#buffer">Buffer</a>;
}</code></pre>

Compile immediately without executing the source.

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code><span class="vael-tok-kw">constructor</span>(code: <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#scriptoptions">ScriptOptions</a> | <span class="vael-tok-kw">string</span>);</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>code</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#scriptoptions">ScriptOptions</a> | <span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Script } from "node:vm";
const script = new Script("40 + 2");
```

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>cachedDataRejected</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">true</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### Script.runInThisContext

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.15</span></div>
<pre class="vael-sig"><code>runInThisContext(options?: <a class="vael-type-link" href="#runningscriptoptions">RunningScriptOptions</a>): <span class="vael-tok-kw">any</span>;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#runningscriptoptions">RunningScriptOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">any</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Script } from "node:vm";
new Script("40 + 2").runInThisContext({ timeout: 100 });
```

#### Script.runInContext

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.15</span></div>
<pre class="vael-sig"><code>runInContext(context: object, options?: <a class="vael-type-link" href="#runningscriptoptions">RunningScriptOptions</a>): <span class="vael-tok-kw">any</span>;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>context</code></td><td><code class="vael-type-inline">object</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#runningscriptoptions">RunningScriptOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">any</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Script, createContext } from "node:vm";
new Script("n + 1").runInContext(createContext({ n: 41 })); // QuickJS
```

#### Script.runInNewContext

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.15</span></div>
<pre class="vael-sig"><code>runInNewContext(
  sandbox?: object | <span class="vael-tok-kw">typeof</span> constants.DONT_CONTEXTIFY,
  options?: <a class="vael-type-link" href="#runningscriptinnewcontextoptions">RunningScriptInNewContextOptions</a>,
): <span class="vael-tok-kw">any</span>;</code></pre>

Each new QuickJS context uses one of 32 lifetime realm slots per runtime,
even if the script throws. Once exhausted, new contexts throw
`ERR_VM_CONTEXT_LIMIT`. Use `createContext` and `runInContext` to reuse a context.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>sandbox</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">object | <span class="vael-tok-kw">typeof</span> constants.DONT_CONTEXTIFY</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#runningscriptinnewcontextoptions">RunningScriptInNewContextOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">any</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Script } from "node:vm";
new Script("n + 1").runInNewContext({ n: 41 }); // QuickJS
```

#### Script.createCachedData

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.15</span></div>
<pre class="vael-sig"><code>createCachedData(): <a class="vael-type-link" href="/modules/node-buffer/#buffer">Buffer</a>;</code></pre>

Returns a fresh, empty Buffer.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="/modules/node-buffer/#buffer">Buffer</a></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Script } from "node:vm";
new Script("1").createCachedData().length; // 0
```

## Interfaces

### ContextOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.15</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> ContextOptions {
  name?: <span class="vael-tok-kw">string</span>;
  origin?: <span class="vael-tok-kw">string</span>;
  codeGeneration?: { strings?: <span class="vael-tok-kw">boolean</span>; wasm?: <span class="vael-tok-kw">boolean</span> };
  microtaskMode?: <span class="vael-tok-str">&quot;afterEvaluate&quot;</span>;
}</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>name</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></td></tr><tr><td><code>origin</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></td></tr><tr><td><code>codeGeneration</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">{ strings?: <span class="vael-tok-kw">boolean</span>; wasm?: <span class="vael-tok-kw">boolean</span> }</code></td><td>Restrictions that cannot be enforced are rejected.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></td></tr><tr><td><code>microtaskMode</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;afterEvaluate&quot;</span></code></td><td>Recognized but not implemented.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></td></tr></tbody></table></div>

### ScriptOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.15</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> ScriptOptions {
  filename?: <span class="vael-tok-kw">string</span>;
  lineOffset?: <span class="vael-tok-kw">number</span>;
  columnOffset?: <span class="vael-tok-kw">number</span>;
  displayErrors?: <span class="vael-tok-kw">boolean</span>;
  cachedData?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>;
  importModuleDynamically?: <span class="vael-tok-kw">typeof</span> constants.USE_MAIN_CONTEXT_DEFAULT_LOADER;
}</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>filename</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Display name in <code>error.vmLocation</code>; never used for module resolution.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></td></tr><tr><td><code>lineOffset</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></td></tr><tr><td><code>columnOffset</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></td></tr><tr><td><code>displayErrors</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Set to false to omit VM source coordinates on thrown errors.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></td></tr><tr><td><code>cachedData</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></td><td>Accepted but never deserialized.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></td></tr><tr><td><code>importModuleDynamically</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> constants.USE_MAIN_CONTEXT_DEFAULT_LOADER</code></td><td>Recognized but does not grant a module loader.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></td></tr></tbody></table></div>

### RunningScriptOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.15</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> RunningScriptOptions {
  timeout?: <span class="vael-tok-kw">number</span>;
  displayErrors?: <span class="vael-tok-kw">boolean</span>;
  breakOnSigint?: <span class="vael-tok-kw">boolean</span>;
}</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>timeout</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Synchronous deadline in milliseconds (integer, 1 through 4294967295).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></td></tr><tr><td><code>displayErrors</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></td></tr><tr><td><code>breakOnSigint</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><code>true</code> throws <code>ERR_NOT_IMPLEMENTED</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></td></tr></tbody></table></div>

### RunningScriptInNewContextOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.15</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> RunningScriptInNewContextOptions <span class="vael-tok-kw">extends</span> <a class="vael-type-link" href="#runningscriptoptions">RunningScriptOptions</a> {
  contextName?: <span class="vael-tok-kw">string</span>;
  contextOrigin?: <span class="vael-tok-kw">string</span>;
  contextCodeGeneration?: <a class="vael-type-link" href="#contextoptions">ContextOptions</a>[<span class="vael-tok-str">&quot;codeGeneration&quot;</span>];
  microtaskMode?: <a class="vael-type-link" href="#contextoptions">ContextOptions</a>[<span class="vael-tok-str">&quot;microtaskMode&quot;</span>];
}</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>contextName</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></td></tr><tr><td><code>contextOrigin</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></td></tr><tr><td><code>contextCodeGeneration</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#contextoptions">ContextOptions</a>[<span class="vael-tok-str">&quot;codeGeneration&quot;</span>]</code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></td></tr><tr><td><code>microtaskMode</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#contextoptions">ContextOptions</a>[<span class="vael-tok-str">&quot;microtaskMode&quot;</span>]</code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></td></tr></tbody></table></div>

### CompileFunctionOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.15</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> CompileFunctionOptions <span class="vael-tok-kw">extends</span> <a class="vael-type-link" href="#scriptoptions">ScriptOptions</a> {
  parsingContext?: object;
  contextExtensions?: object[];
}</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>parsingContext</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">object</code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></td></tr><tr><td><code>contextExtensions</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">object[]</code></td><td>V8 only; QuickJS accepts an empty array.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></td></tr></tbody></table></div>

## Constants

### constants

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.15</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> constants: {
  <span class="vael-tok-kw">readonly</span> DONT_CONTEXTIFY: unique <span class="vael-tok-kw">symbol</span>;
  <span class="vael-tok-kw">readonly</span> USE_MAIN_CONTEXT_DEFAULT_LOADER: unique <span class="vael-tok-kw">symbol</span>;
};</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>DONT_CONTEXTIFY</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline">unique <span class="vael-tok-kw">symbol</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></td></tr><tr><td><code>USE_MAIN_CONTEXT_DEFAULT_LOADER</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline">unique <span class="vael-tok-kw">symbol</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></td></tr></tbody></table></div>

## Default Export

### default export

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">default</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.15</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">const</span> vm: {
  Script: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#script">Script</a>;
  createScript: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#createscript">createScript</a>;
  createContext: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#createcontext">createContext</a>;
  isContext: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#iscontext">isContext</a>;
  runInContext: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#runincontext">runInContext</a>;
  runInNewContext: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#runinnewcontext">runInNewContext</a>;
  runInThisContext: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#runinthiscontext">runInThisContext</a>;
  compileFunction: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#compilefunction">compileFunction</a>;
  constants: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#constants-1">constants</a>;
};
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">default</span> vm;</code></pre>

Default export of `node:vm`.
