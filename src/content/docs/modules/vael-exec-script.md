---
title: "vael:exec/script"
description: "Portable command scripts (`.vrun`) executed without invoking an external shell: pipelines (`|`), short-circuit chains (`&&` / `||`), envi..."
---

Portable command scripts (`.vrun`) executed without invoking an external
shell: pipelines (`|`), short-circuit chains (`&&` / `||`), environment
assignments (`export` / `unset`), conditionals, and redirections, backed by
`neotales-exec-script`.

Available in both `vjs` (`vaeljs`) and native `vjs-lite` (`vaeljs-lite`);
not available on `wasm32`. Source is capped at 2 MiB and output capture at
the `vael:exec` defaults (16 MiB per stream, 64 MiB hard cap).

<div class="vael-api-header-card">
  <div class="vael-api-header-row">
    <span class="vael-api-spec"><code>import ... from "vael:exec/script"</code></span>
    <div class="vael-api-pills"><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.24</span> <span class="vael-pill vael-pill-v8">vjs (V8)</span> <span class="vael-pill vael-pill-lite">vjs-lite (QuickJS)</span></div>
  </div>
  <div class="vael-api-feature"><strong>Cargo feature:</strong> <code>vael-exec</code> (enabled by default in <code>vaeljs-core</code> and <code>vaeljs-lite-core</code>)</div>
  <div class="vael-api-note">Native <code>vjs</code> and <code>vjs-lite</code> only; not available on <code>wasm32</code>.</div>
</div>

## Example

```ts
import { exec, execSync, validate } from "vael:exec/script";

validate("echo hello | cat");
const out = execSync("export NAME=world; echo hello $NAME");
console.log(out.text().trim(), out.isOk(), out.env.NAME);

const piped = await exec("printf 'a\\nb\\n' | cat");
console.log(piped.lines());
```

<div class="vael-api-toc">
<div class="vael-api-toc-title">API Symbols</div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Functions (10)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#exec"><div class="vael-api-toc-name"><code>exec</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.24</span></span></div><div class="vael-api-toc-desc">Execute inline script <code>source</code>, capturing stdout/stderr.</div></a>
<a class="vael-api-toc-item" href="#execsync"><div class="vael-api-toc-name"><code>execSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.24</span></span></div><div class="vael-api-toc-desc">Execute inline script <code>source</code> synchronously, capturing stdout/stderr.</div></a>
<a class="vael-api-toc-item" href="#run"><div class="vael-api-toc-name"><code>run</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.24</span></span></div><div class="vael-api-toc-desc">Execute inline script <code>source</code>, inheriting stdio by default.</div></a>
<a class="vael-api-toc-item" href="#runsync"><div class="vael-api-toc-name"><code>runSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.24</span></span></div><div class="vael-api-toc-desc">Execute inline script <code>source</code> synchronously, inheriting stdio by default.</div></a>
<a class="vael-api-toc-item" href="#execfile"><div class="vael-api-toc-name"><code>execFile</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.24</span></span></div><div class="vael-api-toc-desc">Execute the script file at <code>path</code> (regular file, max 2 MiB), capturing output.</div></a>
<a class="vael-api-toc-item" href="#execfilesync"><div class="vael-api-toc-name"><code>execFileSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.24</span></span></div><div class="vael-api-toc-desc">Execute the script file at <code>path</code> synchronously, capturing output.</div></a>
<a class="vael-api-toc-item" href="#runfile"><div class="vael-api-toc-name"><code>runFile</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.24</span></span></div><div class="vael-api-toc-desc">Execute the script file at <code>path</code>, inheriting stdio by default.</div></a>
<a class="vael-api-toc-item" href="#runfilesync"><div class="vael-api-toc-name"><code>runFileSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.24</span></span></div><div class="vael-api-toc-desc">Execute the script file at <code>path</code> synchronously, inheriting stdio by default.</div></a>
<a class="vael-api-toc-item" href="#validate"><div class="vael-api-toc-name"><code>validate</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.24</span></span></div><div class="vael-api-toc-desc">Parse-check script <code>source</code> without running it.</div></a>
<a class="vael-api-toc-item" href="#parse"><div class="vael-api-toc-name"><code>parse</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.24</span></span></div><div class="vael-api-toc-desc">Alias for <code>validate</code>: parse-check script <code>source</code> without running it.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Classes (2)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#commanderror"><div class="vael-api-toc-name"><code>CommandError</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.24</span></span></div><div class="vael-api-toc-desc">Error thrown by <code>&quot;vael:exec/script&quot;</code> operations. This is the same <code>CommandError</code> class as <code>&quot;vael:exec&quot;</code>.</div></a>
<a class="vael-api-toc-item" href="#scriptoutput"><div class="vael-api-toc-name"><code>ScriptOutput</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.24</span></span></div><div class="vael-api-toc-desc">Captured result of a script execution, mirroring <code>Output</code> ergonomics plus the final script environment and truncation flags.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Interfaces (1)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#scriptoptions"><div class="vael-api-toc-name"><code>ScriptOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.24</span></span></div><div class="vael-api-toc-desc">Options accepted by <code>exec</code>, <code>execSync</code>, <code>run</code>, <code>runSync</code>, <code>execFile</code>, <code>execFileSync</code>, <code>runFile</code>, and <code>runFileSync</code> in <code>&quot;vael:exec/script&quot;</code>.</div></a>
</div></div>
</div>

## Functions

### exec

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.24</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> exec(source: <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#scriptoptions">ScriptOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#scriptoutput">ScriptOutput</a>&gt;;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> exec(source: <span class="vael-tok-kw">string</span>, args: <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[], options?: <a class="vael-type-link" href="#scriptoptions">ScriptOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#scriptoutput">ScriptOutput</a>&gt;;</code></pre>

Execute inline script `source`, capturing stdout/stderr.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>exec(source, options?)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>source</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Portable script source (max 2 MiB, no NUL bytes).</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#scriptoptions">ScriptOptions</a></code></td><td>Optional <code>ScriptOptions</code> (or positional <code>args</code> array plus options).</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#scriptoutput">ScriptOutput</a>&gt;</code> — Promise resolving to captured <code>ScriptOutput</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>exec(source, args, options?)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>source</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>args</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[]</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#scriptoptions">ScriptOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#scriptoutput">ScriptOutput</a>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { exec } from "vael:exec/script";

const out = await exec("echo a | cat && echo done");
console.log(out.lines());
```

### execSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.24</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> execSync(source: <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#scriptoptions">ScriptOptions</a>): <a class="vael-type-link" href="#scriptoutput">ScriptOutput</a>;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> execSync(source: <span class="vael-tok-kw">string</span>, args: <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[], options?: <a class="vael-type-link" href="#scriptoptions">ScriptOptions</a>): <a class="vael-type-link" href="#scriptoutput">ScriptOutput</a>;</code></pre>

Execute inline script `source` synchronously, capturing stdout/stderr.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>execSync(source, options?)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>source</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#scriptoptions">ScriptOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#scriptoutput">ScriptOutput</a></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>execSync(source, args, options?)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>source</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>args</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[]</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#scriptoptions">ScriptOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#scriptoutput">ScriptOutput</a></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { execSync } from "vael:exec/script";

console.log(execSync("echo sync").text().trim()); // "sync"
```

### run

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.24</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> run(source: <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#scriptoptions">ScriptOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#scriptoutput">ScriptOutput</a>&gt;;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> run(source: <span class="vael-tok-kw">string</span>, args: <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[], options?: <a class="vael-type-link" href="#scriptoptions">ScriptOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#scriptoutput">ScriptOutput</a>&gt;;</code></pre>

Execute inline script `source`, inheriting stdio by default.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>run(source, options?)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>source</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#scriptoptions">ScriptOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#scriptoutput">ScriptOutput</a>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>run(source, args, options?)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>source</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>args</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[]</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#scriptoptions">ScriptOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#scriptoutput">ScriptOutput</a>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { run } from "vael:exec/script";

const out = await run("echo inherited");
console.log(out.isOk());
```

### runSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.24</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> runSync(source: <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#scriptoptions">ScriptOptions</a>): <a class="vael-type-link" href="#scriptoutput">ScriptOutput</a>;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> runSync(source: <span class="vael-tok-kw">string</span>, args: <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[], options?: <a class="vael-type-link" href="#scriptoptions">ScriptOptions</a>): <a class="vael-type-link" href="#scriptoutput">ScriptOutput</a>;</code></pre>

Execute inline script `source` synchronously, inheriting stdio by default.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>runSync(source, options?)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>source</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#scriptoptions">ScriptOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#scriptoutput">ScriptOutput</a></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>runSync(source, args, options?)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>source</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>args</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[]</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#scriptoptions">ScriptOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#scriptoutput">ScriptOutput</a></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { runSync } from "vael:exec/script";

console.log(runSync("echo inherited").isOk());
```

### execFile

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.24</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> execFile(path: <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#scriptoptions">ScriptOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#scriptoutput">ScriptOutput</a>&gt;;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> execFile(path: <span class="vael-tok-kw">string</span>, args: <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[], options?: <a class="vael-type-link" href="#scriptoptions">ScriptOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#scriptoutput">ScriptOutput</a>&gt;;</code></pre>

Execute the script file at `path` (regular file, max 2 MiB), capturing output.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>execFile(path, options?)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#scriptoptions">ScriptOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#scriptoutput">ScriptOutput</a>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>execFile(path, args, options?)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>args</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[]</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#scriptoptions">ScriptOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#scriptoutput">ScriptOutput</a>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { execFile } from "vael:exec/script";

const out = await execFile("./build.vrun", { args: ["--release"] });
console.log(out.code);
```

### execFileSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.24</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> execFileSync(path: <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#scriptoptions">ScriptOptions</a>): <a class="vael-type-link" href="#scriptoutput">ScriptOutput</a>;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> execFileSync(path: <span class="vael-tok-kw">string</span>, args: <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[], options?: <a class="vael-type-link" href="#scriptoptions">ScriptOptions</a>): <a class="vael-type-link" href="#scriptoutput">ScriptOutput</a>;</code></pre>

Execute the script file at `path` synchronously, capturing output.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>execFileSync(path, options?)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#scriptoptions">ScriptOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#scriptoutput">ScriptOutput</a></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>execFileSync(path, args, options?)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>args</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[]</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#scriptoptions">ScriptOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#scriptoutput">ScriptOutput</a></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { execFileSync } from "vael:exec/script";

console.log(execFileSync("./build.vrun").code);
```

### runFile

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.24</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> runFile(path: <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#scriptoptions">ScriptOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#scriptoutput">ScriptOutput</a>&gt;;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> runFile(path: <span class="vael-tok-kw">string</span>, args: <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[], options?: <a class="vael-type-link" href="#scriptoptions">ScriptOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#scriptoutput">ScriptOutput</a>&gt;;</code></pre>

Execute the script file at `path`, inheriting stdio by default.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>runFile(path, options?)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#scriptoptions">ScriptOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#scriptoutput">ScriptOutput</a>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>runFile(path, args, options?)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>args</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[]</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#scriptoptions">ScriptOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#scriptoutput">ScriptOutput</a>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { runFile } from "vael:exec/script";

console.log((await runFile("./build.vrun")).isOk());
```

### runFileSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.24</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> runFileSync(path: <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#scriptoptions">ScriptOptions</a>): <a class="vael-type-link" href="#scriptoutput">ScriptOutput</a>;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> runFileSync(path: <span class="vael-tok-kw">string</span>, args: <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[], options?: <a class="vael-type-link" href="#scriptoptions">ScriptOptions</a>): <a class="vael-type-link" href="#scriptoutput">ScriptOutput</a>;</code></pre>

Execute the script file at `path` synchronously, inheriting stdio by default.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>runFileSync(path, options?)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#scriptoptions">ScriptOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#scriptoutput">ScriptOutput</a></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>runFileSync(path, args, options?)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>args</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[]</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#scriptoptions">ScriptOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#scriptoutput">ScriptOutput</a></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { runFileSync } from "vael:exec/script";

console.log(runFileSync("./build.vrun").isOk());
```

### validate

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.24</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> validate(source: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">true</span>;</code></pre>

Parse-check script `source` without running it.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>source</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Portable script source.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">true</span></code> — <code>true</code> when the source parses cleanly.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>CommandError</code> — (<code>&quot;VAEL_EXEC_INVALID_ARGUMENT&quot;</code>) on syntax errors.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { validate } from "vael:exec/script";

console.log(validate("echo ok")); // true
```

### parse

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.24</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> parse(source: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">true</span>;</code></pre>

Alias for `validate`: parse-check script `source` without running it.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>source</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">true</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { parse } from "vael:exec/script";

console.log(parse("echo ok")); // true
```

## Classes

### CommandError

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.24</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> CommandError <span class="vael-tok-kw">extends</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> {
  <span class="vael-tok-kw">override</span> name: <span class="vael-tok-str">&quot;CommandError&quot;</span>;
  <span class="vael-tok-kw">readonly</span> code: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> exitCode?: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> timedOut: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">readonly</span> output?: <a class="vael-type-link" href="#scriptoutput">ScriptOutput</a>;
  <span class="vael-tok-kw">constructor</span>(code: <span class="vael-tok-kw">string</span>, message: <span class="vael-tok-kw">string</span>, options?: {
      exitCode?: <span class="vael-tok-kw">number</span>;
      signal?: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;
      timedOut?: <span class="vael-tok-kw">boolean</span>;
      output?: <a class="vael-type-link" href="#scriptoutput">ScriptOutput</a>;
      fileName?: <span class="vael-tok-kw">string</span>;
    });
}</code></pre>

Error thrown by `"vael:exec/script"` operations. This is the same
`CommandError` class as `"vael:exec"`.

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code><span class="vael-tok-kw">constructor</span>(code: <span class="vael-tok-kw">string</span>, message: <span class="vael-tok-kw">string</span>, options?: {
  exitCode?: <span class="vael-tok-kw">number</span>;
  signal?: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;
  timedOut?: <span class="vael-tok-kw">boolean</span>;
  output?: <a class="vael-type-link" href="#scriptoutput">ScriptOutput</a>;
  fileName?: <span class="vael-tok-kw">string</span>;
});</code></pre>

Construct a `CommandError`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>code</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Machine-readable error code string.</td></tr><tr><td><code>message</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Human-readable error message.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">{
      exitCode?: <span class="vael-tok-kw">number</span>;
      signal?: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;
      timedOut?: <span class="vael-tok-kw">boolean</span>;
      output?: <a class="vael-type-link" href="#scriptoutput">ScriptOutput</a>;
      fileName?: <span class="vael-tok-kw">string</span>;
    }</code></td><td>Optional failure metadata.</td></tr></tbody></table></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { CommandError } from "vael:exec/script";

const err = new CommandError("VAEL_EXEC_NON_ZERO", "script failed", { exitCode: 3 });
console.log(err.code, err.exitCode);
```

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>name</code> </td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;CommandError&quot;</span></code></td><td>Error name (<code>&quot;CommandError&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.24</span></td></tr><tr><td><code>code</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Machine-readable <code>VAEL_EXEC_*</code> error code.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.24</span></td></tr><tr><td><code>exitCode</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Exit status code from the failed script, when available.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.24</span></td></tr><tr><td><code>timedOut</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><code>true</code> when the failure resulted from exceeding <code>timeout</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.24</span></td></tr><tr><td><code>output</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#scriptoutput">ScriptOutput</a></code></td><td>Captured <code>ScriptOutput</code> from the failed script, when available.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.24</span></td></tr></tbody></table></div>

### ScriptOutput

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.24</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> ScriptOutput {
  <span class="vael-tok-kw">readonly</span> code: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> signal: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;
  <span class="vael-tok-kw">readonly</span> success: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">readonly</span> timedOut: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">readonly</span> stdout: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>;
  <span class="vael-tok-kw">readonly</span> stderr: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>;
  <span class="vael-tok-kw">readonly</span> stdoutTruncated: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">readonly</span> stderrTruncated: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">readonly</span> env: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#readonlytype" target="_blank" rel="noopener">Readonly</a>&lt;<a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span>&gt;&gt;;
  isOk(): <span class="vael-tok-kw">boolean</span>;
  text(): <span class="vael-tok-kw">string</span>;
  lines(): <span class="vael-tok-kw">string</span>[];
  errorText(): <span class="vael-tok-kw">string</span>;
  errorLines(): <span class="vael-tok-kw">string</span>[];
  json&lt;T = <span class="vael-tok-kw">unknown</span>&gt;(): T;
  errorJson&lt;T = <span class="vael-tok-kw">unknown</span>&gt;(): T;
  validate(predicate?: (code: <span class="vael-tok-kw">number</span>) =&gt; <span class="vael-tok-kw">boolean</span>, failOnStderr?: <span class="vael-tok-kw">boolean</span>): <span class="vael-tok-kw">this</span>;
}</code></pre>

Captured result of a script execution, mirroring `Output` ergonomics
plus the final script environment and truncation flags.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>code</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Exit code of the final statement.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.24</span></td></tr><tr><td><code>signal</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span></code></td><td>Termination signal name, or <code>null</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.24</span></td></tr><tr><td><code>success</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><code>true</code> when the script finished with code <code>0</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.24</span></td></tr><tr><td><code>timedOut</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><code>true</code> when execution exceeded <code>timeout</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.24</span></td></tr><tr><td><code>stdout</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></td><td>Captured standard output bytes.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.24</span></td></tr><tr><td><code>stderr</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></td><td>Captured standard error bytes.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.24</span></td></tr><tr><td><code>stdoutTruncated</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><code>true</code> when stdout bytes were discarded at the capture cap.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.24</span></td></tr><tr><td><code>stderrTruncated</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><code>true</code> when stderr bytes were discarded at the capture cap.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.24</span></td></tr><tr><td><code>env</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#readonlytype" target="_blank" rel="noopener">Readonly</a>&lt;<a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span>&gt;&gt;</code></td><td>Final script environment (frozen plain object).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.24</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### ScriptOutput.isOk

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.24</span></div>
<pre class="vael-sig"><code>isOk(): <span class="vael-tok-kw">boolean</span>;</code></pre>

Whether the script finished with code `0` and did not time out.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { execSync } from "vael:exec/script";

console.log(execSync("true").isOk()); // true
console.log(execSync("false").isOk()); // false
```

#### ScriptOutput.text

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.24</span></div>
<pre class="vael-sig"><code>text(): <span class="vael-tok-kw">string</span>;</code></pre>

Decode captured `stdout` as UTF-8 (lossy).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { execSync } from "vael:exec/script";

console.log(execSync("echo hi").text().trim()); // "hi"
```

#### ScriptOutput.lines

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.24</span></div>
<pre class="vael-sig"><code>lines(): <span class="vael-tok-kw">string</span>[];</code></pre>

Split decoded `stdout` into lines.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span>[]</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { execSync } from "vael:exec/script";

console.log(execSync("printf 'a\\nb\\n'").lines()); // ["a", "b"]
```

#### ScriptOutput.errorText

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.24</span></div>
<pre class="vael-sig"><code>errorText(): <span class="vael-tok-kw">string</span>;</code></pre>

Decode captured `stderr` as UTF-8 (lossy).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { execSync } from "vael:exec/script";

console.log(execSync("echo warn >&2").errorText().trim());
```

#### ScriptOutput.errorLines

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.24</span></div>
<pre class="vael-sig"><code>errorLines(): <span class="vael-tok-kw">string</span>[];</code></pre>

Split decoded `stderr` into lines.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span>[]</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { execSync } from "vael:exec/script";

console.log(execSync("printf 'e1\\ne2\\n' >&2").errorLines());
```

#### ScriptOutput.json

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.24</span></div>
<pre class="vael-sig"><code>json&lt;T = <span class="vael-tok-kw">unknown</span>&gt;(): T;</code></pre>

Parse decoded `stdout` as JSON.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">T</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { execSync } from "vael:exec/script";

console.log(execSync("echo '{\"ok\":true}'").json());
```

#### ScriptOutput.errorJson

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.24</span></div>
<pre class="vael-sig"><code>errorJson&lt;T = <span class="vael-tok-kw">unknown</span>&gt;(): T;</code></pre>

Parse decoded `stderr` as JSON.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">T</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { execSync } from "vael:exec/script";

console.log(execSync("echo '{\"err\":\"bad\"}' >&2").errorJson());
```

#### ScriptOutput.validate

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.24</span></div>
<pre class="vael-sig"><code>validate(predicate?: (code: <span class="vael-tok-kw">number</span>) =&gt; <span class="vael-tok-kw">boolean</span>, failOnStderr?: <span class="vael-tok-kw">boolean</span>): <span class="vael-tok-kw">this</span>;</code></pre>

Assert the script succeeded, returning `this` or throwing `CommandError`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>predicate</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">(code: <span class="vael-tok-kw">number</span>) =&gt; <span class="vael-tok-kw">boolean</span></code></td><td>Optional exit-code predicate.</td></tr><tr><td><code>failOnStderr</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>If <code>true</code>, throw when <code>stderr</code> is non-empty.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code> — <code>this</code> when validation passes.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { execSync } from "vael:exec/script";

console.log(execSync("echo ok").validate().text().trim()); // "ok"
```

## Interfaces

### ScriptOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.24</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> ScriptOptions {
  cwd?: <span class="vael-tok-kw">string</span>;
  env?: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">undefined</span>&gt;;
  envRemove?: <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[];
  clearEnv?: <span class="vael-tok-kw">boolean</span>;
  args?: <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[];
  timeout?: <span class="vael-tok-kw">number</span>;
  timeoutMs?: <span class="vael-tok-kw">number</span>;
  maxOutputBytes?: <span class="vael-tok-kw">number</span>;
  inheritStdio?: <span class="vael-tok-kw">boolean</span>;
  signal?: AbortSignal;
}</code></pre>

Options accepted by `exec`, `execSync`, `run`, `runSync`, `execFile`,
`execFileSync`, `runFile`, and `runFileSync` in `"vael:exec/script"`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>cwd</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Working directory for the script (inherits parent cwd when omitted).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.24</span></td></tr><tr><td><code>env</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">undefined</span>&gt;</code></td><td>Environment variables set before the script starts. An explicit <code>undefined</code> value removes that key.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.24</span></td></tr><tr><td><code>envRemove</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[]</code></td><td>Environment variable names to remove before the script starts.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.24</span></td></tr><tr><td><code>clearEnv</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Clear all inherited environment variables before applying <code>env</code> (default <code>false</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.24</span></td></tr><tr><td><code>args</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[]</code></td><td>Positional arguments available to the script (<code>$1</code>, <code>$@</code>, ...).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.24</span></td></tr><tr><td><code>timeout</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Finite positive execution timeout in milliseconds (maximum 600000).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.24</span></td></tr><tr><td><code>timeoutMs</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Alias of canonical <code>timeout</code>. Mutually exclusive with <code>timeout</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.24</span></td></tr><tr><td><code>maxOutputBytes</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Maximum bytes retained per captured stream (default 16 MiB, hard cap 64 MiB). Excess bytes are discarded and reported via <code>stdoutTruncated</code> / <code>stderrTruncated</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.24</span></td></tr><tr><td><code>inheritStdio</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether unredirected stdio is inherited instead of captured (default <code>false</code> for <code>exec*</code>, <code>true</code> for <code>run*</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.24</span></td></tr><tr><td><code>signal</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">AbortSignal</code></td><td>Aborts the script. An already-aborted signal prevents script execution, while aborting an in-flight async script promptly rejects the returned Promise with <code>VAEL_EXEC_ABORTED</code> (while the underlying synchronous <code>.vrun</code> interpreter step may finish up to its configured <code>timeoutMs</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.24</span></td></tr></tbody></table></div>
