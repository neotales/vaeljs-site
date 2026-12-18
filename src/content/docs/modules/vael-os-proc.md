---
title: "vael:os/proc"
description: "Read-only operating system processes inspection."
---

Read-only operating system processes inspection.

Available on native `vjs` (`vaeljs`) and `vjs-lite` (`vaeljs-lite`) runtimes
(not exposed in `wasm32` or `virtual-fs` sandboxes). Installs no globals.

<div class="vael-api-header-card">
  <div class="vael-api-header-row">
    <span class="vael-api-spec"><code>import ... from "vael:os/proc"</code></span>
    <div class="vael-api-pills"><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span> <span class="vael-pill vael-pill-v8">vjs (V8)</span> <span class="vael-pill vael-pill-lite">vjs-lite (QuickJS)</span></div>
  </div>
  <div class="vael-api-feature"><strong>Cargo feature:</strong> Always enabled in <code>vaeljs-core</code>; <code>vael-os</code> (default) in <code>vaeljs-lite-core</code></div>
  <div class="vael-api-note">Native <code>vjs</code> and <code>vjs-lite</code> only; not available on <code>wasm32</code> / <code>virtual-fs</code>.</div>
</div>

## Example

```ts
import { current, list, get, findByName, isRunning } from "vael:os/proc";

const me = current();
console.log(me.pid, me.name, isRunning(me.pid));
console.log(get(me.pid)?.exe, findByName(me.name).length, list().length);
```

Command lines are world-readable on a default Linux procfs and often contain
secrets (`--token`, `--password`). `list`, `get`, and `findByName` include
`cmdline` by default for compatibility. Pass `{ includeCmdline: false }` to
skip that read. Enumeration stops at 65,536 processes or 32 MiB of record
text, whichever comes first.

<div class="vael-api-toc">
<div class="vael-api-toc-title">API Symbols</div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Functions (5)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#current"><div class="vael-api-toc-name"><code>current</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Return metadata for the current running task. For a CLI script, <code>cmdline</code> contains the initial script argument vector, including the exec...</div></a>
<a class="vael-api-toc-item" href="#list"><div class="vael-api-toc-name"><code>list</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Return a frozen array of visible running processes (bounded at 65,536 entries).</div></a>
<a class="vael-api-toc-item" href="#get"><div class="vael-api-toc-name"><code>get</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Look up metadata for <code>pid</code>, returning <code>null</code> if no matching task exists.</div></a>
<a class="vael-api-toc-item" href="#findbyname"><div class="vael-api-toc-name"><code>findByName</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Return a frozen array of visible processes whose <code>name</code> matches <code>name</code>.</div></a>
<a class="vael-api-toc-item" href="#isrunning"><div class="vael-api-toc-name"><code>isRunning</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Return <code>true</code> if <code>pid</code> is currently running.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Interfaces (3)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#processinfo"><div class="vael-api-toc-name"><code>ProcessInfo</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Frozen operating system task descriptor.</div></a>
<a class="vael-api-toc-item" href="#findbynameoptions"><div class="vael-api-toc-name"><code>FindByNameOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Options accepted by findByName.</div></a>
<a class="vael-api-toc-item" href="#procqueryoptions"><div class="vael-api-toc-name"><code>ProcQueryOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Options for list and get.</div></a>
</div></div>
</div>

## Functions

### current

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> current(): <a class="vael-type-link" href="#processinfo">ProcessInfo</a>;</code></pre>

Return metadata for the current running task. For a CLI script, `cmdline`
contains the initial script argument vector, including the executable.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#processinfo">ProcessInfo</a></code> — Frozen ProcessInfo record for the caller.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when any argument is supplied.</li><li><code>Error</code> — when inspection fails.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { current } from "vael:os/proc";

const me = current();
console.log(me.pid, me.name);
```

### list

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> list(options?: <a class="vael-type-link" href="#procqueryoptions">ProcQueryOptions</a>): <span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#processinfo">ProcessInfo</a>[];</code></pre>

Return a frozen array of visible running processes (bounded at 65,536
entries).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#procqueryoptions">ProcQueryOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#processinfo">ProcessInfo</a>[]</code> — Frozen array of frozen ProcessInfo records.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when any argument is supplied.</li><li><code>Error</code> — when enumeration fails.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { list } from "vael:os/proc";

console.log(list().length);
```

### get

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> get(pid: <span class="vael-tok-kw">number</span>, options?: <a class="vael-type-link" href="#procqueryoptions">ProcQueryOptions</a>): <a class="vael-type-link" href="#processinfo">ProcessInfo</a> | <span class="vael-tok-kw">null</span>;</code></pre>

Look up metadata for `pid`, returning `null` if no matching task exists.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>pid</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Positive safe integer PID (<code>&gt;= 1</code>).</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#procqueryoptions">ProcQueryOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#processinfo">ProcessInfo</a> | <span class="vael-tok-kw">null</span></code> — Frozen ProcessInfo record, or <code>null</code> if not found.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>pid</code> is not a number.</li><li><code>RangeError</code> — when <code>pid</code> is not a positive safe integer or exceeds platform bounds.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { current, get } from "vael:os/proc";

console.log(get(current().pid)?.name);
```

### findByName

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> findByName(
  name: <span class="vael-tok-kw">string</span>,
  options?: <a class="vael-type-link" href="#findbynameoptions">FindByNameOptions</a>,
): <span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#processinfo">ProcessInfo</a>[];</code></pre>

Return a frozen array of visible processes whose `name` matches `name`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Task name to match (without NUL bytes).</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#findbynameoptions">FindByNameOptions</a></code></td><td>Optional matching settings (<code>caseSensitive</code> defaults to <code>platform !== &quot;windows&quot;</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#processinfo">ProcessInfo</a>[]</code> — Frozen array of matching ProcessInfo records.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>name</code> or <code>options</code> is invalid or contains NUL bytes.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { current, findByName } from "vael:os/proc";

const me = current();
console.log(findByName(me.name).length);
```

### isRunning

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> isRunning(pid: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">boolean</span>;</code></pre>

Return `true` if `pid` is currently running.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>pid</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Positive safe integer PID (<code>&gt;= 1</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code> — <code>true</code> if running, <code>false</code> otherwise.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>pid</code> is not a number.</li><li><code>RangeError</code> — when <code>pid</code> is not a positive safe integer or exceeds platform bounds.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { current, isRunning } from "vael:os/proc";

console.log(isRunning(current().pid));
```

## Interfaces

### ProcessInfo

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> ProcessInfo {
  <span class="vael-tok-kw">readonly</span> pid: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> ppid: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span>;
  <span class="vael-tok-kw">readonly</span> name: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> exe: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;
  <span class="vael-tok-kw">readonly</span> cmdline: <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[];
  <span class="vael-tok-kw">readonly</span> uid: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span>;
}</code></pre>

Frozen operating system task descriptor.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>pid</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Positive numeric PID (<code>&gt;= 1</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>ppid</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span></code></td><td>Parent PID, or <code>null</code> when unavailable (e.g. PID 1 or kernel tasks).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>name</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Short or executable name.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>exe</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span></code></td><td>Full executable path when available and readable, or <code>null</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>cmdline</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[]</code></td><td>Frozen array of command-line arguments (empty when unavailable).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>uid</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span></code></td><td>Numeric POSIX user ID, or <code>null</code> on Windows / when unavailable.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr></tbody></table></div>

### FindByNameOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> FindByNameOptions {
  <span class="vael-tok-kw">readonly</span> caseSensitive?: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">readonly</span> maxProcesses?: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> includeCmdline?: <span class="vael-tok-kw">boolean</span>;
}</code></pre>

Options accepted by findByName.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>caseSensitive</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether name matching is case-sensitive. Defaults to <code>true</code> on Unix and <code>false</code> on Windows.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>maxProcesses</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Maximum records to return (<code>1..=65536</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>includeCmdline</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>When <code>false</code>, <code>cmdline</code> is empty and argv is not read. Defaults to <code>true</code>. Leaving this <code>true</code> discloses other processes' arguments on Linux.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr></tbody></table></div>

### ProcQueryOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> ProcQueryOptions {
  <span class="vael-tok-kw">readonly</span> maxProcesses?: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> includeCmdline?: <span class="vael-tok-kw">boolean</span>;
}</code></pre>

Options for list and get.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>maxProcesses</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>includeCmdline</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr></tbody></table></div>
