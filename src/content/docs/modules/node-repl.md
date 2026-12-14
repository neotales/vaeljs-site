---
title: "node:repl"
description: "Interactive read-eval-print loop (`node:repl`)."
---

Interactive read-eval-print loop (`node:repl`).

Available in `vjs` and `vjs-lite` on native targets. `node:repl` depends on
`node:vm`, so it is excluded on `wasm32` alongside `node:vm`; import it only
from native code.

`REPLServer` extends `readline.Interface`. Programmatic `PassThrough` input
and output streams work without a TTY (`terminal: false`).

<div class="vael-api-header-card">
  <div class="vael-api-header-row">
    <span class="vael-api-spec"><code>import ... from "node:repl"</code></span>
    <div class="vael-api-pills"><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.17</span> <span class="vael-pill vael-pill-v8">vjs (V8)</span> <span class="vael-pill vael-pill-lite">vjs-lite (QuickJS)</span></div>
  </div>
  <div class="vael-api-feature"><strong>Cargo feature:</strong> <code>node-compat</code> (enabled by default on native <code>vjs</code> and <code>vjs-lite</code>; excluded on <code>wasm32</code>; disable with <code>--no-node-compat</code>)</div>
  <div class="vael-api-note">Interactive and programmatic <code>REPLServer</code> (extends <code>readline.Interface</code>, supports <code>PassThrough</code> streams with <code>terminal: false</code>) on both native <code>vjs</code> and <code>vjs-lite</code>. Depends on <code>node:vm</code>, so excluded on <code>wasm32</code>.</div>
</div>

## Example

```ts
import { PassThrough } from "node:stream";
import { start } from "node:repl";

const input = new PassThrough();
const output = new PassThrough();
const repl = start({ input, output, terminal: false, useGlobal: false });
input.write("1 + 2\n");
```

<div class="vael-api-toc">
<div class="vael-api-toc-title">API Symbols</div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Functions (2)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#start"><div class="vael-api-toc-name"><code>start</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></span></div><div class="vael-api-toc-desc">Start a REPL server.</div></a>
<a class="vael-api-toc-item" href="#isvalidsyntax"><div class="vael-api-toc-name"><code>isValidSyntax</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></span></div><div class="vael-api-toc-desc">Return whether <code>code</code> parses, using Node's <code>_=code</code> fallback.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Classes (2)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#recoverable"><div class="vael-api-toc-name"><code>Recoverable</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></span></div><div class="vael-api-toc-desc">Error that asks the REPL to keep reading more input.</div></a>
<a class="vael-api-toc-item" href="#replserver"><div class="vael-api-toc-name"><code>REPLServer</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></span></div><div class="vael-api-toc-desc">Interactive REPL server extending <code>readline.Interface</code>.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Interfaces (3)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#replcommand"><div class="vael-api-toc-name"><code>ReplCommand</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></span></div><div class="vael-api-toc-desc">Command registered with <code>defineCommand()</code>.</div></a>
<a class="vael-api-toc-item" href="#replhistoryoptions"><div class="vael-api-toc-name"><code>ReplHistoryOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></span></div><div class="vael-api-toc-desc">History options accepted by <code>setupHistory()</code>.</div></a>
<a class="vael-api-toc-item" href="#reploptions"><div class="vael-api-toc-name"><code>ReplOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></span></div><div class="vael-api-toc-desc">Options accepted by <code>start()</code> and the <code>REPLServer</code> constructor.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Type Aliases (4)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#repleval"><div class="vael-api-toc-name"><code>REPLEval</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></span></div><div class="vael-api-toc-desc">Result of a custom <code>eval</code> callback.</div></a>
<a class="vael-api-toc-item" href="#replwriter"><div class="vael-api-toc-name"><code>REPLWriter</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></span></div><div class="vael-api-toc-desc">Function that renders an evaluated result.</div></a>
<a class="vael-api-toc-item" href="#replcompleter"><div class="vael-api-toc-name"><code>REPLCompleter</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></span></div><div class="vael-api-toc-desc">Tab-completion callback.</div></a>
<a class="vael-api-toc-item" href="#replhandlerresult"><div class="vael-api-toc-name"><code>REPLHandlerResult</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></span></div><div class="vael-api-toc-desc">External error handler return value.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Constants (3)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#repl_mode_sloppy"><div class="vael-api-toc-name"><code>REPL_MODE_SLOPPY</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></span></div><div class="vael-api-toc-desc">Default sloppy-mode symbol.</div></a>
<a class="vael-api-toc-item" href="#repl_mode_strict"><div class="vael-api-toc-name"><code>REPL_MODE_STRICT</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></span></div><div class="vael-api-toc-desc">Strict-mode symbol; prepends <code>&quot;use strict&quot;</code> before evaluation.</div></a>
<a class="vael-api-toc-item" href="#writer"><div class="vael-api-toc-name"><code>writer</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></span></div><div class="vael-api-toc-desc">Default result renderer. Its mutable <code>options</code> object is passed to <code>util.inspect</code>.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Default Export (1)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#default-export-1"><div class="vael-api-toc-name"><code>default export</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></span></div><div class="vael-api-toc-desc">Default export of <code>node:repl</code>.</div></a>
</div></div>
</div>

## Functions

### start

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.17</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> start(options?: <span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#reploptions">ReplOptions</a>): <a class="vael-type-link" href="#replserver">REPLServer</a>;</code></pre>

Start a REPL server.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#reploptions">ReplOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#replserver">REPLServer</a></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { PassThrough } from "node:stream";
import { start } from "node:repl";
const repl = start({ input: new PassThrough(), output: new PassThrough(), terminal: false });
```

### isValidSyntax

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.17</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> isValidSyntax(code: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">boolean</span>;</code></pre>

Return whether `code` parses, using Node's `_=code` fallback.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>code</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { isValidSyntax } from "node:repl";
console.log(isValidSyntax("1 + 1")); // true
console.log(isValidSyntax("if ("));  // false
```

## Classes

### Recoverable

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.17</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> Recoverable <span class="vael-tok-kw">extends</span> SyntaxError {
  err: <span class="vael-tok-kw">unknown</span>;
  <span class="vael-tok-kw">constructor</span>(err: <span class="vael-tok-kw">unknown</span>);
}</code></pre>

Error that asks the REPL to keep reading more input.

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code><span class="vael-tok-kw">constructor</span>(err: <span class="vael-tok-kw">unknown</span>);</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>err</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Recoverable } from "node:repl";
const error = new Recoverable(new SyntaxError("unexpected end of input"));
```

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>err</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td>Original engine <code>SyntaxError</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></td></tr></tbody></table></div>

### REPLServer

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.17</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> REPLServer <span class="vael-tok-kw">extends</span> ReadlineInterface {
  _initialPrompt: <span class="vael-tok-kw">string</span>;
  commands: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <a class="vael-type-link" href="#replcommand">ReplCommand</a>&gt;;
  context: object;
  writer: <a class="vael-type-link" href="#replwriter">REPLWriter</a>;
  useGlobal: <span class="vael-tok-kw">boolean</span>;
  ignoreUndefined: <span class="vael-tok-kw">boolean</span>;
  replMode: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#repl_mode_sloppy">REPL_MODE_SLOPPY</a> | <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#repl_mode_strict">REPL_MODE_STRICT</a>;
  breakEvalOnSigint: <span class="vael-tok-kw">boolean</span>;
  editorMode: <span class="vael-tok-kw">boolean</span>;
  last: <span class="vael-tok-kw">unknown</span>;
  lastError: <span class="vael-tok-kw">unknown</span>;
  lines: <span class="vael-tok-kw">string</span>[] &amp; { level: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" target="_blank" rel="noopener">Array</a>&lt;{ line: <span class="vael-tok-kw">number</span>; depth: <span class="vael-tok-kw">number</span> }&gt; };
  eval: <a class="vael-type-link" href="#repleval">REPLEval</a>;
  <span class="vael-tok-kw">constructor</span>(options?: <a class="vael-type-link" href="#reploptions">ReplOptions</a>);
  <span class="vael-tok-kw">constructor</span>(
      prompt?: <span class="vael-tok-kw">string</span>,
      stream?: <span class="vael-tok-kw">unknown</span>,
      eval_?: <a class="vael-type-link" href="#repleval">REPLEval</a>,
      useGlobal?: <span class="vael-tok-kw">boolean</span>,
      ignoreUndefined?: <span class="vael-tok-kw">boolean</span>,
      replMode?: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#repl_mode_sloppy">REPL_MODE_SLOPPY</a> | <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#repl_mode_strict">REPL_MODE_STRICT</a>,
    );
  setupHistory(
      historyConfig?: <span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#replhistoryoptions">ReplHistoryOptions</a>,
      callback?: (err: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, repl: <a class="vael-type-link" href="#replserver">REPLServer</a>) =&gt; <span class="vael-tok-kw">void</span>,
    ): <span class="vael-tok-kw">void</span>;
  clearBufferedCommand(): <span class="vael-tok-kw">void</span>;
  _handleError(error: <span class="vael-tok-kw">unknown</span>): <span class="vael-tok-str">&quot;unhandled&quot;</span> | <span class="vael-tok-kw">void</span>;
  close(): <span class="vael-tok-kw">void</span>;
  createContext(): object;
  resetContext(): <span class="vael-tok-kw">void</span>;
  displayPrompt(preserveCursor?: <span class="vael-tok-kw">boolean</span>): <span class="vael-tok-kw">void</span>;
  setPrompt(prompt: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">void</span>;
  complete(
      text: <span class="vael-tok-kw">string</span>,
      callback: (err: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, result: [<span class="vael-tok-kw">string</span>[], <span class="vael-tok-kw">string</span>]) =&gt; <span class="vael-tok-kw">void</span>,
    ): <span class="vael-tok-kw">void</span>;
  completeOnEditorMode(
      callback: (err: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, result: [<span class="vael-tok-kw">string</span>[], <span class="vael-tok-kw">string</span>]) =&gt; <span class="vael-tok-kw">void</span>,
    ): (err: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, result: [<span class="vael-tok-kw">string</span>[], <span class="vael-tok-kw">string</span>]) =&gt; <span class="vael-tok-kw">void</span>;
  defineCommand(keyword: <span class="vael-tok-kw">string</span>, cmd: <a class="vael-type-link" href="#replcommand">ReplCommand</a> | ((<span class="vael-tok-kw">this</span>: <a class="vael-type-link" href="#replserver">REPLServer</a>, rest: <span class="vael-tok-kw">string</span>) =&gt; <span class="vael-tok-kw">void</span>)): <span class="vael-tok-kw">void</span>;
}</code></pre>

Interactive REPL server extending `readline.Interface`.

With `useGlobal: false` the default evaluator keeps each server's bindings
in its own context. On V8 the evaluator uses
`vm.compileFunction` with context extensions over the main global, so
unqualified assignments such as `x = 1` fall through to `globalThis`
instead of persisting on `repl.context`; `var`/`let`/`const` declarations
do not persist either. On QuickJS the context is a native `node:vm` realm,
so declarations and assignments persist on `repl.context`.

<div class="vael-api-sublabel">Example</div>

```ts
import { PassThrough } from "node:stream";
import { REPLServer } from "node:repl";

const input = new PassThrough();
const output = new PassThrough();
const repl = new REPLServer({ input, output, terminal: false });
repl.on("exit", () => console.log("bye"));
repl.close();
```

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code><span class="vael-tok-kw">constructor</span>(options?: <a class="vael-type-link" href="#reploptions">ReplOptions</a>);
<span class="vael-tok-kw">constructor</span>(
  prompt?: <span class="vael-tok-kw">string</span>,
  stream?: <span class="vael-tok-kw">unknown</span>,
  eval_?: <a class="vael-type-link" href="#repleval">REPLEval</a>,
  useGlobal?: <span class="vael-tok-kw">boolean</span>,
  ignoreUndefined?: <span class="vael-tok-kw">boolean</span>,
  replMode?: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#repl_mode_sloppy">REPL_MODE_SLOPPY</a> | <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#repl_mode_strict">REPL_MODE_STRICT</a>,
);</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>new REPLServer(options?)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#reploptions">ReplOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>new REPLServer(prompt?, stream?, eval_?, useGlobal?, ignoreUndefined?, replMode?)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>prompt</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>stream</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>eval_</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#repleval">REPLEval</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>useGlobal</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>ignoreUndefined</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>replMode</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#repl_mode_sloppy">REPL_MODE_SLOPPY</a> | <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#repl_mode_strict">REPL_MODE_STRICT</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { PassThrough } from "node:stream";
import { REPLServer } from "node:repl";
const repl = new REPLServer({ input: new PassThrough(), output: new PassThrough(), terminal: false });
```

```ts
import { REPLServer } from "node:repl";
const repl = new REPLServer({ terminal: false });
```

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>_initialPrompt</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Prompt used for the first line of a command.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></td></tr><tr><td><code>commands</code> </td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <a class="vael-type-link" href="#replcommand">ReplCommand</a>&gt;</code></td><td>Registered dot commands.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></td></tr><tr><td><code>context</code> </td><td><code class="vael-type-inline">object</code></td><td>Evaluation context.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></td></tr><tr><td><code>writer</code> </td><td><code class="vael-type-inline"><a class="vael-type-link" href="#replwriter">REPLWriter</a></code></td><td>Result renderer.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></td></tr><tr><td><code>useGlobal</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether evaluation runs in the main realm.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></td></tr><tr><td><code>ignoreUndefined</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether <code>undefined</code> results are suppressed.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></td></tr><tr><td><code>replMode</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#repl_mode_sloppy">REPL_MODE_SLOPPY</a> | <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#repl_mode_strict">REPL_MODE_STRICT</a></code></td><td>Current evaluation mode.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></td></tr><tr><td><code>breakEvalOnSigint</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether evaluation is aborted on Ctrl+C.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></td></tr><tr><td><code>editorMode</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether the server is in editor mode.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></td></tr><tr><td><code>last</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td>Last non-error result, also exposed as <code>_</code> in the context.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></td></tr><tr><td><code>lastError</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td>Last evaluation error, also exposed as <code>_error</code> in the context.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></td></tr><tr><td><code>lines</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span>[] &amp; { level: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" target="_blank" rel="noopener">Array</a>&lt;{ line: <span class="vael-tok-kw">number</span>; depth: <span class="vael-tok-kw">number</span> }&gt; }</code></td><td>Evaluated command lines, used by <code>.save</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></td></tr><tr><td><code>eval</code> </td><td><code class="vael-type-inline"><a class="vael-type-link" href="#repleval">REPLEval</a></code></td><td>Evaluator, defaulting to the VM evaluator.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### REPLServer.setupHistory

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.17</span></div>
<pre class="vael-sig"><code>setupHistory(
  historyConfig?: <span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#replhistoryoptions">ReplHistoryOptions</a>,
  callback?: (err: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, repl: <a class="vael-type-link" href="#replserver">REPLServer</a>) =&gt; <span class="vael-tok-kw">void</span>,
): <span class="vael-tok-kw">void</span>;</code></pre>

Load a history file and persist submitted lines.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>historyConfig</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#replhistoryoptions">ReplHistoryOptions</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>callback</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">(err: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, repl: <a class="vael-type-link" href="#replserver">REPLServer</a>) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { REPLServer } from "node:repl";
const repl = new REPLServer({ terminal: false });
repl.setupHistory({ filePath: ".repl_history", size: 100 }, (err) => {
  if (err) console.error(err);
});
```

#### REPLServer.clearBufferedCommand

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.17</span></div>
<pre class="vael-sig"><code>clearBufferedCommand(): <span class="vael-tok-kw">void</span>;</code></pre>

Discard the buffered multiline command.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { REPLServer } from "node:repl";
const repl = new REPLServer({ terminal: false });
repl.clearBufferedCommand();
```

#### REPLServer._handleError

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.17</span></div>
<pre class="vael-sig"><code>_handleError(error: <span class="vael-tok-kw">unknown</span>): <span class="vael-tok-str">&quot;unhandled&quot;</span> | <span class="vael-tok-kw">void</span>;</code></pre>

Render an evaluation error.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>error</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-str">&quot;unhandled&quot;</span> | <span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { REPLServer } from "node:repl";
const repl = new REPLServer({ terminal: false });
repl._handleError(new Error("boom"));
```

#### REPLServer.close

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.17</span></div>
<pre class="vael-sig"><code>close(): <span class="vael-tok-kw">void</span>;</code></pre>

Close the server and emit `"exit"`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { REPLServer } from "node:repl";
const repl = new REPLServer({ terminal: false });
repl.once("exit", () => console.log("bye"));
repl.close();
```

#### REPLServer.createContext

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.17</span></div>
<pre class="vael-sig"><code>createContext(): object;</code></pre>

Create a fresh evaluation context.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">object</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { REPLServer } from "node:repl";
const repl = new REPLServer({ terminal: false });
const context = repl.createContext();
console.log(typeof context);
```

#### REPLServer.resetContext

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.17</span></div>
<pre class="vael-sig"><code>resetContext(): <span class="vael-tok-kw">void</span>;</code></pre>

Replace the evaluation context and reset `_`/`_error`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { REPLServer } from "node:repl";
const repl = new REPLServer({ terminal: false });
repl.resetContext();
```

#### REPLServer.displayPrompt

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.17</span></div>
<pre class="vael-sig"><code>displayPrompt(preserveCursor?: <span class="vael-tok-kw">boolean</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Write the current prompt.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>preserveCursor</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { REPLServer } from "node:repl";
const repl = new REPLServer({ terminal: false });
repl.displayPrompt();
```

#### REPLServer.setPrompt

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.17</span></div>
<pre class="vael-sig"><code>setPrompt(prompt: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Replace the initial prompt.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>prompt</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { REPLServer } from "node:repl";
const repl = new REPLServer({ terminal: false });
repl.setPrompt("app> ");
```

#### REPLServer.complete

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.17</span></div>
<pre class="vael-sig"><code>complete(
  text: <span class="vael-tok-kw">string</span>,
  callback: (err: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, result: [<span class="vael-tok-kw">string</span>[], <span class="vael-tok-kw">string</span>]) =&gt; <span class="vael-tok-kw">void</span>,
): <span class="vael-tok-kw">void</span>;</code></pre>

Invoke the configured completer.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>text</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>callback</code></td><td><code class="vael-type-inline">(err: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, result: [<span class="vael-tok-kw">string</span>[], <span class="vael-tok-kw">string</span>]) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { REPLServer } from "node:repl";
const repl = new REPLServer({ terminal: false });
repl.complete("con", (err, result) => console.log(err, result));
```

#### REPLServer.completeOnEditorMode

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.17</span></div>
<pre class="vael-sig"><code>completeOnEditorMode(
  callback: (err: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, result: [<span class="vael-tok-kw">string</span>[], <span class="vael-tok-kw">string</span>]) =&gt; <span class="vael-tok-kw">void</span>,
): (err: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, result: [<span class="vael-tok-kw">string</span>[], <span class="vael-tok-kw">string</span>]) =&gt; <span class="vael-tok-kw">void</span>;</code></pre>

Wrap a completion callback for editor mode.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>callback</code></td><td><code class="vael-type-inline">(err: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, result: [<span class="vael-tok-kw">string</span>[], <span class="vael-tok-kw">string</span>]) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">(err: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, result: [<span class="vael-tok-kw">string</span>[], <span class="vael-tok-kw">string</span>]) =&gt; <span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { REPLServer } from "node:repl";
const repl = new REPLServer({ terminal: false });
const callback = repl.completeOnEditorMode((err, result) => console.log(err, result));
callback(null, [["value"], "val"]);
```

#### REPLServer.defineCommand

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.17</span></div>
<pre class="vael-sig"><code>defineCommand(keyword: <span class="vael-tok-kw">string</span>, cmd: <a class="vael-type-link" href="#replcommand">ReplCommand</a> | ((<span class="vael-tok-kw">this</span>: <a class="vael-type-link" href="#replserver">REPLServer</a>, rest: <span class="vael-tok-kw">string</span>) =&gt; <span class="vael-tok-kw">void</span>)): <span class="vael-tok-kw">void</span>;</code></pre>

Register a dot command. The keyword is invoked as `.keyword rest`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>keyword</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>cmd</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#replcommand">ReplCommand</a> | ((<span class="vael-tok-kw">this</span>: <a class="vael-type-link" href="#replserver">REPLServer</a>, rest: <span class="vael-tok-kw">string</span>) =&gt; <span class="vael-tok-kw">void</span>)</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { REPLServer } from "node:repl";
const repl = new REPLServer({ terminal: false });
repl.defineCommand("hello", { help: "Say hello", action() { this.output.write("hi\n"); } });
```

## Interfaces

### ReplCommand

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.17</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> ReplCommand {
  help?: <span class="vael-tok-kw">string</span>;
  action(<span class="vael-tok-kw">this</span>: <a class="vael-type-link" href="#replserver">REPLServer</a>, rest: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">void</span>;
}</code></pre>

Command registered with `defineCommand()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>help</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Help text shown by <code>.help</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### ReplCommand.action

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.17</span></div>
<pre class="vael-sig"><code>action(<span class="vael-tok-kw">this</span>: <a class="vael-type-link" href="#replserver">REPLServer</a>, rest: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Command implementation invoked with the text after the keyword.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>this</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#replserver">REPLServer</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>rest</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { REPLServer } from "node:repl";
const repl = new REPLServer({ terminal: false });
repl.defineCommand("ping", { action(rest) { this.output.write(`pong ${rest}\n`); } });
```

### ReplHistoryOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.17</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> ReplHistoryOptions {
  filePath?: <span class="vael-tok-kw">string</span>;
  size?: <span class="vael-tok-kw">number</span>;
  removeHistoryDuplicates?: <span class="vael-tok-kw">boolean</span>;
  onHistoryFileLoaded?: (err: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, repl: <a class="vael-type-link" href="#replserver">REPLServer</a>) =&gt; <span class="vael-tok-kw">void</span>;
}</code></pre>

History options accepted by `setupHistory()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>filePath</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Path to the history file; an empty string disables persistence.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></td></tr><tr><td><code>size</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Maximum number of retained entries (default <code>1000</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></td></tr><tr><td><code>removeHistoryDuplicates</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Remove an older duplicate entry when the same line is evaluated.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></td></tr><tr><td><code>onHistoryFileLoaded</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">(err: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, repl: <a class="vael-type-link" href="#replserver">REPLServer</a>) =&gt; <span class="vael-tok-kw">void</span></code></td><td>Invoked once the history file has been loaded.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></td></tr></tbody></table></div>

### ReplOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.17</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> ReplOptions {
  prompt?: <span class="vael-tok-kw">string</span>;
  input?: { on(event: <span class="vael-tok-kw">string</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">unknown</span>; pause?: () =&gt; <span class="vael-tok-kw">void</span>; resume?: () =&gt; <span class="vael-tok-kw">void</span>; removeListener?: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span> };
  output?: { write(text: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">unknown</span>; isTTY?: <span class="vael-tok-kw">boolean</span> };
  terminal?: <span class="vael-tok-kw">boolean</span>;
  eval?: <a class="vael-type-link" href="#repleval">REPLEval</a>;
  useColors?: <span class="vael-tok-kw">boolean</span>;
  useGlobal?: <span class="vael-tok-kw">boolean</span>;
  ignoreUndefined?: <span class="vael-tok-kw">boolean</span>;
  writer?: <a class="vael-type-link" href="#replwriter">REPLWriter</a>;
  completer?: <a class="vael-type-link" href="#replcompleter">REPLCompleter</a>;
  replMode?: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#repl_mode_sloppy">REPL_MODE_SLOPPY</a> | <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#repl_mode_strict">REPL_MODE_STRICT</a>;
  breakEvalOnSigint?: <span class="vael-tok-kw">boolean</span>;
  preview?: <span class="vael-tok-kw">boolean</span>;
  handleError?: (err: <span class="vael-tok-kw">unknown</span>) =&gt; <a class="vael-type-link" href="#replhandlerresult">REPLHandlerResult</a>;
  historySize?: <span class="vael-tok-kw">number</span>;
  stream?: <span class="vael-tok-kw">unknown</span>;
  socket?: <span class="vael-tok-kw">unknown</span>;
}</code></pre>

Options accepted by `start()` and the `REPLServer` constructor.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>prompt</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Prompt written before each line (default <code>&quot;&gt; &quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></td></tr><tr><td><code>input</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">{ on(event: <span class="vael-tok-kw">string</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">unknown</span>; pause?: () =&gt; <span class="vael-tok-kw">void</span>; resume?: () =&gt; <span class="vael-tok-kw">void</span>; removeListener?: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span> }</code></td><td>Readable input stream (defaults independently to <code>stream.stdin</code> or <code>process.stdin</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></td></tr><tr><td><code>output</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">{ write(text: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">unknown</span>; isTTY?: <span class="vael-tok-kw">boolean</span> }</code></td><td>Writable output stream (defaults independently to <code>stream.stdout</code> or <code>process.stdout</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></td></tr><tr><td><code>terminal</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Treat the streams as a TTY (defaults to <code>output.isTTY</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></td></tr><tr><td><code>eval</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#repleval">REPLEval</a></code></td><td>Custom evaluator; when set, the default VM evaluator is not used.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></td></tr><tr><td><code>useColors</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Emit ANSI colors (defaults to terminal support; suppressed by <code>NO_COLOR</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></td></tr><tr><td><code>useGlobal</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Evaluate in the main realm instead of the REPL context (default <code>false</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></td></tr><tr><td><code>ignoreUndefined</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Suppress printing <code>undefined</code> results (default <code>false</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></td></tr><tr><td><code>writer</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#replwriter">REPLWriter</a></code></td><td>Result renderer (default <code>repl.writer</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></td></tr><tr><td><code>completer</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#replcompleter">REPLCompleter</a></code></td><td>Tab-completion callback.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></td></tr><tr><td><code>replMode</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#repl_mode_sloppy">REPL_MODE_SLOPPY</a> | <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#repl_mode_strict">REPL_MODE_STRICT</a></code></td><td>Evaluation mode (default <code>REPL_MODE_SLOPPY</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></td></tr><tr><td><code>breakEvalOnSigint</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Abort the current evaluation on Ctrl+C.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></td></tr><tr><td><code>preview</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Completion preview; accepted for compatibility.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></td></tr><tr><td><code>handleError</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">(err: <span class="vael-tok-kw">unknown</span>) =&gt; <a class="vael-type-link" href="#replhandlerresult">REPLHandlerResult</a></code></td><td>Handle evaluation errors without the default renderer.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></td></tr><tr><td><code>historySize</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Initial history size passed to <code>readline.Interface</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></td></tr><tr><td><code>stream</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td>Legacy duplex <code>stream</code>/<code>socket</code> alias.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></td></tr><tr><td><code>socket</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td>Legacy duplex <code>stream</code>/<code>socket</code> alias.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></td></tr></tbody></table></div>

## Type Aliases

### REPLEval

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.17</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> REPLEval = (
  <span class="vael-tok-kw">this</span>: <a class="vael-type-link" href="#replserver">REPLServer</a>,
  evalCmd: <span class="vael-tok-kw">string</span>,
  context: object,
  file: <span class="vael-tok-kw">string</span>,
  callback: (err: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, result?: <span class="vael-tok-kw">unknown</span>) =&gt; <span class="vael-tok-kw">void</span>,
) =&gt; <span class="vael-tok-kw">void</span>;</code></pre>

Result of a custom `eval` callback.

### REPLWriter

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.17</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> REPLWriter = (<span class="vael-tok-kw">this</span>: <a class="vael-type-link" href="#replserver">REPLServer</a>, obj: <span class="vael-tok-kw">unknown</span>) =&gt; <span class="vael-tok-kw">string</span>;</code></pre>

Function that renders an evaluated result.

### REPLCompleter

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.17</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> REPLCompleter = (
  text: <span class="vael-tok-kw">string</span>,
  callback: (err: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, result: [<span class="vael-tok-kw">string</span>[], <span class="vael-tok-kw">string</span>]) =&gt; <span class="vael-tok-kw">void</span>,
) =&gt; <span class="vael-tok-kw">void</span>;</code></pre>

Tab-completion callback.

### REPLHandlerResult

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.17</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> REPLHandlerResult = <span class="vael-tok-str">&quot;ignore&quot;</span> | <span class="vael-tok-str">&quot;print&quot;</span> | <span class="vael-tok-str">&quot;unhandled&quot;</span>;</code></pre>

External error handler return value.

## Constants

### REPL_MODE_SLOPPY

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.17</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> REPL_MODE_SLOPPY: unique <span class="vael-tok-kw">symbol</span>;</code></pre>

Default sloppy-mode symbol.

### REPL_MODE_STRICT

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.17</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> REPL_MODE_STRICT: unique <span class="vael-tok-kw">symbol</span>;</code></pre>

Strict-mode symbol; prepends `"use strict"` before evaluation.

### writer

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.17</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> writer: <a class="vael-type-link" href="#replwriter">REPLWriter</a> &amp; {
  options: {
    showHidden?: <span class="vael-tok-kw">boolean</span>;
    depth?: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span>;
    colors?: <span class="vael-tok-kw">boolean</span>;
    customInspect?: <span class="vael-tok-kw">boolean</span>;
    showProxy?: <span class="vael-tok-kw">boolean</span>;
    maxArrayLength?: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span>;
    maxStringLength?: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span>;
    breakLength?: <span class="vael-tok-kw">number</span>;
    compact?: <span class="vael-tok-kw">boolean</span> | <span class="vael-tok-kw">number</span>;
    sorted?: <span class="vael-tok-kw">boolean</span> | ((a: <span class="vael-tok-kw">string</span>, b: <span class="vael-tok-kw">string</span>) =&gt; <span class="vael-tok-kw">number</span>);
    getters?: <span class="vael-tok-str">&quot;get&quot;</span> | <span class="vael-tok-str">&quot;set&quot;</span> | <span class="vael-tok-kw">boolean</span>;
    numericSeparator?: <span class="vael-tok-kw">boolean</span>;
  };
};</code></pre>

Default result renderer. Its mutable `options` object is passed to
`util.inspect`.

<div class="vael-api-sublabel">Example</div>

```ts
import { writer } from "node:repl";
writer.options.depth = 4;
console.log(writer({ nested: { value: 1 } }));
```

## Default Export

### default export

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">default</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.17</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">const</span> repl: {
  start: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#start">start</a>;
  writer: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#writer">writer</a>;
  REPLServer: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#replserver">REPLServer</a>;
  REPL_MODE_SLOPPY: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#repl_mode_sloppy">REPL_MODE_SLOPPY</a>;
  REPL_MODE_STRICT: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#repl_mode_strict">REPL_MODE_STRICT</a>;
  Recoverable: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#recoverable">Recoverable</a>;
  isValidSyntax: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#isvalidsyntax">isValidSyntax</a>;
  <span class="vael-tok-cmt">/**
   * Mutable array of bare built-in module names (no `node:` prefix).
   * Prefix-only modules such as `sea`, `sqlite`, and `test` are omitted.
   * @since 0.0.0-alpha.17
   */</span>
  builtinModules: <span class="vael-tok-kw">string</span>[];
  <span class="vael-tok-cmt">/**
   * Deprecated alias of `builtinModules`.
   * @since 0.0.0-alpha.17
   */</span>
  _builtinLibs: <span class="vael-tok-kw">string</span>[];
};
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">default</span> repl;</code></pre>

Default export of `node:repl`.
