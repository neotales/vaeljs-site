---
title: "vael:exec"
description: "Argv-only subprocess execution, PATH executable lookup, and OS advisory file locking."
---

Argv-only subprocess execution, PATH executable lookup, and OS advisory file
locking.

Available in both `vjs` (`vaeljs`) and native `vjs-lite` (`vaeljs-lite`)
with both async and `*Sync` APIs (`exec`, `execSync`, `run`, `runSync`,
`spawn`, `splitArgs`, `which`, `whichSync`, `whichAll`, `whichAllSync`, `lockFile`,
`lockFileSync`, `cmd`, `Command`, `ChildProcess`, `Output`, `CommandError`,
`NotFoundOnPathError`, `FileLock`); not available on `wasm32`.

Never invokes a shell (`sh -c` or `cmd.exe /c`). All program names,
arguments, working directories, and environment entries are validated against
NUL bytes and invalid structure before spawning.

<div class="vael-api-header-card">
  <div class="vael-api-header-row">
    <span class="vael-api-spec"><code>import ... from "vael:exec"</code></span>
    <div class="vael-api-pills"><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span> <span class="vael-pill vael-pill-v8">vjs (V8)</span> <span class="vael-pill vael-pill-lite">vjs-lite (QuickJS)</span></div>
  </div>
  <div class="vael-api-feature"><strong>Cargo feature:</strong> <code>vael-exec</code> (enabled by default in <code>vaeljs-core</code> and <code>vaeljs-lite-core</code>)</div>
  <div class="vael-api-note">Full async, streaming (<code>spawn</code>, <code>ChildProcess</code>), and sync surface runs on both <code>vjs</code> and native <code>vjs-lite</code> (<code>HostReactor</code>); not available on <code>wasm32</code>.</div>
</div>

## Example

```ts
import { cmd, exec, execSync, lockFileSync, splitArgs, whichSync } from "vael:exec";

const output2 = await exec("git config --list");
console.log(output2.lines());

const sh = whichSync("sh");
if (sh !== null) {
  const out = execSync([sh, "-c", "echo hello"]).validate();
  console.log(out.text().trim());
}

const asyncOut = await exec(cmd("echo").arg("world"));
console.log(asyncOut.lines());

using lock = lockFileSync("./app.lock");
console.log(lock.mode);
```

<div class="vael-api-toc">
<div class="vael-api-toc-title">API Symbols</div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Functions (15)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#cmd"><div class="vael-api-toc-name"><code>cmd</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Create a fluent <code>Command</code> builder without executing it.</div></a>
<a class="vael-api-toc-item" href="#exec"><div class="vael-api-toc-name"><code>exec</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Execute a command asynchronously and capture <code>stdout</code> and <code>stderr</code> (defaulting <code>stdin</code> to <code>&quot;null&quot;</code> and <code>stdout</code>/<code>stderr</code> to <code>&quot;piped&quot;</code>).</div></a>
<a class="vael-api-toc-item" href="#execsync"><div class="vael-api-toc-name"><code>execSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Execute a command synchronously and capture <code>stdout</code> and <code>stderr</code> (defaulting <code>stdin</code> to <code>&quot;null&quot;</code> and <code>stdout</code>/<code>stderr</code> to <code>&quot;piped&quot;</code>).</div></a>
<a class="vael-api-toc-item" href="#run"><div class="vael-api-toc-name"><code>run</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Execute a command asynchronously with inherited standard streams by default and return exit status metadata.</div></a>
<a class="vael-api-toc-item" href="#runsync"><div class="vael-api-toc-name"><code>runSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Execute a command synchronously with inherited standard streams by default and return exit status metadata.</div></a>
<a class="vael-api-toc-item" href="#spawn"><div class="vael-api-toc-name"><code>spawn</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Spawn a <code>Command</code> as a managed <code>ChildProcess</code> handle with piped streams by default.</div></a>
<a class="vael-api-toc-item" href="#splitargs"><div class="vael-api-toc-name"><code>splitArgs</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.24</span></span></div><div class="vael-api-toc-desc">Split a single command-line string into argv tokens with quote-aware, shell-free parsing (<code>'...'</code> / <code>&quot;...&quot;</code> quotes and backslash escapes...</div></a>
<a class="vael-api-toc-item" href="#which"><div class="vael-api-toc-name"><code>which</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Asynchronously find the first executable matching <code>name</code> on <code>PATH</code> (optionally prepended by <code>prependPath</code>).</div></a>
<a class="vael-api-toc-item" href="#whichsync"><div class="vael-api-toc-name"><code>whichSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Synchronously find the first executable matching <code>name</code> on <code>PATH</code> (optionally prepended by <code>prependPath</code>).</div></a>
<a class="vael-api-toc-item" href="#whichall"><div class="vael-api-toc-name"><code>whichAll</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Asynchronously find all executables matching <code>name</code> across <code>prependPath</code> and <code>PATH</code> in search order.</div></a>
<a class="vael-api-toc-item" href="#whichallsync"><div class="vael-api-toc-name"><code>whichAllSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Synchronously find all executables matching <code>name</code> across <code>prependPath</code> and <code>PATH</code> in search order.</div></a>
<a class="vael-api-toc-item" href="#lockfile"><div class="vael-api-toc-name"><code>lockFile</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Asynchronously acquire an OS advisory file lock on <code>path</code> (rejecting symbolic links).</div></a>
<a class="vael-api-toc-item" href="#lockfilesync"><div class="vael-api-toc-name"><code>lockFileSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Synchronously acquire an OS advisory file lock on <code>path</code> (rejecting symbolic links).</div></a>
<a class="vael-api-toc-item" href="#addlogger"><div class="vael-api-toc-name"><code>addLogger</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Register a global command execution logging / audit handler.</div></a>
<a class="vael-api-toc-item" href="#clearloggers"><div class="vael-api-toc-name"><code>clearLoggers</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Unregister all global command execution log handlers and mark existing subscriptions inactive.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Classes (7)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#commanderror"><div class="vael-api-toc-name"><code>CommandError</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Error thrown by <code>Output.validate()</code> or <code>vael:exec</code> operations when a subprocess exits with a non-zero status code, signal termination, ti...</div></a>
<a class="vael-api-toc-item" href="#notfoundonpatherror"><div class="vael-api-toc-name"><code>NotFoundOnPathError</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Error thrown when a target executable cannot be found on <code>PATH</code> or at an explicit path (<code>code: &quot;VAEL_EXEC_NOT_FOUND&quot;</code>).</div></a>
<a class="vael-api-toc-item" href="#output"><div class="vael-api-toc-name"><code>Output</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Captured output and termination metadata returned by <code>exec</code>, <code>execSync</code>, and <code>ChildProcess.waitWithOutput</code>.</div></a>
<a class="vael-api-toc-item" href="#command"><div class="vael-api-toc-name"><code>Command</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Argv-only fluent command specification builder.</div></a>
<a class="vael-api-toc-item" href="#childprocess"><div class="vael-api-toc-name"><code>ChildProcess</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Managed streaming subprocess handle returned by <code>spawn</code>.</div></a>
<a class="vael-api-toc-item" href="#filelock"><div class="vael-api-toc-name"><code>FileLock</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Active OS advisory file lock guard returned by <code>lockFile</code> and <code>lockFileSync</code>.</div></a>
<a class="vael-api-toc-item" href="#pathfinder"><div class="vael-api-toc-name"><code>PathFinder</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Executable registry for resolving and caching platform binary paths.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Interfaces (7)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#commandoptions"><div class="vael-api-toc-name"><code>CommandOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Options accepted by <code>Command</code>, <code>cmd</code>, <code>exec</code>, <code>execSync</code>, <code>run</code>, <code>runSync</code>, and <code>spawn</code>.</div></a>
<a class="vael-api-toc-item" href="#commandlogevent"><div class="vael-api-toc-name"><code>CommandLogEvent</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Event metadata passed to a <code>CommandLogHandler</code> before a subprocess spawns.</div></a>
<a class="vael-api-toc-item" href="#commandlogsubscription"><div class="vael-api-toc-name"><code>CommandLogSubscription</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Disposable handle returned by <code>addLogger</code> and <code>Command.addLogger</code>.</div></a>
<a class="vael-api-toc-item" href="#pathfinderoptions"><div class="vael-api-toc-name"><code>PathFinderOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Executable lookup entry stored in a <code>PathFinder</code> registry.</div></a>
<a class="vael-api-toc-item" href="#commandstatus-1"><div class="vael-api-toc-name"><code>CommandStatus</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Subprocess exit status metadata returned by <code>run</code>, <code>runSync</code>, <code>ChildProcess.tryWait</code>, and <code>ChildProcess.wait</code>.</div></a>
<a class="vael-api-toc-item" href="#lockoptions"><div class="vael-api-toc-name"><code>LockOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Options accepted by <code>lockFile</code> and <code>lockFileSync</code>.</div></a>
<a class="vael-api-toc-item" href="#commanderroroptions"><div class="vael-api-toc-name"><code>CommandErrorOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Optional metadata attached to a <code>CommandError</code>.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Type Aliases (5)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#execerrorcode"><div class="vael-api-toc-name"><code>ExecErrorCode</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Stable machine-readable <code>VAEL_EXEC_*</code> error codes exposed on <code>Error.code</code> by <code>vael:exec</code> operations.</div></a>
<a class="vael-api-toc-item" href="#stdiomode"><div class="vael-api-toc-name"><code>StdioMode</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Standard stream wiring mode for subprocess <code>stdin</code>, <code>stdout</code>, and <code>stderr</code>.</div></a>
<a class="vael-api-toc-item" href="#signal"><div class="vael-api-toc-name"><code>Signal</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Explicit subprocess termination or control signal.</div></a>
<a class="vael-api-toc-item" href="#lockmode"><div class="vael-api-toc-name"><code>LockMode</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Advisory file lock sharing mode.</div></a>
<a class="vael-api-toc-item" href="#commandloghandler"><div class="vael-api-toc-name"><code>CommandLogHandler</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Pre-spawn command logging or audit callback.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Constants (1)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#pathfinder-1"><div class="vael-api-toc-name"><code>pathFinder</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Default singleton <code>PathFinder</code> registry consulted automatically when executing a <code>Command</code> whose program matches a registered entry.</div></a>
</div></div>
</div>

## Functions

### cmd

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> cmd(program: <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#commandoptions">CommandOptions</a>): <a class="vael-type-link" href="#command">Command</a>;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> cmd(
  program: <span class="vael-tok-kw">string</span>,
  args: <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[],
  options?: <a class="vael-type-link" href="#commandoptions">CommandOptions</a>,
): <a class="vael-type-link" href="#command">Command</a>;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> cmd(argv: <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[], options?: <a class="vael-type-link" href="#commandoptions">CommandOptions</a>): <a class="vael-type-link" href="#command">Command</a>;</code></pre>

Create a fluent `Command` builder without executing it.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>cmd(program, options?)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>program</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Executable name/path or <code>[program, ...args]</code> array.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#commandoptions">CommandOptions</a></code></td><td>Optional command configuration when <code>argsOrOptions</code> is an argument array.</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#command">Command</a></code> — Configured <code>Command</code> builder.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>cmd(program, args, options?)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>program</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>args</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[]</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#commandoptions">CommandOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#command">Command</a></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 3 — <code>cmd(argv, options?)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>argv</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[]</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#commandoptions">CommandOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#command">Command</a></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>Error</code> — (<code>&quot;VAEL_EXEC_INVALID_ARGUMENT&quot;</code>) if <code>program</code> is empty or contains NUL bytes.</li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { cmd } from "vael:exec";

const command = cmd("env").envClear().env("FOO", "bar");
console.log(command.toArgs());
```

```ts
import { cmd } from "vael:exec";

const out = await cmd("git", ["status", "--short"], { cwd: "." }).output();
console.log(out.success);
```

```ts
import { cmd } from "vael:exec";

const out = cmd(["echo", "hello"], { timeoutMs: 1_000 }).execSync();
console.log(out.text().trim());
```

### exec

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> exec(command: <a class="vael-type-link" href="#command">Command</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#output">Output</a>&gt;;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> exec(argv: <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[], options?: <a class="vael-type-link" href="#commandoptions">CommandOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#output">Output</a>&gt;;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> exec(program: <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#commandoptions">CommandOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#output">Output</a>&gt;;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> exec(
  program: <span class="vael-tok-kw">string</span>,
  args: <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[],
  options?: <a class="vael-type-link" href="#commandoptions">CommandOptions</a>,
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#output">Output</a>&gt;;</code></pre>

Execute a command asynchronously and capture `stdout` and `stderr`
(defaulting `stdin` to `"null"` and `stdout`/`stderr` to `"piped"`).

Available in both `vjs` (`vaeljs`) and native `vjs-lite` (`vaeljs-lite`);
not available on `wasm32`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>exec(command)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>command</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#command">Command</a></code></td><td>Configured <code>Command</code> builder.</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#output">Output</a>&gt;</code> — Promise resolving to captured <code>Output</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>exec(argv, options?)</code></div><p>Execute an <code>[program, ...args]</code> argv array asynchronously and capture <code>stdout</code> and <code>stderr</code>.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>argv</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[]</code></td><td>Non-empty <code>[program, ...args]</code> array (never shell-expanded).</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#commandoptions">CommandOptions</a></code></td><td>Optional working directory, environment, stdio, and limits.</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#output">Output</a>&gt;</code> — Promise resolving to captured <code>Output</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 3 — <code>exec(program, options?)</code></div><p>Execute <code>program</code> asynchronously with optional <code>CommandOptions</code>.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>program</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Executable name or path.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#commandoptions">CommandOptions</a></code></td><td>Optional arguments, working directory, environment, stdio, and limits.</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#output">Output</a>&gt;</code> — Promise resolving to captured <code>Output</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 4 — <code>exec(program, args, options?)</code></div><p>Execute <code>program</code> with <code>args</code> asynchronously and capture <code>stdout</code> and <code>stderr</code>.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>program</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Executable name or path.</td></tr><tr><td><code>args</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[]</code></td><td>Literal argv arguments.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#commandoptions">CommandOptions</a></code></td><td>Optional working directory, environment, stdio, and limits.</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#output">Output</a>&gt;</code> — Promise resolving to captured <code>Output</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>NotFoundOnPathError</code> — if the executable cannot be found.</li><li><code>Error</code> — with <code>code: ExecErrorCode</code> on invalid arguments, timeout, or output overflow.</li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { cmd, exec } from "vael:exec";

const out = await exec(cmd("echo").arg("from-builder"));
console.log(out.validate().text().trim());
```

```ts
import { exec } from "vael:exec";

const out = await exec(["uname", "-s"], { timeoutMs: 2_000 });
console.log(out.text().trim());
```

```ts
import { exec } from "vael:exec";

const out = await exec("git", ["rev-parse", "--abbrev-ref", "HEAD"], { cwd: "." });
console.log(out.text().trim());
```

### execSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> execSync(command: <a class="vael-type-link" href="#command">Command</a>): <a class="vael-type-link" href="#output">Output</a>;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> execSync(argv: <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[], options?: <a class="vael-type-link" href="#commandoptions">CommandOptions</a>): <a class="vael-type-link" href="#output">Output</a>;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> execSync(program: <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#commandoptions">CommandOptions</a>): <a class="vael-type-link" href="#output">Output</a>;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> execSync(
  program: <span class="vael-tok-kw">string</span>,
  args: <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[],
  options?: <a class="vael-type-link" href="#commandoptions">CommandOptions</a>,
): <a class="vael-type-link" href="#output">Output</a>;</code></pre>

Execute a command synchronously and capture `stdout` and `stderr`
(defaulting `stdin` to `"null"` and `stdout`/`stderr` to `"piped"`).

Available in both `vjs` (`vaeljs`) and `vjs-lite` (`vaeljs-lite`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>execSync(command)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>command</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#command">Command</a></code></td><td>Configured <code>Command</code> builder.</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#output">Output</a></code> — Captured <code>Output</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>execSync(argv, options?)</code></div><p>Execute an <code>[program, ...args]</code> argv array synchronously and capture <code>stdout</code> and <code>stderr</code>.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>argv</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[]</code></td><td>Non-empty <code>[program, ...args]</code> array (never shell-expanded).</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#commandoptions">CommandOptions</a></code></td><td>Optional working directory, environment, stdio, and limits.</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#output">Output</a></code> — Captured <code>Output</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 3 — <code>execSync(program, options?)</code></div><p>Execute <code>program</code> synchronously with optional <code>CommandOptions</code>.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>program</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Executable name or path.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#commandoptions">CommandOptions</a></code></td><td>Optional arguments, working directory, environment, stdio, and limits.</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#output">Output</a></code> — Captured <code>Output</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 4 — <code>execSync(program, args, options?)</code></div><p>Execute <code>program</code> with <code>args</code> synchronously and capture <code>stdout</code> and <code>stderr</code>.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>program</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Executable name or path.</td></tr><tr><td><code>args</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[]</code></td><td>Literal argv arguments.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#commandoptions">CommandOptions</a></code></td><td>Optional working directory, environment, stdio, and limits.</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#output">Output</a></code> — Captured <code>Output</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>NotFoundOnPathError</code> — if the executable cannot be found.</li><li><code>Error</code> — with <code>code: ExecErrorCode</code> on invalid arguments, timeout, or output overflow.</li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { cmd, execSync } from "vael:exec";

const out = execSync(cmd("echo").arg("sync"));
console.log(out.text().trim());
```

```ts
import { execSync } from "vael:exec";

const out = execSync(["echo", "argv"]);
console.log(out.validate().text().trim());
```

```ts
import { execSync } from "vael:exec";

const out = execSync("pwd", { cwd: "/tmp" });
console.log(out.text().trim());
```

### run

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> run(command: <a class="vael-type-link" href="#command">Command</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#commandstatus-1">CommandStatus</a>&gt;;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> run(argv: <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[], options?: <a class="vael-type-link" href="#commandoptions">CommandOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#commandstatus-1">CommandStatus</a>&gt;;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> run(program: <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#commandoptions">CommandOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#commandstatus-1">CommandStatus</a>&gt;;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> run(
  program: <span class="vael-tok-kw">string</span>,
  args: <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[],
  options?: <a class="vael-type-link" href="#commandoptions">CommandOptions</a>,
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#commandstatus-1">CommandStatus</a>&gt;;</code></pre>

Execute a command asynchronously with inherited standard streams by default
and return exit status metadata.

Available in both `vjs` (`vaeljs`) and native `vjs-lite` (`vaeljs-lite`);
not available on `wasm32`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>run(command)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>command</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#command">Command</a></code></td><td>Configured <code>Command</code> builder.</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#commandstatus-1">CommandStatus</a>&gt;</code> — Promise resolving to <code>CommandStatus</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>run(argv, options?)</code></div><p>Execute an <code>[program, ...args]</code> argv array asynchronously with inherited standard streams by default.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>argv</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[]</code></td><td>Non-empty <code>[program, ...args]</code> array.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#commandoptions">CommandOptions</a></code></td><td>Optional command configuration.</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#commandstatus-1">CommandStatus</a>&gt;</code> — Promise resolving to <code>CommandStatus</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 3 — <code>run(program, options?)</code></div><p>Execute <code>program</code> asynchronously with inherited standard streams by default.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>program</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Executable name or path.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#commandoptions">CommandOptions</a></code></td><td>Optional command configuration.</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#commandstatus-1">CommandStatus</a>&gt;</code> — Promise resolving to <code>CommandStatus</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 4 — <code>run(program, args, options?)</code></div><p>Execute <code>program</code> with <code>args</code> asynchronously with inherited standard streams by default.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>program</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Executable name or path.</td></tr><tr><td><code>args</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[]</code></td><td>Literal argv arguments.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#commandoptions">CommandOptions</a></code></td><td>Optional command configuration.</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#commandstatus-1">CommandStatus</a>&gt;</code> — Promise resolving to <code>CommandStatus</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on invalid arguments.</li><li><code>NotFoundOnPathError</code> — if the executable cannot be found.</li><li><code>CommandError</code> — (<code>&quot;VAEL_EXEC_NOT_FOUND&quot;</code>, <code>&quot;VAEL_EXEC_PERMISSION_DENIED&quot;</code>, <code>&quot;VAEL_EXEC_TIMEOUT&quot;</code>, <code>&quot;VAEL_EXEC_IO&quot;</code>) on spawn or timeout failure.</li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { cmd, run } from "vael:exec";

const status = await run(cmd("true"));
console.log(status.success, status.code); // true 0
```

```ts
import { run } from "vael:exec";

const status = await run(["echo", "running"], { stdout: "null" });
console.log(status.success);
```

```ts
import { run } from "vael:exec";

const status = await run("ls", ["-la"], { cwd: "/tmp", stdout: "null" });
console.log(status.code);
```

### runSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> runSync(command: <a class="vael-type-link" href="#command">Command</a>): <a class="vael-type-link" href="#commandstatus-1">CommandStatus</a>;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> runSync(argv: <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[], options?: <a class="vael-type-link" href="#commandoptions">CommandOptions</a>): <a class="vael-type-link" href="#commandstatus-1">CommandStatus</a>;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> runSync(program: <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#commandoptions">CommandOptions</a>): <a class="vael-type-link" href="#commandstatus-1">CommandStatus</a>;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> runSync(
  program: <span class="vael-tok-kw">string</span>,
  args: <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[],
  options?: <a class="vael-type-link" href="#commandoptions">CommandOptions</a>,
): <a class="vael-type-link" href="#commandstatus-1">CommandStatus</a>;</code></pre>

Execute a command synchronously with inherited standard streams by default
and return exit status metadata.

Available in both `vjs` (`vaeljs`) and `vjs-lite` (`vaeljs-lite`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>runSync(command)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>command</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#command">Command</a></code></td><td>Configured <code>Command</code> builder.</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#commandstatus-1">CommandStatus</a></code> — <code>CommandStatus</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>runSync(argv, options?)</code></div><p>Execute an <code>[program, ...args]</code> argv array synchronously with inherited standard streams by default.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>argv</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[]</code></td><td>Non-empty <code>[program, ...args]</code> array.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#commandoptions">CommandOptions</a></code></td><td>Optional command configuration.</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#commandstatus-1">CommandStatus</a></code> — <code>CommandStatus</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 3 — <code>runSync(program, options?)</code></div><p>Execute <code>program</code> synchronously with inherited standard streams by default.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>program</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Executable name or path.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#commandoptions">CommandOptions</a></code></td><td>Optional command configuration.</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#commandstatus-1">CommandStatus</a></code> — <code>CommandStatus</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 4 — <code>runSync(program, args, options?)</code></div><p>Execute <code>program</code> with <code>args</code> synchronously with inherited standard streams by default.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>program</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Executable name or path.</td></tr><tr><td><code>args</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[]</code></td><td>Literal argv arguments.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#commandoptions">CommandOptions</a></code></td><td>Optional command configuration.</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#commandstatus-1">CommandStatus</a></code> — <code>CommandStatus</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on invalid arguments.</li><li><code>NotFoundOnPathError</code> — if the executable cannot be found.</li><li><code>CommandError</code> — (<code>&quot;VAEL_EXEC_NOT_FOUND&quot;</code>, <code>&quot;VAEL_EXEC_PERMISSION_DENIED&quot;</code>, <code>&quot;VAEL_EXEC_TIMEOUT&quot;</code>, <code>&quot;VAEL_EXEC_IO&quot;</code>) on spawn or timeout failure.</li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { cmd, runSync } from "vael:exec";

const status = runSync(cmd("true"));
console.log(status.success); // true
```

```ts
import { runSync } from "vael:exec";

const status = runSync(["echo", "hello"], { stdout: "null" });
console.log(status.code); // 0
```

```ts
import { runSync } from "vael:exec";

const status = runSync("ls", ["/tmp"], { stdout: "null" });
console.log(status.success);
```

### spawn

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> spawn(command: <a class="vael-type-link" href="#command">Command</a>): <a class="vael-type-link" href="#childprocess">ChildProcess</a>;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> spawn(argv: <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[], options?: <a class="vael-type-link" href="#commandoptions">CommandOptions</a>): <a class="vael-type-link" href="#childprocess">ChildProcess</a>;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> spawn(program: <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#commandoptions">CommandOptions</a>): <a class="vael-type-link" href="#childprocess">ChildProcess</a>;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> spawn(
  program: <span class="vael-tok-kw">string</span>,
  args: <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[],
  options?: <a class="vael-type-link" href="#commandoptions">CommandOptions</a>,
): <a class="vael-type-link" href="#childprocess">ChildProcess</a>;</code></pre>

Spawn a `Command` as a managed `ChildProcess` handle with piped streams by
default.

Available in both `vjs` (`vaeljs`) and native `vjs-lite` (`vaeljs-lite`);
not available on `wasm32`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>spawn(command)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>command</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#command">Command</a></code></td><td>Configured <code>Command</code> builder.</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#childprocess">ChildProcess</a></code> — Spawned <code>ChildProcess</code> handle.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>spawn(argv, options?)</code></div><p>Spawn an <code>[program, ...args]</code> argv array as a managed <code>ChildProcess</code> handle.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>argv</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[]</code></td><td>Non-empty <code>[program, ...args]</code> array.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#commandoptions">CommandOptions</a></code></td><td>Optional command configuration.</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#childprocess">ChildProcess</a></code> — Spawned <code>ChildProcess</code> handle.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 3 — <code>spawn(program, options?)</code></div><p>Spawn <code>program</code> as a managed <code>ChildProcess</code> handle.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>program</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Executable name or path.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#commandoptions">CommandOptions</a></code></td><td>Optional command configuration.</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#childprocess">ChildProcess</a></code> — Spawned <code>ChildProcess</code> handle.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 4 — <code>spawn(program, args, options?)</code></div><p>Spawn <code>program</code> with <code>args</code> as a managed <code>ChildProcess</code> handle.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>program</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Executable name or path.</td></tr><tr><td><code>args</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[]</code></td><td>Literal argv arguments.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#commandoptions">CommandOptions</a></code></td><td>Optional command configuration.</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#childprocess">ChildProcess</a></code> — Spawned <code>ChildProcess</code> handle.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on invalid arguments.</li><li><code>NotFoundOnPathError</code> — if the executable cannot be found.</li><li><code>CommandError</code> — (<code>&quot;VAEL_EXEC_NOT_FOUND&quot;</code>, <code>&quot;VAEL_EXEC_PERMISSION_DENIED&quot;</code>, <code>&quot;VAEL_EXEC_INVALID_ARGUMENT&quot;</code>, <code>&quot;VAEL_EXEC_IO&quot;</code>) on spawn failure.</li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { cmd, spawn } from "vael:exec";

await using child = spawn(cmd("cat"));
await child.writeStdin("hello\n");
child.closeStdin();
console.log((await child.waitWithOutput()).text().trim());
```

```ts
import { spawn } from "vael:exec";

await using child = spawn(["echo", "streamed"]);
console.log((await child.output()).text().trim());
```

```ts
import { spawn } from "vael:exec";

await using child = spawn("wc", ["-w"]);
await child.writeStdin("one two three");
child.closeStdin();
console.log((await child.waitWithOutput()).text().trim()); // "3"
```

### splitArgs

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.24</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> splitArgs(commandLine: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span>[];</code></pre>

Split a single command-line string into argv tokens with quote-aware,
shell-free parsing (`'...'` / `"..."` quotes and backslash escapes are
honored; `;`, `|`, `&&`, `||`, `$(...)`, and backticks stay literal).

This is the exact splitting applied when `Command` / `cmd` / `exec` /
`execSync` / `run` / `runSync` / `spawn` receive a string program with no
explicit `args` array. Array form and explicit `args` arrays are never
split.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>commandLine</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Command-line string (max 256 KiB, no NUL bytes).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span>[]</code> — Fresh plain array of token strings, starting with the program.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>CommandError</code> — (<code>&quot;VAEL_EXEC_INVALID_ARGUMENT&quot;</code>) on empty or whitespace-only input, unclosed quotes, NUL bytes, or oversized input.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { splitArgs } from "vael:exec";

console.log(splitArgs("git config --list")); // ["git", "config", "--list"]
console.log(splitArgs("echo 'hello world' \"a b\"")); // ["echo", "hello world", "a b"]
console.log(splitArgs("echo a;b $(x)")); // ["echo", "a;b", "$(x)"]
```

### which

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> which(
  name: <span class="vael-tok-kw">string</span>,
  prependPath?: <span class="vael-tok-kw">string</span> | { <span class="vael-tok-kw">readonly</span> prependPath?: <span class="vael-tok-kw">string</span> },
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>&gt;;</code></pre>

Asynchronously find the first executable matching `name` on `PATH`
(optionally prepended by `prependPath`).

Available in both `vjs` (`vaeljs`) and native `vjs-lite` (`vaeljs-lite`);
not available on `wasm32`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Bare executable name or explicit path.</td></tr><tr><td><code>prependPath</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | { <span class="vael-tok-kw">readonly</span> prependPath?: <span class="vael-tok-kw">string</span> }</code></td><td>Optional <code>PATH</code>-formatted prefix searched before <code>PATH</code>.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>&gt;</code> — Promise resolving to the resolved executable path, or <code>null</code> if not found.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>Error</code> — (<code>&quot;VAEL_EXEC_INVALID_ARGUMENT&quot;</code>) if <code>name</code> is empty or contains NUL bytes.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { which } from "vael:exec";

const gitPath = await which("git");
console.log(gitPath);
```

### whichSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> whichSync(
  name: <span class="vael-tok-kw">string</span>,
  prependPath?: <span class="vael-tok-kw">string</span> | { <span class="vael-tok-kw">readonly</span> prependPath?: <span class="vael-tok-kw">string</span> },
): <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;</code></pre>

Synchronously find the first executable matching `name` on `PATH`
(optionally prepended by `prependPath`).

Available in both `vjs` (`vaeljs`) and `vjs-lite` (`vaeljs-lite`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Bare executable name or explicit path.</td></tr><tr><td><code>prependPath</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | { <span class="vael-tok-kw">readonly</span> prependPath?: <span class="vael-tok-kw">string</span> }</code></td><td>Optional <code>PATH</code>-formatted prefix or options object <code>{ prependPath? }</code>.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span></code> — Resolved executable path, or <code>null</code> if not found.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>Error</code> — (<code>&quot;VAEL_EXEC_INVALID_ARGUMENT&quot;</code>) if <code>name</code> is empty or contains NUL bytes.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { whichSync } from "vael:exec";

const shPath = whichSync("sh", { prependPath: "/usr/local/bin" });
console.log(shPath);
```

### whichAll

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> whichAll(
  name: <span class="vael-tok-kw">string</span>,
  prependPath?: <span class="vael-tok-kw">string</span> | { <span class="vael-tok-kw">readonly</span> prependPath?: <span class="vael-tok-kw">string</span> },
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span>[]&gt;;</code></pre>

Asynchronously find all executables matching `name` across `prependPath`
and `PATH` in search order.

Available in both `vjs` (`vaeljs`) and native `vjs-lite` (`vaeljs-lite`);
not available on `wasm32`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Bare executable name or explicit path.</td></tr><tr><td><code>prependPath</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | { <span class="vael-tok-kw">readonly</span> prependPath?: <span class="vael-tok-kw">string</span> }</code></td><td>Optional <code>PATH</code>-formatted prefix or options object <code>{ prependPath? }</code>.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span>[]&gt;</code> — Promise resolving to an array of matching executable paths.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>Error</code> — (<code>&quot;VAEL_EXEC_INVALID_ARGUMENT&quot;</code>) if <code>name</code> is empty or contains NUL bytes.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { whichAll } from "vael:exec";

const bins = await whichAll("python3");
console.log(bins);
```

### whichAllSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> whichAllSync(
  name: <span class="vael-tok-kw">string</span>,
  prependPath?: <span class="vael-tok-kw">string</span> | { <span class="vael-tok-kw">readonly</span> prependPath?: <span class="vael-tok-kw">string</span> },
): <span class="vael-tok-kw">string</span>[];</code></pre>

Synchronously find all executables matching `name` across `prependPath`
and `PATH` in search order.

Available in both `vjs` (`vaeljs`) and `vjs-lite` (`vaeljs-lite`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Bare executable name or explicit path.</td></tr><tr><td><code>prependPath</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | { <span class="vael-tok-kw">readonly</span> prependPath?: <span class="vael-tok-kw">string</span> }</code></td><td>Optional <code>PATH</code>-formatted prefix or options object <code>{ prependPath? }</code>.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span>[]</code> — Array of matching executable paths in search order.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>Error</code> — (<code>&quot;VAEL_EXEC_INVALID_ARGUMENT&quot;</code>) if <code>name</code> is empty or contains NUL bytes.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { whichAllSync } from "vael:exec";

const bins = whichAllSync("sh");
console.log(bins.length);
```

### lockFile

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> lockFile(path: <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#lockoptions">LockOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#filelock">FileLock</a>&gt;;</code></pre>

Asynchronously acquire an OS advisory file lock on `path` (rejecting
symbolic links).

Available in both `vjs` (`vaeljs`) and native `vjs-lite` (`vaeljs-lite`);
not available on `wasm32`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Target lock file path (must not be a symlink or end with <code>.</code>).</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#lockoptions">LockOptions</a></code></td><td>Optional <code>{ mode, create, nonBlocking, timeout }</code> settings.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#filelock">FileLock</a>&gt;</code> — Promise resolving to an active <code>FileLock</code> guard.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>Error</code> — with <code>code</code> <code>&quot;VAEL_EXEC_LOCK_WOULD_BLOCK&quot;</code>, <code>&quot;VAEL_EXEC_LOCK_TIMEOUT&quot;</code>, <code>&quot;VAEL_EXEC_INVALID_ARGUMENT&quot;</code>, or <code>&quot;VAEL_EXEC_IO&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { lockFile } from "vael:exec";

await using lock = await lockFile("./deploy.lock");
console.log(lock.mode, lock.locked); // "exclusive" true
```

```ts
import { lockFile } from "vael:exec";

const lock = await lockFile("./cache.lock", { mode: "shared", timeout: 2_000 });
try {
  console.log(lock.mode);
} finally {
  lock.unlock();
}
```

### lockFileSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> lockFileSync(path: <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#lockoptions">LockOptions</a>): <a class="vael-type-link" href="#filelock">FileLock</a>;</code></pre>

Synchronously acquire an OS advisory file lock on `path` (rejecting
symbolic links).

Available in both `vjs` (`vaeljs`) and `vjs-lite` (`vaeljs-lite`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Target lock file path (must not be a symlink or end with <code>.</code>).</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#lockoptions">LockOptions</a></code></td><td>Optional <code>{ mode, create, nonBlocking, timeout }</code> settings.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#filelock">FileLock</a></code> — Active <code>FileLock</code> guard.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>Error</code> — with <code>code</code> <code>&quot;VAEL_EXEC_LOCK_WOULD_BLOCK&quot;</code>, <code>&quot;VAEL_EXEC_LOCK_TIMEOUT&quot;</code>, <code>&quot;VAEL_EXEC_INVALID_ARGUMENT&quot;</code>, or <code>&quot;VAEL_EXEC_IO&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { lockFileSync } from "vael:exec";

const lock = lockFileSync("./service.lock", { mode: "exclusive", nonBlocking: true });
try {
  // critical section
} finally {
  lock.unlock();
}
```

```ts
import { lockFileSync } from "vael:exec";

using lock = lockFileSync("./reader.lock", { mode: "shared", timeout: 1_000 });
console.log(lock.locked, lock.path);
```

### addLogger

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> addLogger(handler: <a class="vael-type-link" href="#commandloghandler">CommandLogHandler</a>): <a class="vael-type-link" href="#commandlogsubscription">CommandLogSubscription</a>;</code></pre>

Register a global command execution logging / audit handler.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>handler</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#commandloghandler">CommandLogHandler</a></code></td><td>Callback invoked right before any command spawns.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#commandlogsubscription">CommandLogSubscription</a></code> — Disposable <code>CommandLogSubscription</code> guard.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — if <code>handler</code> is not a function.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { addLogger, execSync } from "vael:exec";

using _sub = addLogger((file, args) => console.log(file, args));
execSync("echo", ["hello"]);
```

### clearLoggers

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> clearLoggers(): <span class="vael-tok-kw">void</span>;</code></pre>

Unregister all global command execution log handlers and mark existing
subscriptions inactive.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { addLogger, clearLoggers } from "vael:exec";

const sub = addLogger((file) => console.log(file));
clearLoggers();
console.log(sub.active); // false
```

## Classes

### CommandError

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> CommandError <span class="vael-tok-kw">extends</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> {
  <span class="vael-tok-kw">override</span> name: <span class="vael-tok-str">&quot;CommandError&quot;</span>;
  <span class="vael-tok-kw">readonly</span> code: <a class="vael-type-link" href="#execerrorcode">ExecErrorCode</a> | <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> exitCode?: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> signal?: <a class="vael-type-link" href="#signal">Signal</a> | <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;
  <span class="vael-tok-kw">readonly</span> timedOut: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">readonly</span> output?: <a class="vael-type-link" href="#output">Output</a>;
  <span class="vael-tok-kw">readonly</span> fileName?: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">constructor</span>(code: <a class="vael-type-link" href="#execerrorcode">ExecErrorCode</a> | <span class="vael-tok-kw">string</span>, message: <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#commanderroroptions">CommandErrorOptions</a>);
}</code></pre>

Error thrown by `Output.validate()` or `vael:exec` operations when a
subprocess exits with a non-zero status code, signal termination, timeout,
or execution error.

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code><span class="vael-tok-kw">constructor</span>(code: <a class="vael-type-link" href="#execerrorcode">ExecErrorCode</a> | <span class="vael-tok-kw">string</span>, message: <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#commanderroroptions">CommandErrorOptions</a>);</code></pre>

Construct a `CommandError`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>code</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#execerrorcode">ExecErrorCode</a> | <span class="vael-tok-kw">string</span></code></td><td>Machine-readable <code>ExecErrorCode</code> or custom code string.</td></tr><tr><td><code>message</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Human-readable error message.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#commanderroroptions">CommandErrorOptions</a></code></td><td>Optional failure metadata.</td></tr></tbody></table></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { CommandError } from "vael:exec";

const err = new CommandError("VAEL_EXEC_NON_ZERO", "command exited 2", {
  exitCode: 2,
  fileName: "grep",
});
console.log(err.code, err.exitCode); // "VAEL_EXEC_NON_ZERO" 2
```

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>name</code> </td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;CommandError&quot;</span></code></td><td>Error name (<code>&quot;CommandError&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>code</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#execerrorcode">ExecErrorCode</a> | <span class="vael-tok-kw">string</span></code></td><td>Machine-readable error code.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>exitCode</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Exit status code from the failed subprocess, when available.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>signal</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#signal">Signal</a> | <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span></code></td><td>Termination signal name, or <code>null</code> if not killed by a signal.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>timedOut</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><code>true</code> when the failure resulted from exceeding <code>timeout</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>output</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#output">Output</a></code></td><td>Captured <code>Output</code> object from the failed subprocess, when available.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>fileName</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Target executable or path associated with the error, when available.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

### NotFoundOnPathError

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> NotFoundOnPathError <span class="vael-tok-kw">extends</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> {
  <span class="vael-tok-kw">override</span> name: <span class="vael-tok-str">&quot;NotFoundOnPathError&quot;</span>;
  <span class="vael-tok-kw">readonly</span> code: <span class="vael-tok-str">&quot;VAEL_EXEC_NOT_FOUND&quot;</span>;
  <span class="vael-tok-kw">readonly</span> fileName: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">constructor</span>(fileName: <span class="vael-tok-kw">string</span>, message?: <span class="vael-tok-kw">string</span>);
}</code></pre>

Error thrown when a target executable cannot be found on `PATH` or at an
explicit path (`code: "VAEL_EXEC_NOT_FOUND"`).

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code><span class="vael-tok-kw">constructor</span>(fileName: <span class="vael-tok-kw">string</span>, message?: <span class="vael-tok-kw">string</span>);</code></pre>

Construct a `NotFoundOnPathError`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>fileName</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Program name or path that was not found.</td></tr><tr><td><code>message</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Optional custom human-readable error message.</td></tr></tbody></table></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { NotFoundOnPathError } from "vael:exec";

const err = new NotFoundOnPathError("my-missing-tool");
console.log(err.code, err.fileName); // "VAEL_EXEC_NOT_FOUND" "my-missing-tool"
```

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>name</code> </td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;NotFoundOnPathError&quot;</span></code></td><td>Error name (<code>&quot;NotFoundOnPathError&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>code</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;VAEL_EXEC_NOT_FOUND&quot;</span></code></td><td>Stable error code (<code>&quot;VAEL_EXEC_NOT_FOUND&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>fileName</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Program name or path that failed lookup.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

### Output

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> Output <span class="vael-tok-kw">implements</span> <a class="vael-type-link" href="#commandstatus-1">CommandStatus</a> {
  <span class="vael-tok-kw">readonly</span> code: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> signal: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;
  <span class="vael-tok-kw">readonly</span> success: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">readonly</span> timedOut: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">readonly</span> truncated: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">readonly</span> stdout: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>;
  <span class="vael-tok-kw">readonly</span> stderr: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>;
  text(): <span class="vael-tok-kw">string</span>;
  lines(): <span class="vael-tok-kw">string</span>[];
  json&lt;T = <span class="vael-tok-kw">unknown</span>&gt;(): T;
  errorText(): <span class="vael-tok-kw">string</span>;
  errorLines(): <span class="vael-tok-kw">string</span>[];
  errorJson&lt;T = <span class="vael-tok-kw">unknown</span>&gt;(): T;
  validate(predicate?: (code: <span class="vael-tok-kw">number</span>) =&gt; <span class="vael-tok-kw">boolean</span>, failOnStderr?: <span class="vael-tok-kw">boolean</span>): <span class="vael-tok-kw">this</span>;
}</code></pre>

Captured output and termination metadata returned by `exec`, `execSync`,
and `ChildProcess.waitWithOutput`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>code</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Exit status code (<code>128 + signo</code> if terminated by signal on Unix, <code>-1</code> if unavailable).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>signal</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span></code></td><td>Termination signal name (such as <code>&quot;SIGTERM&quot;</code> or <code>&quot;SIGKILL&quot;</code>), or <code>null</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>success</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><code>true</code> when the subprocess exited with code <code>0</code> and did not time out.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>timedOut</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><code>true</code> when execution exceeded <code>timeout</code> and the subprocess was terminated.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>truncated</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><code>true</code> when captured output was truncated at a byte boundary.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>stdout</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></td><td>Captured standard output bytes.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>stderr</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></td><td>Captured standard error bytes.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### Output.text

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>text(): <span class="vael-tok-kw">string</span>;</code></pre>

Decode `stdout` as UTF-8 (replacing invalid sequences with `U+FFFD`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Decoded standard output string.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { execSync } from "vael:exec";

const out = execSync("echo", ["hello"]);
console.log(out.text().trim()); // "hello"
```

#### Output.lines

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>lines(): <span class="vael-tok-kw">string</span>[];</code></pre>

Split decoded `stdout` into lines, stripping `\n` and `\r\n` line endings.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span>[]</code> — Array of standard output lines.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { execSync } from "vael:exec";

const out = execSync("printf", ["a\\nb\\n"]);
console.log(out.lines()); // ["a", "b"]
```

#### Output.json

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>json&lt;T = <span class="vael-tok-kw">unknown</span>&gt;(): T;</code></pre>

Decode `stdout` as UTF-8 and parse it as JSON.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">T</code> — Parsed JSON value.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — if any arguments are supplied.</li><li><code>SyntaxError</code> — if decoded <code>stdout</code> is not valid JSON.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { execSync } from "vael:exec";

const out = execSync("printf", ['{"ok":true}']);
console.log(out.json<{ ok: boolean }>().ok); // true
```

#### Output.errorText

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>errorText(): <span class="vael-tok-kw">string</span>;</code></pre>

Decode `stderr` as UTF-8 (replacing invalid sequences with `U+FFFD`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Decoded standard error string.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { execSync } from "vael:exec";

const out = execSync("sh", ["-c", "echo warn >&2"]);
console.log(out.errorText().trim()); // "warn"
```

#### Output.errorLines

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>errorLines(): <span class="vael-tok-kw">string</span>[];</code></pre>

Split decoded `stderr` into lines, stripping `\n` and `\r\n` line endings.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span>[]</code> — Array of standard error lines.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { execSync } from "vael:exec";

const out = execSync("sh", ["-c", "printf 'e1\\ne2\\n' >&2"]);
console.log(out.errorLines()); // ["e1", "e2"]
```

#### Output.errorJson

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>errorJson&lt;T = <span class="vael-tok-kw">unknown</span>&gt;(): T;</code></pre>

Decode `stderr` as UTF-8 and parse it as JSON.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">T</code> — Parsed JSON value.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — if any arguments are supplied.</li><li><code>SyntaxError</code> — if decoded <code>stderr</code> is not valid JSON.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { execSync } from "vael:exec";

const out = execSync("sh", ["-c", 'printf \'{"err":"bad"}\' >&2']);
console.log(out.errorJson<{ err: string }>().err); // "bad"
```

#### Output.validate

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>validate(predicate?: (code: <span class="vael-tok-kw">number</span>) =&gt; <span class="vael-tok-kw">boolean</span>, failOnStderr?: <span class="vael-tok-kw">boolean</span>): <span class="vael-tok-kw">this</span>;</code></pre>

Assert that the subprocess succeeded (`this.success === true`, or
`predicate(this.code)` returns `true`), returning `this` on success or
throwing `CommandError` on failure.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>predicate</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">(code: <span class="vael-tok-kw">number</span>) =&gt; <span class="vael-tok-kw">boolean</span></code></td><td>Optional exit-code predicate <code>(code: number) =&gt; boolean</code>.</td></tr><tr><td><code>failOnStderr</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>If <code>true</code>, throw <code>CommandError</code> (<code>&quot;VAEL_EXEC_STDERR&quot;</code>) when <code>stderr</code> is non-empty.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code> — <code>this</code> when validation passes.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>CommandError</code> — when validation fails.</li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { execSync } from "vael:exec";

const text = execSync(["echo", "ok"]).validate().text();
console.log(text);
```

```ts
import { execSync } from "vael:exec";

const out = execSync("grep", ["-q", "needle", "README.md"])
  .validate((code) => code === 0 || code === 1, true);
console.log(out.code);
```

### Command

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> Command {
  <span class="vael-tok-kw">constructor</span>(program: <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#commandoptions">CommandOptions</a>);
  <span class="vael-tok-kw">constructor</span>(program: <span class="vael-tok-kw">string</span>, args: <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[], options?: <a class="vael-type-link" href="#commandoptions">CommandOptions</a>);
  <span class="vael-tok-kw">constructor</span>(argv: <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[], options?: <a class="vael-type-link" href="#commandoptions">CommandOptions</a>);
  arg(value: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">this</span>;
  args(values: <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[]): <span class="vael-tok-kw">this</span>;
  cwd(path: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">this</span>;
  env(key: <span class="vael-tok-kw">string</span>, value: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">this</span>;
  envs(vars: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">undefined</span>&gt;): <span class="vael-tok-kw">this</span>;
  envRemove(key: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">this</span>;
  envClear(): <span class="vael-tok-kw">this</span>;
  stdin(mode: <a class="vael-type-link" href="#stdiomode">StdioMode</a> | <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>): <span class="vael-tok-kw">this</span>;
  stdout(mode: <a class="vael-type-link" href="#stdiomode">StdioMode</a>): <span class="vael-tok-kw">this</span>;
  stderr(mode: <a class="vael-type-link" href="#stdiomode">StdioMode</a>): <span class="vael-tok-kw">this</span>;
  timeout(ms: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">this</span>;
  killSignal(signal: <a class="vael-type-link" href="#signal">Signal</a>): <span class="vael-tok-kw">this</span>;
  killGrace(ms: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">this</span>;
  maxOutputBytes(bytes: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">this</span>;
  toArgs(): <span class="vael-tok-kw">string</span>[];
  output(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#output">Output</a>&gt;;
  exec(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#output">Output</a>&gt;;
  outputSync(): <a class="vael-type-link" href="#output">Output</a>;
  execSync(): <a class="vael-type-link" href="#output">Output</a>;
  status(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#commandstatus-1">CommandStatus</a>&gt;;
  run(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#commandstatus-1">CommandStatus</a>&gt;;
  statusSync(): <a class="vael-type-link" href="#commandstatus-1">CommandStatus</a>;
  runSync(): <a class="vael-type-link" href="#commandstatus-1">CommandStatus</a>;
  text(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span>&gt;;
  lines(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span>[]&gt;;
  json&lt;T = <span class="vael-tok-kw">unknown</span>&gt;(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;T&gt;;
  log(handler: <a class="vael-type-link" href="#commandloghandler">CommandLogHandler</a> | <span class="vael-tok-kw">null</span>): <span class="vael-tok-kw">this</span>;
  addLogger(handler: <a class="vael-type-link" href="#commandloghandler">CommandLogHandler</a>): <a class="vael-type-link" href="#commandlogsubscription">CommandLogSubscription</a>;
  clearLoggers(): <span class="vael-tok-kw">this</span>;
  spawn(): <a class="vael-type-link" href="#childprocess">ChildProcess</a>;
}</code></pre>

Argv-only fluent command specification builder.

Never invokes a shell; every argument, path, and environment entry is
validated against NUL bytes and invalid structure before spawning.

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code><span class="vael-tok-kw">constructor</span>(program: <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#commandoptions">CommandOptions</a>);
<span class="vael-tok-kw">constructor</span>(program: <span class="vael-tok-kw">string</span>, args: <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[], options?: <a class="vael-type-link" href="#commandoptions">CommandOptions</a>);
<span class="vael-tok-kw">constructor</span>(argv: <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[], options?: <a class="vael-type-link" href="#commandoptions">CommandOptions</a>);</code></pre>

Construct a `Command` specification for `program`, `(program, args, options?)`, or `(argv, options?)`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>new Command(program, options?)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>program</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Executable name/path or non-empty <code>[program, ...args]</code> array. A string program with no explicit <code>args</code> array is split quote-aware (zero shell evaluation) into <code>[program, ...args]</code>; an argv array or explicit <code>args</code> array is kept as literal argv.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#commandoptions">CommandOptions</a></code></td><td>Optional command configuration when <code>argsOrOptions</code> is an argument array.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>new Command(program, args, options?)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>program</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>args</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[]</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#commandoptions">CommandOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 3 — <code>new Command(argv, options?)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>argv</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[]</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#commandoptions">CommandOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>Error</code> — (<code>&quot;VAEL_EXEC_INVALID_ARGUMENT&quot;</code>) when <code>program</code> is empty or contains NUL bytes.</li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { Command } from "vael:exec";

const c = new Command("echo", { args: ["hello"] });
console.log(c.execSync().text().trim());
```

```ts
import { Command } from "vael:exec";

const c = new Command("git", ["status", "--short"], { cwd: "." });
console.log(c.toArgs());
```

```ts
import { Command } from "vael:exec";

const c = new Command(["uname", "-a"], { timeoutMs: 2_000 });
console.log(c.execSync().success);
```

<div class="vael-api-sublabel">Methods</div>

#### Command.arg

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>arg(value: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">this</span>;</code></pre>

Append a single literal argument (never shell-expanded).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Literal argument string (must not contain NUL bytes).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code> — <code>this</code> for fluent chaining.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>Error</code> — (<code>&quot;VAEL_EXEC_INVALID_ARGUMENT&quot;</code>) if <code>value</code> contains a NUL byte.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { cmd } from "vael:exec";

const out = await cmd("echo").arg("hello world").text();
console.log(out.trim());
```

#### Command.args

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>args(values: <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[]): <span class="vael-tok-kw">this</span>;</code></pre>

Append multiple literal arguments in order (never shell-expanded).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>values</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[]</code></td><td>Array of literal argument strings.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code> — <code>this</code> for fluent chaining.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>Error</code> — (<code>&quot;VAEL_EXEC_INVALID_ARGUMENT&quot;</code>) if any argument contains a NUL byte.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { cmd } from "vael:exec";

const out = cmd("printf").args(["%s-%s", "a", "b"]).execSync();
console.log(out.text()); // "a-b"
```

#### Command.cwd

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>cwd(path: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">this</span>;</code></pre>

Set the subprocess working directory.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Non-empty NUL-free directory path.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code> — <code>this</code> for fluent chaining.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>Error</code> — (<code>&quot;VAEL_EXEC_INVALID_ARGUMENT&quot;</code>) if <code>path</code> is empty or contains NUL bytes.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { cmd } from "vael:exec";

const dir = (await cmd("pwd").cwd("/tmp").text()).trim();
console.log(dir);
```

#### Command.env

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>env(key: <span class="vael-tok-kw">string</span>, value: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">this</span>;</code></pre>

Set or override a single environment variable on the subprocess.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>key</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Non-empty environment variable name (no <code>'='</code> or NUL).</td></tr><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Environment variable value (no NUL).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code> — <code>this</code> for fluent chaining.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>Error</code> — (<code>&quot;VAEL_EXEC_INVALID_ARGUMENT&quot;</code>) on invalid key or NUL-containing value.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { cmd } from "vael:exec";

const out = cmd("env").envClear().env("APP_ENV", "prod").execSync();
console.log(out.text().trim()); // "APP_ENV=prod"
```

#### Command.envs

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>envs(vars: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">undefined</span>&gt;): <span class="vael-tok-kw">this</span>;</code></pre>

Set multiple environment variables on the subprocess.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>vars</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">undefined</span>&gt;</code></td><td>Plain object map (<code>undefined</code> values are skipped).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code> — <code>this</code> for fluent chaining.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>Error</code> — (<code>&quot;VAEL_EXEC_INVALID_ARGUMENT&quot;</code>) on invalid keys or NUL-containing values.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { cmd } from "vael:exec";

const out = cmd("env").envClear().envs({ A: "1", B: "2" }).execSync();
console.log(out.lines());
```

#### Command.envRemove

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>envRemove(key: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">this</span>;</code></pre>

Remove an inherited or previously configured environment variable.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>key</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Non-empty environment variable name (no <code>'='</code> or NUL).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code> — <code>this</code> for fluent chaining.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>Error</code> — (<code>&quot;VAEL_EXEC_INVALID_ARGUMENT&quot;</code>) on invalid key.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { cmd } from "vael:exec";

const out = await cmd("env").envRemove("SECRET_TOKEN").output();
console.log(out.success);
```

#### Command.envClear

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>envClear(): <span class="vael-tok-kw">this</span>;</code></pre>

Clear all inherited and previously configured environment variables.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code> — <code>this</code> for fluent chaining.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { cmd } from "vael:exec";

const out = cmd("env").envClear().env("ONLY", "1").execSync();
console.log(out.lines()); // ["ONLY=1"]
```

#### Command.stdin

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>stdin(mode: <a class="vael-type-link" href="#stdiomode">StdioMode</a> | <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>): <span class="vael-tok-kw">this</span>;</code></pre>

Configure standard input wiring (`"inherit"`, `"piped"`, `"null"`, or
fixed bytes written before closing EOF).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>mode</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#stdiomode">StdioMode</a> | <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></td><td>Standard input mode or byte payload.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code> — <code>this</code> for fluent chaining.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on wrong arity or invalid <code>mode</code> type.</li><li><code>CommandError</code> — (<code>&quot;VAEL_EXEC_INVALID_ARGUMENT&quot;</code>) if <code>mode</code> string is unrecognized or <code>Uint8Array</code> is detached.</li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { cmd } from "vael:exec";

const out = await cmd("cat").stdin("hello stdin\n").text();
console.log(out.trim()); // "hello stdin"
```

```ts
import { cmd } from "vael:exec";

await using child = cmd("cat").stdin("piped").stdout("piped").spawn();
await child.writeStdin(new Uint8Array([104, 105]));
child.closeStdin();
console.log((await child.waitWithOutput()).text()); // "hi"
```

#### Command.stdout

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>stdout(mode: <a class="vael-type-link" href="#stdiomode">StdioMode</a>): <span class="vael-tok-kw">this</span>;</code></pre>

Configure standard output wiring (`"inherit"`, `"piped"`, or `"null"`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>mode</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#stdiomode">StdioMode</a></code></td><td>Standard output wiring mode.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code> — <code>this</code> for fluent chaining.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on wrong arity or non-string <code>mode</code>.</li><li><code>CommandError</code> — (<code>&quot;VAEL_EXEC_INVALID_ARGUMENT&quot;</code>) if <code>mode</code> is not <code>&quot;inherit&quot;</code>, <code>&quot;piped&quot;</code>, or <code>&quot;null&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { cmd } from "vael:exec";

const status = await cmd("echo", ["quiet"]).stdout("null").status();
console.log(status.success); // true
```

#### Command.stderr

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>stderr(mode: <a class="vael-type-link" href="#stdiomode">StdioMode</a>): <span class="vael-tok-kw">this</span>;</code></pre>

Configure standard error wiring (`"inherit"`, `"piped"`, or `"null"`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>mode</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#stdiomode">StdioMode</a></code></td><td>Standard error wiring mode.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code> — <code>this</code> for fluent chaining.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on wrong arity or non-string <code>mode</code>.</li><li><code>CommandError</code> — (<code>&quot;VAEL_EXEC_INVALID_ARGUMENT&quot;</code>) if <code>mode</code> is not <code>&quot;inherit&quot;</code>, <code>&quot;piped&quot;</code>, or <code>&quot;null&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { cmd } from "vael:exec";

const out = cmd("ls", ["/nonexistent"]).stderr("piped").execSync();
console.log(out.code !== 0, out.errorText().length > 0);
```

#### Command.timeout

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>timeout(ms: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">this</span>;</code></pre>

Set a finite positive execution timeout in milliseconds.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>ms</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Timeout duration in milliseconds (<code>&gt; 0</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code> — <code>this</code> for fluent chaining.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>Error</code> — (<code>&quot;VAEL_EXEC_INVALID_ARGUMENT&quot;</code>) if <code>ms &lt;= 0</code> or non-finite.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { cmd } from "vael:exec";

const out = await cmd("echo", ["fast"]).timeout(5_000).output();
console.log(out.timedOut); // false
```

#### Command.killSignal

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>killSignal(signal: <a class="vael-type-link" href="#signal">Signal</a>): <span class="vael-tok-kw">this</span>;</code></pre>

Set the initial signal sent when `timeout` expires (default `"SIGTERM"`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>signal</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#signal">Signal</a></code></td><td>Signal name.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code> — <code>this</code> for fluent chaining.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on wrong arity or non-string <code>signal</code>.</li><li><code>CommandError</code> — (<code>&quot;VAEL_EXEC_UNSUPPORTED_SIGNAL&quot;</code>, <code>&quot;VAEL_EXEC_INVALID_ARGUMENT&quot;</code>) if <code>signal</code> is unsupported.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { cmd } from "vael:exec";

const c = cmd("sleep", ["10"]).timeout(200).killSignal("SIGINT");
console.log(c.toArgs());
```

#### Command.killGrace

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>killGrace(ms: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">this</span>;</code></pre>

Set the grace period in milliseconds after `killSignal` before escalating
to `"SIGKILL"` (default `2_000`; `0` escalates immediately).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>ms</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Grace duration in milliseconds (<code>&gt;= 0</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code> — <code>this</code> for fluent chaining.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on wrong arity or non-number <code>ms</code>.</li><li><code>CommandError</code> — (<code>&quot;VAEL_EXEC_INVALID_ARGUMENT&quot;</code>) if <code>ms &lt; 0</code> or non-finite.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { cmd } from "vael:exec";

const c = cmd("sleep", ["10"]).timeout(200).killGrace(500);
console.log(c.toArgs());
```

#### Command.maxOutputBytes

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>maxOutputBytes(bytes: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">this</span>;</code></pre>

Set the maximum captured byte limit per output stream (default 16 MiB,
hard cap 64 MiB).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>bytes</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Maximum bytes per stream (<code>0..=67_108_864</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code> — <code>this</code> for fluent chaining.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>Error</code> — (<code>&quot;VAEL_EXEC_INVALID_ARGUMENT&quot;</code>) if <code>bytes</code> exceeds 64 MiB.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { cmd } from "vael:exec";

const out = await cmd("echo", ["bounded"]).maxOutputBytes(1024 * 1024).output();
console.log(out.truncated); // false
```

#### Command.toArgs

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>toArgs(): <span class="vael-tok-kw">string</span>[];</code></pre>

Return the full `[program, ...args]` argv vector configured on this
command.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span>[]</code> — Copy of the <code>[program, ...args]</code> argument array.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { cmd } from "vael:exec";

console.log(cmd("git").args(["log", "-n", "1"]).toArgs());
```

#### Command.output

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>output(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#output">Output</a>&gt;;</code></pre>

Execute this command asynchronously, capturing `stdout` and `stderr`.

Available in both `vjs` (`vaeljs`) and `vjs-lite` (`vaeljs-lite`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#output">Output</a>&gt;</code> — Promise resolving to captured <code>Output</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>NotFoundOnPathError</code> — if the executable cannot be found.</li><li><code>Error</code> — with <code>code: ExecErrorCode</code> on spawn, timeout, or output-limit failure.</li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { cmd } from "vael:exec";

const out = await cmd("echo", ["hello"]).output();
console.log(out.success, out.code, out.text().trim());
```

```ts
import { cmd } from "vael:exec";

const out = await cmd("cat").stdin("input").timeout(2_000).output();
console.log(out.validate().text());
```

#### Command.exec

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>exec(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#output">Output</a>&gt;;</code></pre>

Alias for `output()`.

Available in both `vjs` (`vaeljs`) and `vjs-lite` (`vaeljs-lite`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#output">Output</a>&gt;</code> — Promise resolving to captured <code>Output</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>NotFoundOnPathError</code> — if the executable cannot be found.</li><li><code>CommandError</code> — (<code>&quot;VAEL_EXEC_NOT_FOUND&quot;</code>, <code>&quot;VAEL_EXEC_PERMISSION_DENIED&quot;</code>, <code>&quot;VAEL_EXEC_OUTPUT_TOO_LARGE&quot;</code>, <code>&quot;VAEL_EXEC_IO&quot;</code>) on spawn or output-limit failure. Timeout is reported as <code>timedOut: true</code> and does not throw.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { cmd } from "vael:exec";

const out = await cmd("uname", ["-s"]).exec();
console.log(out.text().trim());
```

#### Command.outputSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>outputSync(): <a class="vael-type-link" href="#output">Output</a>;</code></pre>

Execute this command synchronously, capturing `stdout` and `stderr`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#output">Output</a></code> — Captured <code>Output</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>NotFoundOnPathError</code> — if the executable cannot be found.</li><li><code>Error</code> — with <code>code: ExecErrorCode</code> on spawn, timeout, or output-limit failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { cmd } from "vael:exec";

const out = cmd("echo", ["sync"]).outputSync();
console.log(out.validate().text().trim());
```

#### Command.execSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>execSync(): <a class="vael-type-link" href="#output">Output</a>;</code></pre>

Alias for `outputSync()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#output">Output</a></code> — Captured <code>Output</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>NotFoundOnPathError</code> — if the executable cannot be found.</li><li><code>CommandError</code> — (<code>&quot;VAEL_EXEC_NOT_FOUND&quot;</code>, <code>&quot;VAEL_EXEC_PERMISSION_DENIED&quot;</code>, <code>&quot;VAEL_EXEC_OUTPUT_TOO_LARGE&quot;</code>, <code>&quot;VAEL_EXEC_IO&quot;</code>) on spawn or output-limit failure. Timeout is reported as <code>timedOut: true</code> and does not throw.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { cmd } from "vael:exec";

const out = cmd("pwd").cwd("/tmp").execSync();
console.log(out.text().trim());
```

#### Command.status

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>status(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#commandstatus-1">CommandStatus</a>&gt;;</code></pre>

Execute this command asynchronously with inherited standard streams by default.

Available in both `vjs` (`vaeljs`) and `vjs-lite` (`vaeljs-lite`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#commandstatus-1">CommandStatus</a>&gt;</code> — Promise resolving to <code>CommandStatus</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>NotFoundOnPathError</code> — if the executable cannot be found.</li><li><code>Error</code> — with <code>code: ExecErrorCode</code> on spawn or timeout failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { cmd } from "vael:exec";

const st = await cmd("true").status();
console.log(st.success, st.code); // true 0
```

#### Command.run

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>run(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#commandstatus-1">CommandStatus</a>&gt;;</code></pre>

Alias for `status()`.

Available in both `vjs` (`vaeljs`) and `vjs-lite` (`vaeljs-lite`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#commandstatus-1">CommandStatus</a>&gt;</code> — Promise resolving to <code>CommandStatus</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>NotFoundOnPathError</code> — if the executable cannot be found.</li><li><code>CommandError</code> — (<code>&quot;VAEL_EXEC_NOT_FOUND&quot;</code>, <code>&quot;VAEL_EXEC_PERMISSION_DENIED&quot;</code>, <code>&quot;VAEL_EXEC_IO&quot;</code>) on spawn failure. Timeout is reported as <code>timedOut: true</code> and does not throw.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { cmd } from "vael:exec";

const st = await cmd("echo", ["running"]).run();
console.log(st.success);
```

#### Command.statusSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>statusSync(): <a class="vael-type-link" href="#commandstatus-1">CommandStatus</a>;</code></pre>

Execute this command synchronously with inherited standard streams by default.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#commandstatus-1">CommandStatus</a></code> — <code>CommandStatus</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>NotFoundOnPathError</code> — if the executable cannot be found.</li><li><code>Error</code> — with <code>code: ExecErrorCode</code> on spawn or timeout failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { cmd } from "vael:exec";

const st = cmd("true").statusSync();
console.log(st.success, st.code); // true 0
```

#### Command.runSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>runSync(): <a class="vael-type-link" href="#commandstatus-1">CommandStatus</a>;</code></pre>

Alias for `statusSync()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#commandstatus-1">CommandStatus</a></code> — <code>CommandStatus</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>NotFoundOnPathError</code> — if the executable cannot be found.</li><li><code>CommandError</code> — (<code>&quot;VAEL_EXEC_NOT_FOUND&quot;</code>, <code>&quot;VAEL_EXEC_PERMISSION_DENIED&quot;</code>, <code>&quot;VAEL_EXEC_IO&quot;</code>) on spawn failure. Timeout is reported as <code>timedOut: true</code> and does not throw.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { cmd } from "vael:exec";

const st = cmd("echo", ["ok"]).runSync();
console.log(st.success);
```

#### Command.text

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>text(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span>&gt;;</code></pre>

Execute asynchronously, validate zero exit status, and decode `stdout` as UTF-8 text.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span>&gt;</code> — Promise resolving to decoded <code>stdout</code> text.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>NotFoundOnPathError</code> — if the executable cannot be found.</li><li><code>CommandError</code> — (<code>&quot;VAEL_EXEC_NON_ZERO&quot;</code>, <code>&quot;VAEL_EXEC_TIMEOUT&quot;</code>, <code>&quot;VAEL_EXEC_NOT_FOUND&quot;</code>, <code>&quot;VAEL_EXEC_PERMISSION_DENIED&quot;</code>, <code>&quot;VAEL_EXEC_OUTPUT_TOO_LARGE&quot;</code>, <code>&quot;VAEL_EXEC_IO&quot;</code>) on execution failure or non-zero exit status.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { cmd } from "vael:exec";

const version = await cmd("uname", ["-r"]).text();
console.log(version.trim());
```

#### Command.lines

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>lines(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span>[]&gt;;</code></pre>

Execute asynchronously, validate zero exit status, and split `stdout` into lines.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span>[]&gt;</code> — Promise resolving to <code>stdout</code> lines.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>NotFoundOnPathError</code> — if the executable cannot be found.</li><li><code>CommandError</code> — (<code>&quot;VAEL_EXEC_NON_ZERO&quot;</code>, <code>&quot;VAEL_EXEC_TIMEOUT&quot;</code>, <code>&quot;VAEL_EXEC_NOT_FOUND&quot;</code>, <code>&quot;VAEL_EXEC_PERMISSION_DENIED&quot;</code>, <code>&quot;VAEL_EXEC_OUTPUT_TOO_LARGE&quot;</code>, <code>&quot;VAEL_EXEC_IO&quot;</code>) on execution failure or non-zero exit status.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { cmd } from "vael:exec";

const lines = await cmd("printf", ["one\\ntwo\\n"]).lines();
console.log(lines); // ["one", "two"]
```

#### Command.json

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>json&lt;T = <span class="vael-tok-kw">unknown</span>&gt;(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;T&gt;;</code></pre>

Execute asynchronously, validate zero exit status, and parse `stdout` as JSON.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;T&gt;</code> — Promise resolving to parsed JSON value.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>NotFoundOnPathError</code> — if the executable cannot be found.</li><li><code>CommandError</code> — (<code>&quot;VAEL_EXEC_NON_ZERO&quot;</code>, <code>&quot;VAEL_EXEC_TIMEOUT&quot;</code>, <code>&quot;VAEL_EXEC_NOT_FOUND&quot;</code>, <code>&quot;VAEL_EXEC_PERMISSION_DENIED&quot;</code>, <code>&quot;VAEL_EXEC_OUTPUT_TOO_LARGE&quot;</code>, <code>&quot;VAEL_EXEC_IO&quot;</code>) on execution failure or non-zero exit status.</li><li><code>SyntaxError</code> — if <code>stdout</code> is not valid JSON.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { cmd } from "vael:exec";

const data = await cmd("printf", ['{"count":3}']).json<{ count: number }>();
console.log(data.count); // 3
```

#### Command.log

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>log(handler: <a class="vael-type-link" href="#commandloghandler">CommandLogHandler</a> | <span class="vael-tok-kw">null</span>): <span class="vael-tok-kw">this</span>;</code></pre>

Set or clear (`null`) the single per-instance `log` hook on this command.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>handler</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#commandloghandler">CommandLogHandler</a> | <span class="vael-tok-kw">null</span></code></td><td>Pre-spawn hook or <code>null</code> to clear.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code> — <code>this</code> for fluent chaining.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — if <code>handler</code> is neither a function nor <code>null</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { cmd } from "vael:exec";

const out = cmd("echo", ["logged"])
  .log((file, args, ev) => console.log(ev.mode, file, args))
  .execSync();
console.log(out.success);
```

#### Command.addLogger

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>addLogger(handler: <a class="vael-type-link" href="#commandloghandler">CommandLogHandler</a>): <a class="vael-type-link" href="#commandlogsubscription">CommandLogSubscription</a>;</code></pre>

Attach a disposable per-instance log/audit handler to this command.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>handler</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#commandloghandler">CommandLogHandler</a></code></td><td>Pre-spawn log/audit callback.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#commandlogsubscription">CommandLogSubscription</a></code> — Frozen <code>CommandLogSubscription</code> handle.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — if <code>handler</code> is not a function.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { cmd } from "vael:exec";

const command = cmd("echo", ["hi"]);
using _sub = command.addLogger((file, args) => console.log(file, args));
command.execSync();
```

#### Command.clearLoggers

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>clearLoggers(): <span class="vael-tok-kw">this</span>;</code></pre>

Clear the per-instance `log` hook and all `addLogger` subscriptions on
this command, marking existing subscriptions inactive.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code> — <code>this</code> for fluent chaining.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { cmd } from "vael:exec";

const command = cmd("echo", ["quiet"]).log((f) => console.log(f));
command.clearLoggers().execSync();
```

#### Command.spawn

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>spawn(): <a class="vael-type-link" href="#childprocess">ChildProcess</a>;</code></pre>

Spawn this command as a managed `ChildProcess` handle with piped streams.

Available in both `vjs` (`vaeljs`) and `vjs-lite` (`vaeljs-lite`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#childprocess">ChildProcess</a></code> — Spawned <code>ChildProcess</code> handle.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>NotFoundOnPathError</code> — if the executable cannot be found.</li><li><code>Error</code> — with <code>code: ExecErrorCode</code> on spawn failure.</li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { cmd } from "vael:exec";

await using child = cmd("cat").spawn();
await child.writeStdin("ping\n");
child.closeStdin();
const out = await child.waitWithOutput();
console.log(out.text().trim());
```

```ts
import { cmd } from "vael:exec";

await using child = cmd("echo", ["streamed"]).stdout("piped").spawn();
const chunk = await child.readStdout();
console.log(new TextDecoder().decode(chunk).trim());
await child.wait();
```

### ChildProcess

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> ChildProcess {
  <span class="vael-tok-kw">readonly</span> pid: <span class="vael-tok-kw">number</span>;
  writeStdin(data: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>, options?: { signal?: AbortSignal; timeoutMs?: <span class="vael-tok-kw">number</span> }): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
  closeStdin(): <span class="vael-tok-kw">void</span>;
  readStdout(maxBytes?: <span class="vael-tok-kw">number</span>, options?: { signal?: AbortSignal; timeoutMs?: <span class="vael-tok-kw">number</span> }): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;;
  readStderr(maxBytes?: <span class="vael-tok-kw">number</span>, options?: { signal?: AbortSignal; timeoutMs?: <span class="vael-tok-kw">number</span> }): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;;
  kill(signal?: <a class="vael-type-link" href="#signal">Signal</a>): <span class="vael-tok-kw">void</span>;
  tryWait(): <a class="vael-type-link" href="#commandstatus-1">CommandStatus</a> | <span class="vael-tok-kw">null</span>;
  wait(options?: { signal?: AbortSignal; timeoutMs?: <span class="vael-tok-kw">number</span> }): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#commandstatus-1">CommandStatus</a>&gt;;
  waitWithOutput(options?: {
      <span class="vael-tok-cmt">/** Maximum bytes captured per output stream. @since 0.0.0-alpha.2 */</span>
      maxOutputBytes?: <span class="vael-tok-kw">number</span>;
      <span class="vael-tok-cmt">/** Finite timeout in milliseconds. @since 0.0.0-alpha.2 */</span>
      timeout?: <span class="vael-tok-kw">number</span>;
      <span class="vael-tok-cmt">/** Alias for `timeout` in milliseconds. @since 0.0.0-alpha.2 */</span>
      timeoutMs?: <span class="vael-tok-kw">number</span>;
      <span class="vael-tok-cmt">/** Aborts the wait and escalates termination. @since 0.0.0-alpha.2 */</span>
      signal?: AbortSignal;
    }): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#output">Output</a>&gt;;
  output(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#output">Output</a>&gt;;
  [Symbol.asyncDispose](): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
}</code></pre>

Managed streaming subprocess handle returned by `spawn`.

Available in both `vjs` (`vaeljs`) and native `vjs-lite` (`vaeljs-lite`);
not available on `wasm32`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>pid</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>OS-assigned identifier for the spawned subprocess.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### ChildProcess.writeStdin

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>writeStdin(data: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>, options?: { signal?: AbortSignal; timeoutMs?: <span class="vael-tok-kw">number</span> }): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Write UTF-8 text or raw bytes to the subprocess's piped `stdin` and flush.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>data</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></td><td>Text or bytes to write to <code>stdin</code>.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">{ signal?: AbortSignal; timeoutMs?: <span class="vael-tok-kw">number</span> }</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code> — Promise resolving when the write and flush complete.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>Error</code> — (<code>&quot;VAEL_EXEC_INVALID_ARGUMENT&quot;</code> or <code>&quot;VAEL_EXEC_IO&quot;</code>) if <code>stdin</code> is not piped or closed.</li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { spawn } from "vael:exec";

await using child = spawn("cat");
await child.writeStdin("line 1\n");
child.closeStdin();
console.log((await child.waitWithOutput()).text().trim());
```

```ts
import { spawn } from "vael:exec";

await using child = spawn("wc", ["-c"]);
await child.writeStdin(new Uint8Array([1, 2, 3, 4]));
child.closeStdin();
console.log((await child.waitWithOutput()).text().trim()); // "4"
```

#### ChildProcess.closeStdin

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>closeStdin(): <span class="vael-tok-kw">void</span>;</code></pre>

Close the parent's handle to `stdin` (sending EOF to the subprocess).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>CommandError</code> — (<code>&quot;VAEL_EXEC_INVALID_ARGUMENT&quot;</code>, <code>&quot;VAEL_EXEC_IO&quot;</code>) if the handle is disposed or closing fails.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { spawn } from "vael:exec";

await using child = spawn("cat");
await child.writeStdin("done");
child.closeStdin();
console.log((await child.waitWithOutput()).text()); // "done"
```

#### ChildProcess.readStdout

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>readStdout(maxBytes?: <span class="vael-tok-kw">number</span>, options?: { signal?: AbortSignal; timeoutMs?: <span class="vael-tok-kw">number</span> }): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;;</code></pre>

Waits for at least one byte (or EOF) from piped `stdout`, then returns up
to `maxBytes`. This is not a non-blocking "currently available" probe.
Pass `{ timeoutMs, signal }` to unblock on timeout (`VAEL_EXEC_TIMEOUT`)
or abort (`VAEL_EXEC_ABORTED`). A child that fills the other stream can
stall a single-stream read; drain both or use `waitWithOutput()`.
Returns an empty `Uint8Array` on EOF.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>maxBytes</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Maximum bytes to read (capped at 64 MiB).</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">{ signal?: AbortSignal; timeoutMs?: <span class="vael-tok-kw">number</span> }</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;</code> — Promise resolving to the read chunk (<code>Uint8Array</code>).</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>Error</code> — (<code>&quot;VAEL_EXEC_INVALID_ARGUMENT&quot;</code> or <code>&quot;VAEL_EXEC_IO&quot;</code>) if <code>stdout</code> is not piped.</li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { spawn } from "vael:exec";

await using child = spawn("echo", ["hello"]);
const chunk = await child.readStdout(4096);
console.log(new TextDecoder().decode(chunk).trim());
await child.wait();
```

```ts
import { spawn } from "vael:exec";

await using child = spawn("printf", ["a\\nb\\n"]);
while (true) {
  const chunk = await child.readStdout();
  if (chunk.byteLength === 0) break;
  console.log(chunk.byteLength);
}
await child.wait();
```

#### ChildProcess.readStderr

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>readStderr(maxBytes?: <span class="vael-tok-kw">number</span>, options?: { signal?: AbortSignal; timeoutMs?: <span class="vael-tok-kw">number</span> }): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;;</code></pre>

Read up to `maxBytes` currently available bytes from piped `stderr`.
Returns an empty `Uint8Array` on EOF.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>maxBytes</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Maximum bytes to read (capped at 64 MiB).</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">{ signal?: AbortSignal; timeoutMs?: <span class="vael-tok-kw">number</span> }</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;</code> — Promise resolving to the read chunk (<code>Uint8Array</code>).</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>Error</code> — (<code>&quot;VAEL_EXEC_INVALID_ARGUMENT&quot;</code> or <code>&quot;VAEL_EXEC_IO&quot;</code>) if <code>stderr</code> is not piped.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { spawn } from "vael:exec";

await using child = spawn("sh", ["-c", "echo err >&2"]);
const chunk = await child.readStderr(4096);
console.log(new TextDecoder().decode(chunk).trim());
await child.wait();
```

#### ChildProcess.kill

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>kill(signal?: <a class="vael-type-link" href="#signal">Signal</a>): <span class="vael-tok-kw">void</span>;</code></pre>

Send a termination/control signal to the subprocess (defaults to `"SIGTERM"`).
No-ops if the subprocess has already exited and been reaped.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>signal</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#signal">Signal</a></code></td><td>Signal to send (<code>&quot;SIGTERM&quot;</code>, <code>&quot;SIGKILL&quot;</code>, etc.).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>Error</code> — (<code>&quot;VAEL_EXEC_UNSUPPORTED_SIGNAL&quot;</code> or <code>&quot;VAEL_EXEC_IO&quot;</code>) if signaling fails.</li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { spawn } from "vael:exec";

await using child = spawn("sleep", ["30"]);
child.kill();
const st = await child.wait();
console.log(st.signal); // "SIGTERM"
```

```ts
import { spawn } from "vael:exec";

await using child = spawn("sleep", ["30"]);
child.kill("SIGKILL");
console.log((await child.wait()).signal); // "SIGKILL"
```

#### ChildProcess.tryWait

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>tryWait(): <a class="vael-type-link" href="#commandstatus-1">CommandStatus</a> | <span class="vael-tok-kw">null</span>;</code></pre>

Non-blocking poll checking whether the subprocess has exited.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#commandstatus-1">CommandStatus</a> | <span class="vael-tok-kw">null</span></code> — <code>CommandStatus</code> if exited, or <code>null</code> if still running.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>CommandError</code> — (<code>&quot;VAEL_EXEC_INVALID_ARGUMENT&quot;</code>, <code>&quot;VAEL_EXEC_IO&quot;</code>) if the handle is disposed or polling fails.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { spawn } from "vael:exec";

await using child = spawn("sleep", ["1"]);
console.log(child.tryWait()); // null while running
child.kill("SIGTERM");
await child.wait();
```

#### ChildProcess.wait

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>wait(options?: { signal?: AbortSignal; timeoutMs?: <span class="vael-tok-kw">number</span> }): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#commandstatus-1">CommandStatus</a>&gt;;</code></pre>

Wait for the subprocess to exit and reap it.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">{ signal?: AbortSignal; timeoutMs?: <span class="vael-tok-kw">number</span> }</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#commandstatus-1">CommandStatus</a>&gt;</code> — Promise resolving to <code>CommandStatus</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>CommandError</code> — (<code>&quot;VAEL_EXEC_INVALID_ARGUMENT&quot;</code>, <code>&quot;VAEL_EXEC_IO&quot;</code>) if the handle is disposed or waiting fails.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { spawn } from "vael:exec";

await using child = spawn("true");
const status = await child.wait();
console.log(status.success, status.code); // true 0
```

#### ChildProcess.waitWithOutput

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>waitWithOutput(options?: {
  <span class="vael-tok-cmt">/** Maximum bytes captured per output stream. @since 0.0.0-alpha.2 */</span>
  maxOutputBytes?: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-cmt">/** Finite timeout in milliseconds. @since 0.0.0-alpha.2 */</span>
  timeout?: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-cmt">/** Alias for `timeout` in milliseconds. @since 0.0.0-alpha.2 */</span>
  timeoutMs?: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-cmt">/** Aborts the wait and escalates termination. @since 0.0.0-alpha.2 */</span>
  signal?: AbortSignal;
}): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#output">Output</a>&gt;;</code></pre>

Close any remaining `stdin`, concurrently drain `stdout` and `stderr`,
and wait for exit (enforcing optional `timeout` and `maxOutputBytes`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">{
      <span class="vael-tok-cmt">/** Maximum bytes captured per output stream. @since 0.0.0-alpha.2 */</span>
      maxOutputBytes?: <span class="vael-tok-kw">number</span>;
      <span class="vael-tok-cmt">/** Finite timeout in milliseconds. @since 0.0.0-alpha.2 */</span>
      timeout?: <span class="vael-tok-kw">number</span>;
      <span class="vael-tok-cmt">/** Alias for `timeout` in milliseconds. @since 0.0.0-alpha.2 */</span>
      timeoutMs?: <span class="vael-tok-kw">number</span>;
      <span class="vael-tok-cmt">/** Aborts the wait and escalates termination. @since 0.0.0-alpha.2 */</span>
      signal?: AbortSignal;
    }</code></td><td>Optional <code>{ maxOutputBytes, timeout }</code> bounds.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#output">Output</a>&gt;</code> — Promise resolving to captured <code>Output</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on invalid <code>options</code> types.</li><li><code>CommandError</code> — (<code>&quot;VAEL_EXEC_INVALID_ARGUMENT&quot;</code>, <code>&quot;VAEL_EXEC_TIMEOUT&quot;</code>, <code>&quot;VAEL_EXEC_OUTPUT_TOO_LARGE&quot;</code>, <code>&quot;VAEL_EXEC_IO&quot;</code>) if the handle is disposed, timeout expires, or output exceeds bounds.</li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { spawn } from "vael:exec";

await using child = spawn("cat");
await child.writeStdin("buffered\n");
const out = await child.waitWithOutput();
console.log(out.text().trim());
```

```ts
import { spawn } from "vael:exec";

await using child = spawn("echo", ["bounded"]);
const out = await child.waitWithOutput({ timeoutMs: 2_000, maxOutputBytes: 65_536 });
console.log(out.success, out.truncated);
```

#### ChildProcess.output

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>output(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#output">Output</a>&gt;;</code></pre>

Alias for `waitWithOutput()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#output">Output</a>&gt;</code> — Promise resolving to captured <code>Output</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>CommandError</code> — (<code>&quot;VAEL_EXEC_INVALID_ARGUMENT&quot;</code>, <code>&quot;VAEL_EXEC_TIMEOUT&quot;</code>, <code>&quot;VAEL_EXEC_OUTPUT_TOO_LARGE&quot;</code>, <code>&quot;VAEL_EXEC_IO&quot;</code>) if the handle is disposed, timeout expires, or output exceeds bounds.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { spawn } from "vael:exec";

await using child = spawn("echo", ["done"]);
const out = await child.output();
console.log(out.text().trim());
```

#### ChildProcess.[Symbol.asyncDispose]

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>[Symbol.asyncDispose](): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Dispose the child handle when leaving an `await using` block by sending
`"SIGTERM"` if still running and waiting for exit.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code> — Promise resolving once the subprocess has been reaped.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { spawn } from "vael:exec";

{
  await using child = spawn("sleep", ["60"]);
  console.log(child.pid);
}
```

### FileLock

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> FileLock {
  <span class="vael-tok-kw">readonly</span> path: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> mode: <a class="vael-type-link" href="#lockmode">LockMode</a>;
  <span class="vael-tok-kw">readonly</span> locked: <span class="vael-tok-kw">boolean</span>;
  unlock(): <span class="vael-tok-kw">void</span>;
  [Symbol.dispose](): <span class="vael-tok-kw">void</span>;
  [Symbol.asyncDispose](): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
}</code></pre>

Active OS advisory file lock guard returned by `lockFile` and `lockFileSync`.

Releases the underlying lock when `unlock()` is called or when disposed via
`using` (`[Symbol.dispose]()`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>path</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Target lock file path associated with this guard.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>mode</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#lockmode">LockMode</a></code></td><td>Lock sharing mode held by this guard (<code>&quot;shared&quot;</code> or <code>&quot;exclusive&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>locked</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><code>true</code> while the advisory OS lock is currently held by this guard.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### FileLock.unlock

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>unlock(): <span class="vael-tok-kw">void</span>;</code></pre>

Explicitly unlock and close the underlying file handle. Idempotent on
subsequent calls after release.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>Error</code> — (<code>&quot;VAEL_EXEC_IO&quot;</code>) if the OS unlock operation fails.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { lockFileSync } from "vael:exec";

const lock = lockFileSync("./job.lock");
lock.unlock();
console.log(lock.locked); // false
```

#### FileLock.[Symbol.dispose]

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>[Symbol.dispose](): <span class="vael-tok-kw">void</span>;</code></pre>

Release the advisory file lock when exiting a `using` scope.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { lockFileSync } from "vael:exec";

{
  using lock = lockFileSync("./state.lock");
  console.log(lock.locked, lock.mode); // true "exclusive"
}
```

#### FileLock.[Symbol.asyncDispose]

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>[Symbol.asyncDispose](): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Release the advisory file lock when exiting an `await using` scope.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code> — Promise resolving after unlocking.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { lockFile } from "vael:exec";

{
  await using lock = await lockFile("./state.lock");
  console.log(lock.locked, lock.path);
}
```

### PathFinder

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> PathFinder {
  set(name: <span class="vael-tok-kw">string</span>, options: <a class="vael-type-link" href="#pathfinderoptions">PathFinderOptions</a>): <span class="vael-tok-kw">this</span>;
  get(name: <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#pathfinderoptions">PathFinderOptions</a> | <span class="vael-tok-kw">undefined</span>;
  has(name: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">boolean</span>;
  delete(name: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">boolean</span>;
  clear(): <span class="vael-tok-kw">void</span>;
  find(name: <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#pathfinderoptions">PathFinderOptions</a> | <span class="vael-tok-kw">undefined</span>;
  findExeSync(name: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">undefined</span>;
  findExe(name: <span class="vael-tok-kw">string</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">undefined</span>&gt;;
}</code></pre>

Executable registry for resolving and caching platform binary paths.

<div class="vael-api-sublabel">Methods</div>

#### PathFinder.set

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>set(name: <span class="vael-tok-kw">string</span>, options: <a class="vael-type-link" href="#pathfinderoptions">PathFinderOptions</a>): <span class="vael-tok-kw">this</span>;</code></pre>

Register or update executable lookup configuration under `name`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Registry key name.</td></tr><tr><td><code>options</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#pathfinderoptions">PathFinderOptions</a></code></td><td>Validated <code>PathFinderOptions</code> configuration.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code> — <code>this</code> for chaining.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — if <code>name</code> or <code>options</code> is invalid.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { PathFinder } from "vael:exec";

const finder = new PathFinder().set("git", {
  name: "git",
  envVariable: "GIT_BIN",
  linux: ["/usr/bin/git"],
});
console.log(finder.has("git")); // true
```

#### PathFinder.get

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>get(name: <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#pathfinderoptions">PathFinderOptions</a> | <span class="vael-tok-kw">undefined</span>;</code></pre>

Retrieve a shallow clone of the entry registered under exact key `name`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Registry key name.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#pathfinderoptions">PathFinderOptions</a> | <span class="vael-tok-kw">undefined</span></code> — Cloned <code>PathFinderOptions</code> or <code>undefined</code>.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { PathFinder } from "vael:exec";

const finder = new PathFinder().set("sh", { name: "sh" });
console.log(finder.get("sh")?.name); // "sh"
```

#### PathFinder.has

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>has(name: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">boolean</span>;</code></pre>

Return `true` if exact key `name` is registered.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Registry key name.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { PathFinder } from "vael:exec";

const finder = new PathFinder().set("tar", { name: "tar" });
console.log(finder.has("tar"), finder.has("missing")); // true false
```

#### PathFinder.delete

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>delete(name: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">boolean</span>;</code></pre>

Delete exact key `name` from the registry.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Registry key name.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code> — <code>true</code> if an entry was removed.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { PathFinder } from "vael:exec";

const finder = new PathFinder().set("tar", { name: "tar" });
console.log(finder.delete("tar")); // true
```

#### PathFinder.clear

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>clear(): <span class="vael-tok-kw">void</span>;</code></pre>

Remove all entries from the registry.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { PathFinder } from "vael:exec";

const finder = new PathFinder().set("tar", { name: "tar" });
finder.clear();
console.log(finder.has("tar")); // false
```

#### PathFinder.find

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>find(name: <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#pathfinderoptions">PathFinderOptions</a> | <span class="vael-tok-kw">undefined</span>;</code></pre>

Find a registered entry by exact key, `options.name`, `options.cached`,
or ASCII case-insensitive match.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Executable key, name, or cached path.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#pathfinderoptions">PathFinderOptions</a> | <span class="vael-tok-kw">undefined</span></code> — Cloned <code>PathFinderOptions</code> or <code>undefined</code>.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { PathFinder } from "vael:exec";

const finder = new PathFinder().set("Git", { name: "git" });
console.log(finder.find("git")?.name); // "git"
```

#### PathFinder.findExeSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>findExeSync(name: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">undefined</span>;</code></pre>

Synchronously resolve `name` to an executable file path via env
overrides, cache, `PATH`, and platform fallback candidates.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Executable key or name.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">undefined</span></code> — Resolved executable path, or <code>undefined</code> if not found.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — if <code>name</code> is not a string or arity is wrong.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { pathFinder } from "vael:exec";

console.log(pathFinder.findExeSync("sh"));
```

#### PathFinder.findExe

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>findExe(name: <span class="vael-tok-kw">string</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">undefined</span>&gt;;</code></pre>

Asynchronously resolve `name` to an executable file path via env
overrides, cache, `PATH`, and platform fallback candidates.

Available in both `vjs` (`vaeljs`) and native `vjs-lite` (`vaeljs-lite`);
not available on `wasm32`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Executable key or name.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">undefined</span>&gt;</code> — Promise resolving to the executable path, or <code>undefined</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — if <code>name</code> is not a string or arity is wrong.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { pathFinder } from "vael:exec";

console.log(await pathFinder.findExe("git"));
```

## Interfaces

### CommandOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> CommandOptions {
  args?: <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[];
  cwd?: <span class="vael-tok-kw">string</span>;
  env?: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">undefined</span>&gt;;
  envRemove?: <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[];
  clearEnv?: <span class="vael-tok-kw">boolean</span>;
  stdin?: <a class="vael-type-link" href="#stdiomode">StdioMode</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | { data: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> };
  stdout?: <a class="vael-type-link" href="#stdiomode">StdioMode</a>;
  stderr?: <a class="vael-type-link" href="#stdiomode">StdioMode</a>;
  timeout?: <span class="vael-tok-kw">number</span>;
  timeoutMs?: <span class="vael-tok-kw">number</span>;
  killSignal?: <a class="vael-type-link" href="#signal">Signal</a>;
  killGrace?: <span class="vael-tok-kw">number</span>;
  killGraceMs?: <span class="vael-tok-kw">number</span>;
  maxOutputBytes?: <span class="vael-tok-kw">number</span>;
  log?: <a class="vael-type-link" href="#commandloghandler">CommandLogHandler</a>;
  signal?: AbortSignal;
}</code></pre>

Options accepted by `Command`, `cmd`, `exec`, `execSync`, `run`, `runSync`,
and `spawn`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>args</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[]</code></td><td>Additional literal argv arguments appended after any arguments passed in the command invocation (never shell-expanded).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>cwd</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Working directory for the subprocess (inherits parent cwd when omitted).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>env</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">undefined</span>&gt;</code></td><td>Environment variables set on the subprocess. An explicit <code>undefined</code> value removes that key from the inherited environment. Keys that are absent are left unchanged.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>envRemove</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[]</code></td><td>Environment variable names to remove from the subprocess environment.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>clearEnv</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Clear all inherited environment variables before applying <code>env</code> (default <code>false</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>stdin</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#stdiomode">StdioMode</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | { data: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> }</code></td><td>Standard input configuration: <code>&quot;inherit&quot;</code>, <code>&quot;piped&quot;</code>, or <code>&quot;null&quot;</code>. Literal bytes use a <code>Uint8Array</code> or <code>{ data: string | Uint8Array }</code>. Unknown strings such as <code>&quot;pipe&quot;</code> are rejected. <code>exec</code> / <code>execSync</code> reject <code>stdin: &quot;piped&quot;</code>; use <code>spawn()</code>. On Unix, <code>&quot;piped&quot;</code> is a real FIFO (<code>S_ISFIFO</code>), not a socketpair.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>stdout</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#stdiomode">StdioMode</a></code></td><td>Standard output wiring mode (<code>&quot;inherit&quot;</code>, <code>&quot;piped&quot;</code>, or <code>&quot;null&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>stderr</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#stdiomode">StdioMode</a></code></td><td>Standard error wiring mode (<code>&quot;inherit&quot;</code>, <code>&quot;piped&quot;</code>, or <code>&quot;null&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>timeout</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Finite positive execution timeout in milliseconds. On expiry, sends <code>killSignal</code> and escalates to <code>&quot;SIGKILL&quot;</code> after <code>killGrace</code> / <code>killGraceMs</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>timeoutMs</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Alias of canonical <code>timeout</code>. Prefer <code>timeout</code>. Mutually exclusive with <code>timeout</code>. <code>exec</code> / <code>run</code> report expiry as <code>timedOut: true</code> and do not throw <code>VAEL_EXEC_TIMEOUT</code>. <code>Output.validate()</code> and <code>readStdout</code> / <code>readStderr</code> / <code>writeStdin</code> timeouts throw <code>VAEL_EXEC_TIMEOUT</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>killSignal</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#signal">Signal</a></code></td><td>Initial termination signal sent when <code>timeout</code> expires (default <code>&quot;SIGTERM&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>killGrace</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Grace period in milliseconds after <code>killSignal</code> before escalating to <code>&quot;SIGKILL&quot;</code> (default <code>2_000</code>; <code>0</code> escalates immediately).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>killGraceMs</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Alias for <code>killGrace</code> (mutually exclusive with <code>killGrace</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>maxOutputBytes</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Maximum bytes captured per output stream (<code>stdout</code> and <code>stderr</code>, default <code>16_777_216</code> / 16 MiB, hard cap <code>67_108_864</code> / 64 MiB).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>log</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#commandloghandler">CommandLogHandler</a></code></td><td>Optional per-instance execution logging / audit hook invoked right before spawning the command. Throwing from this hook aborts spawn.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>signal</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">AbortSignal</code></td><td>Aborts the command. An already-aborted signal fails before spawn. Aborting while <code>exec</code>, <code>run</code>, or a spawned child is in flight cancels that command and terminates the child.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

### CommandLogEvent

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> CommandLogEvent {
  <span class="vael-tok-kw">readonly</span> file: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> args: <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[];
  <span class="vael-tok-kw">readonly</span> cwd?: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> mode: <span class="vael-tok-str">&quot;exec&quot;</span> | <span class="vael-tok-str">&quot;execSync&quot;</span> | <span class="vael-tok-str">&quot;run&quot;</span> | <span class="vael-tok-str">&quot;runSync&quot;</span> | <span class="vael-tok-str">&quot;spawn&quot;</span>;
}</code></pre>

Event metadata passed to a `CommandLogHandler` before a subprocess spawns.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>file</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Resolved executable name or path about to be executed.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>args</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[]</code></td><td>Frozen snapshot of argument strings passed to the executable (excluding <code>argv[0]</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>cwd</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Configured working directory for the command, if explicitly set.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>mode</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;exec&quot;</span> | <span class="vael-tok-str">&quot;execSync&quot;</span> | <span class="vael-tok-str">&quot;run&quot;</span> | <span class="vael-tok-str">&quot;runSync&quot;</span> | <span class="vael-tok-str">&quot;spawn&quot;</span></code></td><td>Execution entry point mode that triggered the spawn.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

### CommandLogSubscription

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> CommandLogSubscription {
  <span class="vael-tok-kw">readonly</span> active: <span class="vael-tok-kw">boolean</span>;
  dispose(): <span class="vael-tok-kw">void</span>;
  [Symbol.dispose](): <span class="vael-tok-kw">void</span>;
}</code></pre>

Disposable handle returned by `addLogger` and `Command.addLogger`.

Calling `dispose()` or exiting a `using` block removes only this
subscription idempotently and flips `active` to `false`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>active</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><code>true</code> while the handler subscription remains registered and active.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### CommandLogSubscription.dispose

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>dispose(): <span class="vael-tok-kw">void</span>;</code></pre>

Unregister this specific log handler subscription idempotently.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { addLogger, execSync } from "vael:exec";

const sub = addLogger((file) => console.log("running", file));
execSync("echo", ["hello"]);
sub.dispose();
console.log(sub.active); // false
```

#### CommandLogSubscription.[Symbol.dispose]

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>[Symbol.dispose](): <span class="vael-tok-kw">void</span>;</code></pre>

Dispose this subscription automatically when exiting a `using` block.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { addLogger, execSync } from "vael:exec";

{
  using _sub = addLogger((file, args) => console.log(file, args));
  execSync("echo", ["scoped"]);
}
```

### PathFinderOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> PathFinderOptions {
  name: <span class="vael-tok-kw">string</span>;
  executable?: <span class="vael-tok-kw">string</span>;
  envVariable?: <span class="vael-tok-kw">string</span>;
  cached?: <span class="vael-tok-kw">string</span>;
  noCache?: <span class="vael-tok-kw">boolean</span>;
  windows?: <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[];
  linux?: <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[];
  darwin?: <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[];
}</code></pre>

Executable lookup entry stored in a `PathFinder` registry.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>name</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Canonical executable name for this entry.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>executable</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Executable binary name or explicit path to look up instead of <code>name</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>envVariable</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Environment variable name checked for an explicit executable path override.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>cached</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Cached resolved path returned when <code>noCache</code> is not <code>true</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>noCache</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Disable caching resolved paths on this entry when <code>true</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>windows</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[]</code></td><td>Ordered candidate fallback paths on Windows (supports <code>${VAR}</code> and <code>%VAR%</code> expansion).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>linux</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[]</code></td><td>Ordered candidate fallback paths on Linux (supports <code>${VAR}</code> and <code>%VAR%</code> expansion).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>darwin</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[]</code></td><td>Ordered candidate fallback paths on macOS (<code>darwin</code>; supports <code>${VAR}</code> and <code>%VAR%</code> expansion).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

### CommandStatus

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> CommandStatus {
  <span class="vael-tok-kw">readonly</span> code: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> signal: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;
  <span class="vael-tok-kw">readonly</span> success: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">readonly</span> timedOut: <span class="vael-tok-kw">boolean</span>;
}</code></pre>

Subprocess exit status metadata returned by `run`, `runSync`,
`ChildProcess.tryWait`, and `ChildProcess.wait`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>code</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Exit status code (<code>128 + signo</code> if killed by a signal on Unix, <code>-1</code> if unavailable).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>signal</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span></code></td><td>Termination signal name (for example <code>&quot;SIGTERM&quot;</code> or <code>&quot;SIGKILL&quot;</code>), or <code>null</code> when the subprocess exited normally.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>success</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><code>true</code> when the subprocess exited with status <code>0</code> and did not time out.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>timedOut</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><code>true</code> when execution exceeded <code>timeout</code> and the subprocess was terminated.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

### LockOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> LockOptions {
  mode?: <a class="vael-type-link" href="#lockmode">LockMode</a>;
  create?: <span class="vael-tok-kw">boolean</span>;
  nonBlocking?: <span class="vael-tok-kw">boolean</span>;
  timeout?: <span class="vael-tok-kw">number</span>;
}</code></pre>

Options accepted by `lockFile` and `lockFileSync`.

`nonBlocking: true` and `timeout` are mutually exclusive and throw with
`"VAEL_EXEC_INVALID_ARGUMENT"` if combined.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>mode</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#lockmode">LockMode</a></code></td><td>Advisory lock sharing mode (default <code>&quot;exclusive&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>create</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Create the target lock file if it does not already exist (default <code>true</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>nonBlocking</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Fail immediately with <code>&quot;VAEL_EXEC_LOCK_WOULD_BLOCK&quot;</code> if a conflicting lock is held (default <code>false</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>timeout</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Optional bounded wait duration in milliseconds before failing with <code>&quot;VAEL_EXEC_LOCK_TIMEOUT&quot;</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

### CommandErrorOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> CommandErrorOptions {
  <span class="vael-tok-kw">readonly</span> exitCode?: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> signal?: <a class="vael-type-link" href="#signal">Signal</a> | <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;
  <span class="vael-tok-kw">readonly</span> timedOut?: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">readonly</span> output?: <a class="vael-type-link" href="#output">Output</a>;
  <span class="vael-tok-kw">readonly</span> fileName?: <span class="vael-tok-kw">string</span>;
}</code></pre>

Optional metadata attached to a `CommandError`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>exitCode</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Exit status code from the failed subprocess.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>signal</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#signal">Signal</a> | <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span></code></td><td>Termination signal name, or <code>null</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>timedOut</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether the failure resulted from exceeding <code>timeout</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>output</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#output">Output</a></code></td><td>Captured <code>Output</code> from the failed command, when available.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>fileName</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Target executable name/path, when applicable.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

## Type Aliases

### ExecErrorCode

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> ExecErrorCode =
  | <span class="vael-tok-str">&quot;VAEL_EXEC_NOT_FOUND&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_EXEC_PERMISSION_DENIED&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_EXEC_INVALID_ARGUMENT&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_EXEC_TIMEOUT&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_EXEC_OUTPUT_TOO_LARGE&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_EXEC_ABORTED&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_EXEC_OUTPUT_BUDGET_EXCEEDED&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_EXEC_UNSUPPORTED_SIGNAL&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_EXEC_LOCK_WOULD_BLOCK&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_EXEC_LOCK_TIMEOUT&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_EXEC_NON_ZERO&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_EXEC_STDERR&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_EXEC_IO&quot;</span>;</code></pre>

Stable machine-readable `VAEL_EXEC_*` error codes exposed on `Error.code`
by `vael:exec` operations.

### StdioMode

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> StdioMode = <span class="vael-tok-str">&quot;inherit&quot;</span> | <span class="vael-tok-str">&quot;piped&quot;</span> | <span class="vael-tok-str">&quot;null&quot;</span>;</code></pre>

Standard stream wiring mode for subprocess `stdin`, `stdout`, and `stderr`.

- `"inherit"`: inherit the parent descriptor
- `"piped"`: connect an OS pipe
- `"null"`: redirect to `/dev/null` or `NUL`

### Signal

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> Signal =
  | <span class="vael-tok-str">&quot;SIGINT&quot;</span>
  | <span class="vael-tok-str">&quot;SIGTERM&quot;</span>
  | <span class="vael-tok-str">&quot;SIGKILL&quot;</span>
  | <span class="vael-tok-str">&quot;SIGHUP&quot;</span>
  | <span class="vael-tok-str">&quot;SIGQUIT&quot;</span>
  | <span class="vael-tok-str">&quot;SIGUSR1&quot;</span>
  | <span class="vael-tok-str">&quot;SIGUSR2&quot;</span>;</code></pre>

Explicit subprocess termination or control signal.

### LockMode

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> LockMode = <span class="vael-tok-str">&quot;shared&quot;</span> | <span class="vael-tok-str">&quot;exclusive&quot;</span>;</code></pre>

Advisory file lock sharing mode.

- `"shared"`: concurrent shared reader lock
- `"exclusive"`: exclusive writer lock blocking other shared and exclusive locks

### CommandLogHandler

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> CommandLogHandler = (
  file: <span class="vael-tok-kw">string</span>,
  args: <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[],
  event: <a class="vael-type-link" href="#commandlogevent">CommandLogEvent</a>,
) =&gt; <span class="vael-tok-kw">void</span>;</code></pre>

Pre-spawn command logging or audit callback.

Throwing an error aborts execution before spawning the subprocess.

## Constants

### pathFinder

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> pathFinder: <a class="vael-type-link" href="#pathfinder">PathFinder</a>;</code></pre>

Default singleton `PathFinder` registry consulted automatically when
executing a `Command` whose program matches a registered entry.
