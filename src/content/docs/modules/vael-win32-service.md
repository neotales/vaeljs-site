---
title: "vael:win32/service"
description: "Windows Service Control Manager (SCM, `advapi32.dll`) management."
---

Windows Service Control Manager (SCM, `advapi32.dll`) management.

Available on native `vjs` (`vaeljs`) and `vjs-lite` (`vaeljs-lite`) runtimes
(not exposed in `wasm32` or `virtual-fs` sandboxes). On non-Windows hosts,
`isAvailable()` returns `false` and SCM operations reject/throw with
`code: "VAEL_UNSUPPORTED_PLATFORM"`. Installs no globals.

Naming note: this module repeats its noun (`deleteService`), unlike
sibling modules (`deleteTask`, `deleteKey`, `removeSecret`,
`env.remove`). The spellings are stable public API; see each
module's declarations for its verb convention.

<div class="vael-api-header-card">
  <div class="vael-api-header-row">
    <span class="vael-api-spec"><code>import ... from "vael:win32/service"</code></span>
    <div class="vael-api-pills"><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span> <span class="vael-pill vael-pill-v8">vjs (V8)</span> <span class="vael-pill vael-pill-lite">vjs-lite (QuickJS)</span></div>
  </div>
  <div class="vael-api-feature"><strong>Cargo feature:</strong> <code>vael-win32</code> (enabled by default in <code>vaeljs-core</code> and <code>vaeljs-lite-core</code>)</div>
  <div class="vael-api-note">Importable on all native OSes (<code>isAvailable()</code> returns <code>false</code> and operations throw <code>VAEL_UNSUPPORTED_PLATFORM</code> off Windows); not available on <code>wasm32</code>.</div>
</div>

## Example

```ts
import { isAvailable, list, status } from "vael:win32/service";

if (isAvailable()) {
  const all = await list();
  console.log(all.length, await status("WinRM"));
}
```

<div class="vael-api-toc">
<div class="vael-api-toc-title">API Symbols</div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Functions (21)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#isavailable"><div class="vael-api-toc-name"><code>isAvailable</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Return <code>true</code> when running on Windows where Service Control Manager APIs are available.</div></a>
<a class="vael-api-toc-item" href="#list"><div class="vael-api-toc-name"><code>list</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Asynchronously enumerate Win32 services registered with the local SCM.</div></a>
<a class="vael-api-toc-item" href="#listsync"><div class="vael-api-toc-name"><code>listSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Synchronously enumerate Win32 services registered with the local SCM.</div></a>
<a class="vael-api-toc-item" href="#status"><div class="vael-api-toc-name"><code>status</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Asynchronously query the current runtime status of service <code>name</code>.</div></a>
<a class="vael-api-toc-item" href="#statussync"><div class="vael-api-toc-name"><code>statusSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Synchronously query the current runtime status of service <code>name</code>.</div></a>
<a class="vael-api-toc-item" href="#config"><div class="vael-api-toc-name"><code>config</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Asynchronously query the registered SCM configuration of service <code>name</code>.</div></a>
<a class="vael-api-toc-item" href="#configsync"><div class="vael-api-toc-name"><code>configSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Synchronously query the registered SCM configuration of service <code>name</code>.</div></a>
<a class="vael-api-toc-item" href="#start"><div class="vael-api-toc-name"><code>start</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Asynchronously start service <code>name</code> with optional arguments.</div></a>
<a class="vael-api-toc-item" href="#startsync"><div class="vael-api-toc-name"><code>startSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Synchronously start service <code>name</code> with optional arguments.</div></a>
<a class="vael-api-toc-item" href="#stop"><div class="vael-api-toc-name"><code>stop</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Asynchronously send <code>SERVICE_CONTROL_STOP</code> to service <code>name</code>.</div></a>
<a class="vael-api-toc-item" href="#stopsync"><div class="vael-api-toc-name"><code>stopSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Synchronously send <code>SERVICE_CONTROL_STOP</code> to service <code>name</code>.</div></a>
<a class="vael-api-toc-item" href="#restart"><div class="vael-api-toc-name"><code>restart</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Asynchronously stop (if running), wait for <code>&quot;stopped&quot;</code>, start, and wait for <code>&quot;running&quot;</code> on service <code>name</code>.</div></a>
<a class="vael-api-toc-item" href="#restartsync"><div class="vael-api-toc-name"><code>restartSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Synchronously stop (if running), wait for <code>&quot;stopped&quot;</code>, start, and wait for <code>&quot;running&quot;</code> on service <code>name</code>.</div></a>
<a class="vael-api-toc-item" href="#create"><div class="vael-api-toc-name"><code>create</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Asynchronously register a new Win32 service via <code>CreateServiceW</code>.</div></a>
<a class="vael-api-toc-item" href="#createsync"><div class="vael-api-toc-name"><code>createSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Synchronously register a new Win32 service via <code>CreateServiceW</code>.</div></a>
<a class="vael-api-toc-item" href="#deleteservice"><div class="vael-api-toc-name"><code>deleteService</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Asynchronously mark service <code>name</code> for deletion via <code>DeleteService</code>.</div></a>
<a class="vael-api-toc-item" href="#deleteservicesync"><div class="vael-api-toc-name"><code>deleteServiceSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Synchronously mark service <code>name</code> for deletion via <code>DeleteService</code>.</div></a>
<a class="vael-api-toc-item" href="#setstarttype"><div class="vael-api-toc-name"><code>setStartType</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Asynchronously update the startup mode of service <code>name</code>.</div></a>
<a class="vael-api-toc-item" href="#setstarttypesync"><div class="vael-api-toc-name"><code>setStartTypeSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Synchronously update the startup mode of service <code>name</code>.</div></a>
<a class="vael-api-toc-item" href="#waitforstate"><div class="vael-api-toc-name"><code>waitForState</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Asynchronously wait until service <code>name</code> reaches <code>targetState</code> or <code>timeoutMs</code> expires.</div></a>
<a class="vael-api-toc-item" href="#waitforstatesync"><div class="vael-api-toc-name"><code>waitForStateSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Synchronously wait until service <code>name</code> reaches <code>targetState</code> or <code>timeoutMs</code> expires.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Interfaces (3)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#servicestatus"><div class="vael-api-toc-name"><code>ServiceStatus</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Runtime status snapshot of a Windows service.</div></a>
<a class="vael-api-toc-item" href="#serviceconfig"><div class="vael-api-toc-name"><code>ServiceConfig</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Registered configuration metadata of a Windows service.</div></a>
<a class="vael-api-toc-item" href="#createserviceoptions"><div class="vael-api-toc-name"><code>CreateServiceOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Options for registering a new Windows service via <code>create</code> / <code>createSync</code>.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Type Aliases (2)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#servicestate"><div class="vael-api-toc-name"><code>ServiceState</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Normalized Windows service runtime state (<code>SERVICE_STATUS_CURRENT_STATE</code>).</div></a>
<a class="vael-api-toc-item" href="#servicestarttype"><div class="vael-api-toc-name"><code>ServiceStartType</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Windows service startup mode (<code>SERVICE_*_START</code>).</div></a>
</div></div>
</div>

## Functions

### isAvailable

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> isAvailable(): <span class="vael-tok-kw">boolean</span>;</code></pre>

Return `true` when running on Windows where Service Control Manager APIs
are available.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code> — <code>true</code> on Windows, <code>false</code> otherwise.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { isAvailable } from "vael:win32/service";

console.log(isAvailable());
```

### list

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> list(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#servicestatus">ServiceStatus</a>[]&gt;;</code></pre>

Asynchronously enumerate Win32 services registered with the local SCM.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#servicestatus">ServiceStatus</a>[]&gt;</code> — Array of service status records.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — if argument types are invalid.</li><li><code>Error</code> — with <code>code: &quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code> on non-Windows hosts, <code>&quot;VAEL_WIN32_ACCESS_DENIED&quot;</code> when SCM privileges are required, or <code>&quot;VAEL_WIN32_SYSTEM&quot;</code> on Win32 SCM failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { list } from "vael:win32/service";

const services = await list();
console.log(services.filter((s) => s.state === "running").length);
```

### listSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> listSync(): <span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#servicestatus">ServiceStatus</a>[];</code></pre>

Synchronously enumerate Win32 services registered with the local SCM.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#servicestatus">ServiceStatus</a>[]</code> — Array of service status records.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — if argument types are invalid.</li><li><code>Error</code> — with <code>code: &quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code> on non-Windows hosts, <code>&quot;VAEL_WIN32_ACCESS_DENIED&quot;</code> when SCM privileges are required, or <code>&quot;VAEL_WIN32_SYSTEM&quot;</code> on Win32 SCM failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { listSync } from "vael:win32/service";

console.log(listSync().length);
```

### status

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> status(name: <span class="vael-tok-kw">string</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#servicestatus">ServiceStatus</a>&gt;;</code></pre>

Asynchronously query the current runtime status of service `name`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Service key name.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#servicestatus">ServiceStatus</a>&gt;</code> — Current service status.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — if <code>name</code> is not a string.</li><li><code>Error</code> — with <code>code: &quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code> on non-Windows hosts, <code>&quot;VAEL_WIN32_INVALID_ARGUMENT&quot;</code> on invalid service name, <code>&quot;VAEL_WIN32_ACCESS_DENIED&quot;</code> when SCM privileges are required, <code>&quot;VAEL_WIN32_NOT_FOUND&quot;</code> if the named service does not exist, or <code>&quot;VAEL_WIN32_SYSTEM&quot;</code> on Win32 SCM failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { status } from "vael:win32/service";

console.log((await status("WinRM")).state);
```

### statusSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> statusSync(name: <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#servicestatus">ServiceStatus</a>;</code></pre>

Synchronously query the current runtime status of service `name`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Service key name.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#servicestatus">ServiceStatus</a></code> — Current service status.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — if <code>name</code> is not a string.</li><li><code>Error</code> — with <code>code: &quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code> on non-Windows hosts, <code>&quot;VAEL_WIN32_INVALID_ARGUMENT&quot;</code> on invalid service name, <code>&quot;VAEL_WIN32_ACCESS_DENIED&quot;</code> when SCM privileges are required, <code>&quot;VAEL_WIN32_NOT_FOUND&quot;</code> if the named service does not exist, or <code>&quot;VAEL_WIN32_SYSTEM&quot;</code> on Win32 SCM failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { statusSync } from "vael:win32/service";

console.log(statusSync("WinRM").pid);
```

### config

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> config(name: <span class="vael-tok-kw">string</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#serviceconfig">ServiceConfig</a>&gt;;</code></pre>

Asynchronously query the registered SCM configuration of service `name`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Service key name.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#serviceconfig">ServiceConfig</a>&gt;</code> — Service configuration descriptor.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — if <code>name</code> is not a string.</li><li><code>Error</code> — with <code>code: &quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code> on non-Windows hosts, <code>&quot;VAEL_WIN32_INVALID_ARGUMENT&quot;</code> on invalid service name, <code>&quot;VAEL_WIN32_ACCESS_DENIED&quot;</code> when SCM privileges are required, <code>&quot;VAEL_WIN32_NOT_FOUND&quot;</code> if the named service does not exist, or <code>&quot;VAEL_WIN32_SYSTEM&quot;</code> on Win32 SCM failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { config } from "vael:win32/service";

console.log((await config("WinRM")).startType);
```

### configSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> configSync(name: <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#serviceconfig">ServiceConfig</a>;</code></pre>

Synchronously query the registered SCM configuration of service `name`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Service key name.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#serviceconfig">ServiceConfig</a></code> — Service configuration descriptor.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — if <code>name</code> is not a string.</li><li><code>Error</code> — with <code>code: &quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code> on non-Windows hosts, <code>&quot;VAEL_WIN32_INVALID_ARGUMENT&quot;</code> on invalid service name, <code>&quot;VAEL_WIN32_ACCESS_DENIED&quot;</code> when SCM privileges are required, <code>&quot;VAEL_WIN32_NOT_FOUND&quot;</code> if the named service does not exist, or <code>&quot;VAEL_WIN32_SYSTEM&quot;</code> on Win32 SCM failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { configSync } from "vael:win32/service";

console.log(configSync("WinRM").binaryPath);
```

### start

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> start(name: <span class="vael-tok-kw">string</span>, args?: <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[]): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Asynchronously start service `name` with optional arguments.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Service key name.</td></tr><tr><td><code>args</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[]</code></td><td>Optional startup arguments passed to <code>StartServiceW</code>.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — if <code>name</code> or <code>args</code> is invalid.</li><li><code>Error</code> — with <code>code: &quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code> on non-Windows hosts, <code>&quot;VAEL_WIN32_INVALID_ARGUMENT&quot;</code> on invalid service name or arguments, <code>&quot;VAEL_WIN32_ACCESS_DENIED&quot;</code> when SCM privileges are required, <code>&quot;VAEL_WIN32_NOT_FOUND&quot;</code> if the named service does not exist, or <code>&quot;VAEL_WIN32_SYSTEM&quot;</code> on Win32 SCM failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { start } from "vael:win32/service";

await start("VaelAgent");
```

### startSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> startSync(name: <span class="vael-tok-kw">string</span>, args?: <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[]): <span class="vael-tok-kw">void</span>;</code></pre>

Synchronously start service `name` with optional arguments.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Service key name.</td></tr><tr><td><code>args</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[]</code></td><td>Optional startup arguments passed to <code>StartServiceW</code>.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — if <code>name</code> or <code>args</code> is invalid.</li><li><code>Error</code> — with <code>code: &quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code> on non-Windows hosts, <code>&quot;VAEL_WIN32_INVALID_ARGUMENT&quot;</code> on invalid service name or arguments, <code>&quot;VAEL_WIN32_ACCESS_DENIED&quot;</code> when SCM privileges are required, <code>&quot;VAEL_WIN32_NOT_FOUND&quot;</code> if the named service does not exist, or <code>&quot;VAEL_WIN32_SYSTEM&quot;</code> on Win32 SCM failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { startSync } from "vael:win32/service";

startSync("VaelAgent", ["--foreground"]);
```

### stop

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> stop(name: <span class="vael-tok-kw">string</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#servicestatus">ServiceStatus</a>&gt;;</code></pre>

Asynchronously send `SERVICE_CONTROL_STOP` to service `name`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Service key name.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#servicestatus">ServiceStatus</a>&gt;</code> — Resulting service status snapshot.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — if <code>name</code> is not a string.</li><li><code>Error</code> — with <code>code: &quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code> on non-Windows hosts, <code>&quot;VAEL_WIN32_INVALID_ARGUMENT&quot;</code> on invalid service name, <code>&quot;VAEL_WIN32_ACCESS_DENIED&quot;</code> when SCM privileges are required, <code>&quot;VAEL_WIN32_NOT_FOUND&quot;</code> if the named service does not exist, or <code>&quot;VAEL_WIN32_SYSTEM&quot;</code> on Win32 SCM failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { stop } from "vael:win32/service";

console.log((await stop("VaelAgent")).state);
```

### stopSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> stopSync(name: <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#servicestatus">ServiceStatus</a>;</code></pre>

Synchronously send `SERVICE_CONTROL_STOP` to service `name`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Service key name.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#servicestatus">ServiceStatus</a></code> — Resulting service status snapshot.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — if <code>name</code> is not a string.</li><li><code>Error</code> — with <code>code: &quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code> on non-Windows hosts, <code>&quot;VAEL_WIN32_INVALID_ARGUMENT&quot;</code> on invalid service name, <code>&quot;VAEL_WIN32_ACCESS_DENIED&quot;</code> when SCM privileges are required, <code>&quot;VAEL_WIN32_NOT_FOUND&quot;</code> if the named service does not exist, or <code>&quot;VAEL_WIN32_SYSTEM&quot;</code> on Win32 SCM failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { stopSync } from "vael:win32/service";

console.log(stopSync("VaelAgent").state);
```

### restart

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> restart(name: <span class="vael-tok-kw">string</span>, timeoutMs?: <span class="vael-tok-kw">number</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#servicestatus">ServiceStatus</a>&gt;;</code></pre>

Asynchronously stop (if running), wait for `"stopped"`, start, and wait
for `"running"` on service `name`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Service key name.</td></tr><tr><td><code>timeoutMs</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Timeout per phase in milliseconds (default: <code>30000</code>, max <code>300000</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#servicestatus">ServiceStatus</a>&gt;</code> — Running service status.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — if <code>name</code> or <code>timeoutMs</code> is invalid.</li><li><code>RangeError</code> — if <code>timeoutMs</code> is negative or exceeds 300,000 ms.</li><li><code>Error</code> — with <code>code: &quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code> on non-Windows hosts, <code>&quot;VAEL_WIN32_INVALID_ARGUMENT&quot;</code> on invalid service name, <code>&quot;VAEL_WIN32_ACCESS_DENIED&quot;</code> when SCM privileges are required, <code>&quot;VAEL_WIN32_NOT_FOUND&quot;</code> if the named service does not exist, <code>&quot;VAEL_WIN32_TIMEOUT&quot;</code> if a wait/restart phase times out, or <code>&quot;VAEL_WIN32_SYSTEM&quot;</code> on Win32 SCM failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { restart } from "vael:win32/service";

await restart("VaelAgent", 15000);
```

### restartSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> restartSync(name: <span class="vael-tok-kw">string</span>, timeoutMs?: <span class="vael-tok-kw">number</span>): <a class="vael-type-link" href="#servicestatus">ServiceStatus</a>;</code></pre>

Synchronously stop (if running), wait for `"stopped"`, start, and wait
for `"running"` on service `name`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Service key name.</td></tr><tr><td><code>timeoutMs</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Timeout per phase in milliseconds (default: <code>30000</code>, max <code>300000</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#servicestatus">ServiceStatus</a></code> — Running service status.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — if <code>name</code> or <code>timeoutMs</code> is invalid.</li><li><code>RangeError</code> — if <code>timeoutMs</code> is negative or exceeds 300,000 ms.</li><li><code>Error</code> — with <code>code: &quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code> on non-Windows hosts, <code>&quot;VAEL_WIN32_INVALID_ARGUMENT&quot;</code> on invalid service name, <code>&quot;VAEL_WIN32_ACCESS_DENIED&quot;</code> when SCM privileges are required, <code>&quot;VAEL_WIN32_NOT_FOUND&quot;</code> if the named service does not exist, <code>&quot;VAEL_WIN32_TIMEOUT&quot;</code> if a wait/restart phase times out, or <code>&quot;VAEL_WIN32_SYSTEM&quot;</code> on Win32 SCM failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { restartSync } from "vael:win32/service";

console.log(restartSync("VaelAgent").pid);
```

### create

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> create(options: <a class="vael-type-link" href="#createserviceoptions">CreateServiceOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Asynchronously register a new Win32 service via `CreateServiceW`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#createserviceoptions">CreateServiceOptions</a></code></td><td>Service registration parameters.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — if <code>options</code> is invalid or a <code>Proxy</code>.</li><li><code>Error</code> — with <code>code: &quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code> on non-Windows hosts, <code>&quot;VAEL_WIN32_INVALID_ARGUMENT&quot;</code> on invalid service name, binary path, or start type, <code>&quot;VAEL_WIN32_ACCESS_DENIED&quot;</code> when SCM privileges are required, <code>&quot;VAEL_WIN32_ALREADY_EXISTS&quot;</code> when creating an existing service, or <code>&quot;VAEL_WIN32_SYSTEM&quot;</code> on Win32 SCM failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { create } from "vael:win32/service";

await create({
  name: "VaelAgent",
  displayName: "Vael Background Agent",
  binaryPath: "C:\\Program Files\\Vael\\agent.exe",
  startType: "auto",
});
```

### createSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> createSync(options: <a class="vael-type-link" href="#createserviceoptions">CreateServiceOptions</a>): <span class="vael-tok-kw">void</span>;</code></pre>

Synchronously register a new Win32 service via `CreateServiceW`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#createserviceoptions">CreateServiceOptions</a></code></td><td>Service registration parameters.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — if <code>options</code> is invalid or a <code>Proxy</code>.</li><li><code>Error</code> — with <code>code: &quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code> on non-Windows hosts, <code>&quot;VAEL_WIN32_INVALID_ARGUMENT&quot;</code> on invalid service name, binary path, or start type, <code>&quot;VAEL_WIN32_ACCESS_DENIED&quot;</code> when SCM privileges are required, <code>&quot;VAEL_WIN32_ALREADY_EXISTS&quot;</code> when creating an existing service, or <code>&quot;VAEL_WIN32_SYSTEM&quot;</code> on Win32 SCM failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createSync } from "vael:win32/service";

createSync({
  name: "VaelAgent",
  binaryPath: "C:\\Program Files\\Vael\\agent.exe",
  startType: "demand",
});
```

### deleteService

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> deleteService(name: <span class="vael-tok-kw">string</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Asynchronously mark service `name` for deletion via `DeleteService`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Service key name.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — if <code>name</code> is not a string.</li><li><code>Error</code> — with <code>code: &quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code> on non-Windows hosts, <code>&quot;VAEL_WIN32_INVALID_ARGUMENT&quot;</code> on invalid service name, <code>&quot;VAEL_WIN32_ACCESS_DENIED&quot;</code> when SCM privileges are required, <code>&quot;VAEL_WIN32_NOT_FOUND&quot;</code> if the named service does not exist, or <code>&quot;VAEL_WIN32_SYSTEM&quot;</code> on Win32 SCM failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { deleteService } from "vael:win32/service";

await deleteService("VaelAgent");
```

### deleteServiceSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> deleteServiceSync(name: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Synchronously mark service `name` for deletion via `DeleteService`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Service key name.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — if <code>name</code> is not a string.</li><li><code>Error</code> — with <code>code: &quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code> on non-Windows hosts, <code>&quot;VAEL_WIN32_INVALID_ARGUMENT&quot;</code> on invalid service name, <code>&quot;VAEL_WIN32_ACCESS_DENIED&quot;</code> when SCM privileges are required, <code>&quot;VAEL_WIN32_NOT_FOUND&quot;</code> if the named service does not exist, or <code>&quot;VAEL_WIN32_SYSTEM&quot;</code> on Win32 SCM failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { deleteServiceSync } from "vael:win32/service";

deleteServiceSync("VaelAgent");
```

### setStartType

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> setStartType(
  name: <span class="vael-tok-kw">string</span>,
  startType: Exclude&lt;<a class="vael-type-link" href="#servicestarttype">ServiceStartType</a>, <span class="vael-tok-str">&quot;unknown&quot;</span>&gt;,
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Asynchronously update the startup mode of service `name`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Service key name.</td></tr><tr><td><code>startType</code></td><td><code class="vael-type-inline">Exclude&lt;<a class="vael-type-link" href="#servicestarttype">ServiceStartType</a>, <span class="vael-tok-str">&quot;unknown&quot;</span>&gt;</code></td><td>Desired startup mode (<code>&quot;auto&quot;</code>, <code>&quot;demand&quot;</code>, <code>&quot;disabled&quot;</code>, ...).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — if <code>name</code> or <code>startType</code> is not a string.</li><li><code>Error</code> — with <code>code: &quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code> on non-Windows hosts, <code>&quot;VAEL_WIN32_INVALID_ARGUMENT&quot;</code> on invalid service name or start type, <code>&quot;VAEL_WIN32_ACCESS_DENIED&quot;</code> when SCM privileges are required, <code>&quot;VAEL_WIN32_NOT_FOUND&quot;</code> if the named service does not exist, or <code>&quot;VAEL_WIN32_SYSTEM&quot;</code> on Win32 SCM failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { setStartType } from "vael:win32/service";

await setStartType("VaelAgent", "disabled");
```

### setStartTypeSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> setStartTypeSync(
  name: <span class="vael-tok-kw">string</span>,
  startType: Exclude&lt;<a class="vael-type-link" href="#servicestarttype">ServiceStartType</a>, <span class="vael-tok-str">&quot;unknown&quot;</span>&gt;,
): <span class="vael-tok-kw">void</span>;</code></pre>

Synchronously update the startup mode of service `name`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Service key name.</td></tr><tr><td><code>startType</code></td><td><code class="vael-type-inline">Exclude&lt;<a class="vael-type-link" href="#servicestarttype">ServiceStartType</a>, <span class="vael-tok-str">&quot;unknown&quot;</span>&gt;</code></td><td>Desired startup mode.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — if <code>name</code> or <code>startType</code> is not a string.</li><li><code>Error</code> — with <code>code: &quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code> on non-Windows hosts, <code>&quot;VAEL_WIN32_INVALID_ARGUMENT&quot;</code> on invalid service name or start type, <code>&quot;VAEL_WIN32_ACCESS_DENIED&quot;</code> when SCM privileges are required, <code>&quot;VAEL_WIN32_NOT_FOUND&quot;</code> if the named service does not exist, or <code>&quot;VAEL_WIN32_SYSTEM&quot;</code> on Win32 SCM failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { setStartTypeSync } from "vael:win32/service";

setStartTypeSync("VaelAgent", "auto");
```

### waitForState

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> waitForState(
  name: <span class="vael-tok-kw">string</span>,
  targetState: Exclude&lt;<a class="vael-type-link" href="#servicestate">ServiceState</a>, <span class="vael-tok-str">&quot;unknown&quot;</span>&gt;,
  timeoutMs?: <span class="vael-tok-kw">number</span>,
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#servicestatus">ServiceStatus</a>&gt;;</code></pre>

Asynchronously wait until service `name` reaches `targetState` or
`timeoutMs` expires.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Service key name.</td></tr><tr><td><code>targetState</code></td><td><code class="vael-type-inline">Exclude&lt;<a class="vael-type-link" href="#servicestate">ServiceState</a>, <span class="vael-tok-str">&quot;unknown&quot;</span>&gt;</code></td><td>Desired <code>ServiceState</code>.</td></tr><tr><td><code>timeoutMs</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Maximum wait duration in milliseconds (default: <code>30000</code>, max <code>300000</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#servicestatus">ServiceStatus</a>&gt;</code> — Service status once <code>targetState</code> is reached.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — if <code>name</code> or <code>targetState</code> is invalid.</li><li><code>RangeError</code> — if <code>timeoutMs</code> is negative or exceeds 300,000 ms.</li><li><code>Error</code> — with <code>code: &quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code> on non-Windows hosts, <code>&quot;VAEL_WIN32_INVALID_ARGUMENT&quot;</code> on invalid service name or target state, <code>&quot;VAEL_WIN32_ACCESS_DENIED&quot;</code> when SCM access is denied, <code>&quot;VAEL_WIN32_NOT_FOUND&quot;</code> if the service does not exist, <code>&quot;VAEL_WIN32_TIMEOUT&quot;</code> on expiration, or <code>&quot;VAEL_WIN32_SYSTEM&quot;</code> on Win32 SCM failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { waitForState } from "vael:win32/service";

const st = await waitForState("VaelAgent", "running", 10000);
console.log(st.pid);
```

### waitForStateSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> waitForStateSync(
  name: <span class="vael-tok-kw">string</span>,
  targetState: Exclude&lt;<a class="vael-type-link" href="#servicestate">ServiceState</a>, <span class="vael-tok-str">&quot;unknown&quot;</span>&gt;,
  timeoutMs?: <span class="vael-tok-kw">number</span>,
): <a class="vael-type-link" href="#servicestatus">ServiceStatus</a>;</code></pre>

Synchronously wait until service `name` reaches `targetState` or
`timeoutMs` expires.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Service key name.</td></tr><tr><td><code>targetState</code></td><td><code class="vael-type-inline">Exclude&lt;<a class="vael-type-link" href="#servicestate">ServiceState</a>, <span class="vael-tok-str">&quot;unknown&quot;</span>&gt;</code></td><td>Desired <code>ServiceState</code>.</td></tr><tr><td><code>timeoutMs</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Maximum wait duration in milliseconds (default: <code>30000</code>, max <code>300000</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#servicestatus">ServiceStatus</a></code> — Service status once <code>targetState</code> is reached.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — if <code>name</code> or <code>targetState</code> is invalid.</li><li><code>RangeError</code> — if <code>timeoutMs</code> is negative or exceeds 300,000 ms.</li><li><code>Error</code> — with <code>code: &quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code> on non-Windows hosts, <code>&quot;VAEL_WIN32_INVALID_ARGUMENT&quot;</code> on invalid service name or target state, <code>&quot;VAEL_WIN32_ACCESS_DENIED&quot;</code> when SCM access is denied, <code>&quot;VAEL_WIN32_NOT_FOUND&quot;</code> if the service does not exist, <code>&quot;VAEL_WIN32_TIMEOUT&quot;</code> on expiration, or <code>&quot;VAEL_WIN32_SYSTEM&quot;</code> on Win32 SCM failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { waitForStateSync } from "vael:win32/service";

const st = waitForStateSync("VaelAgent", "stopped", 10000);
console.log(st.state);
```

## Interfaces

### ServiceStatus

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> ServiceStatus {
  <span class="vael-tok-kw">readonly</span> name: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> displayName: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;
  <span class="vael-tok-kw">readonly</span> state: <a class="vael-type-link" href="#servicestate">ServiceState</a>;
  <span class="vael-tok-kw">readonly</span> serviceType: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> controlsAccepted: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> win32ExitCode: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> serviceExitCode: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> checkPoint: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> waitHintMs: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> pid: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span>;
}</code></pre>

Runtime status snapshot of a Windows service.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>name</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Service key name.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>displayName</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span></code></td><td>Human-readable display name (<code>QueryServiceConfigW</code>, best effort), or <code>null</code> when unavailable (e.g. in <code>stop()</code> results, whose <code>pid</code> is also always <code>null</code> because <code>ControlService</code> does not report one).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>state</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#servicestate">ServiceState</a></code></td><td>Normalized current execution state.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>serviceType</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Raw Win32 <code>dwServiceType</code> bitmask.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>controlsAccepted</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Raw Win32 <code>dwControlsAccepted</code> bitmask.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>win32ExitCode</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Win32 exit code reported by the service.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>serviceExitCode</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Service-specific exit code.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>checkPoint</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Pending transition checkpoint counter.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>waitHintMs</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Estimated transition wait hint in milliseconds.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>pid</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span></code></td><td>Active OS PID when running, or <code>null</code> if stopped/unavailable.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr></tbody></table></div>

### ServiceConfig

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> ServiceConfig {
  <span class="vael-tok-kw">readonly</span> name: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> displayName: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> binaryPath: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> startType: <a class="vael-type-link" href="#servicestarttype">ServiceStartType</a>;
  <span class="vael-tok-kw">readonly</span> errorControl: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> serviceType: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> loadOrderGroup: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;
  <span class="vael-tok-kw">readonly</span> account: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;
}</code></pre>

Registered configuration metadata of a Windows service.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>name</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Service key name.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>displayName</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Human-readable display name.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>binaryPath</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Executable path and command-line arguments (<code>lpBinaryPathName</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>startType</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#servicestarttype">ServiceStartType</a></code></td><td>Configured startup mode.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>errorControl</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Error control severity (<code>dwErrorControl</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>serviceType</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Raw Win32 <code>dwServiceType</code> bitmask.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>loadOrderGroup</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span></code></td><td>Load order group name, or <code>null</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>account</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span></code></td><td>Logon account name (<code>lpServiceStartName</code>), or <code>null</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr></tbody></table></div>

### CreateServiceOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> CreateServiceOptions {
  name: <span class="vael-tok-kw">string</span>;
  displayName?: <span class="vael-tok-kw">string</span>;
  binaryPath: <span class="vael-tok-kw">string</span>;
  startType?: Exclude&lt;<a class="vael-type-link" href="#servicestarttype">ServiceStartType</a>, <span class="vael-tok-str">&quot;unknown&quot;</span>&gt;;
  account?: <span class="vael-tok-kw">string</span>;
  password?: <span class="vael-tok-kw">string</span>;
}</code></pre>

Options for registering a new Windows service via `create` / `createSync`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>name</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Service key name (1..=256 characters, no slashes).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>displayName</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Optional human-readable display name (defaults to <code>name</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>binaryPath</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Full executable path and optional arguments for the service binary.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>startType</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">Exclude&lt;<a class="vael-type-link" href="#servicestarttype">ServiceStartType</a>, <span class="vael-tok-str">&quot;unknown&quot;</span>&gt;</code></td><td>Startup mode (default: <code>&quot;demand&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>account</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Optional logon account (defaults to <code>LocalSystem</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>password</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Optional password for <code>account</code> (scrubbed internally after FFI call).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr></tbody></table></div>

## Type Aliases

### ServiceState

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> ServiceState =
  | <span class="vael-tok-str">&quot;stopped&quot;</span>
  | <span class="vael-tok-str">&quot;start-pending&quot;</span>
  | <span class="vael-tok-str">&quot;stop-pending&quot;</span>
  | <span class="vael-tok-str">&quot;running&quot;</span>
  | <span class="vael-tok-str">&quot;continue-pending&quot;</span>
  | <span class="vael-tok-str">&quot;pause-pending&quot;</span>
  | <span class="vael-tok-str">&quot;paused&quot;</span>
  | <span class="vael-tok-str">&quot;unknown&quot;</span>;</code></pre>

Normalized Windows service runtime state (`SERVICE_STATUS_CURRENT_STATE`).

### ServiceStartType

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> ServiceStartType = <span class="vael-tok-str">&quot;boot&quot;</span> | <span class="vael-tok-str">&quot;system&quot;</span> | <span class="vael-tok-str">&quot;auto&quot;</span> | <span class="vael-tok-str">&quot;demand&quot;</span> | <span class="vael-tok-str">&quot;disabled&quot;</span> | <span class="vael-tok-str">&quot;unknown&quot;</span>;</code></pre>

Windows service startup mode (`SERVICE_*_START`).
