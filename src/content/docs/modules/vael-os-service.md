---
title: "vael:os/service"
description: "Cross-platform operating system service management facade."
---

Cross-platform operating system service management facade.

Dispatches uniformly to `vael:linux/systemd` on Linux, `vael:darwin/launchd`
on macOS, `vael:freebsd/rc` on FreeBSD, and Windows SCM on Windows. On
unsupported platforms or scopes, `isAvailable()` returns `false` and
operations reject/throw with `.code` `"VAEL_UNSUPPORTED_PLATFORM"`. Installs
no globals.

<div class="vael-api-header-card">
  <div class="vael-api-header-row">
    <span class="vael-api-spec"><code>import ... from "vael:os/service"</code></span>
    <div class="vael-api-pills"><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span> <span class="vael-pill vael-pill-v8">vjs (V8)</span> <span class="vael-pill vael-pill-lite">vjs-lite (QuickJS)</span></div>
  </div>
  <div class="vael-api-feature"><strong>Cargo feature:</strong> <code>vael-os-facades</code> (enabled by default in <code>vaeljs-core</code> and <code>vaeljs-lite-core</code>)</div>
  <div class="vael-api-note">Native <code>vjs</code> and <code>vjs-lite</code> cross-platform facade; not available on <code>wasm32</code>.</div>
</div>

## Example

```ts
import { isAvailable, list, status } from "vael:os/service";

if (isAvailable()) {
  const services = await list("system");
  console.log("Services:", services.length);
  if (services.length > 0) {
    console.log(await status("system", services[0].name));
  }
}
```

`*Sync` methods are capped at 2 seconds and throw `VAEL_SERVICE_TIMEOUT`.
A sync timeout only stops waiting: the backend service state is left
indeterminate, and a restart whose stop already exceeded the deadline does
not continue on to start the service. At most 16 synchronous helpers run at
once; further sync calls throw `VAEL_SERVICE_BUSY` immediately.
Prefer the async methods. This module is a normalizing facade over
`vael:linux/systemd`, `vael:darwin/launchd`, `vael:freebsd/rc`, and Windows
SCM; those modules keep the richer platform records and error codes.
`list` defaults `scope` to `"system"`. Other methods take an explicit `scope` so the
target is explicit. Sync methods block the caller.

<div class="vael-api-toc">
<div class="vael-api-toc-title">API Symbols</div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Functions (21)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#isavailable"><div class="vael-api-toc-name"><code>isAvailable</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Return <code>true</code> when an OS service manager backend is available on this host.</div></a>
<a class="vael-api-toc-item" href="#list"><div class="vael-api-toc-name"><code>list</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Asynchronously list services visible in <code>scope</code>.</div></a>
<a class="vael-api-toc-item" href="#listsync"><div class="vael-api-toc-name"><code>listSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Synchronously list services visible in <code>scope</code>.</div></a>
<a class="vael-api-toc-item" href="#status"><div class="vael-api-toc-name"><code>status</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Asynchronously query status for <code>name</code> in <code>scope</code>.</div></a>
<a class="vael-api-toc-item" href="#statussync"><div class="vael-api-toc-name"><code>statusSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Synchronously query status for <code>name</code> in <code>scope</code>.</div></a>
<a class="vael-api-toc-item" href="#isactive"><div class="vael-api-toc-name"><code>isActive</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Asynchronously check whether <code>name</code> is currently running/active.</div></a>
<a class="vael-api-toc-item" href="#isactivesync"><div class="vael-api-toc-name"><code>isActiveSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Synchronously check whether <code>name</code> is currently running/active.</div></a>
<a class="vael-api-toc-item" href="#isenabled"><div class="vael-api-toc-name"><code>isEnabled</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Asynchronously check whether <code>name</code> is enabled for automatic startup.</div></a>
<a class="vael-api-toc-item" href="#isenabledsync"><div class="vael-api-toc-name"><code>isEnabledSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Synchronously check whether <code>name</code> is enabled for automatic startup.</div></a>
<a class="vael-api-toc-item" href="#start"><div class="vael-api-toc-name"><code>start</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Asynchronously start service <code>name</code>.</div></a>
<a class="vael-api-toc-item" href="#startsync"><div class="vael-api-toc-name"><code>startSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Synchronously start service <code>name</code>.</div></a>
<a class="vael-api-toc-item" href="#stop"><div class="vael-api-toc-name"><code>stop</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Asynchronously stop service <code>name</code>.</div></a>
<a class="vael-api-toc-item" href="#stopsync"><div class="vael-api-toc-name"><code>stopSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Synchronously stop service <code>name</code>.</div></a>
<a class="vael-api-toc-item" href="#restart"><div class="vael-api-toc-name"><code>restart</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Asynchronously restart service <code>name</code>.</div></a>
<a class="vael-api-toc-item" href="#restartsync"><div class="vael-api-toc-name"><code>restartSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Synchronously restart service <code>name</code>.</div></a>
<a class="vael-api-toc-item" href="#reload"><div class="vael-api-toc-name"><code>reload</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Asynchronously reload configuration for service <code>name</code>.</div></a>
<a class="vael-api-toc-item" href="#reloadsync"><div class="vael-api-toc-name"><code>reloadSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Synchronously reload configuration for service <code>name</code>.</div></a>
<a class="vael-api-toc-item" href="#enable"><div class="vael-api-toc-name"><code>enable</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Asynchronously enable automatic startup for service <code>name</code>.</div></a>
<a class="vael-api-toc-item" href="#enablesync"><div class="vael-api-toc-name"><code>enableSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Synchronously enable automatic startup for service <code>name</code>.</div></a>
<a class="vael-api-toc-item" href="#disable"><div class="vael-api-toc-name"><code>disable</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Asynchronously disable automatic startup for service <code>name</code>.</div></a>
<a class="vael-api-toc-item" href="#disablesync"><div class="vael-api-toc-name"><code>disableSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Synchronously disable automatic startup for service <code>name</code>.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Interfaces (1)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#serviceinfo"><div class="vael-api-toc-name"><code>ServiceInfo</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Normalized service status summary.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Type Aliases (2)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#servicescope"><div class="vael-api-toc-name"><code>ServiceScope</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Target service manager scope (<code>&quot;system&quot;</code> or <code>&quot;user&quot;</code>).</div></a>
<a class="vael-api-toc-item" href="#servicestate"><div class="vael-api-toc-name"><code>ServiceState</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Normalized cross-platform service lifecycle state.</div></a>
</div></div>
</div>

## Functions

### isAvailable

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> isAvailable(): <span class="vael-tok-kw">boolean</span>;</code></pre>

Return `true` when an OS service manager backend is available on this host.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code> — <code>true</code> if supported and active, <code>false</code> otherwise.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { isAvailable } from "vael:os/service";

console.log("OS service manager available:", isAvailable());
```

### list

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> list(scope?: <a class="vael-type-link" href="#servicescope">ServiceScope</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#serviceinfo">ServiceInfo</a>[]&gt;;</code></pre>

Asynchronously list services visible in `scope`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>scope</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#servicescope">ServiceScope</a></code></td><td><code>&quot;system&quot;</code> or <code>&quot;user&quot;</code> (defaults to <code>&quot;system&quot;</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#serviceinfo">ServiceInfo</a>[]&gt;</code> — Promise resolving to an array of <code>ServiceInfo</code> records.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>scope</code> is provided and is not <code>&quot;system&quot;</code> or <code>&quot;user&quot;</code>.</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code>, <code>&quot;VAEL_SERVICE_UNAVAILABLE&quot;</code>, <code>&quot;VAEL_SERVICE_PERMISSION_DENIED&quot;</code>, <code>&quot;VAEL_SERVICE_LIMIT_EXCEEDED&quot;</code>, <code>&quot;VAEL_SERVICE_COMMAND_FAILED&quot;</code>, <code>&quot;VAEL_SERVICE_TIMEOUT&quot;</code>, or <code>&quot;VAEL_SERVICE_SYSTEM&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { isAvailable, list } from "vael:os/service";

if (isAvailable()) {
  console.log(await list("system"));
}
```

### listSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> listSync(scope?: <a class="vael-type-link" href="#servicescope">ServiceScope</a>): <span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#serviceinfo">ServiceInfo</a>[];</code></pre>

Synchronously list services visible in `scope`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>scope</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#servicescope">ServiceScope</a></code></td><td><code>&quot;system&quot;</code> or <code>&quot;user&quot;</code> (defaults to <code>&quot;system&quot;</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#serviceinfo">ServiceInfo</a>[]</code> — Frozen array of <code>ServiceInfo</code> records.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>scope</code> is provided and is not <code>&quot;system&quot;</code> or <code>&quot;user&quot;</code>.</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code>, <code>&quot;VAEL_SERVICE_UNAVAILABLE&quot;</code>, <code>&quot;VAEL_SERVICE_PERMISSION_DENIED&quot;</code>, <code>&quot;VAEL_SERVICE_LIMIT_EXCEEDED&quot;</code>, <code>&quot;VAEL_SERVICE_COMMAND_FAILED&quot;</code>, <code>&quot;VAEL_SERVICE_TIMEOUT&quot;</code>, or <code>&quot;VAEL_SERVICE_SYSTEM&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { isAvailable, listSync } from "vael:os/service";

if (isAvailable()) {
  console.log(listSync("system").length);
}
```

### status

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> status(scope: <a class="vael-type-link" href="#servicescope">ServiceScope</a>, name: <span class="vael-tok-kw">string</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#serviceinfo">ServiceInfo</a>&gt;;</code></pre>

Asynchronously query status for `name` in `scope`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>scope</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#servicescope">ServiceScope</a></code></td><td><code>&quot;system&quot;</code> or <code>&quot;user&quot;</code>.</td></tr><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Validated service/unit/label identifier.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#serviceinfo">ServiceInfo</a>&gt;</code> — Promise resolving to <code>ServiceInfo</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>scope</code> is not <code>&quot;system&quot;</code> or <code>&quot;user&quot;</code>, or <code>name</code> is not a string.</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code>, <code>&quot;VAEL_SERVICE_UNAVAILABLE&quot;</code>, <code>&quot;VAEL_SERVICE_INVALID_INPUT&quot;</code>, <code>&quot;VAEL_SERVICE_NOT_FOUND&quot;</code>, <code>&quot;VAEL_SERVICE_PERMISSION_DENIED&quot;</code>, <code>&quot;VAEL_SERVICE_LIMIT_EXCEEDED&quot;</code>, <code>&quot;VAEL_SERVICE_COMMAND_FAILED&quot;</code>, <code>&quot;VAEL_SERVICE_TIMEOUT&quot;</code>, or <code>&quot;VAEL_SERVICE_SYSTEM&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { isAvailable, status } from "vael:os/service";

if (isAvailable()) {
  console.log(await status("system", "sshd"));
}
```

### statusSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> statusSync(scope: <a class="vael-type-link" href="#servicescope">ServiceScope</a>, name: <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#serviceinfo">ServiceInfo</a>;</code></pre>

Synchronously query status for `name` in `scope`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>scope</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#servicescope">ServiceScope</a></code></td><td><code>&quot;system&quot;</code> or <code>&quot;user&quot;</code>.</td></tr><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Validated service/unit/label identifier.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#serviceinfo">ServiceInfo</a></code> — <code>ServiceInfo</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>scope</code> is not <code>&quot;system&quot;</code> or <code>&quot;user&quot;</code>, or <code>name</code> is not a string.</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code>, <code>&quot;VAEL_SERVICE_UNAVAILABLE&quot;</code>, <code>&quot;VAEL_SERVICE_INVALID_INPUT&quot;</code>, <code>&quot;VAEL_SERVICE_NOT_FOUND&quot;</code>, <code>&quot;VAEL_SERVICE_PERMISSION_DENIED&quot;</code>, <code>&quot;VAEL_SERVICE_LIMIT_EXCEEDED&quot;</code>, <code>&quot;VAEL_SERVICE_COMMAND_FAILED&quot;</code>, <code>&quot;VAEL_SERVICE_TIMEOUT&quot;</code>, or <code>&quot;VAEL_SERVICE_SYSTEM&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { isAvailable, statusSync } from "vael:os/service";

if (isAvailable()) {
  console.log(statusSync("system", "sshd").state);
}
```

### isActive

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> isActive(scope: <a class="vael-type-link" href="#servicescope">ServiceScope</a>, name: <span class="vael-tok-kw">string</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;;</code></pre>

Asynchronously check whether `name` is currently running/active.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>scope</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#servicescope">ServiceScope</a></code></td><td><code>&quot;system&quot;</code> or <code>&quot;user&quot;</code>.</td></tr><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Validated service/unit/label identifier.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;</code> — Promise resolving to <code>true</code> if active, <code>false</code> otherwise.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>scope</code> is not <code>&quot;system&quot;</code> or <code>&quot;user&quot;</code>, or <code>name</code> is not a string.</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code>, <code>&quot;VAEL_SERVICE_UNAVAILABLE&quot;</code>, <code>&quot;VAEL_SERVICE_INVALID_INPUT&quot;</code>, <code>&quot;VAEL_SERVICE_NOT_FOUND&quot;</code>, <code>&quot;VAEL_SERVICE_PERMISSION_DENIED&quot;</code>, <code>&quot;VAEL_SERVICE_LIMIT_EXCEEDED&quot;</code>, <code>&quot;VAEL_SERVICE_COMMAND_FAILED&quot;</code>, <code>&quot;VAEL_SERVICE_TIMEOUT&quot;</code>, or <code>&quot;VAEL_SERVICE_SYSTEM&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { isActive, isAvailable } from "vael:os/service";

if (isAvailable()) {
  console.log(await isActive("system", "sshd"));
}
```

### isActiveSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> isActiveSync(scope: <a class="vael-type-link" href="#servicescope">ServiceScope</a>, name: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">boolean</span>;</code></pre>

Synchronously check whether `name` is currently running/active.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>scope</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#servicescope">ServiceScope</a></code></td><td><code>&quot;system&quot;</code> or <code>&quot;user&quot;</code>.</td></tr><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Validated service/unit/label identifier.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code> — <code>true</code> if active, <code>false</code> otherwise.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>scope</code> is not <code>&quot;system&quot;</code> or <code>&quot;user&quot;</code>, or <code>name</code> is not a string.</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code>, <code>&quot;VAEL_SERVICE_UNAVAILABLE&quot;</code>, <code>&quot;VAEL_SERVICE_INVALID_INPUT&quot;</code>, <code>&quot;VAEL_SERVICE_NOT_FOUND&quot;</code>, <code>&quot;VAEL_SERVICE_PERMISSION_DENIED&quot;</code>, <code>&quot;VAEL_SERVICE_LIMIT_EXCEEDED&quot;</code>, <code>&quot;VAEL_SERVICE_COMMAND_FAILED&quot;</code>, <code>&quot;VAEL_SERVICE_TIMEOUT&quot;</code>, or <code>&quot;VAEL_SERVICE_SYSTEM&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { isActiveSync, isAvailable } from "vael:os/service";

if (isAvailable()) {
  console.log(isActiveSync("system", "sshd"));
}
```

### isEnabled

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> isEnabled(scope: <a class="vael-type-link" href="#servicescope">ServiceScope</a>, name: <span class="vael-tok-kw">string</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;;</code></pre>

Asynchronously check whether `name` is enabled for automatic startup.

Not supported on macOS (`launchd` does not expose a direct equivalent),
where it rejects with `"VAEL_UNSUPPORTED_PLATFORM"`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>scope</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#servicescope">ServiceScope</a></code></td><td><code>&quot;system&quot;</code> or <code>&quot;user&quot;</code>.</td></tr><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Validated service/unit/label identifier.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;</code> — Promise resolving to <code>true</code> if enabled, <code>false</code> otherwise.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>scope</code> is not <code>&quot;system&quot;</code> or <code>&quot;user&quot;</code>, or <code>name</code> is not a string.</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code> (including on macOS), <code>&quot;VAEL_SERVICE_UNAVAILABLE&quot;</code>, <code>&quot;VAEL_SERVICE_INVALID_INPUT&quot;</code>, <code>&quot;VAEL_SERVICE_NOT_FOUND&quot;</code>, <code>&quot;VAEL_SERVICE_PERMISSION_DENIED&quot;</code>, <code>&quot;VAEL_SERVICE_LIMIT_EXCEEDED&quot;</code>, <code>&quot;VAEL_SERVICE_COMMAND_FAILED&quot;</code>, <code>&quot;VAEL_SERVICE_TIMEOUT&quot;</code>, or <code>&quot;VAEL_SERVICE_SYSTEM&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { isAvailable, isEnabled } from "vael:os/service";

if (isAvailable()) {
  console.log(await isEnabled("system", "sshd"));
}
```

### isEnabledSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> isEnabledSync(scope: <a class="vael-type-link" href="#servicescope">ServiceScope</a>, name: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">boolean</span>;</code></pre>

Synchronously check whether `name` is enabled for automatic startup.

Not supported on macOS (`launchd` does not expose a direct equivalent),
where it throws `"VAEL_UNSUPPORTED_PLATFORM"`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>scope</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#servicescope">ServiceScope</a></code></td><td><code>&quot;system&quot;</code> or <code>&quot;user&quot;</code>.</td></tr><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Validated service/unit/label identifier.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code> — <code>true</code> if enabled, <code>false</code> otherwise.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>scope</code> is not <code>&quot;system&quot;</code> or <code>&quot;user&quot;</code>, or <code>name</code> is not a string.</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code> (including on macOS), <code>&quot;VAEL_SERVICE_UNAVAILABLE&quot;</code>, <code>&quot;VAEL_SERVICE_INVALID_INPUT&quot;</code>, <code>&quot;VAEL_SERVICE_NOT_FOUND&quot;</code>, <code>&quot;VAEL_SERVICE_PERMISSION_DENIED&quot;</code>, <code>&quot;VAEL_SERVICE_LIMIT_EXCEEDED&quot;</code>, <code>&quot;VAEL_SERVICE_COMMAND_FAILED&quot;</code>, <code>&quot;VAEL_SERVICE_TIMEOUT&quot;</code>, or <code>&quot;VAEL_SERVICE_SYSTEM&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { isAvailable, isEnabledSync } from "vael:os/service";

if (isAvailable()) {
  console.log(isEnabledSync("system", "sshd"));
}
```

### start

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> start(scope: <a class="vael-type-link" href="#servicescope">ServiceScope</a>, name: <span class="vael-tok-kw">string</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Asynchronously start service `name`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>scope</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#servicescope">ServiceScope</a></code></td><td><code>&quot;system&quot;</code> or <code>&quot;user&quot;</code>.</td></tr><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Validated service/unit/label identifier.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>scope</code> is not <code>&quot;system&quot;</code> or <code>&quot;user&quot;</code>, or <code>name</code> is not a string.</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code>, <code>&quot;VAEL_SERVICE_UNAVAILABLE&quot;</code>, <code>&quot;VAEL_SERVICE_INVALID_INPUT&quot;</code>, <code>&quot;VAEL_SERVICE_NOT_FOUND&quot;</code>, <code>&quot;VAEL_SERVICE_PERMISSION_DENIED&quot;</code>, <code>&quot;VAEL_SERVICE_LIMIT_EXCEEDED&quot;</code>, <code>&quot;VAEL_SERVICE_COMMAND_FAILED&quot;</code>, <code>&quot;VAEL_SERVICE_TIMEOUT&quot;</code>, or <code>&quot;VAEL_SERVICE_SYSTEM&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { isAvailable, start } from "vael:os/service";

if (isAvailable()) {
  await start("user", "my-worker");
}
```

### startSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> startSync(scope: <a class="vael-type-link" href="#servicescope">ServiceScope</a>, name: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Synchronously start service `name`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>scope</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#servicescope">ServiceScope</a></code></td><td><code>&quot;system&quot;</code> or <code>&quot;user&quot;</code>.</td></tr><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Validated service/unit/label identifier.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>scope</code> is not <code>&quot;system&quot;</code> or <code>&quot;user&quot;</code>, or <code>name</code> is not a string.</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code>, <code>&quot;VAEL_SERVICE_UNAVAILABLE&quot;</code>, <code>&quot;VAEL_SERVICE_INVALID_INPUT&quot;</code>, <code>&quot;VAEL_SERVICE_NOT_FOUND&quot;</code>, <code>&quot;VAEL_SERVICE_PERMISSION_DENIED&quot;</code>, <code>&quot;VAEL_SERVICE_LIMIT_EXCEEDED&quot;</code>, <code>&quot;VAEL_SERVICE_COMMAND_FAILED&quot;</code>, <code>&quot;VAEL_SERVICE_TIMEOUT&quot;</code>, or <code>&quot;VAEL_SERVICE_SYSTEM&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { isAvailable, startSync } from "vael:os/service";

if (isAvailable()) {
  startSync("user", "my-worker");
}
```

### stop

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> stop(scope: <a class="vael-type-link" href="#servicescope">ServiceScope</a>, name: <span class="vael-tok-kw">string</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Asynchronously stop service `name`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>scope</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#servicescope">ServiceScope</a></code></td><td><code>&quot;system&quot;</code> or <code>&quot;user&quot;</code>.</td></tr><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Validated service/unit/label identifier.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>scope</code> is not <code>&quot;system&quot;</code> or <code>&quot;user&quot;</code>, or <code>name</code> is not a string.</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code>, <code>&quot;VAEL_SERVICE_UNAVAILABLE&quot;</code>, <code>&quot;VAEL_SERVICE_INVALID_INPUT&quot;</code>, <code>&quot;VAEL_SERVICE_NOT_FOUND&quot;</code>, <code>&quot;VAEL_SERVICE_PERMISSION_DENIED&quot;</code>, <code>&quot;VAEL_SERVICE_LIMIT_EXCEEDED&quot;</code>, <code>&quot;VAEL_SERVICE_COMMAND_FAILED&quot;</code>, <code>&quot;VAEL_SERVICE_TIMEOUT&quot;</code>, or <code>&quot;VAEL_SERVICE_SYSTEM&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { isAvailable, stop } from "vael:os/service";

if (isAvailable()) {
  await stop("user", "my-worker");
}
```

### stopSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> stopSync(scope: <a class="vael-type-link" href="#servicescope">ServiceScope</a>, name: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Synchronously stop service `name`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>scope</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#servicescope">ServiceScope</a></code></td><td><code>&quot;system&quot;</code> or <code>&quot;user&quot;</code>.</td></tr><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Validated service/unit/label identifier.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>scope</code> is not <code>&quot;system&quot;</code> or <code>&quot;user&quot;</code>, or <code>name</code> is not a string.</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code>, <code>&quot;VAEL_SERVICE_UNAVAILABLE&quot;</code>, <code>&quot;VAEL_SERVICE_INVALID_INPUT&quot;</code>, <code>&quot;VAEL_SERVICE_NOT_FOUND&quot;</code>, <code>&quot;VAEL_SERVICE_PERMISSION_DENIED&quot;</code>, <code>&quot;VAEL_SERVICE_LIMIT_EXCEEDED&quot;</code>, <code>&quot;VAEL_SERVICE_COMMAND_FAILED&quot;</code>, <code>&quot;VAEL_SERVICE_TIMEOUT&quot;</code>, or <code>&quot;VAEL_SERVICE_SYSTEM&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { isAvailable, stopSync } from "vael:os/service";

if (isAvailable()) {
  stopSync("user", "my-worker");
}
```

### restart

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> restart(scope: <a class="vael-type-link" href="#servicescope">ServiceScope</a>, name: <span class="vael-tok-kw">string</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Asynchronously restart service `name`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>scope</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#servicescope">ServiceScope</a></code></td><td><code>&quot;system&quot;</code> or <code>&quot;user&quot;</code>.</td></tr><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Validated service/unit/label identifier.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>scope</code> is not <code>&quot;system&quot;</code> or <code>&quot;user&quot;</code>, or <code>name</code> is not a string.</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code>, <code>&quot;VAEL_SERVICE_UNAVAILABLE&quot;</code>, <code>&quot;VAEL_SERVICE_INVALID_INPUT&quot;</code>, <code>&quot;VAEL_SERVICE_NOT_FOUND&quot;</code>, <code>&quot;VAEL_SERVICE_PERMISSION_DENIED&quot;</code>, <code>&quot;VAEL_SERVICE_LIMIT_EXCEEDED&quot;</code>, <code>&quot;VAEL_SERVICE_COMMAND_FAILED&quot;</code>, <code>&quot;VAEL_SERVICE_TIMEOUT&quot;</code>, or <code>&quot;VAEL_SERVICE_SYSTEM&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { isAvailable, restart } from "vael:os/service";

if (isAvailable()) {
  await restart("user", "my-worker");
}
```

### restartSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> restartSync(scope: <a class="vael-type-link" href="#servicescope">ServiceScope</a>, name: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Synchronously restart service `name`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>scope</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#servicescope">ServiceScope</a></code></td><td><code>&quot;system&quot;</code> or <code>&quot;user&quot;</code>.</td></tr><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Validated service/unit/label identifier.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>scope</code> is not <code>&quot;system&quot;</code> or <code>&quot;user&quot;</code>, or <code>name</code> is not a string.</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code>, <code>&quot;VAEL_SERVICE_UNAVAILABLE&quot;</code>, <code>&quot;VAEL_SERVICE_INVALID_INPUT&quot;</code>, <code>&quot;VAEL_SERVICE_NOT_FOUND&quot;</code>, <code>&quot;VAEL_SERVICE_PERMISSION_DENIED&quot;</code>, <code>&quot;VAEL_SERVICE_LIMIT_EXCEEDED&quot;</code>, <code>&quot;VAEL_SERVICE_COMMAND_FAILED&quot;</code>, <code>&quot;VAEL_SERVICE_TIMEOUT&quot;</code>, or <code>&quot;VAEL_SERVICE_SYSTEM&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { isAvailable, restartSync } from "vael:os/service";

if (isAvailable()) {
  restartSync("user", "my-worker");
}
```

### reload

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> reload(scope: <a class="vael-type-link" href="#servicescope">ServiceScope</a>, name: <span class="vael-tok-kw">string</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Asynchronously reload configuration for service `name`.

Not supported on macOS (`launchd` has no generic reload verb) or Windows
(SCM has no generic reload verb), where it rejects with
`"VAEL_UNSUPPORTED_PLATFORM"`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>scope</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#servicescope">ServiceScope</a></code></td><td><code>&quot;system&quot;</code> or <code>&quot;user&quot;</code>.</td></tr><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Validated service/unit/label identifier.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>scope</code> is not <code>&quot;system&quot;</code> or <code>&quot;user&quot;</code>, or <code>name</code> is not a string.</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code> (including on macOS and Windows), <code>&quot;VAEL_SERVICE_UNAVAILABLE&quot;</code>, <code>&quot;VAEL_SERVICE_INVALID_INPUT&quot;</code>, <code>&quot;VAEL_SERVICE_NOT_FOUND&quot;</code>, <code>&quot;VAEL_SERVICE_PERMISSION_DENIED&quot;</code>, <code>&quot;VAEL_SERVICE_LIMIT_EXCEEDED&quot;</code>, <code>&quot;VAEL_SERVICE_COMMAND_FAILED&quot;</code>, <code>&quot;VAEL_SERVICE_TIMEOUT&quot;</code>, or <code>&quot;VAEL_SERVICE_SYSTEM&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { isAvailable, reload } from "vael:os/service";

if (isAvailable()) {
  await reload("user", "my-worker");
}
```

### reloadSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> reloadSync(scope: <a class="vael-type-link" href="#servicescope">ServiceScope</a>, name: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Synchronously reload configuration for service `name`.

Not supported on macOS (`launchd` has no generic reload verb) or Windows
(SCM has no generic reload verb), where it throws
`"VAEL_UNSUPPORTED_PLATFORM"`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>scope</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#servicescope">ServiceScope</a></code></td><td><code>&quot;system&quot;</code> or <code>&quot;user&quot;</code>.</td></tr><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Validated service/unit/label identifier.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>scope</code> is not <code>&quot;system&quot;</code> or <code>&quot;user&quot;</code>, or <code>name</code> is not a string.</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code> (including on macOS and Windows), <code>&quot;VAEL_SERVICE_UNAVAILABLE&quot;</code>, <code>&quot;VAEL_SERVICE_INVALID_INPUT&quot;</code>, <code>&quot;VAEL_SERVICE_NOT_FOUND&quot;</code>, <code>&quot;VAEL_SERVICE_PERMISSION_DENIED&quot;</code>, <code>&quot;VAEL_SERVICE_LIMIT_EXCEEDED&quot;</code>, <code>&quot;VAEL_SERVICE_COMMAND_FAILED&quot;</code>, <code>&quot;VAEL_SERVICE_TIMEOUT&quot;</code>, or <code>&quot;VAEL_SERVICE_SYSTEM&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { isAvailable, reloadSync } from "vael:os/service";

if (isAvailable()) {
  reloadSync("user", "my-worker");
}
```

### enable

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> enable(scope: <a class="vael-type-link" href="#servicescope">ServiceScope</a>, name: <span class="vael-tok-kw">string</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Asynchronously enable automatic startup for service `name`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>scope</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#servicescope">ServiceScope</a></code></td><td><code>&quot;system&quot;</code> or <code>&quot;user&quot;</code>.</td></tr><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Validated service/unit/label identifier.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>scope</code> is not <code>&quot;system&quot;</code> or <code>&quot;user&quot;</code>, or <code>name</code> is not a string.</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code>, <code>&quot;VAEL_SERVICE_UNAVAILABLE&quot;</code>, <code>&quot;VAEL_SERVICE_INVALID_INPUT&quot;</code>, <code>&quot;VAEL_SERVICE_NOT_FOUND&quot;</code>, <code>&quot;VAEL_SERVICE_PERMISSION_DENIED&quot;</code>, <code>&quot;VAEL_SERVICE_LIMIT_EXCEEDED&quot;</code>, <code>&quot;VAEL_SERVICE_COMMAND_FAILED&quot;</code>, <code>&quot;VAEL_SERVICE_TIMEOUT&quot;</code>, or <code>&quot;VAEL_SERVICE_SYSTEM&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { enable, isAvailable } from "vael:os/service";

if (isAvailable()) {
  await enable("user", "my-worker");
}
```

### enableSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> enableSync(scope: <a class="vael-type-link" href="#servicescope">ServiceScope</a>, name: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Synchronously enable automatic startup for service `name`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>scope</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#servicescope">ServiceScope</a></code></td><td><code>&quot;system&quot;</code> or <code>&quot;user&quot;</code>.</td></tr><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Validated service/unit/label identifier.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>scope</code> is not <code>&quot;system&quot;</code> or <code>&quot;user&quot;</code>, or <code>name</code> is not a string.</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code>, <code>&quot;VAEL_SERVICE_UNAVAILABLE&quot;</code>, <code>&quot;VAEL_SERVICE_INVALID_INPUT&quot;</code>, <code>&quot;VAEL_SERVICE_NOT_FOUND&quot;</code>, <code>&quot;VAEL_SERVICE_PERMISSION_DENIED&quot;</code>, <code>&quot;VAEL_SERVICE_LIMIT_EXCEEDED&quot;</code>, <code>&quot;VAEL_SERVICE_COMMAND_FAILED&quot;</code>, <code>&quot;VAEL_SERVICE_TIMEOUT&quot;</code>, or <code>&quot;VAEL_SERVICE_SYSTEM&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { enableSync, isAvailable } from "vael:os/service";

if (isAvailable()) {
  enableSync("user", "my-worker");
}
```

### disable

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> disable(scope: <a class="vael-type-link" href="#servicescope">ServiceScope</a>, name: <span class="vael-tok-kw">string</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Asynchronously disable automatic startup for service `name`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>scope</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#servicescope">ServiceScope</a></code></td><td><code>&quot;system&quot;</code> or <code>&quot;user&quot;</code>.</td></tr><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Validated service/unit/label identifier.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>scope</code> is not <code>&quot;system&quot;</code> or <code>&quot;user&quot;</code>, or <code>name</code> is not a string.</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code>, <code>&quot;VAEL_SERVICE_UNAVAILABLE&quot;</code>, <code>&quot;VAEL_SERVICE_INVALID_INPUT&quot;</code>, <code>&quot;VAEL_SERVICE_NOT_FOUND&quot;</code>, <code>&quot;VAEL_SERVICE_PERMISSION_DENIED&quot;</code>, <code>&quot;VAEL_SERVICE_LIMIT_EXCEEDED&quot;</code>, <code>&quot;VAEL_SERVICE_COMMAND_FAILED&quot;</code>, <code>&quot;VAEL_SERVICE_TIMEOUT&quot;</code>, or <code>&quot;VAEL_SERVICE_SYSTEM&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { disable, isAvailable } from "vael:os/service";

if (isAvailable()) {
  await disable("user", "my-worker");
}
```

### disableSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> disableSync(scope: <a class="vael-type-link" href="#servicescope">ServiceScope</a>, name: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Synchronously disable automatic startup for service `name`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>scope</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#servicescope">ServiceScope</a></code></td><td><code>&quot;system&quot;</code> or <code>&quot;user&quot;</code>.</td></tr><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Validated service/unit/label identifier.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>scope</code> is not <code>&quot;system&quot;</code> or <code>&quot;user&quot;</code>, or <code>name</code> is not a string.</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code>, <code>&quot;VAEL_SERVICE_UNAVAILABLE&quot;</code>, <code>&quot;VAEL_SERVICE_INVALID_INPUT&quot;</code>, <code>&quot;VAEL_SERVICE_NOT_FOUND&quot;</code>, <code>&quot;VAEL_SERVICE_PERMISSION_DENIED&quot;</code>, <code>&quot;VAEL_SERVICE_LIMIT_EXCEEDED&quot;</code>, <code>&quot;VAEL_SERVICE_COMMAND_FAILED&quot;</code>, <code>&quot;VAEL_SERVICE_TIMEOUT&quot;</code>, or <code>&quot;VAEL_SERVICE_SYSTEM&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { disableSync, isAvailable } from "vael:os/service";

if (isAvailable()) {
  disableSync("user", "my-worker");
}
```

## Interfaces

### ServiceInfo

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> ServiceInfo {
  <span class="vael-tok-kw">readonly</span> name: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> description: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;
  <span class="vael-tok-kw">readonly</span> state: <a class="vael-type-link" href="#servicestate">ServiceState</a>;
  <span class="vael-tok-kw">readonly</span> enabled: <span class="vael-tok-kw">boolean</span> | <span class="vael-tok-kw">null</span>;
  <span class="vael-tok-kw">readonly</span> pid: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span>;
}</code></pre>

Normalized service status summary.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>name</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Service, unit, or launchd label name.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>description</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span></code></td><td>Optional human-readable description or program path.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>state</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#servicestate">ServiceState</a></code></td><td>Normalized lifecycle state.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>enabled</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span> | <span class="vael-tok-kw">null</span></code></td><td>Whether the service is enabled at boot/login, or <code>null</code> when unknown.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>pid</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span></code></td><td>Main service PID when running and known, or <code>null</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr></tbody></table></div>

## Type Aliases

### ServiceScope

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> ServiceScope = <span class="vael-tok-str">&quot;system&quot;</span> | <span class="vael-tok-str">&quot;user&quot;</span>;</code></pre>

Target service manager scope (`"system"` or `"user"`).

### ServiceState

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> ServiceState =
  | <span class="vael-tok-str">&quot;active&quot;</span>
  | <span class="vael-tok-str">&quot;inactive&quot;</span>
  | <span class="vael-tok-str">&quot;failed&quot;</span>
  | <span class="vael-tok-str">&quot;activating&quot;</span>
  | <span class="vael-tok-str">&quot;deactivating&quot;</span>
  | <span class="vael-tok-str">&quot;unknown&quot;</span>;</code></pre>

Normalized cross-platform service lifecycle state.
