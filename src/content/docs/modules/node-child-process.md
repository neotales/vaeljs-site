---
title: "node:child_process"
description: "Node-compatible synchronous and async child process execution without a shell."
---

Node-compatible synchronous and async child process execution without a shell.

Available in both `vjs` and native `vjs-lite` runtimes (including async
`execFile`, `spawnSync`, and `execFileSync`; not available on `wasm32`).
Enabled by default unless `--no-node-compat` is passed.

For safety, executables are invoked directly without spawning a shell;
passing `shell: true` fails with `ERR_UNSUPPORTED`.

<div class="vael-api-header-card">
  <div class="vael-api-header-row">
    <span class="vael-api-spec"><code>import ... from "node:child_process"</code></span>
    <div class="vael-api-pills"><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span> <span class="vael-pill vael-pill-v8">vjs (V8)</span> <span class="vael-pill vael-pill-lite">vjs-lite (QuickJS)</span></div>
  </div>
  <div class="vael-api-feature"><strong>Cargo feature:</strong> <code>node-compat</code> (enabled by default; disable with <code>--no-node-compat</code>)</div>
  <div class="vael-api-note">Both async <code>execFile</code> and sync <code>spawnSync</code>/<code>execFileSync</code> run on <code>vjs</code> and native <code>vjs-lite</code> (<code>HostReactor</code>); not available on <code>wasm32</code>.</div>
</div>

## Example

```ts
import { execFile, spawnSync } from "node:child_process";

const syncRes = spawnSync("echo", ["hello"], { encoding: "utf8" });
console.log(syncRes.status, syncRes.stdout.trim());

const { stdout } = await execFile("echo", ["async"], { encoding: "utf8" });
console.log(stdout.trim());
```

<div class="vael-api-toc">
<div class="vael-api-toc-title">API Symbols</div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Functions (3)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#spawnsync"><div class="vael-api-toc-name"><code>spawnSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Synchronously spawn <code>command</code> returning raw <code>Uint8Array</code> stdout/stderr.</div></a>
<a class="vael-api-toc-item" href="#execfilesync"><div class="vael-api-toc-name"><code>execFileSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Synchronously execute <code>file</code> returning raw <code>Uint8Array</code> stdout.</div></a>
<a class="vael-api-toc-item" href="#execfile"><div class="vael-api-toc-name"><code>execFile</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Executes <code>file</code> asynchronously without spawning a shell.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Interfaces (2)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#childprocessoptions"><div class="vael-api-toc-name"><code>ChildProcessOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Options controlling working directory, environment, stdin, encoding, and limits.</div></a>
<a class="vael-api-toc-item" href="#spawnsyncreturns"><div class="vael-api-toc-name"><code>SpawnSyncReturns</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Result returned by <code>spawnSync</code>.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Type Aliases (1)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#textencoding"><div class="vael-api-toc-name"><code>TextEncoding</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Supported text encodings for child process output.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Default Export (1)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#default-export-1"><div class="vael-api-toc-name"><code>default export</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Default export object providing <code>{ spawnSync, execFileSync, execFile }</code>.</div></a>
</div></div>
</div>

## Functions

### spawnSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> spawnSync(command: <span class="vael-tok-kw">string</span>, args?: <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[], options?: <a class="vael-type-link" href="#childprocessoptions">ChildProcessOptions</a> &amp; { encoding?: <span class="vael-tok-str">&quot;buffer&quot;</span> | <span class="vael-tok-kw">null</span> }): <a class="vael-type-link" href="#spawnsyncreturns">SpawnSyncReturns</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> spawnSync(command: <span class="vael-tok-kw">string</span>, args: <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[] | <span class="vael-tok-kw">undefined</span>, options: <a class="vael-type-link" href="#childprocessoptions">ChildProcessOptions</a> &amp; { encoding: <a class="vael-type-link" href="#textencoding">TextEncoding</a> }): <a class="vael-type-link" href="#spawnsyncreturns">SpawnSyncReturns</a>&lt;<span class="vael-tok-kw">string</span>&gt;;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> spawnSync(command: <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#childprocessoptions">ChildProcessOptions</a>): <a class="vael-type-link" href="#spawnsyncreturns">SpawnSyncReturns</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">string</span>&gt;;</code></pre>

Synchronously spawn `command` returning raw `Uint8Array` stdout/stderr.

Executes `command` directly without a shell (max 4096 `args`). Non-zero exit
codes do not throw; inspect `status` and `error` on the returned object.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>spawnSync(command, args?, options?)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>command</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Executable name or path.</td></tr><tr><td><code>args</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[]</code></td><td>Argument list passed to <code>command</code> (max 4096 entries).</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#childprocessoptions">ChildProcessOptions</a> &amp; { encoding?: <span class="vael-tok-str">&quot;buffer&quot;</span> | <span class="vael-tok-kw">null</span> }</code></td><td>Execution options with binary output (<code>encoding: &quot;buffer&quot; | null</code> or omitted).</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#spawnsyncreturns">SpawnSyncReturns</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;</code> — Captured exit status, signal, <code>stdout</code>, <code>stderr</code>, optional <code>error</code>, and <code>timedOut</code> flag.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>spawnSync(command, args, options)</code></div><p>Synchronously spawn <code>command</code> returning string-decoded stdout/stderr.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>command</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Executable name or path.</td></tr><tr><td><code>args</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[] | <span class="vael-tok-kw">undefined</span></code></td><td>Argument list passed to <code>command</code> (max 4096 entries), or <code>undefined</code>.</td></tr><tr><td><code>options</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#childprocessoptions">ChildProcessOptions</a> &amp; { encoding: <a class="vael-type-link" href="#textencoding">TextEncoding</a> }</code></td><td>Execution options specifying a <code>TextEncoding</code> for <code>stdout</code> and <code>stderr</code>.</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#spawnsyncreturns">SpawnSyncReturns</a>&lt;<span class="vael-tok-kw">string</span>&gt;</code> — Captured exit status, signal, string <code>stdout</code>, string <code>stderr</code>, optional <code>error</code>, and <code>timedOut</code> flag.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 3 — <code>spawnSync(command, options?)</code></div><p>Synchronously spawn <code>command</code> with options.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>command</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Executable name or path.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#childprocessoptions">ChildProcessOptions</a></code></td><td>Execution options without an explicit <code>args</code> array.</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#spawnsyncreturns">SpawnSyncReturns</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">string</span>&gt;</code> — Captured exit status, signal, <code>stdout</code>, <code>stderr</code>, optional <code>error</code>, and <code>timedOut</code> flag.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when arguments or options have invalid types, or <code>encoding</code> is unknown (<code>ERR_UNKNOWN_ENCODING</code>).</li><li><code>RangeError</code> — when <code>args</code>/<code>env</code> limits are exceeded or <code>timeout</code>/<code>maxBuffer</code> is invalid; when <code>env</code> limits are exceeded or <code>timeout</code>/<code>maxBuffer</code> is invalid.</li><li><code>Error</code> — with <code>code = &quot;ERR_UNSUPPORTED&quot;</code> if <code>shell</code> is enabled in <code>options</code>.</li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { Buffer } from "node:buffer";
import { spawnSync } from "node:child_process";

const res = spawnSync("echo", ["raw-bytes"]);
console.log(Buffer.from(res.stdout).toString("utf8").trim());
```

```ts
import { spawnSync } from "node:child_process";

const res = spawnSync("echo", ["hello"], { encoding: "utf8" });
console.log(res.status, res.stdout.trim());
```

```ts
import { spawnSync } from "node:child_process";

const res = spawnSync("pwd", { encoding: "utf8" });
console.log(res.stdout);
```

### execFileSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> execFileSync(file: <span class="vael-tok-kw">string</span>, args?: <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[], options?: <a class="vael-type-link" href="#childprocessoptions">ChildProcessOptions</a> &amp; { encoding?: <span class="vael-tok-str">&quot;buffer&quot;</span> | <span class="vael-tok-kw">null</span> }): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> execFileSync(file: <span class="vael-tok-kw">string</span>, args: <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[] | <span class="vael-tok-kw">undefined</span>, options: <a class="vael-type-link" href="#childprocessoptions">ChildProcessOptions</a> &amp; { encoding: <a class="vael-type-link" href="#textencoding">TextEncoding</a> }): <span class="vael-tok-kw">string</span>;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> execFileSync(file: <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#childprocessoptions">ChildProcessOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">string</span>;</code></pre>

Synchronously execute `file` returning raw `Uint8Array` stdout.

Unlike `spawnSync`, throws an `Error` (with `status`, `signal`, `stdout`,
`stderr`, `timedOut`, and `code`) if the process fails to spawn, times out,
or exits with a non-zero status.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>execFileSync(file, args?, options?)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>file</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Executable name or path.</td></tr><tr><td><code>args</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[]</code></td><td>Argument list passed to <code>file</code> (max 4096 entries).</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#childprocessoptions">ChildProcessOptions</a> &amp; { encoding?: <span class="vael-tok-str">&quot;buffer&quot;</span> | <span class="vael-tok-kw">null</span> }</code></td><td>Execution options with binary output.</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code> — Captured <code>stdout</code> bytes.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>execFileSync(file, args, options)</code></div><p>Synchronously execute <code>file</code> returning string-decoded stdout.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>file</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Executable name or path.</td></tr><tr><td><code>args</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[] | <span class="vael-tok-kw">undefined</span></code></td><td>Argument list passed to <code>file</code> (max 4096 entries), or <code>undefined</code>.</td></tr><tr><td><code>options</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#childprocessoptions">ChildProcessOptions</a> &amp; { encoding: <a class="vael-type-link" href="#textencoding">TextEncoding</a> }</code></td><td>Execution options specifying a <code>TextEncoding</code> for <code>stdout</code>.</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Decoded <code>stdout</code> string.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 3 — <code>execFileSync(file, options?)</code></div><p>Synchronously execute <code>file</code> with options.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>file</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Executable name or path.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#childprocessoptions">ChildProcessOptions</a></code></td><td>Execution options without an explicit <code>args</code> array.</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">string</span></code> — Captured <code>stdout</code> as <code>Uint8Array</code> or decoded <code>string</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when arguments or options have invalid types, or <code>encoding</code> is unknown (<code>ERR_UNKNOWN_ENCODING</code>).</li><li><code>RangeError</code> — when <code>args</code>/<code>env</code> limits are exceeded or <code>timeout</code>/<code>maxBuffer</code> is invalid; when <code>env</code> limits are exceeded or <code>timeout</code>/<code>maxBuffer</code> is invalid.</li><li><code>Error</code> — on non-zero exit, signal termination, timeout (<code>ETIMEDOUT</code>), spawn failure (<code>ENOENT</code>, <code>EACCES</code>, <code>EIO</code>), or <code>ERR_UNSUPPORTED</code> if <code>shell</code> is enabled.</li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { execFileSync } from "node:child_process";

const out = execFileSync("echo", ["hello"], { encoding: "utf8" });
console.log(out.trim());
```

```ts
import { execFileSync } from "node:child_process";

const bytes = execFileSync("echo", ["raw"]);
console.log(bytes.byteLength);
```

```ts
import { execFileSync } from "node:child_process";

const pwd = execFileSync("pwd", { encoding: "utf8" });
console.log(pwd);
```

### execFile

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> execFile(file: <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#childprocessoptions">ChildProcessOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;{ stdout: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">string</span>; stderr: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">string</span> }&gt;;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> execFile(file: <span class="vael-tok-kw">string</span>, args?: <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[], options?: <a class="vael-type-link" href="#childprocessoptions">ChildProcessOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;{ stdout: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">string</span>; stderr: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">string</span> }&gt;;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> execFile(
  file: <span class="vael-tok-kw">string</span>,
  callback: (error: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, stdout: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">string</span>, stderr: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">string</span>) =&gt; <span class="vael-tok-kw">void</span>,
): <span class="vael-tok-kw">void</span>;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> execFile(
  file: <span class="vael-tok-kw">string</span>,
  args: <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[],
  callback: (error: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, stdout: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">string</span>, stderr: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">string</span>) =&gt; <span class="vael-tok-kw">void</span>,
): <span class="vael-tok-kw">void</span>;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> execFile(
  file: <span class="vael-tok-kw">string</span>,
  args: <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[],
  options: <a class="vael-type-link" href="#childprocessoptions">ChildProcessOptions</a>,
  callback: (error: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, stdout: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">string</span>, stderr: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">string</span>) =&gt; <span class="vael-tok-kw">void</span>,
): <span class="vael-tok-kw">void</span>;</code></pre>

Executes `file` asynchronously without spawning a shell.

Resolves to `{ stdout, stderr }` when called without a callback, or invokes
`callback(err, stdout, stderr)` when a trailing callback is provided.
Available in both `vjs` and native `vjs-lite` runtimes (not available on
`wasm32`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>execFile(file, options?)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>file</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Executable name or path.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#childprocessoptions">ChildProcessOptions</a></code></td><td>Execution options.</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;{ stdout: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">string</span>; stderr: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">string</span> }&gt;</code> — Promise resolving to <code>{ stdout, stderr }</code>, or rejecting on spawn failure, timeout, or non-zero exit.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>execFile(file, args?, options?)</code></div><p>Execute <code>file</code> asynchronously with <code>args</code> and optional <code>options</code>, returning a <code>Promise</code>.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>file</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Executable name or path.</td></tr><tr><td><code>args</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[]</code></td><td>Argument list passed to <code>file</code> (max 4096 entries).</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#childprocessoptions">ChildProcessOptions</a></code></td><td>Execution options.</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;{ stdout: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">string</span>; stderr: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">string</span> }&gt;</code> — Promise resolving to <code>{ stdout, stderr }</code>, or rejecting on spawn failure, timeout, or non-zero exit.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 3 — <code>execFile(file, callback)</code></div><p>Execute <code>file</code> asynchronously and invoke <code>callback(error, stdout, stderr)</code>.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>file</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Executable name or path.</td></tr><tr><td><code>callback</code></td><td><code class="vael-type-inline">(error: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, stdout: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">string</span>, stderr: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">string</span>) =&gt; <span class="vael-tok-kw">void</span></code></td><td>Node-style callback invoked with <code>(error, stdout, stderr)</code> upon completion.</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 4 — <code>execFile(file, args, callback)</code></div><p>Execute <code>file</code> asynchronously with <code>args</code> and invoke <code>callback(error, stdout, stderr)</code>.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>file</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Executable name or path.</td></tr><tr><td><code>args</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[]</code></td><td>Argument list passed to <code>file</code> (max 4096 entries).</td></tr><tr><td><code>callback</code></td><td><code class="vael-type-inline">(error: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, stdout: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">string</span>, stderr: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">string</span>) =&gt; <span class="vael-tok-kw">void</span></code></td><td>Node-style callback invoked with <code>(error, stdout, stderr)</code> upon completion.</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 5 — <code>execFile(file, args, options, callback)</code></div><p>Execute <code>file</code> asynchronously with <code>args</code> and <code>options</code>, invoking <code>callback(error, stdout, stderr)</code>.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>file</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Executable name or path.</td></tr><tr><td><code>args</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[]</code></td><td>Argument list passed to <code>file</code> (max 4096 entries).</td></tr><tr><td><code>options</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#childprocessoptions">ChildProcessOptions</a></code></td><td>Execution options.</td></tr><tr><td><code>callback</code></td><td><code class="vael-type-inline">(error: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, stdout: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">string</span>, stderr: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">string</span>) =&gt; <span class="vael-tok-kw">void</span></code></td><td>Node-style callback invoked with <code>(error, stdout, stderr)</code> upon completion.</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — synchronously when <code>file</code> or <code>options</code> have invalid types, or <code>encoding</code> is unknown (<code>ERR_UNKNOWN_ENCODING</code>); synchronously when arguments or options have invalid types, or <code>encoding</code> is unknown (<code>ERR_UNKNOWN_ENCODING</code>); synchronously when <code>file</code> is not a string; synchronously when <code>file</code> or <code>args</code> have invalid types.</li><li><code>RangeError</code> — synchronously when <code>env</code> limits are exceeded or <code>timeout</code>/<code>maxBuffer</code> is invalid; synchronously when <code>args</code>/<code>env</code> limits are exceeded or <code>timeout</code>/<code>maxBuffer</code> is invalid; synchronously when <code>args</code> exceeds 4096 entries.</li><li><code>Error</code> — synchronously with <code>code = &quot;ERR_UNSUPPORTED&quot;</code> if <code>shell</code> is enabled; rejects asynchronously on non-zero exit, timeout (<code>ETIMEDOUT</code>), or spawn failure (<code>ENOENT</code>, <code>EACCES</code>, <code>EIO</code>).</li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { Buffer } from "node:buffer";
import { execFile } from "node:child_process";

const { stdout } = await execFile("echo", ["hello"], { encoding: "utf8" });
console.log(
  typeof stdout === "string"
    ? stdout.trim()
    : Buffer.from(stdout).toString("utf8").trim(),
);
```

```ts
import { execFile } from "node:child_process";

const { stdout } = await execFile("pwd", { encoding: "utf8" });
console.log(stdout);
```

```ts
import { execFile } from "node:child_process";

execFile("echo", ["cb"], { encoding: "utf8" }, (err, stdout) => {
  if (!err) console.log(stdout);
});
```

## Interfaces

### ChildProcessOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> ChildProcessOptions {
  cwd?: <span class="vael-tok-kw">string</span>;
  env?: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">undefined</span>&gt;;
  input?: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a>;
  encoding?: <a class="vael-type-link" href="#textencoding">TextEncoding</a> | <span class="vael-tok-str">&quot;buffer&quot;</span> | <span class="vael-tok-kw">null</span>;
  timeout?: <span class="vael-tok-kw">number</span>;
  maxBuffer?: <span class="vael-tok-kw">number</span>;
}</code></pre>

Options controlling working directory, environment, stdin, encoding, and limits.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>cwd</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Working directory for the child process (inherits parent cwd when omitted).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>env</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">undefined</span>&gt;</code></td><td>Environment key/value map applied to the child process (max 4096 entries). When provided, replaces the inherited environment with the specified entries.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>input</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a></code></td><td>Data written to the child process standard input before closing stdin.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>encoding</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#textencoding">TextEncoding</a> | <span class="vael-tok-str">&quot;buffer&quot;</span> | <span class="vael-tok-kw">null</span></code></td><td>Output encoding for <code>stdout</code> and <code>stderr</code> (<code>&quot;buffer&quot;</code> or <code>null</code> returns <code>Buffer</code> / <code>Uint8Array</code> bytes).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>timeout</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Maximum execution duration in milliseconds before killing and reaping the child process.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>maxBuffer</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Maximum bytes captured per output stream (<code>stdout</code> and <code>stderr</code>, default 10 MiB).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr></tbody></table></div>

### SpawnSyncReturns

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> SpawnSyncReturns&lt;T = <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">string</span>&gt; {
  status: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span>;
  signal: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;
  stdout: T;
  stderr: T;
  error?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a>;
  timedOut: <span class="vael-tok-kw">boolean</span>;
}</code></pre>

Result returned by `spawnSync`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>status</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span></code></td><td>Process exit code, or <code>null</code> if terminated by a signal or spawn failed.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>signal</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span></code></td><td>Signal name (such as <code>&quot;SIGKILL&quot;</code>) if terminated by a signal, otherwise <code>null</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>stdout</code> </td><td><code class="vael-type-inline">T</code></td><td>Captured standard output (decoded string or <code>Buffer</code> bytes depending on <code>options.encoding</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>stderr</code> </td><td><code class="vael-type-inline">T</code></td><td>Captured standard error (decoded string or <code>Buffer</code> bytes depending on <code>options.encoding</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>error</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a></code></td><td>Error object populated when spawning failed or the child process timed out.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>timedOut</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><code>true</code> when the child exceeded <code>options.timeout</code> and was terminated.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr></tbody></table></div>

## Type Aliases

### TextEncoding

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> TextEncoding = <span class="vael-tok-str">&quot;utf8&quot;</span> | <span class="vael-tok-str">&quot;utf-8&quot;</span> | <span class="vael-tok-str">&quot;hex&quot;</span> | <span class="vael-tok-str">&quot;base64&quot;</span> | <span class="vael-tok-str">&quot;base64url&quot;</span> | <span class="vael-tok-str">&quot;latin1&quot;</span> | <span class="vael-tok-str">&quot;ascii&quot;</span>;</code></pre>

Supported text encodings for child process output.

## Default Export

### default export

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">default</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">const</span> _default: {
  <span class="vael-tok-cmt">/** Synchronously spawn a child process. @since 0.0.0-alpha.0 */</span>
  spawnSync: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#spawnsync">spawnSync</a>;
  <span class="vael-tok-cmt">/** Synchronously execute a file and return stdout. @since 0.0.0-alpha.0 */</span>
  execFileSync: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#execfilesync">execFileSync</a>;
  <span class="vael-tok-cmt">/** Asynchronously execute a file and return stdout/stderr. @since 0.0.0-alpha.0 */</span>
  execFile: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#execfile">execFile</a>;
};
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">default</span> _default;</code></pre>

Default export object providing `{ spawnSync, execFileSync, execFile }`.
