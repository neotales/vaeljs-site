---
title: "node:child_process"
description: "Node-compatible synchronous and async child process execution without a shell."
---

Node-compatible synchronous and async child process execution without a shell.

Available in both `vjs` and native `vjs-lite` runtimes (including async
`spawn`, `execFile`, `spawnSync`, and `execFileSync`; not available on `wasm32`).
Enabled by default unless `--no-node-compat` is passed.

For safety, executables are invoked directly without spawning a shell;
passing `shell: true` fails with `ERR_UNSUPPORTED`.

<div class="vael-api-header-card">
  <div class="vael-api-header-row">
    <span class="vael-api-spec"><code>import ... from "node:child_process"</code></span>
    <div class="vael-api-pills"><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span> <span class="vael-pill vael-pill-v8">vjs (V8)</span> <span class="vael-pill vael-pill-lite">vjs-lite (QuickJS)</span></div>
  </div>
  <div class="vael-api-feature"><strong>Cargo feature:</strong> <code>node-compat</code> (enabled by default; disable with <code>--no-node-compat</code>)</div>
  <div class="vael-api-note">Both async <code>execFile</code> and sync <code>spawnSync</code>/<code>execFileSync</code> run on <code>vjs</code> and native <code>vjs-lite</code> (<code>HostReactor</code>); not available on <code>wasm32</code>. Shell-based <code>exec</code> / <code>execSync</code> fail closed with <code>ERR_UNSUPPORTED</code>; use argv-only APIs instead.</div>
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
<div class="vael-api-toc-cat">Functions (6)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#spawnsync"><div class="vael-api-toc-name"><code>spawnSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.12</span></span></div><div class="vael-api-toc-desc">Synchronously spawn <code>command</code> when every stdio slot is <code>&quot;ignore&quot;</code> or <code>&quot;inherit&quot;</code>.</div></a>
<a class="vael-api-toc-item" href="#execfilesync"><div class="vael-api-toc-name"><code>execFileSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Synchronously execute <code>file</code> returning raw <code>Uint8Array</code> stdout.</div></a>
<a class="vael-api-toc-item" href="#execfile"><div class="vael-api-toc-name"><code>execFile</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Executes <code>file</code> asynchronously without spawning a shell.</div></a>
<a class="vael-api-toc-item" href="#spawn"><div class="vael-api-toc-name"><code>spawn</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.12</span></span></div><div class="vael-api-toc-desc">Spawn <code>command</code> without a shell and return a streaming <code>ChildProcess</code>.</div></a>
<a class="vael-api-toc-item" href="#execsync"><div class="vael-api-toc-name"><code>execSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></span></div><div class="vael-api-toc-desc">Synchronously execute a shell command string (disabled by VaelJS security policy).</div></a>
<a class="vael-api-toc-item" href="#exec"><div class="vael-api-toc-name"><code>exec</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></span></div><div class="vael-api-toc-desc">Execute a shell command string (disabled by VaelJS security policy).</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Classes (1)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#childprocess"><div class="vael-api-toc-name"><code>ChildProcess</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.12</span></span></div><div class="vael-api-toc-desc">Streaming child handle returned by <code>spawn</code>.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Interfaces (2)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#childprocessoptions"><div class="vael-api-toc-name"><code>ChildProcessOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Options controlling working directory, environment, stdin, encoding, and limits.</div></a>
<a class="vael-api-toc-item" href="#spawnsyncreturns"><div class="vael-api-toc-name"><code>SpawnSyncReturns</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Result returned by <code>spawnSync</code>.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Type Aliases (3)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#textencoding"><div class="vael-api-toc-name"><code>TextEncoding</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Supported text encodings for child process output.</div></a>
<a class="vael-api-toc-item" href="#stdiooption"><div class="vael-api-toc-name"><code>StdioOption</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.12</span></span></div><div class="vael-api-toc-desc">One <code>stdio</code> mode accepted by <code>spawn</code> and the synchronous helpers.</div></a>
<a class="vael-api-toc-item" href="#stdioslot"><div class="vael-api-toc-name"><code>StdioSlot</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.12</span></span></div><div class="vael-api-toc-desc">One slot of a 3-element <code>stdio</code> array. <code>null</code> and <code>undefined</code> mean <code>&quot;pipe&quot;</code>.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Default Export (1)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#default-export-1"><div class="vael-api-toc-name"><code>default export</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Default export object providing <code>{ spawnSync, execFileSync, execFile }</code>.</div></a>
</div></div>
</div>

## Functions

### spawnSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.12</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> spawnSync(
  command: <span class="vael-tok-kw">string</span>,
  args: <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[] | <span class="vael-tok-kw">undefined</span>,
  options: <a class="vael-type-link" href="#childprocessoptions">ChildProcessOptions</a> &amp; { stdio: <span class="vael-tok-str">&quot;ignore&quot;</span> | <span class="vael-tok-str">&quot;inherit&quot;</span> },
): <a class="vael-type-link" href="#spawnsyncreturns">SpawnSyncReturns</a>&lt;<span class="vael-tok-kw">null</span>&gt;;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> spawnSync(
  command: <span class="vael-tok-kw">string</span>,
  options: <a class="vael-type-link" href="#childprocessoptions">ChildProcessOptions</a> &amp; { stdio: <span class="vael-tok-str">&quot;ignore&quot;</span> | <span class="vael-tok-str">&quot;inherit&quot;</span> },
): <a class="vael-type-link" href="#spawnsyncreturns">SpawnSyncReturns</a>&lt;<span class="vael-tok-kw">null</span>&gt;;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> spawnSync(command: <span class="vael-tok-kw">string</span>, args?: <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[], options?: <a class="vael-type-link" href="#childprocessoptions">ChildProcessOptions</a> &amp; { encoding?: <span class="vael-tok-str">&quot;buffer&quot;</span> | <span class="vael-tok-kw">null</span> }): <a class="vael-type-link" href="#spawnsyncreturns">SpawnSyncReturns</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> spawnSync(command: <span class="vael-tok-kw">string</span>, args: <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[] | <span class="vael-tok-kw">undefined</span>, options: <a class="vael-type-link" href="#childprocessoptions">ChildProcessOptions</a> &amp; { encoding: <a class="vael-type-link" href="#textencoding">TextEncoding</a> }): <a class="vael-type-link" href="#spawnsyncreturns">SpawnSyncReturns</a>&lt;<span class="vael-tok-kw">string</span>&gt;;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> spawnSync(command: <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#childprocessoptions">ChildProcessOptions</a>): <a class="vael-type-link" href="#spawnsyncreturns">SpawnSyncReturns</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">string</span>&gt;;</code></pre>

Synchronously spawn `command` when every stdio slot is `"ignore"` or `"inherit"`.

`stdout` and `stderr` are `null` because those slots are not pipes. A mixed
3-element array can still return `null` for the non-pipe slot; see
`SpawnSyncReturns`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>spawnSync(command, args, options)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>command</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Executable name or path.</td></tr><tr><td><code>args</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[] | <span class="vael-tok-kw">undefined</span></code></td><td>Argument list passed to <code>command</code>.</td></tr><tr><td><code>options</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#childprocessoptions">ChildProcessOptions</a> &amp; { stdio: <span class="vael-tok-str">&quot;ignore&quot;</span> | <span class="vael-tok-str">&quot;inherit&quot;</span> }</code></td><td>Execution options whose <code>stdio</code> is <code>&quot;ignore&quot;</code> or <code>&quot;inherit&quot;</code>.</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#spawnsyncreturns">SpawnSyncReturns</a>&lt;<span class="vael-tok-kw">null</span>&gt;</code> — Captured status with <code>stdout</code> and <code>stderr</code> set to <code>null</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>spawnSync(command, options)</code></div><p>Synchronously spawn <code>command</code> with non-pipe <code>stdio</code> and no explicit args array.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>command</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Executable name or path.</td></tr><tr><td><code>options</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#childprocessoptions">ChildProcessOptions</a> &amp; { stdio: <span class="vael-tok-str">&quot;ignore&quot;</span> | <span class="vael-tok-str">&quot;inherit&quot;</span> }</code></td><td>Execution options whose <code>stdio</code> is <code>&quot;ignore&quot;</code> or <code>&quot;inherit&quot;</code>.</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#spawnsyncreturns">SpawnSyncReturns</a>&lt;<span class="vael-tok-kw">null</span>&gt;</code> — Captured status with <code>stdout</code> and <code>stderr</code> set to <code>null</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 3 — <code>spawnSync(command, args?, options?)</code></div><p>Synchronously spawn <code>command</code> returning raw <code>Uint8Array</code> stdout/stderr.<br><br>Executes <code>command</code> directly without a shell (max 4096 <code>args</code>). Non-zero exit codes do not throw; inspect <code>status</code> and <code>error</code> on the returned object.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>command</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Executable name or path.</td></tr><tr><td><code>args</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[]</code></td><td>Argument list passed to <code>command</code> (max 4096 entries).</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#childprocessoptions">ChildProcessOptions</a> &amp; { encoding?: <span class="vael-tok-str">&quot;buffer&quot;</span> | <span class="vael-tok-kw">null</span> }</code></td><td>Execution options with binary output (<code>encoding: &quot;buffer&quot; | null</code> or omitted).</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#spawnsyncreturns">SpawnSyncReturns</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;</code> — Captured exit status, signal, <code>stdout</code>, <code>stderr</code>, optional <code>error</code>, and <code>timedOut</code> flag.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 4 — <code>spawnSync(command, args, options)</code></div><p>Synchronously spawn <code>command</code> returning string-decoded stdout/stderr.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>command</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Executable name or path.</td></tr><tr><td><code>args</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[] | <span class="vael-tok-kw">undefined</span></code></td><td>Argument list passed to <code>command</code> (max 4096 entries), or <code>undefined</code>.</td></tr><tr><td><code>options</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#childprocessoptions">ChildProcessOptions</a> &amp; { encoding: <a class="vael-type-link" href="#textencoding">TextEncoding</a> }</code></td><td>Execution options specifying a <code>TextEncoding</code> for <code>stdout</code> and <code>stderr</code>.</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#spawnsyncreturns">SpawnSyncReturns</a>&lt;<span class="vael-tok-kw">string</span>&gt;</code> — Captured exit status, signal, string <code>stdout</code>, string <code>stderr</code>, optional <code>error</code>, and <code>timedOut</code> flag.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 5 — <code>spawnSync(command, options?)</code></div><p>Synchronously spawn <code>command</code> with options.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>command</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Executable name or path.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#childprocessoptions">ChildProcessOptions</a></code></td><td>Execution options without an explicit <code>args</code> array.</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#spawnsyncreturns">SpawnSyncReturns</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">string</span>&gt;</code> — Captured exit status, signal, <code>stdout</code>, <code>stderr</code>, optional <code>error</code>, and <code>timedOut</code> flag.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when arguments or options have invalid types, or <code>encoding</code> is unknown (<code>ERR_UNKNOWN_ENCODING</code>).</li><li><code>RangeError</code> — when <code>args</code>/<code>env</code> limits are exceeded or <code>timeout</code>/<code>maxBuffer</code> is invalid.<br><br>when <code>env</code> limits are exceeded or <code>timeout</code>/<code>maxBuffer</code> is invalid.</li><li><code>Error</code> — with <code>code = &quot;ERR_UNSUPPORTED&quot;</code> if <code>shell</code> is enabled in <code>options</code>.</li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { spawnSync } from "node:child_process";

const res = spawnSync("echo", ["hidden"], { stdio: "ignore", encoding: "utf8" });
console.log(res.status, res.stdout, res.stderr);
```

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

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when arguments or options have invalid types, or <code>encoding</code> is unknown (<code>ERR_UNKNOWN_ENCODING</code>).</li><li><code>RangeError</code> — when <code>args</code>/<code>env</code> limits are exceeded or <code>timeout</code>/<code>maxBuffer</code> is invalid.<br><br>when <code>env</code> limits are exceeded or <code>timeout</code>/<code>maxBuffer</code> is invalid.</li><li><code>Error</code> — on non-zero exit, signal termination, timeout (<code>ETIMEDOUT</code>), spawn failure (<code>ENOENT</code>, <code>EACCES</code>, <code>EIO</code>), or <code>ERR_UNSUPPORTED</code> if <code>shell</code> is enabled.</li></ul></div>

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
Unlike Node.js, it does not return a `ChildProcess` handle. Use `spawn()`
when you need writable stdin.
Available in both `vjs` and native `vjs-lite` runtimes (not available on
`wasm32`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>execFile(file, options?)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>file</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Executable name or path.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#childprocessoptions">ChildProcessOptions</a></code></td><td>Execution options.</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;{ stdout: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">string</span>; stderr: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">string</span> }&gt;</code> — Promise resolving to <code>{ stdout, stderr }</code>, or rejecting on spawn failure, timeout, or non-zero exit.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>execFile(file, args?, options?)</code></div><p>Execute <code>file</code> asynchronously with <code>args</code> and optional <code>options</code>, returning a <code>Promise</code>.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>file</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Executable name or path.</td></tr><tr><td><code>args</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[]</code></td><td>Argument list passed to <code>file</code> (max 4096 entries).</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#childprocessoptions">ChildProcessOptions</a></code></td><td>Execution options.</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;{ stdout: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">string</span>; stderr: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">string</span> }&gt;</code> — Promise resolving to <code>{ stdout, stderr }</code>, or rejecting on spawn failure, timeout, or non-zero exit.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 3 — <code>execFile(file, callback)</code></div><p>Execute <code>file</code> asynchronously and invoke <code>callback(error, stdout, stderr)</code>.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>file</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Executable name or path.</td></tr><tr><td><code>callback</code></td><td><code class="vael-type-inline">(error: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, stdout: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">string</span>, stderr: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">string</span>) =&gt; <span class="vael-tok-kw">void</span></code></td><td>Node-style callback invoked with <code>(error, stdout, stderr)</code> upon completion.</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 4 — <code>execFile(file, args, callback)</code></div><p>Execute <code>file</code> asynchronously with <code>args</code> and invoke <code>callback(error, stdout, stderr)</code>.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>file</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Executable name or path.</td></tr><tr><td><code>args</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[]</code></td><td>Argument list passed to <code>file</code> (max 4096 entries).</td></tr><tr><td><code>callback</code></td><td><code class="vael-type-inline">(error: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, stdout: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">string</span>, stderr: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">string</span>) =&gt; <span class="vael-tok-kw">void</span></code></td><td>Node-style callback invoked with <code>(error, stdout, stderr)</code> upon completion.</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 5 — <code>execFile(file, args, options, callback)</code></div><p>Execute <code>file</code> asynchronously with <code>args</code> and <code>options</code>, invoking <code>callback(error, stdout, stderr)</code>.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>file</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Executable name or path.</td></tr><tr><td><code>args</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[]</code></td><td>Argument list passed to <code>file</code> (max 4096 entries).</td></tr><tr><td><code>options</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#childprocessoptions">ChildProcessOptions</a></code></td><td>Execution options.</td></tr><tr><td><code>callback</code></td><td><code class="vael-type-inline">(error: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, stdout: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">string</span>, stderr: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">string</span>) =&gt; <span class="vael-tok-kw">void</span></code></td><td>Node-style callback invoked with <code>(error, stdout, stderr)</code> upon completion.</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — synchronously when <code>file</code> or <code>options</code> have invalid types, or <code>encoding</code> is unknown (<code>ERR_UNKNOWN_ENCODING</code>).<br><br>synchronously when arguments or options have invalid types, or <code>encoding</code> is unknown (<code>ERR_UNKNOWN_ENCODING</code>).<br><br>synchronously when <code>file</code> is not a string.<br><br>synchronously when <code>file</code> or <code>args</code> have invalid types.</li><li><code>RangeError</code> — synchronously when <code>env</code> limits are exceeded or <code>timeout</code>/<code>maxBuffer</code> is invalid.<br><br>synchronously when <code>args</code>/<code>env</code> limits are exceeded or <code>timeout</code>/<code>maxBuffer</code> is invalid.<br><br>synchronously when <code>args</code> exceeds 4096 entries.</li><li><code>Error</code> — synchronously with <code>code = &quot;ERR_UNSUPPORTED&quot;</code> if <code>shell</code> is enabled; rejects asynchronously on non-zero exit, timeout (<code>ETIMEDOUT</code>), or spawn failure (<code>ENOENT</code>, <code>EACCES</code>, <code>EIO</code>).</li></ul></div>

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

### spawn

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.12</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> spawn(command: <span class="vael-tok-kw">string</span>, args?: <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[], options?: <a class="vael-type-link" href="#childprocessoptions">ChildProcessOptions</a>): <a class="vael-type-link" href="#childprocess">ChildProcess</a>;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> spawn(command: <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#childprocessoptions">ChildProcessOptions</a>): <a class="vael-type-link" href="#childprocess">ChildProcess</a>;</code></pre>

Spawn `command` without a shell and return a streaming `ChildProcess`.

Invalid `shell`, `stdio`, or argument types throw synchronously
(`ERR_UNSUPPORTED` for shell and unsupported stdio). A missing executable
does not throw: the returned child emits `'error'` asynchronously with
`code = "ENOENT"`. `'close'` fires only after the process has exited and
every piped stdio stream has ended, including when `maxBuffer` is exceeded.

At most 256 child processes may be active at once. A further `spawn` does
not throw: the returned child emits `'error'` with `code = "EMFILE"`.

`options.timeout`, when set, kills the child when the deadline elapses
(Unix `SIGKILL`, Windows `TerminateProcess`). `.kill()` is the same signal.
Piped streams are capped at `maxBuffer` (default 10 MiB). `"inherit"` is
uncapped. Available on `vjs` and native `vjs-lite`, not on `wasm32`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>spawn(command, args?, options?)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>command</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Executable name or path.</td></tr><tr><td><code>args</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[]</code></td><td>Argument list, or options when the second argument is an object.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#childprocessoptions">ChildProcessOptions</a></code></td><td>Spawn options, including <code>stdio</code> and <code>env</code>.</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#childprocess">ChildProcess</a></code> — A <code>ChildProcess</code> handle. Listen for <code>'spawn'</code>, <code>'error'</code>, <code>'exit'</code>, and <code>'close'</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>spawn(command, options?)</code></div><p>Spawn <code>command</code> with options and no explicit args array.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>command</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Executable name or path.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#childprocessoptions">ChildProcessOptions</a></code></td><td>Spawn options.</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#childprocess">ChildProcess</a></code> — A streaming <code>ChildProcess</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — synchronously when arguments or options have invalid types.<br><br>synchronously when <code>options</code> is not an object.</li><li><code>RangeError</code> — synchronously when <code>args</code>/<code>env</code> limits are exceeded or <code>timeout</code>/<code>maxBuffer</code> is invalid.</li><li><code>Error</code> — synchronously with <code>code = &quot;ERR_UNSUPPORTED&quot;</code> when <code>shell</code> is truthy, <code>stdio</code> is <code>&quot;ipc&quot;</code> or <code>&quot;overlapped&quot;</code>, the array is longer than 3, or a slot is a numeric fd or stream object.<br><br>synchronously with <code>code = &quot;ERR_UNSUPPORTED&quot;</code> when <code>shell</code> or <code>stdio</code> is unsupported.</li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { spawn } from "node:child_process";
import process from "node:process";

const child = spawn(process.execPath, ["script.js"], {
  stdio: "inherit",
  env: { ...process.env, FOO: "1" },
});
child.on("exit", (code) => console.log(code));
```

```ts
import { spawn } from "node:child_process";

const child = spawn("echo", { stdio: "ignore" });
child.on("exit", (code) => console.log(code));
```

### execSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> execSync(command: <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#childprocessoptions">ChildProcessOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;</code></pre>

Synchronously execute a shell command string (disabled by VaelJS security policy).

Validates `command` and `options` using the shared `node:child_process`
policy checks (`cwd`, `env`, `timeout`, `maxBuffer <= 64 MiB`, `encoding`,
`stdio`, and `shell`), then rejects shell execution with `ERR_UNSUPPORTED`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>command</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Command string.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#childprocessoptions">ChildProcessOptions</a></code></td><td>Execution options.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when arguments or options have invalid types.</li><li><code>RangeError</code> — when limits (<code>maxBuffer</code>, <code>timeout</code>, <code>env</code>) are exceeded.</li><li><code>Error</code> — with <code>code = &quot;ERR_UNSUPPORTED&quot;</code> because shell execution is disabled in VaelJS.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { execSync } from "node:child_process";

try {
  execSync("echo hi");
} catch (err) {
  console.log((err as { code?: string }).code); // "ERR_UNSUPPORTED"
}
```

### exec

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> exec(
  command: <span class="vael-tok-kw">string</span>,
  optionsOrCallback?: <a class="vael-type-link" href="#childprocessoptions">ChildProcessOptions</a> | ((error: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, stdout: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>, stderr: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>) =&gt; <span class="vael-tok-kw">void</span>),
  callback?: (error: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, stdout: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>, stderr: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>) =&gt; <span class="vael-tok-kw">void</span>,
): <a class="vael-type-link" href="#childprocess">ChildProcess</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;{ stdout: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>; stderr: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span> }&gt; | <span class="vael-tok-kw">undefined</span>;</code></pre>

Execute a shell command string (disabled by VaelJS security policy).

Validates `command`, `options`, and `callback` using the shared
`node:child_process` policy checks, then rejects shell execution with
`ERR_UNSUPPORTED`. Not available on `wasm32`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>command</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Command string.</td></tr><tr><td><code>optionsOrCallback</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#childprocessoptions">ChildProcessOptions</a> | ((error: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, stdout: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>, stderr: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>) =&gt; <span class="vael-tok-kw">void</span>)</code></td><td>Execution options object or completion callback.</td></tr><tr><td><code>callback</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">(error: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, stdout: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>, stderr: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>) =&gt; <span class="vael-tok-kw">void</span></code></td><td>Completion callback when <code>optionsOrCallback</code> is options.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#childprocess">ChildProcess</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;{ stdout: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>; stderr: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span> }&gt; | <span class="vael-tok-kw">undefined</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when arguments or options have invalid types.</li><li><code>RangeError</code> — when limits (<code>maxBuffer</code>, <code>timeout</code>, <code>env</code>) are exceeded.</li><li><code>Error</code> — with <code>code = &quot;ERR_UNSUPPORTED&quot;</code> because shell execution is disabled in VaelJS.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { exec } from "node:child_process";

try {
  exec("echo hi");
} catch (err) {
  console.log((err as { code?: string }).code); // "ERR_UNSUPPORTED"
}
```

## Classes

### ChildProcess

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.12</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> ChildProcess {
  <span class="vael-tok-kw">constructor</span>(file: <span class="vael-tok-kw">string</span>, args: <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[]);
  pid: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">undefined</span>;
  stdin: import(<span class="vael-tok-str">&quot;node:stream&quot;</span>).Writable | <span class="vael-tok-kw">null</span>;
  stdout: import(<span class="vael-tok-str">&quot;node:stream&quot;</span>).Readable | <span class="vael-tok-kw">null</span>;
  stderr: import(<span class="vael-tok-str">&quot;node:stream&quot;</span>).Readable | <span class="vael-tok-kw">null</span>;
  stdio: [
      import(<span class="vael-tok-str">&quot;node:stream&quot;</span>).Writable | <span class="vael-tok-kw">null</span>,
      import(<span class="vael-tok-str">&quot;node:stream&quot;</span>).Readable | <span class="vael-tok-kw">null</span>,
      import(<span class="vael-tok-str">&quot;node:stream&quot;</span>).Readable | <span class="vael-tok-kw">null</span>,
    ];
  killed: <span class="vael-tok-kw">boolean</span>;
  exitCode: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span>;
  signalCode: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;
  spawnfile: <span class="vael-tok-kw">string</span>;
  spawnargs: <span class="vael-tok-kw">string</span>[];
  kill(signal?: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">boolean</span>;
  ref(): <span class="vael-tok-kw">void</span>;
  unref(): <span class="vael-tok-kw">void</span>;
  on(event: <span class="vael-tok-str">&quot;spawn&quot;</span>, listener: () =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
  on(event: <span class="vael-tok-str">&quot;exit&quot;</span>, listener: (code: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span>, signal: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
  on(event: <span class="vael-tok-str">&quot;close&quot;</span>, listener: (code: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span>, signal: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
  on(event: <span class="vael-tok-str">&quot;error&quot;</span>, listener: (err: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
  on(event: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
  once(event: <span class="vael-tok-str">&quot;spawn&quot;</span>, listener: () =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
  once(event: <span class="vael-tok-str">&quot;exit&quot;</span>, listener: (code: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span>, signal: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
  once(event: <span class="vael-tok-str">&quot;close&quot;</span>, listener: (code: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span>, signal: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
  once(event: <span class="vael-tok-str">&quot;error&quot;</span>, listener: (err: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
  once(event: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
  off(event: <span class="vael-tok-str">&quot;spawn&quot;</span>, listener: () =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
  off(event: <span class="vael-tok-str">&quot;exit&quot;</span>, listener: (code: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span>, signal: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
  off(event: <span class="vael-tok-str">&quot;close&quot;</span>, listener: (code: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span>, signal: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
  off(event: <span class="vael-tok-str">&quot;error&quot;</span>, listener: (err: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
  off(event: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
  addListener(event: <span class="vael-tok-str">&quot;spawn&quot;</span>, listener: () =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
  addListener(event: <span class="vael-tok-str">&quot;exit&quot;</span>, listener: (code: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span>, signal: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
  addListener(event: <span class="vael-tok-str">&quot;close&quot;</span>, listener: (code: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span>, signal: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
  addListener(event: <span class="vael-tok-str">&quot;error&quot;</span>, listener: (err: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
  addListener(event: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
  removeListener(event: <span class="vael-tok-str">&quot;spawn&quot;</span>, listener: () =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
  removeListener(event: <span class="vael-tok-str">&quot;exit&quot;</span>, listener: (code: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span>, signal: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
  removeListener(event: <span class="vael-tok-str">&quot;close&quot;</span>, listener: (code: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span>, signal: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
  removeListener(event: <span class="vael-tok-str">&quot;error&quot;</span>, listener: (err: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
  removeListener(event: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
  removeAllListeners(event?: <span class="vael-tok-str">&quot;spawn&quot;</span> | <span class="vael-tok-str">&quot;exit&quot;</span> | <span class="vael-tok-str">&quot;close&quot;</span> | <span class="vael-tok-str">&quot;error&quot;</span> | <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>): <span class="vael-tok-kw">this</span>;
  emit(event: <span class="vael-tok-str">&quot;spawn&quot;</span>): <span class="vael-tok-kw">boolean</span>;
  emit(event: <span class="vael-tok-str">&quot;exit&quot;</span>, code: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span>, signal: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>): <span class="vael-tok-kw">boolean</span>;
  emit(event: <span class="vael-tok-str">&quot;close&quot;</span>, code: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span>, signal: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>): <span class="vael-tok-kw">boolean</span>;
  emit(event: <span class="vael-tok-str">&quot;error&quot;</span>, err: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a>): <span class="vael-tok-kw">boolean</span>;
  emit(event: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>, ...args: <span class="vael-tok-kw">any</span>[]): <span class="vael-tok-kw">boolean</span>;
  listeners(event: <span class="vael-tok-str">&quot;spawn&quot;</span> | <span class="vael-tok-str">&quot;exit&quot;</span> | <span class="vael-tok-str">&quot;close&quot;</span> | <span class="vael-tok-str">&quot;error&quot;</span> | <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" target="_blank" rel="noopener">Array</a>&lt;(...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>&gt;;
  listenerCount(event: <span class="vael-tok-str">&quot;spawn&quot;</span> | <span class="vael-tok-str">&quot;exit&quot;</span> | <span class="vael-tok-str">&quot;close&quot;</span> | <span class="vael-tok-str">&quot;error&quot;</span> | <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>): <span class="vael-tok-kw">number</span>;
}</code></pre>

Streaming child handle returned by `spawn`.

Extends `EventEmitter`. `.kill()` is SIGKILL on Unix (`Child::kill`), not
Node's default SIGTERM. Piped stdout and stderr are capped (default 10 MiB);
exceeding the cap emits `'error'` with `ERR_CHILD_PROCESS_STDIO_MAXBUFFER`
and kills the child. Available on `vjs` and native `vjs-lite`, not `wasm32`.

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code><span class="vael-tok-kw">constructor</span>(file: <span class="vael-tok-kw">string</span>, args: <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[]);</code></pre>

Create a child handle. User code should call `spawn` instead.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>file</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Executable path recorded as <code>spawnfile</code>.</td></tr><tr><td><code>args</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[]</code></td><td>Arguments recorded in <code>spawnargs</code>.</td></tr></tbody></table></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { spawn } from "node:child_process";
import process from "node:process";

const child = spawn(process.execPath, ["script.js"], { stdio: "ignore" });
child.on("exit", (code) => console.log(code));
```

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>pid</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">undefined</span></code></td><td>OS process id after a successful spawn, otherwise <code>undefined</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.12</span></td></tr><tr><td><code>stdin</code> </td><td><code class="vael-type-inline">import(<span class="vael-tok-str">&quot;node:stream&quot;</span>).Writable | <span class="vael-tok-kw">null</span></code></td><td>Writable stdin when stdio is <code>&quot;pipe&quot;</code>, otherwise <code>null</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.12</span></td></tr><tr><td><code>stdout</code> </td><td><code class="vael-type-inline">import(<span class="vael-tok-str">&quot;node:stream&quot;</span>).Readable | <span class="vael-tok-kw">null</span></code></td><td>Readable stdout when stdio is <code>&quot;pipe&quot;</code>, otherwise <code>null</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.12</span></td></tr><tr><td><code>stderr</code> </td><td><code class="vael-type-inline">import(<span class="vael-tok-str">&quot;node:stream&quot;</span>).Readable | <span class="vael-tok-kw">null</span></code></td><td>Readable stderr when stdio is <code>&quot;pipe&quot;</code>, otherwise <code>null</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.12</span></td></tr><tr><td><code>stdio</code> </td><td><code class="vael-type-inline">[
      import(<span class="vael-tok-str">&quot;node:stream&quot;</span>).Writable | <span class="vael-tok-kw">null</span>,
      import(<span class="vael-tok-str">&quot;node:stream&quot;</span>).Readable | <span class="vael-tok-kw">null</span>,
      import(<span class="vael-tok-str">&quot;node:stream&quot;</span>).Readable | <span class="vael-tok-kw">null</span>,
    ]</code></td><td><code>[stdin, stdout, stderr]</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.12</span></td></tr><tr><td><code>killed</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><code>true</code> after a successful <code>.kill()</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.12</span></td></tr><tr><td><code>exitCode</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span></code></td><td>Exit code, or <code>null</code> when signaled or not yet exited.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.12</span></td></tr><tr><td><code>signalCode</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span></code></td><td>Signal name such as <code>&quot;SIGKILL&quot;</code>, or <code>null</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.12</span></td></tr><tr><td><code>spawnfile</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Executable path passed to <code>spawn</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.12</span></td></tr><tr><td><code>spawnargs</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span>[]</code></td><td><code>[spawnfile, ...args]</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.12</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### ChildProcess.kill

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.12</span></div>
<pre class="vael-sig"><code>kill(signal?: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">boolean</span>;</code></pre>

Terminate the child.

Unix sends `SIGKILL` (`Child::kill`), not Node's default `SIGTERM`. Windows
calls `TerminateProcess`. The `signal` argument is accepted and ignored.
After a successful kill, `signalCode` is `"SIGKILL"` on Unix and `null` on
Windows.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>signal</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Ignored. VaelJS always uses Unix <code>SIGKILL</code> / Windows <code>TerminateProcess</code>.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code> — <code>true</code> when a kill was requested, otherwise <code>false</code>.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { spawn } from "node:child_process";
import process from "node:process";

const child = spawn(process.execPath, ["sleep.js"], { stdio: "ignore" });
const killed = child.kill();
console.log(killed, child.killed);
```

#### ChildProcess.ref

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.12</span></div>
<pre class="vael-sig"><code>ref(): <span class="vael-tok-kw">void</span>;</code></pre>

Keep the event loop alive while this child is running.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { spawn } from "node:child_process";
import process from "node:process";

const child = spawn(process.execPath, ["script.js"], { stdio: "ignore" });
child.ref();
```

#### ChildProcess.unref

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.12</span></div>
<pre class="vael-sig"><code>unref(): <span class="vael-tok-kw">void</span>;</code></pre>

Allow the event loop to exit while this child is still running.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { spawn } from "node:child_process";
import process from "node:process";

const child = spawn(process.execPath, ["script.js"], { stdio: "ignore" });
child.unref();
```

#### ChildProcess.on

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.12</span></div>
<pre class="vael-sig"><code>on(event: <span class="vael-tok-str">&quot;spawn&quot;</span>, listener: () =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
on(event: <span class="vael-tok-str">&quot;exit&quot;</span>, listener: (code: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span>, signal: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
on(event: <span class="vael-tok-str">&quot;close&quot;</span>, listener: (code: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span>, signal: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
on(event: <span class="vael-tok-str">&quot;error&quot;</span>, listener: (err: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
on(event: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;</code></pre>

Register a listener for `'spawn'`, `'exit'`, `'close'`, `'error'`, or any other event.

`'exit'` and `'close'` receive `(code, signal)`. `'error'` receives an `Error`.
`'close'` fires only after piped stdio has emitted `'end'`.

Register a listener for `'exit'`.

Register a listener for `'close'`.

Register a listener for `'error'`.

Register a listener for any event name.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>event</code></td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;spawn&quot;</span> | <span class="vael-tok-str">&quot;exit&quot;</span> | <span class="vael-tok-str">&quot;close&quot;</span> | <span class="vael-tok-str">&quot;error&quot;</span> | <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>listener</code></td><td><code class="vael-type-inline">() =&gt; <span class="vael-tok-kw">void</span> | (code: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span>, signal: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>) =&gt; <span class="vael-tok-kw">void</span> | (err: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a>) =&gt; <span class="vael-tok-kw">void</span> | (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { spawn } from "node:child_process";
import process from "node:process";

const child = spawn(process.execPath, ["script.js"], { stdio: "ignore" });
child.on("spawn", () => console.log(child.pid));
child.on("exit", (code, signal) => console.log(code, signal));
child.on("close", (code, signal) => console.log(code, signal));
child.on("error", (err) => console.error(err));
```

#### ChildProcess.once

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.12</span></div>
<pre class="vael-sig"><code>once(event: <span class="vael-tok-str">&quot;spawn&quot;</span>, listener: () =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
once(event: <span class="vael-tok-str">&quot;exit&quot;</span>, listener: (code: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span>, signal: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
once(event: <span class="vael-tok-str">&quot;close&quot;</span>, listener: (code: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span>, signal: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
once(event: <span class="vael-tok-str">&quot;error&quot;</span>, listener: (err: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
once(event: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;</code></pre>

Register a one-time listener for `'spawn'`, `'exit'`, `'close'`, `'error'`, or any other event.

Register a one-time `'exit'` listener.

Register a one-time `'close'` listener.

Register a one-time `'error'` listener.

Register a one-time listener for any event name.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>event</code></td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;spawn&quot;</span> | <span class="vael-tok-str">&quot;exit&quot;</span> | <span class="vael-tok-str">&quot;close&quot;</span> | <span class="vael-tok-str">&quot;error&quot;</span> | <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>listener</code></td><td><code class="vael-type-inline">() =&gt; <span class="vael-tok-kw">void</span> | (code: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span>, signal: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>) =&gt; <span class="vael-tok-kw">void</span> | (err: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a>) =&gt; <span class="vael-tok-kw">void</span> | (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { spawn } from "node:child_process";
import process from "node:process";

const child = spawn(process.execPath, ["script.js"], { stdio: "ignore" });
child.once("close", (code, signal) => console.log(code, signal));
```

#### ChildProcess.off

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.12</span></div>
<pre class="vael-sig"><code>off(event: <span class="vael-tok-str">&quot;spawn&quot;</span>, listener: () =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
off(event: <span class="vael-tok-str">&quot;exit&quot;</span>, listener: (code: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span>, signal: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
off(event: <span class="vael-tok-str">&quot;close&quot;</span>, listener: (code: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span>, signal: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
off(event: <span class="vael-tok-str">&quot;error&quot;</span>, listener: (err: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
off(event: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;</code></pre>

Remove a listener for `'spawn'`, `'exit'`, `'close'`, `'error'`, or any other event.

Remove an `'exit'` listener.

Remove a `'close'` listener.

Remove an `'error'` listener.

Remove a listener for any event name.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>event</code></td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;spawn&quot;</span> | <span class="vael-tok-str">&quot;exit&quot;</span> | <span class="vael-tok-str">&quot;close&quot;</span> | <span class="vael-tok-str">&quot;error&quot;</span> | <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>listener</code></td><td><code class="vael-type-inline">() =&gt; <span class="vael-tok-kw">void</span> | (code: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span>, signal: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>) =&gt; <span class="vael-tok-kw">void</span> | (err: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a>) =&gt; <span class="vael-tok-kw">void</span> | (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { spawn } from "node:child_process";
import process from "node:process";

const child = spawn(process.execPath, ["script.js"], { stdio: "ignore" });
const onExit = (code: number | null, signal: string | null) => console.log(code, signal);
child.on("exit", onExit).off("exit", onExit);
```

#### ChildProcess.addListener

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.12</span></div>
<pre class="vael-sig"><code>addListener(event: <span class="vael-tok-str">&quot;spawn&quot;</span>, listener: () =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
addListener(event: <span class="vael-tok-str">&quot;exit&quot;</span>, listener: (code: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span>, signal: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
addListener(event: <span class="vael-tok-str">&quot;close&quot;</span>, listener: (code: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span>, signal: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
addListener(event: <span class="vael-tok-str">&quot;error&quot;</span>, listener: (err: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
addListener(event: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;</code></pre>

Register a listener. Alias of `on`.

Register an `'exit'` listener.

Register a `'close'` listener.

Register an `'error'` listener.

Register a listener for any event name.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>event</code></td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;spawn&quot;</span> | <span class="vael-tok-str">&quot;exit&quot;</span> | <span class="vael-tok-str">&quot;close&quot;</span> | <span class="vael-tok-str">&quot;error&quot;</span> | <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>listener</code></td><td><code class="vael-type-inline">() =&gt; <span class="vael-tok-kw">void</span> | (code: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span>, signal: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>) =&gt; <span class="vael-tok-kw">void</span> | (err: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a>) =&gt; <span class="vael-tok-kw">void</span> | (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { spawn } from "node:child_process";
import process from "node:process";

const child = spawn(process.execPath, ["script.js"], { stdio: "ignore" });
child.addListener("spawn", () => console.log("spawned"));
```

#### ChildProcess.removeListener

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.12</span></div>
<pre class="vael-sig"><code>removeListener(event: <span class="vael-tok-str">&quot;spawn&quot;</span>, listener: () =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
removeListener(event: <span class="vael-tok-str">&quot;exit&quot;</span>, listener: (code: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span>, signal: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
removeListener(event: <span class="vael-tok-str">&quot;close&quot;</span>, listener: (code: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span>, signal: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
removeListener(event: <span class="vael-tok-str">&quot;error&quot;</span>, listener: (err: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
removeListener(event: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;</code></pre>

Remove a listener. Alias of `off`.

Remove an `'exit'` listener.

Remove a `'close'` listener.

Remove an `'error'` listener.

Remove a listener for any event name.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>event</code></td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;spawn&quot;</span> | <span class="vael-tok-str">&quot;exit&quot;</span> | <span class="vael-tok-str">&quot;close&quot;</span> | <span class="vael-tok-str">&quot;error&quot;</span> | <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>listener</code></td><td><code class="vael-type-inline">() =&gt; <span class="vael-tok-kw">void</span> | (code: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span>, signal: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>) =&gt; <span class="vael-tok-kw">void</span> | (err: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a>) =&gt; <span class="vael-tok-kw">void</span> | (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { spawn } from "node:child_process";
import process from "node:process";

const child = spawn(process.execPath, ["script.js"], { stdio: "ignore" });
const onError = (err: Error) => console.error(err);
child.addListener("error", onError).removeListener("error", onError);
```

#### ChildProcess.removeAllListeners

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.12</span></div>
<pre class="vael-sig"><code>removeAllListeners(event?: <span class="vael-tok-str">&quot;spawn&quot;</span> | <span class="vael-tok-str">&quot;exit&quot;</span> | <span class="vael-tok-str">&quot;close&quot;</span> | <span class="vael-tok-str">&quot;error&quot;</span> | <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>): <span class="vael-tok-kw">this</span>;</code></pre>

Remove every listener, or every listener for one event.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>event</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;spawn&quot;</span> | <span class="vael-tok-str">&quot;exit&quot;</span> | <span class="vael-tok-str">&quot;close&quot;</span> | <span class="vael-tok-str">&quot;error&quot;</span> | <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { spawn } from "node:child_process";
import process from "node:process";

const child = spawn(process.execPath, ["script.js"], { stdio: "ignore" });
child.on("exit", () => {});
child.removeAllListeners("exit");
```

#### ChildProcess.emit

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.12</span></div>
<pre class="vael-sig"><code>emit(event: <span class="vael-tok-str">&quot;spawn&quot;</span>): <span class="vael-tok-kw">boolean</span>;
emit(event: <span class="vael-tok-str">&quot;exit&quot;</span>, code: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span>, signal: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>): <span class="vael-tok-kw">boolean</span>;
emit(event: <span class="vael-tok-str">&quot;close&quot;</span>, code: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span>, signal: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>): <span class="vael-tok-kw">boolean</span>;
emit(event: <span class="vael-tok-str">&quot;error&quot;</span>, err: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a>): <span class="vael-tok-kw">boolean</span>;
emit(event: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>, ...args: <span class="vael-tok-kw">any</span>[]): <span class="vael-tok-kw">boolean</span>;</code></pre>

Synchronously emit `'spawn'`, `'exit'`, `'close'`, `'error'`, or any other event.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>emit(event)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>event</code></td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;spawn&quot;</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>emit(event, code, signal)</code></div><p>Emit <code>'exit'</code>.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>event</code></td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;exit&quot;</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>code</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>signal</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 3 — <code>emit(event, code, signal)</code></div><p>Emit <code>'close'</code>.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>event</code></td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;close&quot;</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>code</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>signal</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 4 — <code>emit(event, err)</code></div><p>Emit <code>'error'</code>.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>event</code></td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;error&quot;</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>err</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 5 — <code>emit(event, ...args)</code></div><p>Emit any event name.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>event</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>...args</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">any</span>[]</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { ChildProcess } from "node:child_process";

const child = new ChildProcess("echo", ["hi"]);
child.on("error", (err) => console.error(err.message));
child.emit("error", new Error("spawn failed"));
```

#### ChildProcess.listeners

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.12</span></div>
<pre class="vael-sig"><code>listeners(event: <span class="vael-tok-str">&quot;spawn&quot;</span> | <span class="vael-tok-str">&quot;exit&quot;</span> | <span class="vael-tok-str">&quot;close&quot;</span> | <span class="vael-tok-str">&quot;error&quot;</span> | <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" target="_blank" rel="noopener">Array</a>&lt;(...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>&gt;;</code></pre>

Return listeners registered for an event.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>event</code></td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;spawn&quot;</span> | <span class="vael-tok-str">&quot;exit&quot;</span> | <span class="vael-tok-str">&quot;close&quot;</span> | <span class="vael-tok-str">&quot;error&quot;</span> | <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" target="_blank" rel="noopener">Array</a>&lt;(...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { spawn } from "node:child_process";
import process from "node:process";

const child = spawn(process.execPath, ["script.js"], { stdio: "ignore" });
child.on("close", () => {});
console.log(child.listeners("close").length);
```

#### ChildProcess.listenerCount

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.12</span></div>
<pre class="vael-sig"><code>listenerCount(event: <span class="vael-tok-str">&quot;spawn&quot;</span> | <span class="vael-tok-str">&quot;exit&quot;</span> | <span class="vael-tok-str">&quot;close&quot;</span> | <span class="vael-tok-str">&quot;error&quot;</span> | <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>): <span class="vael-tok-kw">number</span>;</code></pre>

Return how many listeners are registered for an event.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>event</code></td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;spawn&quot;</span> | <span class="vael-tok-str">&quot;exit&quot;</span> | <span class="vael-tok-str">&quot;close&quot;</span> | <span class="vael-tok-str">&quot;error&quot;</span> | <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { spawn } from "node:child_process";
import process from "node:process";

const child = spawn(process.execPath, ["script.js"], { stdio: "ignore" });
child.on("error", () => {});
console.log(child.listenerCount("error"));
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
  stdio?: <a class="vael-type-link" href="#stdiooption">StdioOption</a> | <span class="vael-tok-kw">readonly</span> [<a class="vael-type-link" href="#stdioslot">StdioSlot</a>?, <a class="vael-type-link" href="#stdioslot">StdioSlot</a>?, <a class="vael-type-link" href="#stdioslot">StdioSlot</a>?];
}</code></pre>

Options controlling working directory, environment, stdin, encoding, and limits.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>cwd</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Working directory for the child process (inherits parent cwd when omitted).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>env</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">undefined</span>&gt;</code></td><td>Environment key/value map for the child process (max 4096 entries).<br><br>Omitting <code>env</code> forwards a snapshot of <code>process.env</code>, including runtime overrides and deletions made before the call. Providing <code>env</code> replaces that snapshot completely; parent overrides are not merged in.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>input</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a></code></td><td>Data written to the child process standard input before closing stdin.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>encoding</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#textencoding">TextEncoding</a> | <span class="vael-tok-str">&quot;buffer&quot;</span> | <span class="vael-tok-kw">null</span></code></td><td>Output encoding for <code>stdout</code> and <code>stderr</code> (<code>&quot;buffer&quot;</code> or <code>null</code> returns <code>Buffer</code> / <code>Uint8Array</code> bytes).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>timeout</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Maximum execution duration in milliseconds before killing and reaping the child process.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>maxBuffer</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Maximum bytes captured per output stream (<code>stdout</code> and <code>stderr</code>, default 10 MiB).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>stdio</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#stdiooption">StdioOption</a> | <span class="vael-tok-kw">readonly</span> [<a class="vael-type-link" href="#stdioslot">StdioSlot</a>?, <a class="vael-type-link" href="#stdioslot">StdioSlot</a>?, <a class="vael-type-link" href="#stdioslot">StdioSlot</a>?]</code></td><td>Standard-stream wiring. A string applies to stdin, stdout, and stderr. A 3-element array is <code>[stdin, stdout, stderr]</code>. <code>null</code> and <code>undefined</code> slots mean <code>&quot;pipe&quot;</code>.<br><br><code>&quot;ipc&quot;</code>, <code>&quot;overlapped&quot;</code>, numeric file descriptors, stream objects, and arrays longer than 3 throw <code>ERR_UNSUPPORTED</code>.<br><br>Piped <code>spawn</code> streams are capped at <code>maxBuffer</code> (default 10 MiB, hard max 64 MiB) on both <code>vjs</code> and <code>vjs-lite</code>. <code>&quot;inherit&quot;</code> is uncapped because it is the parent's stdio. Not available on <code>wasm32</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.12</span></td></tr></tbody></table></div>

### SpawnSyncReturns

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> SpawnSyncReturns&lt;T = <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>&gt; {
  status: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span>;
  signal: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;
  stdout: T;
  stderr: T;
  error?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a>;
  timedOut: <span class="vael-tok-kw">boolean</span>;
}</code></pre>

Result returned by `spawnSync`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>status</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span></code></td><td>Process exit code, or <code>null</code> if terminated by a signal or spawn failed.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>signal</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span></code></td><td>Signal name (such as <code>&quot;SIGKILL&quot;</code>) if terminated by a signal, otherwise <code>null</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>stdout</code> </td><td><code class="vael-type-inline">T</code></td><td>Captured standard output, or <code>null</code> when that stdio slot is not <code>&quot;pipe&quot;</code> (<code>&quot;ignore&quot;</code> or <code>&quot;inherit&quot;</code>, including a non-pipe slot in a 3-element array).<br><br>Decoded string or <code>Buffer</code> bytes depending on <code>options.encoding</code> when the slot is <code>&quot;pipe&quot;</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>stderr</code> </td><td><code class="vael-type-inline">T</code></td><td>Captured standard error, or <code>null</code> when that stdio slot is not <code>&quot;pipe&quot;</code>.<br><br>Decoded string or <code>Buffer</code> bytes depending on <code>options.encoding</code> when the slot is <code>&quot;pipe&quot;</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>error</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a></code></td><td>Error object populated when spawning failed or the child process timed out.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>timedOut</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><code>true</code> when the child exceeded <code>options.timeout</code> and was terminated.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr></tbody></table></div>

## Type Aliases

### TextEncoding

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> TextEncoding = <span class="vael-tok-str">&quot;utf8&quot;</span> | <span class="vael-tok-str">&quot;utf-8&quot;</span> | <span class="vael-tok-str">&quot;hex&quot;</span> | <span class="vael-tok-str">&quot;base64&quot;</span> | <span class="vael-tok-str">&quot;base64url&quot;</span> | <span class="vael-tok-str">&quot;latin1&quot;</span> | <span class="vael-tok-str">&quot;ascii&quot;</span>;</code></pre>

Supported text encodings for child process output.

### StdioOption

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.12</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> StdioOption = <span class="vael-tok-str">&quot;pipe&quot;</span> | <span class="vael-tok-str">&quot;inherit&quot;</span> | <span class="vael-tok-str">&quot;ignore&quot;</span>;</code></pre>

One `stdio` mode accepted by `spawn` and the synchronous helpers.

### StdioSlot

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.12</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> StdioSlot = <a class="vael-type-link" href="#stdiooption">StdioOption</a> | <span class="vael-tok-kw">null</span> | <span class="vael-tok-kw">undefined</span>;</code></pre>

One slot of a 3-element `stdio` array. `null` and `undefined` mean `"pipe"`.

## Default Export

### default export

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">default</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">const</span> _default: {
  <span class="vael-tok-cmt">/** Synchronously spawn a child process. @since 0.0.0-alpha.0 */</span>
  spawnSync: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#spawnsync">spawnSync</a>;
  <span class="vael-tok-cmt">/** Synchronously execute a file and return stdout. @since 0.0.0-alpha.0 */</span>
  execFileSync: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#execfilesync">execFileSync</a>;
  <span class="vael-tok-cmt">/** Synchronously execute a shell command (disabled with `ERR_UNSUPPORTED`). @since 0.0.0-alpha.14 */</span>
  execSync: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#execsync">execSync</a>;
  <span class="vael-tok-cmt">/** Execute a shell command (disabled with `ERR_UNSUPPORTED`). @since 0.0.0-alpha.14 */</span>
  exec: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#exec">exec</a>;
  <span class="vael-tok-cmt">/** Asynchronously execute a file and return stdout/stderr. @since 0.0.0-alpha.0 */</span>
  execFile: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#execfile">execFile</a>;
  <span class="vael-tok-cmt">/** Streaming spawn. @since 0.0.0-alpha.12 */</span>
  spawn: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#spawn">spawn</a>;
  <span class="vael-tok-cmt">/** Streaming child class. @since 0.0.0-alpha.12 */</span>
  ChildProcess: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#childprocess">ChildProcess</a>;
};
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">default</span> _default;</code></pre>

Default export object providing `{ spawnSync, execFileSync, execFile }`.
