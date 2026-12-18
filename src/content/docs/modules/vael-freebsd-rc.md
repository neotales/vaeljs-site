---
title: "vael:freebsd/rc"
description: "FreeBSD `rc.d` (`service(8)`) and `sysrc(8)` service management."
---

FreeBSD `rc.d` (`service(8)`) and `sysrc(8)` service management.

Available on native `vjs` (`vaeljs`) and `vjs-lite` (`vaeljs-lite`) runtimes
on FreeBSD hosts. The whole specifier is native-only (including the
pure parsers): it is not registered on `wasm32` or in Lite
`--virtual-fs` mode. For portable service code, prefer the
cross-platform `vael:os/service` facade, which is backed by this
module on FreeBSD.

Byte caps: service names 128 bytes, rcvar keys 128 bytes, rcvar
values 1024 bytes (values over the cap reject with
`"VAEL_FREEBSD_INVALID_INPUT"`). Identifiers are validated only
on input: `list()` returns raw `service -l` names unfiltered, so
a listed name outside `[A-Za-z0-9_-]` may be rejected by
`status()`/`start()` etc. On non-FreeBSD hosts, `isAvailable()`
returns `false` and OS-bound operations reject/throw with
`.code` `"VAEL_UNSUPPORTED_PLATFORM"`. Installs no globals.

<div class="vael-api-header-card">
  <div class="vael-api-header-row">
    <span class="vael-api-spec"><code>import ... from "vael:freebsd/rc"</code></span>
    <div class="vael-api-pills"><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span> <span class="vael-pill vael-pill-v8">vjs (V8)</span> <span class="vael-pill vael-pill-lite">vjs-lite (QuickJS)</span></div>
  </div>
  <div class="vael-api-feature"><strong>Cargo feature:</strong> <code>vael-freebsd</code> (enabled by default in <code>vaeljs-core</code> and <code>vaeljs-lite-core</code>)</div>
  <div class="vael-api-note">Importable on all native OSes (<code>isAvailable()</code> returns <code>false</code> off FreeBSD); not available on <code>wasm32</code>.</div>
</div>

## Example

```ts
import { isAvailable, list, rcvar, status } from "vael:freebsd/rc";

if (isAvailable()) {
  console.log(await list());
  console.log(await status("sshd"));
  console.log(await rcvar("sshd"));
}
```

<div class="vael-api-toc">
<div class="vael-api-toc-title">API Symbols</div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Functions (30)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#isavailable"><div class="vael-api-toc-name"><code>isAvailable</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Return <code>true</code> when FreeBSD <code>rc.d</code> (<code>service</code> / <code>sysrc</code>) is available on this host.</div></a>
<a class="vael-api-toc-item" href="#list"><div class="vael-api-toc-name"><code>list</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Asynchronously list available <code>rc.d</code> services (<code>service -l</code>).</div></a>
<a class="vael-api-toc-item" href="#listsync"><div class="vael-api-toc-name"><code>listSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Synchronously list available <code>rc.d</code> services (<code>service -l</code>).</div></a>
<a class="vael-api-toc-item" href="#status"><div class="vael-api-toc-name"><code>status</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Asynchronously check runtime status of <code>service</code> (<code>service &lt;name&gt; status</code>).</div></a>
<a class="vael-api-toc-item" href="#statussync"><div class="vael-api-toc-name"><code>statusSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Synchronously check runtime status of <code>service</code> (<code>service &lt;name&gt; status</code>).</div></a>
<a class="vael-api-toc-item" href="#isactive"><div class="vael-api-toc-name"><code>isActive</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Asynchronously check whether <code>service</code> is currently running (<code>status().running</code>).</div></a>
<a class="vael-api-toc-item" href="#isactivesync"><div class="vael-api-toc-name"><code>isActiveSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Synchronously check whether <code>service</code> is currently running.</div></a>
<a class="vael-api-toc-item" href="#isenabled"><div class="vael-api-toc-name"><code>isEnabled</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Asynchronously check whether <code>service</code> is enabled in <code>rc.conf</code> (any <code>*_enable</code> rcvar equals <code>&quot;YES&quot;</code>).</div></a>
<a class="vael-api-toc-item" href="#isenabledsync"><div class="vael-api-toc-name"><code>isEnabledSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Synchronously check whether <code>service</code> is enabled in <code>rc.conf</code>.</div></a>
<a class="vael-api-toc-item" href="#start"><div class="vael-api-toc-name"><code>start</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Asynchronously start <code>service</code> (<code>service &lt;name&gt; start</code>).</div></a>
<a class="vael-api-toc-item" href="#startsync"><div class="vael-api-toc-name"><code>startSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Synchronously start <code>service</code> (<code>service &lt;name&gt; start</code>).</div></a>
<a class="vael-api-toc-item" href="#stop"><div class="vael-api-toc-name"><code>stop</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Asynchronously stop <code>service</code> (<code>service &lt;name&gt; stop</code>).</div></a>
<a class="vael-api-toc-item" href="#stopsync"><div class="vael-api-toc-name"><code>stopSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Synchronously stop <code>service</code> (<code>service &lt;name&gt; stop</code>).</div></a>
<a class="vael-api-toc-item" href="#restart"><div class="vael-api-toc-name"><code>restart</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Asynchronously restart <code>service</code> (<code>service &lt;name&gt; restart</code>).</div></a>
<a class="vael-api-toc-item" href="#restartsync"><div class="vael-api-toc-name"><code>restartSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Synchronously restart <code>service</code> (<code>service &lt;name&gt; restart</code>).</div></a>
<a class="vael-api-toc-item" href="#reload"><div class="vael-api-toc-name"><code>reload</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Asynchronously reload <code>service</code> (<code>service &lt;name&gt; reload</code>).</div></a>
<a class="vael-api-toc-item" href="#reloadsync"><div class="vael-api-toc-name"><code>reloadSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Synchronously reload <code>service</code> (<code>service &lt;name&gt; reload</code>).</div></a>
<a class="vael-api-toc-item" href="#enable"><div class="vael-api-toc-name"><code>enable</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Asynchronously enable <code>service</code> in <code>rc.conf</code> (<code>service &lt;name&gt; enable</code>).</div></a>
<a class="vael-api-toc-item" href="#enablesync"><div class="vael-api-toc-name"><code>enableSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Synchronously enable <code>service</code> in <code>rc.conf</code> (<code>service &lt;name&gt; enable</code>).</div></a>
<a class="vael-api-toc-item" href="#disable"><div class="vael-api-toc-name"><code>disable</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Asynchronously disable <code>service</code> in <code>rc.conf</code> (<code>service &lt;name&gt; disable</code>).</div></a>
<a class="vael-api-toc-item" href="#disablesync"><div class="vael-api-toc-name"><code>disableSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Synchronously disable <code>service</code> in <code>rc.conf</code> (<code>service &lt;name&gt; disable</code>).</div></a>
<a class="vael-api-toc-item" href="#rcvar"><div class="vael-api-toc-name"><code>rcvar</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Asynchronously query <code>rc.conf</code> variables for <code>service</code> (<code>service &lt;name&gt; rcvar</code>).</div></a>
<a class="vael-api-toc-item" href="#rcvarsync"><div class="vael-api-toc-name"><code>rcvarSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Synchronously query <code>rc.conf</code> variables for <code>service</code> (<code>service &lt;name&gt; rcvar</code>).</div></a>
<a class="vael-api-toc-item" href="#getsysrc"><div class="vael-api-toc-name"><code>getSysrc</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Asynchronously read an <code>rc.conf</code> variable via <code>sysrc -n &lt;key&gt;</code>.</div></a>
<a class="vael-api-toc-item" href="#getsysrcsync"><div class="vael-api-toc-name"><code>getSysrcSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Synchronously read an <code>rc.conf</code> variable via <code>sysrc -n &lt;key&gt;</code>.</div></a>
<a class="vael-api-toc-item" href="#setsysrc"><div class="vael-api-toc-name"><code>setSysrc</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Asynchronously set an <code>rc.conf</code> variable via <code>sysrc &lt;key&gt;=&lt;value&gt;</code>.</div></a>
<a class="vael-api-toc-item" href="#setsysrcsync"><div class="vael-api-toc-name"><code>setSysrcSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Synchronously set an <code>rc.conf</code> variable via <code>sysrc &lt;key&gt;=&lt;value&gt;</code>.</div></a>
<a class="vael-api-toc-item" href="#parseservicelist"><div class="vael-api-toc-name"><code>parseServiceList</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Pure parser for <code>service -l</code> output.</div></a>
<a class="vael-api-toc-item" href="#parseservicestatus"><div class="vael-api-toc-name"><code>parseServiceStatus</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Pure parser for <code>service &lt;name&gt; status</code> output and exit code. Text arguments are capped at <code>4 MiB</code> (<code>&quot;VAEL_FREEBSD_LIMIT_EXCEEDED&quot;</code>).</div></a>
<a class="vael-api-toc-item" href="#parsercvar"><div class="vael-api-toc-name"><code>parseRcvar</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Pure parser for <code>service &lt;name&gt; rcvar</code> output.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Interfaces (3)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#rcservicestatus"><div class="vael-api-toc-name"><code>RcServiceStatus</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Runtime status returned by <code>status</code> / <code>statusSync</code> / <code>parseServiceStatus</code>.</div></a>
<a class="vael-api-toc-item" href="#rcvarentry"><div class="vael-api-toc-name"><code>RcVarEntry</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Variable entry parsed from <code>service &lt;name&gt; rcvar</code>.</div></a>
<a class="vael-api-toc-item" href="#rcoptions"><div class="vael-api-toc-name"><code>RcOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Options for <code>rc</code> action verbs (<code>start</code>/<code>stop</code>/<code>restart</code>/<code>reload</code>/ <code>enable</code>/<code>disable</code> and their <code>*Sync</code> twins).</div></a>
</div></div>
</div>

## Functions

### isAvailable

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> isAvailable(): <span class="vael-tok-kw">boolean</span>;</code></pre>

Return `true` when FreeBSD `rc.d` (`service` / `sysrc`) is available on
this host.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code> — <code>true</code> on FreeBSD hosts, <code>false</code> otherwise.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { isAvailable } from "vael:freebsd/rc";

console.log(isAvailable());
```

### list

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> list(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[]&gt;;</code></pre>

Asynchronously list available `rc.d` services (`service -l`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[]&gt;</code> — Promise resolving to an array of service names.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when any argument is supplied.</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code>, <code>&quot;VAEL_FREEBSD_LIMIT_EXCEEDED&quot;</code>, <code>&quot;VAEL_FREEBSD_COMMAND_FAILED&quot;</code>, <code>&quot;VAEL_FREEBSD_TIMEOUT&quot;</code>, or <code>&quot;VAEL_FREEBSD_SYSTEM&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { isAvailable, list } from "vael:freebsd/rc";

if (isAvailable()) {
  console.log(await list());
}
```

### listSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> listSync(): <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[];</code></pre>

Synchronously list available `rc.d` services (`service -l`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[]</code> — Frozen array of service names.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when any argument is supplied.</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code>, <code>&quot;VAEL_FREEBSD_LIMIT_EXCEEDED&quot;</code>, <code>&quot;VAEL_FREEBSD_COMMAND_FAILED&quot;</code>, <code>&quot;VAEL_FREEBSD_TIMEOUT&quot;</code>, or <code>&quot;VAEL_FREEBSD_SYSTEM&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { isAvailable, listSync } from "vael:freebsd/rc";

if (isAvailable()) {
  console.log(listSync());
}
```

### status

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> status(service: <span class="vael-tok-kw">string</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#rcservicestatus">RcServiceStatus</a>&gt;;</code></pre>

Asynchronously check runtime status of `service` (`service <name> status`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>service</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Validated <code>[A-Za-z0-9_-]+</code> service name.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#rcservicestatus">RcServiceStatus</a>&gt;</code> — Promise resolving to <code>RcServiceStatus</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>service</code> is not a string.</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code>, <code>&quot;VAEL_FREEBSD_INVALID_INPUT&quot;</code>, <code>&quot;VAEL_FREEBSD_NOT_FOUND&quot;</code>, <code>&quot;VAEL_FREEBSD_LIMIT_EXCEEDED&quot;</code>, <code>&quot;VAEL_FREEBSD_COMMAND_FAILED&quot;</code>, <code>&quot;VAEL_FREEBSD_TIMEOUT&quot;</code>, or <code>&quot;VAEL_FREEBSD_SYSTEM&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { isAvailable, status } from "vael:freebsd/rc";

if (isAvailable()) {
  console.log((await status("sshd")).running);
}
```

### statusSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> statusSync(service: <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#rcservicestatus">RcServiceStatus</a>;</code></pre>

Synchronously check runtime status of `service` (`service <name> status`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>service</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Validated <code>[A-Za-z0-9_-]+</code> service name.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#rcservicestatus">RcServiceStatus</a></code> — <code>RcServiceStatus</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>service</code> is not a string.</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code>, <code>&quot;VAEL_FREEBSD_INVALID_INPUT&quot;</code>, <code>&quot;VAEL_FREEBSD_NOT_FOUND&quot;</code>, <code>&quot;VAEL_FREEBSD_LIMIT_EXCEEDED&quot;</code>, <code>&quot;VAEL_FREEBSD_COMMAND_FAILED&quot;</code>, <code>&quot;VAEL_FREEBSD_TIMEOUT&quot;</code>, or <code>&quot;VAEL_FREEBSD_SYSTEM&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { isAvailable, statusSync } from "vael:freebsd/rc";

if (isAvailable()) {
  console.log(statusSync("sshd").pid);
}
```

### isActive

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> isActive(service: <span class="vael-tok-kw">string</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;;</code></pre>

Asynchronously check whether `service` is currently running
(`status().running`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>service</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Service name.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;</code> — Promise resolving to <code>true</code> if running.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>service</code> is not a string.</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code>, <code>&quot;VAEL_FREEBSD_INVALID_INPUT&quot;</code>, <code>&quot;VAEL_FREEBSD_NOT_FOUND&quot;</code>, <code>&quot;VAEL_FREEBSD_TIMEOUT&quot;</code>, or <code>&quot;VAEL_FREEBSD_SYSTEM&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { isActive } from "vael:freebsd/rc";

console.log(await isActive("sshd"));
```

### isActiveSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> isActiveSync(service: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">boolean</span>;</code></pre>

Synchronously check whether `service` is currently running.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>service</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Service name.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code> — <code>true</code> if running.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>service</code> is not a string.</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code>, <code>&quot;VAEL_FREEBSD_INVALID_INPUT&quot;</code>, <code>&quot;VAEL_FREEBSD_NOT_FOUND&quot;</code>, <code>&quot;VAEL_FREEBSD_TIMEOUT&quot;</code>, or <code>&quot;VAEL_FREEBSD_SYSTEM&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { isActiveSync } from "vael:freebsd/rc";

console.log(isActiveSync("sshd"));
```

### isEnabled

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> isEnabled(service: <span class="vael-tok-kw">string</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;;</code></pre>

Asynchronously check whether `service` is enabled in `rc.conf`
(any `*_enable` rcvar equals `"YES"`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>service</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Service name.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;</code> — Promise resolving to <code>true</code> if enabled.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>service</code> is not a string.</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code>, <code>&quot;VAEL_FREEBSD_INVALID_INPUT&quot;</code>, <code>&quot;VAEL_FREEBSD_NOT_FOUND&quot;</code>, <code>&quot;VAEL_FREEBSD_TIMEOUT&quot;</code>, or <code>&quot;VAEL_FREEBSD_SYSTEM&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { isEnabled } from "vael:freebsd/rc";

console.log(await isEnabled("sshd"));
```

### isEnabledSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> isEnabledSync(service: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">boolean</span>;</code></pre>

Synchronously check whether `service` is enabled in `rc.conf`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>service</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Service name.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code> — <code>true</code> if enabled.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>service</code> is not a string.</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code>, <code>&quot;VAEL_FREEBSD_INVALID_INPUT&quot;</code>, <code>&quot;VAEL_FREEBSD_NOT_FOUND&quot;</code>, <code>&quot;VAEL_FREEBSD_TIMEOUT&quot;</code>, or <code>&quot;VAEL_FREEBSD_SYSTEM&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { isEnabledSync } from "vael:freebsd/rc";

console.log(isEnabledSync("sshd"));
```

### start

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> start(service: <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#rcoptions">RcOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Asynchronously start `service` (`service <name> start`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>service</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Validated service name.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#rcoptions">RcOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>service</code> is not a string.</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code>, <code>&quot;VAEL_FREEBSD_INVALID_INPUT&quot;</code>, <code>&quot;VAEL_FREEBSD_NOT_FOUND&quot;</code>, <code>&quot;VAEL_FREEBSD_PERMISSION_DENIED&quot;</code>, <code>&quot;VAEL_FREEBSD_LIMIT_EXCEEDED&quot;</code>, <code>&quot;VAEL_FREEBSD_COMMAND_FAILED&quot;</code>, <code>&quot;VAEL_FREEBSD_TIMEOUT&quot;</code>, or <code>&quot;VAEL_FREEBSD_SYSTEM&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { isAvailable, start } from "vael:freebsd/rc";

if (isAvailable()) {
  await start("sshd");
}
```

### startSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> startSync(service: <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#rcoptions">RcOptions</a>): <span class="vael-tok-kw">void</span>;</code></pre>

Synchronously start `service` (`service <name> start`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>service</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Validated service name.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#rcoptions">RcOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>service</code> is not a string.</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code>, <code>&quot;VAEL_FREEBSD_INVALID_INPUT&quot;</code>, <code>&quot;VAEL_FREEBSD_NOT_FOUND&quot;</code>, <code>&quot;VAEL_FREEBSD_PERMISSION_DENIED&quot;</code>, <code>&quot;VAEL_FREEBSD_LIMIT_EXCEEDED&quot;</code>, <code>&quot;VAEL_FREEBSD_COMMAND_FAILED&quot;</code>, <code>&quot;VAEL_FREEBSD_TIMEOUT&quot;</code>, or <code>&quot;VAEL_FREEBSD_SYSTEM&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { isAvailable, startSync } from "vael:freebsd/rc";

if (isAvailable()) {
  startSync("sshd");
}
```

### stop

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> stop(service: <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#rcoptions">RcOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Asynchronously stop `service` (`service <name> stop`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>service</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Validated service name.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#rcoptions">RcOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>service</code> is not a string.</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code>, <code>&quot;VAEL_FREEBSD_INVALID_INPUT&quot;</code>, <code>&quot;VAEL_FREEBSD_NOT_FOUND&quot;</code>, <code>&quot;VAEL_FREEBSD_PERMISSION_DENIED&quot;</code>, <code>&quot;VAEL_FREEBSD_LIMIT_EXCEEDED&quot;</code>, <code>&quot;VAEL_FREEBSD_COMMAND_FAILED&quot;</code>, <code>&quot;VAEL_FREEBSD_TIMEOUT&quot;</code>, or <code>&quot;VAEL_FREEBSD_SYSTEM&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { isAvailable, stop } from "vael:freebsd/rc";

if (isAvailable()) {
  await stop("sshd");
}
```

### stopSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> stopSync(service: <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#rcoptions">RcOptions</a>): <span class="vael-tok-kw">void</span>;</code></pre>

Synchronously stop `service` (`service <name> stop`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>service</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Validated service name.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#rcoptions">RcOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>service</code> is not a string.</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code>, <code>&quot;VAEL_FREEBSD_INVALID_INPUT&quot;</code>, <code>&quot;VAEL_FREEBSD_NOT_FOUND&quot;</code>, <code>&quot;VAEL_FREEBSD_PERMISSION_DENIED&quot;</code>, <code>&quot;VAEL_FREEBSD_LIMIT_EXCEEDED&quot;</code>, <code>&quot;VAEL_FREEBSD_COMMAND_FAILED&quot;</code>, <code>&quot;VAEL_FREEBSD_TIMEOUT&quot;</code>, or <code>&quot;VAEL_FREEBSD_SYSTEM&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { isAvailable, stopSync } from "vael:freebsd/rc";

if (isAvailable()) {
  stopSync("sshd");
}
```

### restart

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> restart(service: <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#rcoptions">RcOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Asynchronously restart `service` (`service <name> restart`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>service</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Validated service name.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#rcoptions">RcOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>service</code> is not a string.</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code>, <code>&quot;VAEL_FREEBSD_INVALID_INPUT&quot;</code>, <code>&quot;VAEL_FREEBSD_NOT_FOUND&quot;</code>, <code>&quot;VAEL_FREEBSD_PERMISSION_DENIED&quot;</code>, <code>&quot;VAEL_FREEBSD_LIMIT_EXCEEDED&quot;</code>, <code>&quot;VAEL_FREEBSD_COMMAND_FAILED&quot;</code>, <code>&quot;VAEL_FREEBSD_TIMEOUT&quot;</code>, or <code>&quot;VAEL_FREEBSD_SYSTEM&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { isAvailable, restart } from "vael:freebsd/rc";

if (isAvailable()) {
  await restart("sshd");
}
```

### restartSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> restartSync(service: <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#rcoptions">RcOptions</a>): <span class="vael-tok-kw">void</span>;</code></pre>

Synchronously restart `service` (`service <name> restart`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>service</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Validated service name.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#rcoptions">RcOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>service</code> is not a string.</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code>, <code>&quot;VAEL_FREEBSD_INVALID_INPUT&quot;</code>, <code>&quot;VAEL_FREEBSD_NOT_FOUND&quot;</code>, <code>&quot;VAEL_FREEBSD_PERMISSION_DENIED&quot;</code>, <code>&quot;VAEL_FREEBSD_LIMIT_EXCEEDED&quot;</code>, <code>&quot;VAEL_FREEBSD_COMMAND_FAILED&quot;</code>, <code>&quot;VAEL_FREEBSD_TIMEOUT&quot;</code>, or <code>&quot;VAEL_FREEBSD_SYSTEM&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { isAvailable, restartSync } from "vael:freebsd/rc";

if (isAvailable()) {
  restartSync("sshd");
}
```

### reload

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> reload(service: <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#rcoptions">RcOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Asynchronously reload `service` (`service <name> reload`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>service</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Validated service name.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#rcoptions">RcOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>service</code> is not a string.</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code>, <code>&quot;VAEL_FREEBSD_INVALID_INPUT&quot;</code>, <code>&quot;VAEL_FREEBSD_NOT_FOUND&quot;</code>, <code>&quot;VAEL_FREEBSD_PERMISSION_DENIED&quot;</code>, <code>&quot;VAEL_FREEBSD_LIMIT_EXCEEDED&quot;</code>, <code>&quot;VAEL_FREEBSD_COMMAND_FAILED&quot;</code>, <code>&quot;VAEL_FREEBSD_TIMEOUT&quot;</code>, or <code>&quot;VAEL_FREEBSD_SYSTEM&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { isAvailable, reload } from "vael:freebsd/rc";

if (isAvailable()) {
  await reload("sshd");
}
```

### reloadSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> reloadSync(service: <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#rcoptions">RcOptions</a>): <span class="vael-tok-kw">void</span>;</code></pre>

Synchronously reload `service` (`service <name> reload`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>service</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Validated service name.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#rcoptions">RcOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>service</code> is not a string.</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code>, <code>&quot;VAEL_FREEBSD_INVALID_INPUT&quot;</code>, <code>&quot;VAEL_FREEBSD_NOT_FOUND&quot;</code>, <code>&quot;VAEL_FREEBSD_PERMISSION_DENIED&quot;</code>, <code>&quot;VAEL_FREEBSD_LIMIT_EXCEEDED&quot;</code>, <code>&quot;VAEL_FREEBSD_COMMAND_FAILED&quot;</code>, <code>&quot;VAEL_FREEBSD_TIMEOUT&quot;</code>, or <code>&quot;VAEL_FREEBSD_SYSTEM&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { isAvailable, reloadSync } from "vael:freebsd/rc";

if (isAvailable()) {
  reloadSync("sshd");
}
```

### enable

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> enable(service: <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#rcoptions">RcOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Asynchronously enable `service` in `rc.conf` (`service <name> enable`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>service</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Validated service name.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#rcoptions">RcOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>service</code> is not a string.</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code>, <code>&quot;VAEL_FREEBSD_INVALID_INPUT&quot;</code>, <code>&quot;VAEL_FREEBSD_NOT_FOUND&quot;</code>, <code>&quot;VAEL_FREEBSD_PERMISSION_DENIED&quot;</code>, <code>&quot;VAEL_FREEBSD_LIMIT_EXCEEDED&quot;</code>, <code>&quot;VAEL_FREEBSD_COMMAND_FAILED&quot;</code>, <code>&quot;VAEL_FREEBSD_TIMEOUT&quot;</code>, or <code>&quot;VAEL_FREEBSD_SYSTEM&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { enable, isAvailable } from "vael:freebsd/rc";

if (isAvailable()) {
  await enable("sshd");
}
```

### enableSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> enableSync(service: <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#rcoptions">RcOptions</a>): <span class="vael-tok-kw">void</span>;</code></pre>

Synchronously enable `service` in `rc.conf` (`service <name> enable`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>service</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Validated service name.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#rcoptions">RcOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>service</code> is not a string.</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code>, <code>&quot;VAEL_FREEBSD_INVALID_INPUT&quot;</code>, <code>&quot;VAEL_FREEBSD_NOT_FOUND&quot;</code>, <code>&quot;VAEL_FREEBSD_PERMISSION_DENIED&quot;</code>, <code>&quot;VAEL_FREEBSD_LIMIT_EXCEEDED&quot;</code>, <code>&quot;VAEL_FREEBSD_COMMAND_FAILED&quot;</code>, <code>&quot;VAEL_FREEBSD_TIMEOUT&quot;</code>, or <code>&quot;VAEL_FREEBSD_SYSTEM&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { enableSync, isAvailable } from "vael:freebsd/rc";

if (isAvailable()) {
  enableSync("sshd");
}
```

### disable

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> disable(service: <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#rcoptions">RcOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Asynchronously disable `service` in `rc.conf` (`service <name> disable`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>service</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Validated service name.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#rcoptions">RcOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>service</code> is not a string.</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code>, <code>&quot;VAEL_FREEBSD_INVALID_INPUT&quot;</code>, <code>&quot;VAEL_FREEBSD_NOT_FOUND&quot;</code>, <code>&quot;VAEL_FREEBSD_PERMISSION_DENIED&quot;</code>, <code>&quot;VAEL_FREEBSD_LIMIT_EXCEEDED&quot;</code>, <code>&quot;VAEL_FREEBSD_COMMAND_FAILED&quot;</code>, <code>&quot;VAEL_FREEBSD_TIMEOUT&quot;</code>, or <code>&quot;VAEL_FREEBSD_SYSTEM&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { disable, isAvailable } from "vael:freebsd/rc";

if (isAvailable()) {
  await disable("sshd");
}
```

### disableSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> disableSync(service: <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#rcoptions">RcOptions</a>): <span class="vael-tok-kw">void</span>;</code></pre>

Synchronously disable `service` in `rc.conf` (`service <name> disable`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>service</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Validated service name.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#rcoptions">RcOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>service</code> is not a string.</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code>, <code>&quot;VAEL_FREEBSD_INVALID_INPUT&quot;</code>, <code>&quot;VAEL_FREEBSD_NOT_FOUND&quot;</code>, <code>&quot;VAEL_FREEBSD_PERMISSION_DENIED&quot;</code>, <code>&quot;VAEL_FREEBSD_LIMIT_EXCEEDED&quot;</code>, <code>&quot;VAEL_FREEBSD_COMMAND_FAILED&quot;</code>, <code>&quot;VAEL_FREEBSD_TIMEOUT&quot;</code>, or <code>&quot;VAEL_FREEBSD_SYSTEM&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { disableSync, isAvailable } from "vael:freebsd/rc";

if (isAvailable()) {
  disableSync("sshd");
}
```

### rcvar

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> rcvar(service: <span class="vael-tok-kw">string</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#rcvarentry">RcVarEntry</a>[]&gt;;</code></pre>

Asynchronously query `rc.conf` variables for `service`
(`service <name> rcvar`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>service</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Validated service name.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#rcvarentry">RcVarEntry</a>[]&gt;</code> — Promise resolving to an array of <code>RcVarEntry</code> records.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>service</code> is not a string.</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code>, <code>&quot;VAEL_FREEBSD_INVALID_INPUT&quot;</code>, <code>&quot;VAEL_FREEBSD_NOT_FOUND&quot;</code>, <code>&quot;VAEL_FREEBSD_LIMIT_EXCEEDED&quot;</code>, <code>&quot;VAEL_FREEBSD_COMMAND_FAILED&quot;</code>, <code>&quot;VAEL_FREEBSD_TIMEOUT&quot;</code>, or <code>&quot;VAEL_FREEBSD_SYSTEM&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { isAvailable, rcvar } from "vael:freebsd/rc";

if (isAvailable()) {
  console.log(await rcvar("sshd"));
}
```

### rcvarSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> rcvarSync(service: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#rcvarentry">RcVarEntry</a>[];</code></pre>

Synchronously query `rc.conf` variables for `service`
(`service <name> rcvar`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>service</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Validated service name.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#rcvarentry">RcVarEntry</a>[]</code> — Frozen array of <code>RcVarEntry</code> records.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>service</code> is not a string.</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code>, <code>&quot;VAEL_FREEBSD_INVALID_INPUT&quot;</code>, <code>&quot;VAEL_FREEBSD_NOT_FOUND&quot;</code>, <code>&quot;VAEL_FREEBSD_LIMIT_EXCEEDED&quot;</code>, <code>&quot;VAEL_FREEBSD_COMMAND_FAILED&quot;</code>, <code>&quot;VAEL_FREEBSD_TIMEOUT&quot;</code>, or <code>&quot;VAEL_FREEBSD_SYSTEM&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { isAvailable, rcvarSync } from "vael:freebsd/rc";

if (isAvailable()) {
  console.log(rcvarSync("sshd"));
}
```

### getSysrc

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> getSysrc(key: <span class="vael-tok-kw">string</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>&gt;;</code></pre>

Asynchronously read an `rc.conf` variable via `sysrc -n <key>`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>key</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Validated <code>[A-Za-z0-9_]+</code> variable name.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>&gt;</code> — Promise resolving to the configured value, or <code>null</code> if unset.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>key</code> is not a string.</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code>, <code>&quot;VAEL_FREEBSD_INVALID_INPUT&quot;</code>, <code>&quot;VAEL_FREEBSD_LIMIT_EXCEEDED&quot;</code>, <code>&quot;VAEL_FREEBSD_COMMAND_FAILED&quot;</code>, <code>&quot;VAEL_FREEBSD_TIMEOUT&quot;</code>, or <code>&quot;VAEL_FREEBSD_SYSTEM&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { getSysrc, isAvailable } from "vael:freebsd/rc";

if (isAvailable()) {
  console.log(await getSysrc("sshd_enable"));
}
```

### getSysrcSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> getSysrcSync(key: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;</code></pre>

Synchronously read an `rc.conf` variable via `sysrc -n <key>`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>key</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Validated <code>[A-Za-z0-9_]+</code> variable name.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span></code> — Configured value, or <code>null</code> if unset.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>key</code> is not a string.</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code>, <code>&quot;VAEL_FREEBSD_INVALID_INPUT&quot;</code>, <code>&quot;VAEL_FREEBSD_LIMIT_EXCEEDED&quot;</code>, <code>&quot;VAEL_FREEBSD_COMMAND_FAILED&quot;</code>, <code>&quot;VAEL_FREEBSD_TIMEOUT&quot;</code>, or <code>&quot;VAEL_FREEBSD_SYSTEM&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { getSysrcSync, isAvailable } from "vael:freebsd/rc";

if (isAvailable()) {
  console.log(getSysrcSync("sshd_enable"));
}
```

### setSysrc

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> setSysrc(key: <span class="vael-tok-kw">string</span>, value: <span class="vael-tok-kw">string</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Asynchronously set an `rc.conf` variable via `sysrc <key>=<value>`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>key</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Validated <code>[A-Za-z0-9_]+</code> variable name.</td></tr><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Variable value without control characters.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>key</code> or <code>value</code> is not a string.</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code>, <code>&quot;VAEL_FREEBSD_INVALID_INPUT&quot;</code>, <code>&quot;VAEL_FREEBSD_PERMISSION_DENIED&quot;</code>, <code>&quot;VAEL_FREEBSD_LIMIT_EXCEEDED&quot;</code>, <code>&quot;VAEL_FREEBSD_COMMAND_FAILED&quot;</code>, <code>&quot;VAEL_FREEBSD_TIMEOUT&quot;</code>, or <code>&quot;VAEL_FREEBSD_SYSTEM&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { isAvailable, setSysrc } from "vael:freebsd/rc";

if (isAvailable()) {
  await setSysrc("sshd_enable", "YES");
}
```

### setSysrcSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> setSysrcSync(key: <span class="vael-tok-kw">string</span>, value: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Synchronously set an `rc.conf` variable via `sysrc <key>=<value>`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>key</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Validated <code>[A-Za-z0-9_]+</code> variable name.</td></tr><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Variable value without control characters.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>key</code> or <code>value</code> is not a string.</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code>, <code>&quot;VAEL_FREEBSD_INVALID_INPUT&quot;</code>, <code>&quot;VAEL_FREEBSD_PERMISSION_DENIED&quot;</code>, <code>&quot;VAEL_FREEBSD_LIMIT_EXCEEDED&quot;</code>, <code>&quot;VAEL_FREEBSD_COMMAND_FAILED&quot;</code>, <code>&quot;VAEL_FREEBSD_TIMEOUT&quot;</code>, or <code>&quot;VAEL_FREEBSD_SYSTEM&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { isAvailable, setSysrcSync } from "vael:freebsd/rc";

if (isAvailable()) {
  setSysrcSync("sshd_enable", "YES");
}
```

### parseServiceList

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> parseServiceList(text: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[];</code></pre>

Pure parser for `service -l` output.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>text</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Raw <code>service -l</code> stdout text (at most <code>4 MiB</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[]</code> — Frozen array of service names.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>text</code> is not a string.</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_FREEBSD_LIMIT_EXCEEDED&quot;</code> (input exceeds <code>4 MiB</code>).</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { parseServiceList } from "vael:freebsd/rc";

console.log(parseServiceList("sshd\npf\n"));
```

### parseServiceStatus

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> parseServiceStatus(
  service: <span class="vael-tok-kw">string</span>,
  exitCode: <span class="vael-tok-kw">number</span>,
  stdout: <span class="vael-tok-kw">string</span>,
  stderr: <span class="vael-tok-kw">string</span>,
): <a class="vael-type-link" href="#rcservicestatus">RcServiceStatus</a>;</code></pre>

Pure parser for `service <name> status` output and exit code.
Text arguments are capped at `4 MiB`
(`"VAEL_FREEBSD_LIMIT_EXCEEDED"`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>service</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Service name.</td></tr><tr><td><code>exitCode</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Process exit code.</td></tr><tr><td><code>stdout</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Standard output text.</td></tr><tr><td><code>stderr</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Standard error text.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#rcservicestatus">RcServiceStatus</a></code> — Parsed <code>RcServiceStatus</code> record.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>service</code>, <code>stdout</code>, or <code>stderr</code> is not a string, or <code>exitCode</code> is not a number.</li><li><code>RangeError</code> — when <code>exitCode</code> is non-integer, non-finite, or outside signed 32-bit integer bounds.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { parseServiceStatus } from "vael:freebsd/rc";

const st = parseServiceStatus("sshd", 0, "sshd is running as pid 42.\n", "");
console.log(st.running, st.pid);
```

### parseRcvar

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> parseRcvar(text: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#rcvarentry">RcVarEntry</a>[];</code></pre>

Pure parser for `service <name> rcvar` output.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>text</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Raw <code>service &lt;name&gt; rcvar</code> stdout text.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#rcvarentry">RcVarEntry</a>[]</code> — Frozen array of <code>RcVarEntry</code> records.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>text</code> is not a string.</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_FREEBSD_LIMIT_EXCEEDED&quot;</code> (input exceeds <code>4 MiB</code>).</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { parseRcvar } from "vael:freebsd/rc";

const vars = parseRcvar('sshd_enable="YES"\n# (default: "NO")\n');
console.log(vars[0].name, vars[0].value, vars[0].defaultValue);
```

## Interfaces

### RcServiceStatus

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> RcServiceStatus {
  <span class="vael-tok-kw">readonly</span> service: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> running: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">readonly</span> exitCode: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span>;
  <span class="vael-tok-kw">readonly</span> pid: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span>;
  <span class="vael-tok-kw">readonly</span> output: <span class="vael-tok-kw">string</span>;
}</code></pre>

Runtime status returned by `status` / `statusSync` / `parseServiceStatus`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>service</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Service name.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>running</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><code>true</code> when <code>service &lt;name&gt; status</code> exited <code>0</code>. A broken <code>status</code> verb or config error also exits non-zero; check <code>exitCode</code> to distinguish a clean stop from a failed probe.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>exitCode</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span></code></td><td>Exit code of the status invocation, or <code>null</code> when terminated by a signal.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>pid</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span></code></td><td>Parsed numeric PID when reported (<code>&quot;is running as pid &lt;N&gt;.&quot;</code>), or <code>null</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>output</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Combined command output.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr></tbody></table></div>

### RcVarEntry

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> RcVarEntry {
  <span class="vael-tok-kw">readonly</span> name: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> value: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> defaultValue: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;
}</code></pre>

Variable entry parsed from `service <name> rcvar`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>name</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Variable name (for example <code>&quot;sshd_enable&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>value</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Effective value (for example <code>&quot;YES&quot;</code> or <code>&quot;NO&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>defaultValue</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span></code></td><td>Default value from <code># (default: &quot;...&quot;)</code>, or <code>null</code> when omitted.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr></tbody></table></div>

### RcOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> RcOptions {
  timeoutMs?: <span class="vael-tok-kw">number</span>;
  signal?: AbortSignal;
}</code></pre>

Options for `rc` action verbs (`start`/`stop`/`restart`/`reload`/
`enable`/`disable` and their `*Sync` twins).

On timeout the child group is SIGKILLed, which can leave
the service in an indeterminate state; re-check with `status()`
afterwards. `signal` is honored before dispatch and WHILE the
command waits in the admission queue (aborting then cancels the
queued waiter and the child is never spawned); a running
subprocess cannot be cancelled mid-flight. Aborts reject with
`.code` `"AbortError"`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>timeoutMs</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Deadline in milliseconds (default 30000). <code>0</code> does NOT disable the deadline: it applies the bounded maximum ceiling of 24 hours (86_400_000 ms), matching <code>vaeljs-std</code> and both runtimes exactly. Queueing for an admission slot counts against this deadline.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>signal</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">AbortSignal</code></td><td>Caller <code>AbortSignal</code>; honored before dispatch and while the command waits in the admission queue. Once the subprocess is running it cannot be cancelled mid-flight.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr></tbody></table></div>
