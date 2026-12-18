---
title: "vael:win32/scheduler"
description: "Windows Task Scheduler management and pure-Rust Task Scheduler XML builder and parser."
---

Windows Task Scheduler management and pure-Rust Task Scheduler XML builder
and parser.

Available on native `vjs` (`vaeljs`) and `vjs-lite` (`vaeljs-lite`) runtimes
(not exposed in `wasm32` or `virtual-fs` sandboxes). On non-Windows hosts,
`isAvailable()` returns `false` and Task Scheduler operations reject/throw
with `code: "VAEL_UNSUPPORTED_PLATFORM"` (except pure `buildTaskXml` and
`parseTaskXml`). Validates task names fail-closed against traversal (`..`)
and flag injection. Installs no globals.

<div class="vael-api-header-card">
  <div class="vael-api-header-row">
    <span class="vael-api-spec"><code>import ... from "vael:win32/scheduler"</code></span>
    <div class="vael-api-pills"><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span> <span class="vael-pill vael-pill-v8">vjs (V8)</span> <span class="vael-pill vael-pill-lite">vjs-lite (QuickJS)</span></div>
  </div>
  <div class="vael-api-feature"><strong>Cargo feature:</strong> <code>vael-win32</code> (enabled by default in <code>vaeljs-core</code> and <code>vaeljs-lite-core</code>)</div>
  <div class="vael-api-note">Importable on all native OSes (<code>isAvailable()</code> returns <code>false</code> and operations throw <code>VAEL_UNSUPPORTED_PLATFORM</code> off Windows); not available on <code>wasm32</code>.</div>
</div>

## Example

```ts
import { isAvailable, list, register, run } from "vael:win32/scheduler";

if (isAvailable()) {
  await register({
    name: "\\Vael\\NightlySync",
    command: "C:\\Program Files\\Vael\\vjs.exe",
    arguments: "run C:\\scripts\\sync.ts",
    trigger: { kind: "daily", startBoundary: "2026-01-01T03:00:00", intervalDays: 1 },
  });
  await run("\\Vael\\NightlySync");
  console.log((await list()).length);
}
```

<div class="vael-api-toc">
<div class="vael-api-toc-title">API Symbols</div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Functions (19)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#isavailable"><div class="vael-api-toc-name"><code>isAvailable</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Return <code>true</code> when running on Windows where Task Scheduler management is available.</div></a>
<a class="vael-api-toc-item" href="#buildtaskxml"><div class="vael-api-toc-name"><code>buildTaskXml</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Build a Windows Task Scheduler 1.2 XML definition from <code>options</code>. Pure and available on all platforms.</div></a>
<a class="vael-api-toc-item" href="#parsetaskxml"><div class="vael-api-toc-name"><code>parseTaskXml</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Parse a Windows Task Scheduler XML definition into <code>ScheduledTaskInfo</code>. Pure and available on all platforms.</div></a>
<a class="vael-api-toc-item" href="#list"><div class="vael-api-toc-name"><code>list</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Asynchronously list registered Windows scheduled tasks.</div></a>
<a class="vael-api-toc-item" href="#listsync"><div class="vael-api-toc-name"><code>listSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Synchronously list registered Windows scheduled tasks.</div></a>
<a class="vael-api-toc-item" href="#get"><div class="vael-api-toc-name"><code>get</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Asynchronously read a scheduled task definition by name.</div></a>
<a class="vael-api-toc-item" href="#getsync"><div class="vael-api-toc-name"><code>getSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Synchronously read a scheduled task definition by name.</div></a>
<a class="vael-api-toc-item" href="#register"><div class="vael-api-toc-name"><code>register</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Asynchronously register a scheduled task from structured options.</div></a>
<a class="vael-api-toc-item" href="#registersync"><div class="vael-api-toc-name"><code>registerSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Synchronously register a scheduled task from structured options.</div></a>
<a class="vael-api-toc-item" href="#registerxml"><div class="vael-api-toc-name"><code>registerXml</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Asynchronously register a scheduled task from raw Task Scheduler XML.</div></a>
<a class="vael-api-toc-item" href="#registerxmlsync"><div class="vael-api-toc-name"><code>registerXmlSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Synchronously register a scheduled task from raw Task Scheduler XML.</div></a>
<a class="vael-api-toc-item" href="#deletetask"><div class="vael-api-toc-name"><code>deleteTask</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Asynchronously delete a scheduled task by name.</div></a>
<a class="vael-api-toc-item" href="#deletetasksync"><div class="vael-api-toc-name"><code>deleteTaskSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Synchronously delete a scheduled task by name.</div></a>
<a class="vael-api-toc-item" href="#run"><div class="vael-api-toc-name"><code>run</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Asynchronously trigger an immediate run of scheduled task <code>name</code>.</div></a>
<a class="vael-api-toc-item" href="#runsync"><div class="vael-api-toc-name"><code>runSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Synchronously trigger an immediate run of scheduled task <code>name</code>.</div></a>
<a class="vael-api-toc-item" href="#stop"><div class="vael-api-toc-name"><code>stop</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Asynchronously stop a currently running scheduled task <code>name</code>.</div></a>
<a class="vael-api-toc-item" href="#stopsync"><div class="vael-api-toc-name"><code>stopSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Synchronously stop a currently running scheduled task <code>name</code>.</div></a>
<a class="vael-api-toc-item" href="#setenabled"><div class="vael-api-toc-name"><code>setEnabled</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Asynchronously enable or disable scheduled task <code>name</code>.</div></a>
<a class="vael-api-toc-item" href="#setenabledsync"><div class="vael-api-toc-name"><code>setEnabledSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Synchronously enable or disable scheduled task <code>name</code>.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Interfaces (4)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#registertaskoptions"><div class="vael-api-toc-name"><code>RegisterTaskOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Options for registering a scheduled task via <code>register</code> / <code>registerSync</code> or generating Task Scheduler XML via <code>buildTaskXml</code>.</div></a>
<a class="vael-api-toc-item" href="#scheduledtasksummary"><div class="vael-api-toc-name"><code>ScheduledTaskSummary</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Summary record returned by <code>list</code> / <code>listSync</code>.</div></a>
<a class="vael-api-toc-item" href="#scheduledtaskinfo"><div class="vael-api-toc-name"><code>ScheduledTaskInfo</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Detailed scheduled task definition returned by <code>get</code> / <code>getSync</code> / <code>parseTaskXml</code>.</div></a>
<a class="vael-api-toc-item" href="#registeroptions"><div class="vael-api-toc-name"><code>RegisterOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Options controlling task registration overwrite behavior.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Type Aliases (1)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#tasktrigger"><div class="vael-api-toc-name"><code>TaskTrigger</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Discriminated schedule trigger definition for <code>RegisterTaskOptions</code>.</div></a>
</div></div>
</div>

## Functions

### isAvailable

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> isAvailable(): <span class="vael-tok-kw">boolean</span>;</code></pre>

Return `true` when running on Windows where Task Scheduler management is
available.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code> — <code>true</code> on Windows, <code>false</code> otherwise.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { isAvailable } from "vael:win32/scheduler";

console.log(isAvailable());
```

### buildTaskXml

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> buildTaskXml(options: <a class="vael-type-link" href="#registertaskoptions">RegisterTaskOptions</a>): <span class="vael-tok-kw">string</span>;</code></pre>

Build a Windows Task Scheduler 1.2 XML definition from `options`. Pure and
available on all platforms.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#registertaskoptions">RegisterTaskOptions</a></code></td><td>Task action, principal, and trigger options.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — XML task definition string.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — if <code>options</code> is invalid or a <code>Proxy</code>.</li><li><code>RangeError</code> — if <code>intervalDays</code> or <code>weeksInterval</code> is less than 1.</li><li><code>Error</code> — with <code>code: &quot;VAEL_WIN32_INVALID_ARGUMENT&quot;</code> on invalid task name, timestamp, or control characters.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { buildTaskXml } from "vael:win32/scheduler";

const xml = buildTaskXml({
  name: "\\Vael\\HealthCheck",
  command: "C:\\Program Files\\Vael\\vjs.exe",
  trigger: { kind: "at-startup" },
});
console.log(xml.includes("<BootTrigger>"));
```

### parseTaskXml

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> parseTaskXml(name: <span class="vael-tok-kw">string</span>, xml: <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#scheduledtaskinfo">ScheduledTaskInfo</a>;</code></pre>

Parse a Windows Task Scheduler XML definition into `ScheduledTaskInfo`.
Pure and available on all platforms.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Canonical task path/name.</td></tr><tr><td><code>xml</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Raw Task Scheduler XML string (up to 1 MiB).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#scheduledtaskinfo">ScheduledTaskInfo</a></code> — Parsed task definition.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — if <code>name</code> or <code>xml</code> is not a string.</li><li><code>Error</code> — with <code>code: &quot;VAEL_WIN32_LIMIT_EXCEEDED&quot;</code> if <code>xml</code> exceeds 1 MiB or <code>&quot;VAEL_WIN32_INVALID_ARGUMENT&quot;</code> on invalid task name or malformed XML.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { buildTaskXml, parseTaskXml } from "vael:win32/scheduler";

const xml = buildTaskXml({
  name: "\\Vael\\HealthCheck",
  command: "C:\\Program Files\\Vael\\vjs.exe",
  trigger: { kind: "at-startup" },
});
const info = parseTaskXml("\\Vael\\HealthCheck", xml);
console.log(info.command, info.enabled);
```

### list

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> list(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#scheduledtasksummary">ScheduledTaskSummary</a>[]&gt;;</code></pre>

Asynchronously list registered Windows scheduled tasks.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#scheduledtasksummary">ScheduledTaskSummary</a>[]&gt;</code> — Array of scheduled task summaries.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — if argument types are invalid or an options object is a <code>Proxy</code>.</li><li><code>Error</code> — with <code>code: &quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code> on non-Windows hosts, <code>&quot;VAEL_WIN32_ACCESS_DENIED&quot;</code> when administrator privileges are required, or <code>&quot;VAEL_WIN32_SYSTEM&quot;</code> if <code>schtasks.exe</code> exits with an error.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { list } from "vael:win32/scheduler";

const tasks = await list();
console.log(tasks.map((t) => t.name));
```

### listSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> listSync(): <span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#scheduledtasksummary">ScheduledTaskSummary</a>[];</code></pre>

Synchronously list registered Windows scheduled tasks.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#scheduledtasksummary">ScheduledTaskSummary</a>[]</code> — Array of scheduled task summaries.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — if argument types are invalid or an options object is a <code>Proxy</code>.</li><li><code>Error</code> — with <code>code: &quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code> on non-Windows hosts, <code>&quot;VAEL_WIN32_ACCESS_DENIED&quot;</code> when administrator privileges are required, or <code>&quot;VAEL_WIN32_SYSTEM&quot;</code> if <code>schtasks.exe</code> exits with an error.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { listSync } from "vael:win32/scheduler";

console.log(listSync().length);
```

### get

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> get(name: <span class="vael-tok-kw">string</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#scheduledtaskinfo">ScheduledTaskInfo</a>&gt;;</code></pre>

Asynchronously read a scheduled task definition by name.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Task path/name.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#scheduledtaskinfo">ScheduledTaskInfo</a>&gt;</code> — Parsed scheduled task definition.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — if argument types are invalid or an options object is a <code>Proxy</code>.</li><li><code>Error</code> — with <code>code: &quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code> on non-Windows hosts, <code>&quot;VAEL_WIN32_INVALID_ARGUMENT&quot;</code> on invalid task name or XML, <code>&quot;VAEL_WIN32_ACCESS_DENIED&quot;</code> when administrator privileges are required, <code>&quot;VAEL_WIN32_NOT_FOUND&quot;</code> if the task does not exist, or <code>&quot;VAEL_WIN32_SYSTEM&quot;</code> if <code>schtasks.exe</code> exits with an error.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { get } from "vael:win32/scheduler";

const task = await get("\\Vael\\NightlySync");
console.log(task.command, task.enabled);
```

### getSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> getSync(name: <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#scheduledtaskinfo">ScheduledTaskInfo</a>;</code></pre>

Synchronously read a scheduled task definition by name.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Task path/name.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#scheduledtaskinfo">ScheduledTaskInfo</a></code> — Parsed scheduled task definition.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — if argument types are invalid or an options object is a <code>Proxy</code>.</li><li><code>Error</code> — with <code>code: &quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code> on non-Windows hosts, <code>&quot;VAEL_WIN32_INVALID_ARGUMENT&quot;</code> on invalid task name or XML, <code>&quot;VAEL_WIN32_ACCESS_DENIED&quot;</code> when administrator privileges are required, <code>&quot;VAEL_WIN32_NOT_FOUND&quot;</code> if the task does not exist, or <code>&quot;VAEL_WIN32_SYSTEM&quot;</code> if <code>schtasks.exe</code> exits with an error.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { getSync } from "vael:win32/scheduler";

console.log(getSync("\\Vael\\NightlySync").enabled);
```

### register

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> register(
  options: <a class="vael-type-link" href="#registertaskoptions">RegisterTaskOptions</a>,
  registerOptions?: <a class="vael-type-link" href="#registeroptions">RegisterOptions</a>,
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Asynchronously register a scheduled task from structured options.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#registertaskoptions">RegisterTaskOptions</a></code></td><td>Task action, principal, and trigger configuration.</td></tr><tr><td><code>registerOptions</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#registeroptions">RegisterOptions</a></code></td><td>Overwrite behavior (<code>force</code>, default <code>false</code>: registering over an existing task path rejects with <code>&quot;VAEL_WIN32_ALREADY_EXISTS&quot;</code> unless <code>force: true</code> is given explicitly).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — if argument types are invalid or an options object is a <code>Proxy</code>.</li><li><code>Error</code> — with <code>code: &quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code> on non-Windows hosts, <code>&quot;VAEL_WIN32_INVALID_ARGUMENT&quot;</code> on invalid task name or XML, <code>&quot;VAEL_WIN32_ACCESS_DENIED&quot;</code> when administrator privileges are required, <code>&quot;VAEL_WIN32_NOT_FOUND&quot;</code> if the task does not exist, <code>&quot;VAEL_WIN32_ALREADY_EXISTS&quot;</code> if <code>force: false</code> and the task already exists, or <code>&quot;VAEL_WIN32_SYSTEM&quot;</code> if <code>schtasks.exe</code> exits with an error.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { register } from "vael:win32/scheduler";

await register({
  name: "\\Vael\\NightlySync",
  command: "C:\\Program Files\\Vael\\vjs.exe",
  trigger: { kind: "daily", startBoundary: "2026-01-01T03:00:00", intervalDays: 1 },
});
```

### registerSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> registerSync(
  options: <a class="vael-type-link" href="#registertaskoptions">RegisterTaskOptions</a>,
  registerOptions?: <a class="vael-type-link" href="#registeroptions">RegisterOptions</a>,
): <span class="vael-tok-kw">void</span>;</code></pre>

Synchronously register a scheduled task from structured options.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#registertaskoptions">RegisterTaskOptions</a></code></td><td>Task action, principal, and trigger configuration.</td></tr><tr><td><code>registerOptions</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#registeroptions">RegisterOptions</a></code></td><td>Overwrite behavior (<code>force</code>, default <code>false</code>: registering over an existing task path rejects with <code>&quot;VAEL_WIN32_ALREADY_EXISTS&quot;</code> unless <code>force: true</code> is given explicitly).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — if argument types are invalid or an options object is a <code>Proxy</code>.</li><li><code>Error</code> — with <code>code: &quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code> on non-Windows hosts, <code>&quot;VAEL_WIN32_INVALID_ARGUMENT&quot;</code> on invalid task name or XML, <code>&quot;VAEL_WIN32_ACCESS_DENIED&quot;</code> when administrator privileges are required, <code>&quot;VAEL_WIN32_NOT_FOUND&quot;</code> if the task does not exist, <code>&quot;VAEL_WIN32_ALREADY_EXISTS&quot;</code> if <code>force: false</code> and the task already exists, or <code>&quot;VAEL_WIN32_SYSTEM&quot;</code> if <code>schtasks.exe</code> exits with an error.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { registerSync } from "vael:win32/scheduler";

registerSync({
  name: "\\Vael\\NightlySync",
  command: "C:\\Program Files\\Vael\\vjs.exe",
  trigger: { kind: "at-startup" },
});
```

### registerXml

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> registerXml(
  name: <span class="vael-tok-kw">string</span>,
  xml: <span class="vael-tok-kw">string</span>,
  registerOptions?: <a class="vael-type-link" href="#registeroptions">RegisterOptions</a>,
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Asynchronously register a scheduled task from raw Task Scheduler XML.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Task path/name.</td></tr><tr><td><code>xml</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Task Scheduler 1.2 XML string.</td></tr><tr><td><code>registerOptions</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#registeroptions">RegisterOptions</a></code></td><td>Overwrite behavior (<code>force</code>, default <code>false</code>: registering over an existing task path rejects with <code>&quot;VAEL_WIN32_ALREADY_EXISTS&quot;</code> unless <code>force: true</code> is given explicitly).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — if argument types are invalid or an options object is a <code>Proxy</code>.</li><li><code>Error</code> — with <code>code: &quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code> on non-Windows hosts, <code>&quot;VAEL_WIN32_INVALID_ARGUMENT&quot;</code> on invalid task name or XML, <code>&quot;VAEL_WIN32_ACCESS_DENIED&quot;</code> when administrator privileges are required, <code>&quot;VAEL_WIN32_NOT_FOUND&quot;</code> if the task does not exist, <code>&quot;VAEL_WIN32_ALREADY_EXISTS&quot;</code> if <code>force: false</code> and the task already exists, or <code>&quot;VAEL_WIN32_SYSTEM&quot;</code> if <code>schtasks.exe</code> exits with an error.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { buildTaskXml, registerXml } from "vael:win32/scheduler";

const xml = buildTaskXml({
  name: "\\Vael\\Custom",
  command: "C:\\Windows\\System32\\cmd.exe",
  trigger: { kind: "at-startup" },
});
await registerXml("\\Vael\\Custom", xml);
```

### registerXmlSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> registerXmlSync(
  name: <span class="vael-tok-kw">string</span>,
  xml: <span class="vael-tok-kw">string</span>,
  registerOptions?: <a class="vael-type-link" href="#registeroptions">RegisterOptions</a>,
): <span class="vael-tok-kw">void</span>;</code></pre>

Synchronously register a scheduled task from raw Task Scheduler XML.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Task path/name.</td></tr><tr><td><code>xml</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Task Scheduler 1.2 XML string.</td></tr><tr><td><code>registerOptions</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#registeroptions">RegisterOptions</a></code></td><td>Overwrite behavior (<code>force</code>, default <code>false</code>: registering over an existing task path rejects with <code>&quot;VAEL_WIN32_ALREADY_EXISTS&quot;</code> unless <code>force: true</code> is given explicitly).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — if argument types are invalid or an options object is a <code>Proxy</code>.</li><li><code>Error</code> — with <code>code: &quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code> on non-Windows hosts, <code>&quot;VAEL_WIN32_INVALID_ARGUMENT&quot;</code> on invalid task name or XML, <code>&quot;VAEL_WIN32_ACCESS_DENIED&quot;</code> when administrator privileges are required, <code>&quot;VAEL_WIN32_NOT_FOUND&quot;</code> if the task does not exist, <code>&quot;VAEL_WIN32_ALREADY_EXISTS&quot;</code> if <code>force: false</code> and the task already exists, or <code>&quot;VAEL_WIN32_SYSTEM&quot;</code> if <code>schtasks.exe</code> exits with an error.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { buildTaskXml, registerXmlSync } from "vael:win32/scheduler";

const xml = buildTaskXml({
  name: "\\Vael\\Custom",
  command: "C:\\Windows\\System32\\cmd.exe",
  trigger: { kind: "at-startup" },
});
registerXmlSync("\\Vael\\Custom", xml);
```

### deleteTask

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> deleteTask(name: <span class="vael-tok-kw">string</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Asynchronously delete a scheduled task by name.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Task path/name.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — if argument types are invalid or an options object is a <code>Proxy</code>.</li><li><code>Error</code> — with <code>code: &quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code> on non-Windows hosts, <code>&quot;VAEL_WIN32_INVALID_ARGUMENT&quot;</code> on invalid task name, <code>&quot;VAEL_WIN32_ACCESS_DENIED&quot;</code> when administrator privileges are required, <code>&quot;VAEL_WIN32_NOT_FOUND&quot;</code> if the task does not exist, or <code>&quot;VAEL_WIN32_SYSTEM&quot;</code> if <code>schtasks.exe</code> exits with an error.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { deleteTask } from "vael:win32/scheduler";

await deleteTask("\\Vael\\NightlySync");
```

### deleteTaskSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> deleteTaskSync(name: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Synchronously delete a scheduled task by name.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Task path/name.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — if argument types are invalid or an options object is a <code>Proxy</code>.</li><li><code>Error</code> — with <code>code: &quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code> on non-Windows hosts, <code>&quot;VAEL_WIN32_INVALID_ARGUMENT&quot;</code> on invalid task name, <code>&quot;VAEL_WIN32_ACCESS_DENIED&quot;</code> when administrator privileges are required, <code>&quot;VAEL_WIN32_NOT_FOUND&quot;</code> if the task does not exist, or <code>&quot;VAEL_WIN32_SYSTEM&quot;</code> if <code>schtasks.exe</code> exits with an error.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { deleteTaskSync } from "vael:win32/scheduler";

deleteTaskSync("\\Vael\\NightlySync");
```

### run

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> run(name: <span class="vael-tok-kw">string</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Asynchronously trigger an immediate run of scheduled task `name`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Task path/name.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — if argument types are invalid or an options object is a <code>Proxy</code>.</li><li><code>Error</code> — with <code>code: &quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code> on non-Windows hosts, <code>&quot;VAEL_WIN32_INVALID_ARGUMENT&quot;</code> on invalid task name, <code>&quot;VAEL_WIN32_ACCESS_DENIED&quot;</code> when administrator privileges are required, <code>&quot;VAEL_WIN32_NOT_FOUND&quot;</code> if the task does not exist, or <code>&quot;VAEL_WIN32_SYSTEM&quot;</code> if <code>schtasks.exe</code> exits with an error.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { run } from "vael:win32/scheduler";

await run("\\Vael\\NightlySync");
```

### runSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> runSync(name: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Synchronously trigger an immediate run of scheduled task `name`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Task path/name.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — if argument types are invalid or an options object is a <code>Proxy</code>.</li><li><code>Error</code> — with <code>code: &quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code> on non-Windows hosts, <code>&quot;VAEL_WIN32_INVALID_ARGUMENT&quot;</code> on invalid task name, <code>&quot;VAEL_WIN32_ACCESS_DENIED&quot;</code> when administrator privileges are required, <code>&quot;VAEL_WIN32_NOT_FOUND&quot;</code> if the task does not exist, or <code>&quot;VAEL_WIN32_SYSTEM&quot;</code> if <code>schtasks.exe</code> exits with an error.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { runSync } from "vael:win32/scheduler";

runSync("\\Vael\\NightlySync");
```

### stop

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> stop(name: <span class="vael-tok-kw">string</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Asynchronously stop a currently running scheduled task `name`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Task path/name.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — if argument types are invalid or an options object is a <code>Proxy</code>.</li><li><code>Error</code> — with <code>code: &quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code> on non-Windows hosts, <code>&quot;VAEL_WIN32_INVALID_ARGUMENT&quot;</code> on invalid task name, <code>&quot;VAEL_WIN32_ACCESS_DENIED&quot;</code> when administrator privileges are required, <code>&quot;VAEL_WIN32_NOT_FOUND&quot;</code> if the task does not exist, or <code>&quot;VAEL_WIN32_SYSTEM&quot;</code> if <code>schtasks.exe</code> exits with an error.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { stop } from "vael:win32/scheduler";

await stop("\\Vael\\NightlySync");
```

### stopSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> stopSync(name: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Synchronously stop a currently running scheduled task `name`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Task path/name.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — if argument types are invalid or an options object is a <code>Proxy</code>.</li><li><code>Error</code> — with <code>code: &quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code> on non-Windows hosts, <code>&quot;VAEL_WIN32_INVALID_ARGUMENT&quot;</code> on invalid task name, <code>&quot;VAEL_WIN32_ACCESS_DENIED&quot;</code> when administrator privileges are required, <code>&quot;VAEL_WIN32_NOT_FOUND&quot;</code> if the task does not exist, or <code>&quot;VAEL_WIN32_SYSTEM&quot;</code> if <code>schtasks.exe</code> exits with an error.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { stopSync } from "vael:win32/scheduler";

stopSync("\\Vael\\NightlySync");
```

### setEnabled

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> setEnabled(name: <span class="vael-tok-kw">string</span>, enabled: <span class="vael-tok-kw">boolean</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Asynchronously enable or disable scheduled task `name`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Task path/name.</td></tr><tr><td><code>enabled</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><code>true</code> to enable, <code>false</code> to disable.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — if argument types are invalid or an options object is a <code>Proxy</code>.</li><li><code>Error</code> — with <code>code: &quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code> on non-Windows hosts, <code>&quot;VAEL_WIN32_INVALID_ARGUMENT&quot;</code> on invalid task name, <code>&quot;VAEL_WIN32_ACCESS_DENIED&quot;</code> when administrator privileges are required, <code>&quot;VAEL_WIN32_NOT_FOUND&quot;</code> if the task does not exist, or <code>&quot;VAEL_WIN32_SYSTEM&quot;</code> if <code>schtasks.exe</code> exits with an error.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { setEnabled } from "vael:win32/scheduler";

await setEnabled("\\Vael\\NightlySync", false);
```

### setEnabledSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> setEnabledSync(name: <span class="vael-tok-kw">string</span>, enabled: <span class="vael-tok-kw">boolean</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Synchronously enable or disable scheduled task `name`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Task path/name.</td></tr><tr><td><code>enabled</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><code>true</code> to enable, <code>false</code> to disable.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — if argument types are invalid or an options object is a <code>Proxy</code>.</li><li><code>Error</code> — with <code>code: &quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code> on non-Windows hosts, <code>&quot;VAEL_WIN32_INVALID_ARGUMENT&quot;</code> on invalid task name, <code>&quot;VAEL_WIN32_ACCESS_DENIED&quot;</code> when administrator privileges are required, <code>&quot;VAEL_WIN32_NOT_FOUND&quot;</code> if the task does not exist, or <code>&quot;VAEL_WIN32_SYSTEM&quot;</code> if <code>schtasks.exe</code> exits with an error.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { setEnabledSync } from "vael:win32/scheduler";

setEnabledSync("\\Vael\\NightlySync", true);
```

## Interfaces

### RegisterTaskOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> RegisterTaskOptions {
  name: <span class="vael-tok-kw">string</span>;
  command: <span class="vael-tok-kw">string</span>;
  arguments?: <span class="vael-tok-kw">string</span>;
  workingDir?: <span class="vael-tok-kw">string</span>;
  description?: <span class="vael-tok-kw">string</span>;
  author?: <span class="vael-tok-kw">string</span>;
  userId?: <span class="vael-tok-kw">string</span>;
  runLevelHighest?: <span class="vael-tok-kw">boolean</span>;
  enabled?: <span class="vael-tok-kw">boolean</span>;
  trigger: <a class="vael-type-link" href="#tasktrigger">TaskTrigger</a>;
}</code></pre>

Options for registering a scheduled task via `register` / `registerSync`
or generating Task Scheduler XML via `buildTaskXml`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>name</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Task path/name (e.g. <code>&quot;\\Vael\\NightlySync&quot;</code> or <code>&quot;NightlySync&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>command</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Executable command path to run.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>arguments</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Optional command-line arguments.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>workingDir</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Optional working directory.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>description</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Optional task description.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>author</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Optional task author metadata.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>userId</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Optional principal account or SID (e.g. <code>&quot;SYSTEM&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>runLevelHighest</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Run with <code>HighestAvailable</code> privileges when <code>true</code> (default: <code>false</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>enabled</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether the task starts enabled (default: <code>true</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>trigger</code> </td><td><code class="vael-type-inline"><a class="vael-type-link" href="#tasktrigger">TaskTrigger</a></code></td><td>Schedule trigger configuration.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr></tbody></table></div>

### ScheduledTaskSummary

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> ScheduledTaskSummary {
  <span class="vael-tok-kw">readonly</span> name: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> nextRunTime: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;
  <span class="vael-tok-kw">readonly</span> status: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;
}</code></pre>

Summary record returned by `list` / `listSync`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>name</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Canonical task path (<code>&quot;\\Folder\\Task&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>nextRunTime</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span></code></td><td>Next scheduled run timestamp string, or <code>null</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>status</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span></code></td><td>Task status string (<code>&quot;Ready&quot;</code>, <code>&quot;Running&quot;</code>, <code>&quot;Disabled&quot;</code>, etc.), or <code>null</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr></tbody></table></div>

### ScheduledTaskInfo

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> ScheduledTaskInfo {
  <span class="vael-tok-kw">readonly</span> name: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> command: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;
  <span class="vael-tok-kw">readonly</span> arguments: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;
  <span class="vael-tok-kw">readonly</span> workingDir: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;
  <span class="vael-tok-kw">readonly</span> description: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;
  <span class="vael-tok-kw">readonly</span> author: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;
  <span class="vael-tok-kw">readonly</span> userId: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;
  <span class="vael-tok-kw">readonly</span> enabled: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">readonly</span> runLevelHighest: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">readonly</span> rawXml: <span class="vael-tok-kw">string</span>;
}</code></pre>

Detailed scheduled task definition returned by `get` / `getSync` / `parseTaskXml`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>name</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Canonical task path (<code>&quot;\\Folder\\Task&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>command</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span></code></td><td>First <code>&lt;Exec&gt;&lt;Command&gt;</code> action, or <code>null</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>arguments</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span></code></td><td>First <code>&lt;Exec&gt;&lt;Arguments&gt;</code> string, or <code>null</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>workingDir</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span></code></td><td>First <code>&lt;Exec&gt;&lt;WorkingDirectory&gt;</code> path, or <code>null</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>description</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span></code></td><td>Task description, or <code>null</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>author</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span></code></td><td>Task author, or <code>null</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>userId</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span></code></td><td>Principal user ID, or <code>null</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>enabled</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether the task is enabled.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>runLevelHighest</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether <code>&lt;RunLevel&gt;</code> is <code>HighestAvailable</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>rawXml</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Raw Task Scheduler XML payload.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr></tbody></table></div>

### RegisterOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> RegisterOptions {
  force?: <span class="vael-tok-kw">boolean</span>;
}</code></pre>

Options controlling task registration overwrite behavior.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>force</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Replace an existing task with the same name when <code>true</code> (default: <code>false</code>; overwriting requires explicit opt-in, otherwise registration rejects with <code>&quot;VAEL_WIN32_ALREADY_EXISTS&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr></tbody></table></div>

## Type Aliases

### TaskTrigger

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> TaskTrigger =
  | {
      <span class="vael-tok-kw">readonly</span> kind: <span class="vael-tok-str">&quot;once&quot;</span>;
      <span class="vael-tok-kw">readonly</span> startBoundary: <span class="vael-tok-kw">string</span>;
    }
  | {
      <span class="vael-tok-kw">readonly</span> kind: <span class="vael-tok-str">&quot;daily&quot;</span>;
      <span class="vael-tok-kw">readonly</span> startBoundary: <span class="vael-tok-kw">string</span>;
      <span class="vael-tok-kw">readonly</span> intervalDays?: <span class="vael-tok-kw">number</span>;
    }
  | {
      <span class="vael-tok-kw">readonly</span> kind: <span class="vael-tok-str">&quot;weekly&quot;</span>;
      <span class="vael-tok-kw">readonly</span> startBoundary: <span class="vael-tok-kw">string</span>;
      <span class="vael-tok-kw">readonly</span> weeksInterval?: <span class="vael-tok-kw">number</span>;
    }
  | {
      <span class="vael-tok-kw">readonly</span> kind: <span class="vael-tok-str">&quot;at-logon&quot;</span>;
      <span class="vael-tok-kw">readonly</span> userId?: <span class="vael-tok-kw">string</span>;
    }
  | {
      <span class="vael-tok-kw">readonly</span> kind: <span class="vael-tok-str">&quot;at-startup&quot;</span>;
    };</code></pre>

Discriminated schedule trigger definition for `RegisterTaskOptions`.
