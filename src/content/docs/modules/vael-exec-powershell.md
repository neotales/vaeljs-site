---
title: "vael:exec/powershell"
description: "`Windows PowerShell` script runner (`vael:exec/powershell`), backed by the `vaeljs-std` runner builders."
---

`Windows PowerShell` script runner (`vael:exec/powershell`), backed by the `vaeljs-std` runner builders.

Available in both `vjs` (`vaeljs`) and native `vjs-lite` (`vaeljs-lite`);
not available on `wasm32`. Inline source for runtimes that need a file
(for example `go`, `dotnet`, `uv`, `pwsh`) is materialized into a private
temp file lazily at execution time and cleaned up deterministically when
the run finishes; creating a `Command` without running it creates no
temp files. `shellArgs` is accepted only on `sh`, `bash`, `pwsh`,
`powershell`, `cmd`, and `deno`; other runners reject it with
`"VAEL_EXEC_INVALID_ARGUMENT"`.

<div class="vael-api-header-card">
  <div class="vael-api-header-row">
    <span class="vael-api-spec"><code>import ... from "vael:exec/powershell"</code></span>
    <div class="vael-api-pills"><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.24</span> <span class="vael-pill vael-pill-v8">vjs (V8)</span> <span class="vael-pill vael-pill-lite">vjs-lite (QuickJS)</span></div>
  </div>
  <div class="vael-api-feature"><strong>Cargo feature:</strong> <code>vael-exec</code> (enabled by default in <code>vaeljs-core</code> and <code>vaeljs-lite-core</code>)</div>
  <div class="vael-api-note">Native <code>vjs</code> and <code>vjs-lite</code> only; not available on <code>wasm32</code>.</div>
</div>

## Example

```ts
import { inline } from "vael:exec/powershell";

console.log(inline("Write-Output hi").outputSync().text().trim()); // "hi"
```

<div class="vael-api-toc">
<div class="vael-api-toc-title">API Symbols</div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Functions (9)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#cmd"><div class="vael-api-toc-name"><code>cmd</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.24</span></span></div><div class="vael-api-toc-desc">Build a bare-runtime command (<code>Windows PowerShell</code> plus literal args).</div></a>
<a class="vael-api-toc-item" href="#file"><div class="vael-api-toc-name"><code>file</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.24</span></span></div><div class="vael-api-toc-desc">Build a command running the script file at <code>path</code>.</div></a>
<a class="vael-api-toc-item" href="#inline"><div class="vael-api-toc-name"><code>inline</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.24</span></span></div><div class="vael-api-toc-desc">Build a command running inline <code>source</code> text.</div></a>
<a class="vael-api-toc-item" href="#script"><div class="vael-api-toc-name"><code>script</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.24</span></span></div><div class="vael-api-toc-desc">Build a command auto-detecting a script file path vs inline source.</div></a>
<a class="vael-api-toc-item" href="#exec"><div class="vael-api-toc-name"><code>exec</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.24</span></span></div><div class="vael-api-toc-desc">Run <code>pathOrSource</code> (or a <code>RunnerCommand</code>) capturing output: equivalent to <code>script(pathOrSource, args, options).output()</code>.</div></a>
<a class="vael-api-toc-item" href="#execsync"><div class="vael-api-toc-name"><code>execSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.24</span></span></div><div class="vael-api-toc-desc">Run <code>pathOrSource</code> synchronously capturing output.</div></a>
<a class="vael-api-toc-item" href="#run"><div class="vael-api-toc-name"><code>run</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.24</span></span></div><div class="vael-api-toc-desc">Run <code>pathOrSource</code> with inherited stdio by default.</div></a>
<a class="vael-api-toc-item" href="#runsync"><div class="vael-api-toc-name"><code>runSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.24</span></span></div><div class="vael-api-toc-desc">Run <code>pathOrSource</code> synchronously with inherited stdio by default.</div></a>
<a class="vael-api-toc-item" href="#spawn"><div class="vael-api-toc-name"><code>spawn</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.24</span></span></div><div class="vael-api-toc-desc">Spawn <code>pathOrSource</code> as a managed child.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Interfaces (2)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#runneroptions"><div class="vael-api-toc-name"><code>RunnerOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.24</span></span></div><div class="vael-api-toc-desc">Options accepted by every <code>&quot;vael:exec/powershell&quot;</code> entry point: the <code>vael:exec</code> command options plus runner <code>shellArgs</code>.</div></a>
<a class="vael-api-toc-item" href="#runnercommand"><div class="vael-api-toc-name"><code>RunnerCommand</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.24</span></span></div><div class="vael-api-toc-desc">Lazy runner command returned by <code>cmd</code>, <code>file</code>, <code>inline</code>, and <code>script</code>. Fluent builder mirroring <code>vael:exec</code> <code>Command</code>; temp scripts are m...</div></a>
</div></div>
</div>

## Functions

### cmd

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.24</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> cmd(args?: <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[] | <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#runneroptions">RunnerOptions</a>): <a class="vael-type-link" href="#runnercommand">RunnerCommand</a>;</code></pre>

Build a bare-runtime command (`Windows PowerShell` plus literal args).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>args</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[] | <span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#runneroptions">RunnerOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#runnercommand">RunnerCommand</a></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { cmd } from "vael:exec/powershell";

console.log(cmd(["--version"]).outputSync().success);
```

### file

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.24</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> file(path: <span class="vael-tok-kw">string</span>, args?: <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[], options?: <a class="vael-type-link" href="#runneroptions">RunnerOptions</a>): <a class="vael-type-link" href="#runnercommand">RunnerCommand</a>;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> file(path: <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#runneroptions">RunnerOptions</a>): <a class="vael-type-link" href="#runnercommand">RunnerCommand</a>;</code></pre>

Build a command running the script file at `path`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>file(path, args?, options?)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>args</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[]</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#runneroptions">RunnerOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#runnercommand">RunnerCommand</a></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>file(path, options?)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#runneroptions">RunnerOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#runnercommand">RunnerCommand</a></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { file } from "vael:exec/powershell";

console.log(file("./script").outputSync().code);
```

### inline

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.24</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> inline(source: <span class="vael-tok-kw">string</span>, args?: <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[], options?: <a class="vael-type-link" href="#runneroptions">RunnerOptions</a>): <a class="vael-type-link" href="#runnercommand">RunnerCommand</a>;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> inline(source: <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#runneroptions">RunnerOptions</a>): <a class="vael-type-link" href="#runnercommand">RunnerCommand</a>;</code></pre>

Build a command running inline `source` text.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>inline(source, args?, options?)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>source</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>args</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[]</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#runneroptions">RunnerOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#runnercommand">RunnerCommand</a></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>inline(source, options?)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>source</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#runneroptions">RunnerOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#runnercommand">RunnerCommand</a></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { inline } from "vael:exec/powershell";

console.log(inline("source").outputSync().success);
```

### script

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.24</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> script(pathOrSource: <span class="vael-tok-kw">string</span>, args?: <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[], options?: <a class="vael-type-link" href="#runneroptions">RunnerOptions</a>): <a class="vael-type-link" href="#runnercommand">RunnerCommand</a>;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> script(pathOrSource: <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#runneroptions">RunnerOptions</a>): <a class="vael-type-link" href="#runnercommand">RunnerCommand</a>;</code></pre>

Build a command auto-detecting a script file path vs inline source.

`file()` always treats its argument as a path and `inline()` always
treats its argument as source text. `script()` treats a single-line
input as a file only when it contains no shell metacharacters or
whitespace indicating inline code (or names an existing regular file)
and ends with a known extension (case-insensitive) for this runner;
otherwise it is inline source. Prefer `file()`/`inline()` when the
distinction matters.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>script(pathOrSource, args?, options?)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>pathOrSource</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>args</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[]</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#runneroptions">RunnerOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#runnercommand">RunnerCommand</a></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>script(pathOrSource, options?)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>pathOrSource</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#runneroptions">RunnerOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#runnercommand">RunnerCommand</a></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { script } from "vael:exec/powershell";

console.log(script("source or ./file").outputSync().success);
```

### exec

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.24</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> exec(pathOrSource: <span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#runnercommand">RunnerCommand</a>, argsOrOptions?: <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[] | <a class="vael-type-link" href="#runneroptions">RunnerOptions</a>, options?: <a class="vael-type-link" href="#runneroptions">RunnerOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;Output&gt;;</code></pre>

Run `pathOrSource` (or a `RunnerCommand`) capturing output:
equivalent to `script(pathOrSource, args, options).output()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>pathOrSource</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#runnercommand">RunnerCommand</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>argsOrOptions</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[] | <a class="vael-type-link" href="#runneroptions">RunnerOptions</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#runneroptions">RunnerOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;Output&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { exec } from "vael:exec/powershell";

const out = await exec("source");
console.log(out.text());
```

### execSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.24</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> execSync(pathOrSource: <span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#runnercommand">RunnerCommand</a>, argsOrOptions?: <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[] | <a class="vael-type-link" href="#runneroptions">RunnerOptions</a>, options?: <a class="vael-type-link" href="#runneroptions">RunnerOptions</a>): Output;</code></pre>

Run `pathOrSource` synchronously capturing output.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>pathOrSource</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#runnercommand">RunnerCommand</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>argsOrOptions</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[] | <a class="vael-type-link" href="#runneroptions">RunnerOptions</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#runneroptions">RunnerOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">Output</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { execSync } from "vael:exec/powershell";

console.log(execSync("source").text());
```

### run

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.24</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> run(pathOrSource: <span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#runnercommand">RunnerCommand</a>, argsOrOptions?: <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[] | <a class="vael-type-link" href="#runneroptions">RunnerOptions</a>, options?: <a class="vael-type-link" href="#runneroptions">RunnerOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;CommandStatus&gt;;</code></pre>

Run `pathOrSource` with inherited stdio by default.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>pathOrSource</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#runnercommand">RunnerCommand</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>argsOrOptions</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[] | <a class="vael-type-link" href="#runneroptions">RunnerOptions</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#runneroptions">RunnerOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;CommandStatus&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { run } from "vael:exec/powershell";

const status = await run("source");
console.log(status.success);
```

### runSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.24</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> runSync(pathOrSource: <span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#runnercommand">RunnerCommand</a>, argsOrOptions?: <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[] | <a class="vael-type-link" href="#runneroptions">RunnerOptions</a>, options?: <a class="vael-type-link" href="#runneroptions">RunnerOptions</a>): CommandStatus;</code></pre>

Run `pathOrSource` synchronously with inherited stdio by default.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>pathOrSource</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#runnercommand">RunnerCommand</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>argsOrOptions</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[] | <a class="vael-type-link" href="#runneroptions">RunnerOptions</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#runneroptions">RunnerOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">CommandStatus</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { runSync } from "vael:exec/powershell";

console.log(runSync("source").success);
```

### spawn

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.24</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> spawn(pathOrSource: <span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#runnercommand">RunnerCommand</a>, argsOrOptions?: <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[] | <a class="vael-type-link" href="#runneroptions">RunnerOptions</a>, options?: <a class="vael-type-link" href="#runneroptions">RunnerOptions</a>): ChildProcess;</code></pre>

Spawn `pathOrSource` as a managed child.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>pathOrSource</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#runnercommand">RunnerCommand</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>argsOrOptions</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[] | <a class="vael-type-link" href="#runneroptions">RunnerOptions</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#runneroptions">RunnerOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">ChildProcess</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { spawn } from "vael:exec/powershell";

const child = spawn("source");
console.log(child.pid);
```

## Interfaces

### RunnerOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.24</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> RunnerOptions <span class="vael-tok-kw">extends</span> CommandOptions {
  shellArgs?: <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[];
}</code></pre>

Options accepted by every `"vael:exec/powershell"` entry point: the
`vael:exec` command options plus runner `shellArgs`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>shellArgs</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[]</code></td><td>Interpreter flag prefix replacing the runner default prefix. Only allowed on <code>sh | bash | pwsh | powershell | cmd | deno</code>; rejected elsewhere with <code>&quot;VAEL_EXEC_INVALID_ARGUMENT&quot;</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.24</span></td></tr></tbody></table></div>

### RunnerCommand

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.24</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> RunnerCommand {
  arg(value: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">this</span>;
  args(values: <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[]): <span class="vael-tok-kw">this</span>;
  cwd(path: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">this</span>;
  env(key: <span class="vael-tok-kw">string</span>, value: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">this</span>;
  envs(vars: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">undefined</span>&gt;): <span class="vael-tok-kw">this</span>;
  envRemove(key: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">this</span>;
  envClear(): <span class="vael-tok-kw">this</span>;
  stdin(mode: <span class="vael-tok-str">&quot;inherit&quot;</span> | <span class="vael-tok-str">&quot;piped&quot;</span> | <span class="vael-tok-str">&quot;null&quot;</span> | <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>): <span class="vael-tok-kw">this</span>;
  stdout(mode: <span class="vael-tok-str">&quot;inherit&quot;</span> | <span class="vael-tok-str">&quot;piped&quot;</span> | <span class="vael-tok-str">&quot;null&quot;</span>): <span class="vael-tok-kw">this</span>;
  stderr(mode: <span class="vael-tok-str">&quot;inherit&quot;</span> | <span class="vael-tok-str">&quot;piped&quot;</span> | <span class="vael-tok-str">&quot;null&quot;</span>): <span class="vael-tok-kw">this</span>;
  timeout(ms: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">this</span>;
  killSignal(signal: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">this</span>;
  killGrace(ms: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">this</span>;
  maxOutputBytes(bytes: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">this</span>;
  toArgs(): <span class="vael-tok-kw">string</span>[];
  output(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;Output&gt;;
  exec(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;Output&gt;;
  outputSync(): Output;
  execSync(): Output;
  status(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;CommandStatus&gt;;
  run(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;CommandStatus&gt;;
  statusSync(): CommandStatus;
  runSync(): CommandStatus;
  text(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span>&gt;;
  lines(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span>[]&gt;;
  json&lt;T = <span class="vael-tok-kw">unknown</span>&gt;(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;T&gt;;
  spawn(): ChildProcess;
}</code></pre>

Lazy runner command returned by `cmd`, `file`, `inline`, and `script`.
Fluent builder mirroring `vael:exec` `Command`; temp scripts are
materialized only when an execution method runs.

<div class="vael-api-sublabel">Methods</div>

#### RunnerCommand.arg

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.24</span></div>
<pre class="vael-sig"><code>arg(value: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">this</span>;</code></pre>

Append one literal argument.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
command.arg("value");
```

#### RunnerCommand.args

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.24</span></div>
<pre class="vael-sig"><code>args(values: <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[]): <span class="vael-tok-kw">this</span>;</code></pre>

Append literal arguments.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>values</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[]</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
command.args(["a", "b"]);
```

#### RunnerCommand.cwd

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.24</span></div>
<pre class="vael-sig"><code>cwd(path: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">this</span>;</code></pre>

Set the working directory.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
command.cwd("/tmp");
```

#### RunnerCommand.env

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.24</span></div>
<pre class="vael-sig"><code>env(key: <span class="vael-tok-kw">string</span>, value: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">this</span>;</code></pre>

Set one environment variable.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>key</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
command.env("KEY", "value");
```

#### RunnerCommand.envs

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.24</span></div>
<pre class="vael-sig"><code>envs(vars: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">undefined</span>&gt;): <span class="vael-tok-kw">this</span>;</code></pre>

Set several environment variables.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>vars</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">undefined</span>&gt;</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
command.envs({ KEY: "value" });
```

#### RunnerCommand.envRemove

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.24</span></div>
<pre class="vael-sig"><code>envRemove(key: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">this</span>;</code></pre>

Remove one environment variable.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>key</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
command.envRemove("KEY");
```

#### RunnerCommand.envClear

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.24</span></div>
<pre class="vael-sig"><code>envClear(): <span class="vael-tok-kw">this</span>;</code></pre>

Clear inherited environment variables.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
command.envClear();
```

#### RunnerCommand.stdin

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.24</span></div>
<pre class="vael-sig"><code>stdin(mode: <span class="vael-tok-str">&quot;inherit&quot;</span> | <span class="vael-tok-str">&quot;piped&quot;</span> | <span class="vael-tok-str">&quot;null&quot;</span> | <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>): <span class="vael-tok-kw">this</span>;</code></pre>

Configure stdin wiring or fixed bytes.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>mode</code></td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;inherit&quot;</span> | <span class="vael-tok-str">&quot;piped&quot;</span> | <span class="vael-tok-str">&quot;null&quot;</span> | <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
command.stdin("piped");
```

#### RunnerCommand.stdout

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.24</span></div>
<pre class="vael-sig"><code>stdout(mode: <span class="vael-tok-str">&quot;inherit&quot;</span> | <span class="vael-tok-str">&quot;piped&quot;</span> | <span class="vael-tok-str">&quot;null&quot;</span>): <span class="vael-tok-kw">this</span>;</code></pre>

Configure stdout wiring.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>mode</code></td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;inherit&quot;</span> | <span class="vael-tok-str">&quot;piped&quot;</span> | <span class="vael-tok-str">&quot;null&quot;</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
command.stdout("piped");
```

#### RunnerCommand.stderr

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.24</span></div>
<pre class="vael-sig"><code>stderr(mode: <span class="vael-tok-str">&quot;inherit&quot;</span> | <span class="vael-tok-str">&quot;piped&quot;</span> | <span class="vael-tok-str">&quot;null&quot;</span>): <span class="vael-tok-kw">this</span>;</code></pre>

Configure stderr wiring.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>mode</code></td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;inherit&quot;</span> | <span class="vael-tok-str">&quot;piped&quot;</span> | <span class="vael-tok-str">&quot;null&quot;</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
command.stderr("piped");
```

#### RunnerCommand.timeout

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.24</span></div>
<pre class="vael-sig"><code>timeout(ms: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">this</span>;</code></pre>

Set the execution timeout in milliseconds.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>ms</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
command.timeout(5000);
```

#### RunnerCommand.killSignal

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.24</span></div>
<pre class="vael-sig"><code>killSignal(signal: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">this</span>;</code></pre>

Set the timeout termination signal.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>signal</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
command.killSignal("SIGTERM");
```

#### RunnerCommand.killGrace

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.24</span></div>
<pre class="vael-sig"><code>killGrace(ms: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">this</span>;</code></pre>

Set the kill grace period in milliseconds.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>ms</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
command.killGrace(1000);
```

#### RunnerCommand.maxOutputBytes

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.24</span></div>
<pre class="vael-sig"><code>maxOutputBytes(bytes: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">this</span>;</code></pre>

Set the per-stream output capture cap in bytes.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>bytes</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
command.maxOutputBytes(65536);
```

#### RunnerCommand.toArgs

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.24</span></div>
<pre class="vael-sig"><code>toArgs(): <span class="vael-tok-kw">string</span>[];</code></pre>

Return the materialized `[program, ...args]` argv for this command.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span>[]</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
console.log(command.toArgs());
```

#### RunnerCommand.output

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.24</span></div>
<pre class="vael-sig"><code>output(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;Output&gt;;</code></pre>

Execute capturing output.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;Output&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
const out = await command.output();
```

#### RunnerCommand.exec

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.24</span></div>
<pre class="vael-sig"><code>exec(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;Output&gt;;</code></pre>

Alias for `output()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;Output&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
const out2 = await command.exec();
```

#### RunnerCommand.outputSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.24</span></div>
<pre class="vael-sig"><code>outputSync(): Output;</code></pre>

Execute capturing output synchronously.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">Output</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
const out3 = command.outputSync();
```

#### RunnerCommand.execSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.24</span></div>
<pre class="vael-sig"><code>execSync(): Output;</code></pre>

Alias for `outputSync()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">Output</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
const out4 = command.execSync();
```

#### RunnerCommand.status

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.24</span></div>
<pre class="vael-sig"><code>status(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;CommandStatus&gt;;</code></pre>

Execute with inherited stdio by default.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;CommandStatus&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
const st = await command.status();
```

#### RunnerCommand.run

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.24</span></div>
<pre class="vael-sig"><code>run(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;CommandStatus&gt;;</code></pre>

Alias for `status()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;CommandStatus&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
const st2 = await command.run();
```

#### RunnerCommand.statusSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.24</span></div>
<pre class="vael-sig"><code>statusSync(): CommandStatus;</code></pre>

Execute with inherited stdio synchronously.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">CommandStatus</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
const st3 = command.statusSync();
```

#### RunnerCommand.runSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.24</span></div>
<pre class="vael-sig"><code>runSync(): CommandStatus;</code></pre>

Alias for `statusSync()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">CommandStatus</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
const st4 = command.runSync();
```

#### RunnerCommand.text

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.24</span></div>
<pre class="vael-sig"><code>text(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span>&gt;;</code></pre>

Execute, validate, and decode stdout text.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
console.log(await command.text());
```

#### RunnerCommand.lines

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.24</span></div>
<pre class="vael-sig"><code>lines(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span>[]&gt;;</code></pre>

Execute, validate, and split stdout into lines.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span>[]&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
console.log(await command.lines());
```

#### RunnerCommand.json

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.24</span></div>
<pre class="vael-sig"><code>json&lt;T = <span class="vael-tok-kw">unknown</span>&gt;(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;T&gt;;</code></pre>

Execute, validate, and parse stdout as JSON.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;T&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
console.log(await command.json());
```

#### RunnerCommand.spawn

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.24</span></div>
<pre class="vael-sig"><code>spawn(): ChildProcess;</code></pre>

Spawn a managed child.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">ChildProcess</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
const child = command.spawn();
```
