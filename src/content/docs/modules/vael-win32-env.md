---
title: "vael:win32/env"
description: "Persistent Windows User (`HKCU\\Environment`) and Machine (`HKLM\\SYSTEM\\CurrentControlSet\\Control\\Session Manager\\Environment`) environmen..."
---

Persistent Windows User (`HKCU\Environment`) and Machine
(`HKLM\SYSTEM\CurrentControlSet\Control\Session Manager\Environment`)
environment management and `WM_SETTINGCHANGE` broadcast notifications.

Available on native `vjs` (`vaeljs`) and `vjs-lite` (`vaeljs-lite`) runtimes
(not exposed in `wasm32` or `virtual-fs` sandboxes). On non-Windows hosts,
`isAvailable()` returns `false` and Registry-backed operations reject/throw
with `code: "VAEL_UNSUPPORTED_PLATFORM"`. Automatically uses `REG_EXPAND_SZ`
for `Path` and values containing `%VAR%` references. Installs no globals.

<div class="vael-api-header-card">
  <div class="vael-api-header-row">
    <span class="vael-api-spec"><code>import ... from "vael:win32/env"</code></span>
    <div class="vael-api-pills"><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span> <span class="vael-pill vael-pill-v8">vjs (V8)</span> <span class="vael-pill vael-pill-lite">vjs-lite (QuickJS)</span></div>
  </div>
  <div class="vael-api-feature"><strong>Cargo feature:</strong> <code>vael-win32</code> (enabled by default in <code>vaeljs-core</code> and <code>vaeljs-lite-core</code>)</div>
  <div class="vael-api-note">Importable on all native OSes (<code>isAvailable()</code> returns <code>false</code> and operations throw <code>VAEL_UNSUPPORTED_PLATFORM</code> off Windows); not available on <code>wasm32</code>.</div>
</div>

## Example

```ts
import { appendPath, broadcastChange, isAvailable, set } from "vael:win32/env";

if (isAvailable()) {
  await set("user", "VAEL_HOME", "%USERPROFILE%\\.vael");
  await appendPath("user", "%USERPROFILE%\\.vael\\bin");
  await broadcastChange(3000);
}
```

<div class="vael-api-toc">
<div class="vael-api-toc-title">API Symbols</div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Functions (21)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#isavailable"><div class="vael-api-toc-name"><code>isAvailable</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Return <code>true</code> when running on Windows where persistent Registry environment APIs are available.</div></a>
<a class="vael-api-toc-item" href="#get"><div class="vael-api-toc-name"><code>get</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Asynchronously read a persistent environment variable from <code>scope</code>.</div></a>
<a class="vael-api-toc-item" href="#getsync"><div class="vael-api-toc-name"><code>getSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Synchronously read a persistent environment variable from <code>scope</code>.</div></a>
<a class="vael-api-toc-item" href="#set"><div class="vael-api-toc-name"><code>set</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Asynchronously persist an environment variable in <code>scope</code>, automatically choosing <code>REG_EXPAND_SZ</code> for <code>Path</code> or values containing <code>%VAR%</code>.</div></a>
<a class="vael-api-toc-item" href="#setsync"><div class="vael-api-toc-name"><code>setSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Synchronously persist an environment variable in <code>scope</code>, automatically choosing <code>REG_EXPAND_SZ</code> for <code>Path</code> or values containing <code>%VAR%</code>.</div></a>
<a class="vael-api-toc-item" href="#setexpand"><div class="vael-api-toc-name"><code>setExpand</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Asynchronously persist an environment variable explicitly as <code>REG_EXPAND_SZ</code>.</div></a>
<a class="vael-api-toc-item" href="#setexpandsync"><div class="vael-api-toc-name"><code>setExpandSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Synchronously persist an environment variable explicitly as <code>REG_EXPAND_SZ</code>.</div></a>
<a class="vael-api-toc-item" href="#remove"><div class="vael-api-toc-name"><code>remove</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Asynchronously remove a persistent environment variable from <code>scope</code>.</div></a>
<a class="vael-api-toc-item" href="#removesync"><div class="vael-api-toc-name"><code>removeSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Synchronously remove a persistent environment variable from <code>scope</code>.</div></a>
<a class="vael-api-toc-item" href="#list"><div class="vael-api-toc-name"><code>list</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Asynchronously list all persistent string environment variables in <code>scope</code>.</div></a>
<a class="vael-api-toc-item" href="#listsync"><div class="vael-api-toc-name"><code>listSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Synchronously list all persistent string environment variables in <code>scope</code>.</div></a>
<a class="vael-api-toc-item" href="#getpath"><div class="vael-api-toc-name"><code>getPath</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Asynchronously read the persistent <code>Path</code> entries from <code>scope</code>.</div></a>
<a class="vael-api-toc-item" href="#getpathsync"><div class="vael-api-toc-name"><code>getPathSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Synchronously read the persistent <code>Path</code> entries from <code>scope</code>.</div></a>
<a class="vael-api-toc-item" href="#appendpath"><div class="vael-api-toc-name"><code>appendPath</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Asynchronously append <code>entry</code> to persistent <code>Path</code> in <code>scope</code> with case-insensitive deduplication.</div></a>
<a class="vael-api-toc-item" href="#appendpathsync"><div class="vael-api-toc-name"><code>appendPathSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Synchronously append <code>entry</code> to persistent <code>Path</code> in <code>scope</code> with case-insensitive deduplication.</div></a>
<a class="vael-api-toc-item" href="#prependpath"><div class="vael-api-toc-name"><code>prependPath</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Asynchronously prepend <code>entry</code> to persistent <code>Path</code> in <code>scope</code> with case-insensitive deduplication.</div></a>
<a class="vael-api-toc-item" href="#prependpathsync"><div class="vael-api-toc-name"><code>prependPathSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Synchronously prepend <code>entry</code> to persistent <code>Path</code> in <code>scope</code> with case-insensitive deduplication.</div></a>
<a class="vael-api-toc-item" href="#removepath"><div class="vael-api-toc-name"><code>removePath</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Asynchronously remove <code>entry</code> (case-insensitively) from persistent <code>Path</code> in <code>scope</code>.</div></a>
<a class="vael-api-toc-item" href="#removepathsync"><div class="vael-api-toc-name"><code>removePathSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Synchronously remove <code>entry</code> (case-insensitively) from persistent <code>Path</code> in <code>scope</code>.</div></a>
<a class="vael-api-toc-item" href="#broadcastchange"><div class="vael-api-toc-name"><code>broadcastChange</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Asynchronously broadcast <code>WM_SETTINGCHANGE</code> (<code>&quot;Environment&quot;</code>) via <code>SendMessageTimeoutW(..., SMTO_ABORTIFHUNG, timeoutMs, ...)</code>.</div></a>
<a class="vael-api-toc-item" href="#broadcastchangesync"><div class="vael-api-toc-name"><code>broadcastChangeSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Synchronously broadcast <code>WM_SETTINGCHANGE</code> (<code>&quot;Environment&quot;</code>) via <code>SendMessageTimeoutW(..., SMTO_ABORTIFHUNG, timeoutMs, ...)</code>.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Type Aliases (1)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#envscope"><div class="vael-api-toc-name"><code>EnvScope</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Persistent Windows Registry environment scope.</div></a>
</div></div>
</div>

## Functions

### isAvailable

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> isAvailable(): <span class="vael-tok-kw">boolean</span>;</code></pre>

Return `true` when running on Windows where persistent Registry environment
APIs are available.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code> — <code>true</code> on Windows, <code>false</code> otherwise.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { isAvailable } from "vael:win32/env";

console.log(isAvailable());
```

### get

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> get(scope: <a class="vael-type-link" href="#envscope">EnvScope</a>, name: <span class="vael-tok-kw">string</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>&gt;;</code></pre>

Asynchronously read a persistent environment variable from `scope`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>scope</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#envscope">EnvScope</a></code></td><td>Target scope (<code>&quot;user&quot;</code> or <code>&quot;machine&quot;</code>).</td></tr><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Variable name.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>&gt;</code> — Stored value, or <code>null</code> if unset.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — if <code>scope</code> or <code>name</code> is not a string.</li><li><code>Error</code> — with <code>code: &quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code> on non-Windows hosts, <code>&quot;VAEL_WIN32_INVALID_ARGUMENT&quot;</code> on invalid scope, variable name, or NUL bytes, <code>&quot;VAEL_WIN32_ACCESS_DENIED&quot;</code> on permission error (e.g. <code>&quot;machine&quot;</code> without elevation), or <code>&quot;VAEL_WIN32_SYSTEM&quot;</code> on Win32 Registry failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { get } from "vael:win32/env";

console.log(await get("user", "VAEL_HOME"));
```

### getSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> getSync(scope: <a class="vael-type-link" href="#envscope">EnvScope</a>, name: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;</code></pre>

Synchronously read a persistent environment variable from `scope`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>scope</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#envscope">EnvScope</a></code></td><td>Target scope (<code>&quot;user&quot;</code> or <code>&quot;machine&quot;</code>).</td></tr><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Variable name.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span></code> — Stored value, or <code>null</code> if unset.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — if <code>scope</code> or <code>name</code> is not a string.</li><li><code>Error</code> — with <code>code: &quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code> on non-Windows hosts, <code>&quot;VAEL_WIN32_INVALID_ARGUMENT&quot;</code> on invalid scope, variable name, or NUL bytes, <code>&quot;VAEL_WIN32_ACCESS_DENIED&quot;</code> on permission error (e.g. <code>&quot;machine&quot;</code> without elevation), or <code>&quot;VAEL_WIN32_SYSTEM&quot;</code> on Win32 Registry failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { getSync } from "vael:win32/env";

console.log(getSync("machine", "Path"));
```

### set

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> set(scope: <a class="vael-type-link" href="#envscope">EnvScope</a>, name: <span class="vael-tok-kw">string</span>, value: <span class="vael-tok-kw">string</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Asynchronously persist an environment variable in `scope`, automatically
choosing `REG_EXPAND_SZ` for `Path` or values containing `%VAR%`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>scope</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#envscope">EnvScope</a></code></td><td>Target scope (<code>&quot;user&quot;</code> or <code>&quot;machine&quot;</code>).</td></tr><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Variable name.</td></tr><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Variable value.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — if <code>scope</code>, <code>name</code>, or <code>value</code> is not a string.</li><li><code>Error</code> — with <code>code: &quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code> on non-Windows hosts, <code>&quot;VAEL_WIN32_INVALID_ARGUMENT&quot;</code> on invalid scope, variable name, or NUL bytes, <code>&quot;VAEL_WIN32_ACCESS_DENIED&quot;</code> on permission error (e.g. <code>&quot;machine&quot;</code> without elevation), or <code>&quot;VAEL_WIN32_SYSTEM&quot;</code> on Win32 Registry failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { set } from "vael:win32/env";

await set("user", "VAEL_MODE", "production");
```

### setSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> setSync(scope: <a class="vael-type-link" href="#envscope">EnvScope</a>, name: <span class="vael-tok-kw">string</span>, value: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Synchronously persist an environment variable in `scope`, automatically
choosing `REG_EXPAND_SZ` for `Path` or values containing `%VAR%`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>scope</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#envscope">EnvScope</a></code></td><td>Target scope (<code>&quot;user&quot;</code> or <code>&quot;machine&quot;</code>).</td></tr><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Variable name.</td></tr><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Variable value.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — if <code>scope</code>, <code>name</code>, or <code>value</code> is not a string.</li><li><code>Error</code> — with <code>code: &quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code> on non-Windows hosts, <code>&quot;VAEL_WIN32_INVALID_ARGUMENT&quot;</code> on invalid scope, variable name, or NUL bytes, <code>&quot;VAEL_WIN32_ACCESS_DENIED&quot;</code> on permission error (e.g. <code>&quot;machine&quot;</code> without elevation), or <code>&quot;VAEL_WIN32_SYSTEM&quot;</code> on Win32 Registry failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { setSync } from "vael:win32/env";

setSync("user", "VAEL_HOME", "%USERPROFILE%\\.vael");
```

### setExpand

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> setExpand(scope: <a class="vael-type-link" href="#envscope">EnvScope</a>, name: <span class="vael-tok-kw">string</span>, value: <span class="vael-tok-kw">string</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Asynchronously persist an environment variable explicitly as `REG_EXPAND_SZ`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>scope</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#envscope">EnvScope</a></code></td><td>Target scope (<code>&quot;user&quot;</code> or <code>&quot;machine&quot;</code>).</td></tr><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Variable name.</td></tr><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Variable value (may include <code>%VAR%</code> references).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — if <code>scope</code>, <code>name</code>, or <code>value</code> is not a string.</li><li><code>Error</code> — with <code>code: &quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code> on non-Windows hosts, <code>&quot;VAEL_WIN32_INVALID_ARGUMENT&quot;</code> on invalid scope, variable name, or NUL bytes, <code>&quot;VAEL_WIN32_ACCESS_DENIED&quot;</code> on permission error (e.g. <code>&quot;machine&quot;</code> without elevation), or <code>&quot;VAEL_WIN32_SYSTEM&quot;</code> on Win32 Registry failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { setExpand } from "vael:win32/env";

await setExpand("user", "TOOLS_DIR", "%LOCALAPPDATA%\\Tools");
```

### setExpandSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> setExpandSync(scope: <a class="vael-type-link" href="#envscope">EnvScope</a>, name: <span class="vael-tok-kw">string</span>, value: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Synchronously persist an environment variable explicitly as `REG_EXPAND_SZ`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>scope</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#envscope">EnvScope</a></code></td><td>Target scope (<code>&quot;user&quot;</code> or <code>&quot;machine&quot;</code>).</td></tr><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Variable name.</td></tr><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Variable value (may include <code>%VAR%</code> references).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — if <code>scope</code>, <code>name</code>, or <code>value</code> is not a string.</li><li><code>Error</code> — with <code>code: &quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code> on non-Windows hosts, <code>&quot;VAEL_WIN32_INVALID_ARGUMENT&quot;</code> on invalid scope, variable name, or NUL bytes, <code>&quot;VAEL_WIN32_ACCESS_DENIED&quot;</code> on permission error (e.g. <code>&quot;machine&quot;</code> without elevation), or <code>&quot;VAEL_WIN32_SYSTEM&quot;</code> on Win32 Registry failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { setExpandSync } from "vael:win32/env";

setExpandSync("user", "TOOLS_DIR", "%LOCALAPPDATA%\\Tools");
```

### remove

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> remove(scope: <a class="vael-type-link" href="#envscope">EnvScope</a>, name: <span class="vael-tok-kw">string</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;;</code></pre>

Asynchronously remove a persistent environment variable from `scope`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>scope</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#envscope">EnvScope</a></code></td><td>Target scope (<code>&quot;user&quot;</code> or <code>&quot;machine&quot;</code>).</td></tr><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Variable name.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;</code> — <code>true</code> if deleted, <code>false</code> if it was not set.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — if <code>scope</code> or <code>name</code> is not a string.</li><li><code>Error</code> — with <code>code: &quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code> on non-Windows hosts, <code>&quot;VAEL_WIN32_INVALID_ARGUMENT&quot;</code> on invalid scope, variable name, or NUL bytes, <code>&quot;VAEL_WIN32_ACCESS_DENIED&quot;</code> on permission error (e.g. <code>&quot;machine&quot;</code> without elevation), or <code>&quot;VAEL_WIN32_SYSTEM&quot;</code> on Win32 Registry failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { remove } from "vael:win32/env";

console.log(await remove("user", "VAEL_MODE"));
```

### removeSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> removeSync(scope: <a class="vael-type-link" href="#envscope">EnvScope</a>, name: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">boolean</span>;</code></pre>

Synchronously remove a persistent environment variable from `scope`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>scope</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#envscope">EnvScope</a></code></td><td>Target scope (<code>&quot;user&quot;</code> or <code>&quot;machine&quot;</code>).</td></tr><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Variable name.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code> — <code>true</code> if deleted, <code>false</code> if it was not set.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — if <code>scope</code> or <code>name</code> is not a string.</li><li><code>Error</code> — with <code>code: &quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code> on non-Windows hosts, <code>&quot;VAEL_WIN32_INVALID_ARGUMENT&quot;</code> on invalid scope, variable name, or NUL bytes, <code>&quot;VAEL_WIN32_ACCESS_DENIED&quot;</code> on permission error (e.g. <code>&quot;machine&quot;</code> without elevation), or <code>&quot;VAEL_WIN32_SYSTEM&quot;</code> on Win32 Registry failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { removeSync } from "vael:win32/env";

console.log(removeSync("user", "VAEL_MODE"));
```

### list

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> list(scope: <a class="vael-type-link" href="#envscope">EnvScope</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#readonlytype" target="_blank" rel="noopener">Readonly</a>&lt;<a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span>&gt;&gt;&gt;;</code></pre>

Asynchronously list all persistent string environment variables in `scope`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>scope</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#envscope">EnvScope</a></code></td><td>Target scope (<code>&quot;user&quot;</code> or <code>&quot;machine&quot;</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#readonlytype" target="_blank" rel="noopener">Readonly</a>&lt;<a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span>&gt;&gt;&gt;</code> — Frozen object mapping variable names to values.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — if <code>scope</code> is not a string.</li><li><code>Error</code> — with <code>code: &quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code> on non-Windows hosts, <code>&quot;VAEL_WIN32_INVALID_ARGUMENT&quot;</code> on invalid scope, <code>&quot;VAEL_WIN32_ACCESS_DENIED&quot;</code> on permission error (e.g. <code>&quot;machine&quot;</code> without elevation), or <code>&quot;VAEL_WIN32_SYSTEM&quot;</code> on Win32 Registry failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { list } from "vael:win32/env";

const vars = await list("user");
console.log(Object.keys(vars));
```

### listSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> listSync(scope: <a class="vael-type-link" href="#envscope">EnvScope</a>): <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#readonlytype" target="_blank" rel="noopener">Readonly</a>&lt;<a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span>&gt;&gt;;</code></pre>

Synchronously list all persistent string environment variables in `scope`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>scope</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#envscope">EnvScope</a></code></td><td>Target scope (<code>&quot;user&quot;</code> or <code>&quot;machine&quot;</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#readonlytype" target="_blank" rel="noopener">Readonly</a>&lt;<a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span>&gt;&gt;</code> — Frozen object mapping variable names to values.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — if <code>scope</code> is not a string.</li><li><code>Error</code> — with <code>code: &quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code> on non-Windows hosts, <code>&quot;VAEL_WIN32_INVALID_ARGUMENT&quot;</code> on invalid scope, <code>&quot;VAEL_WIN32_ACCESS_DENIED&quot;</code> on permission error (e.g. <code>&quot;machine&quot;</code> without elevation), or <code>&quot;VAEL_WIN32_SYSTEM&quot;</code> on Win32 Registry failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { listSync } from "vael:win32/env";

console.log(Object.keys(listSync("user")).length);
```

### getPath

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> getPath(scope: <a class="vael-type-link" href="#envscope">EnvScope</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[]&gt;;</code></pre>

Asynchronously read the persistent `Path` entries from `scope`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>scope</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#envscope">EnvScope</a></code></td><td>Target scope (<code>&quot;user&quot;</code> or <code>&quot;machine&quot;</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[]&gt;</code> — Ordered array of non-empty <code>Path</code> entries.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — if <code>scope</code> is not a string.</li><li><code>Error</code> — with <code>code: &quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code> on non-Windows hosts, <code>&quot;VAEL_WIN32_INVALID_ARGUMENT&quot;</code> on invalid scope, <code>&quot;VAEL_WIN32_ACCESS_DENIED&quot;</code> on permission error (e.g. <code>&quot;machine&quot;</code> without elevation), or <code>&quot;VAEL_WIN32_SYSTEM&quot;</code> on Win32 Registry failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { getPath } from "vael:win32/env";

console.log(await getPath("user"));
```

### getPathSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> getPathSync(scope: <a class="vael-type-link" href="#envscope">EnvScope</a>): <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[];</code></pre>

Synchronously read the persistent `Path` entries from `scope`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>scope</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#envscope">EnvScope</a></code></td><td>Target scope (<code>&quot;user&quot;</code> or <code>&quot;machine&quot;</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[]</code> — Ordered array of non-empty <code>Path</code> entries.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — if <code>scope</code> is not a string.</li><li><code>Error</code> — with <code>code: &quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code> on non-Windows hosts, <code>&quot;VAEL_WIN32_INVALID_ARGUMENT&quot;</code> on invalid scope, <code>&quot;VAEL_WIN32_ACCESS_DENIED&quot;</code> on permission error (e.g. <code>&quot;machine&quot;</code> without elevation), or <code>&quot;VAEL_WIN32_SYSTEM&quot;</code> on Win32 Registry failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { getPathSync } from "vael:win32/env";

console.log(getPathSync("machine"));
```

### appendPath

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> appendPath(scope: <a class="vael-type-link" href="#envscope">EnvScope</a>, entry: <span class="vael-tok-kw">string</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[]&gt;;</code></pre>

Asynchronously append `entry` to persistent `Path` in `scope` with
case-insensitive deduplication.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>scope</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#envscope">EnvScope</a></code></td><td>Target scope (<code>&quot;user&quot;</code> or <code>&quot;machine&quot;</code>).</td></tr><tr><td><code>entry</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Directory entry to append.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[]&gt;</code> — Updated <code>Path</code> entry list.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — if <code>scope</code> or <code>entry</code> is not a string.</li><li><code>Error</code> — with <code>code: &quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code> on non-Windows hosts, <code>&quot;VAEL_WIN32_INVALID_ARGUMENT&quot;</code> on invalid scope, entry, or NUL bytes, <code>&quot;VAEL_WIN32_ACCESS_DENIED&quot;</code> on permission error (e.g. <code>&quot;machine&quot;</code> without elevation), or <code>&quot;VAEL_WIN32_SYSTEM&quot;</code> on Win32 Registry failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { appendPath } from "vael:win32/env";

const updated = await appendPath("user", "C:\\Tools\\bin");
console.log(updated);
```

### appendPathSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> appendPathSync(scope: <a class="vael-type-link" href="#envscope">EnvScope</a>, entry: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[];</code></pre>

Synchronously append `entry` to persistent `Path` in `scope` with
case-insensitive deduplication.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>scope</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#envscope">EnvScope</a></code></td><td>Target scope (<code>&quot;user&quot;</code> or <code>&quot;machine&quot;</code>).</td></tr><tr><td><code>entry</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Directory entry to append.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[]</code> — Updated <code>Path</code> entry list.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — if <code>scope</code> or <code>entry</code> is not a string.</li><li><code>Error</code> — with <code>code: &quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code> on non-Windows hosts, <code>&quot;VAEL_WIN32_INVALID_ARGUMENT&quot;</code> on invalid scope, entry, or NUL bytes, <code>&quot;VAEL_WIN32_ACCESS_DENIED&quot;</code> on permission error (e.g. <code>&quot;machine&quot;</code> without elevation), or <code>&quot;VAEL_WIN32_SYSTEM&quot;</code> on Win32 Registry failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { appendPathSync } from "vael:win32/env";

console.log(appendPathSync("user", "C:\\Tools\\bin"));
```

### prependPath

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> prependPath(scope: <a class="vael-type-link" href="#envscope">EnvScope</a>, entry: <span class="vael-tok-kw">string</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[]&gt;;</code></pre>

Asynchronously prepend `entry` to persistent `Path` in `scope` with
case-insensitive deduplication.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>scope</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#envscope">EnvScope</a></code></td><td>Target scope (<code>&quot;user&quot;</code> or <code>&quot;machine&quot;</code>).</td></tr><tr><td><code>entry</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Directory entry to prepend.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[]&gt;</code> — Updated <code>Path</code> entry list.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — if <code>scope</code> or <code>entry</code> is not a string.</li><li><code>Error</code> — with <code>code: &quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code> on non-Windows hosts, <code>&quot;VAEL_WIN32_INVALID_ARGUMENT&quot;</code> on invalid scope, entry, or NUL bytes, <code>&quot;VAEL_WIN32_ACCESS_DENIED&quot;</code> on permission error (e.g. <code>&quot;machine&quot;</code> without elevation), or <code>&quot;VAEL_WIN32_SYSTEM&quot;</code> on Win32 Registry failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { prependPath } from "vael:win32/env";

const updated = await prependPath("user", "C:\\Vael\\bin");
console.log(updated[0]);
```

### prependPathSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> prependPathSync(scope: <a class="vael-type-link" href="#envscope">EnvScope</a>, entry: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[];</code></pre>

Synchronously prepend `entry` to persistent `Path` in `scope` with
case-insensitive deduplication.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>scope</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#envscope">EnvScope</a></code></td><td>Target scope (<code>&quot;user&quot;</code> or <code>&quot;machine&quot;</code>).</td></tr><tr><td><code>entry</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Directory entry to prepend.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[]</code> — Updated <code>Path</code> entry list.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — if <code>scope</code> or <code>entry</code> is not a string.</li><li><code>Error</code> — with <code>code: &quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code> on non-Windows hosts, <code>&quot;VAEL_WIN32_INVALID_ARGUMENT&quot;</code> on invalid scope, entry, or NUL bytes, <code>&quot;VAEL_WIN32_ACCESS_DENIED&quot;</code> on permission error (e.g. <code>&quot;machine&quot;</code> without elevation), or <code>&quot;VAEL_WIN32_SYSTEM&quot;</code> on Win32 Registry failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { prependPathSync } from "vael:win32/env";

console.log(prependPathSync("user", "C:\\Vael\\bin"));
```

### removePath

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> removePath(scope: <a class="vael-type-link" href="#envscope">EnvScope</a>, entry: <span class="vael-tok-kw">string</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[]&gt;;</code></pre>

Asynchronously remove `entry` (case-insensitively) from persistent `Path`
in `scope`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>scope</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#envscope">EnvScope</a></code></td><td>Target scope (<code>&quot;user&quot;</code> or <code>&quot;machine&quot;</code>).</td></tr><tr><td><code>entry</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Directory entry to remove.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[]&gt;</code> — Updated <code>Path</code> entry list.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — if <code>scope</code> or <code>entry</code> is not a string.</li><li><code>Error</code> — with <code>code: &quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code> on non-Windows hosts, <code>&quot;VAEL_WIN32_INVALID_ARGUMENT&quot;</code> on invalid scope, entry, or NUL bytes, <code>&quot;VAEL_WIN32_ACCESS_DENIED&quot;</code> on permission error (e.g. <code>&quot;machine&quot;</code> without elevation), or <code>&quot;VAEL_WIN32_SYSTEM&quot;</code> on Win32 Registry failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { removePath } from "vael:win32/env";

const updated = await removePath("user", "C:\\Tools\\bin");
console.log(updated);
```

### removePathSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> removePathSync(scope: <a class="vael-type-link" href="#envscope">EnvScope</a>, entry: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[];</code></pre>

Synchronously remove `entry` (case-insensitively) from persistent `Path`
in `scope`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>scope</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#envscope">EnvScope</a></code></td><td>Target scope (<code>&quot;user&quot;</code> or <code>&quot;machine&quot;</code>).</td></tr><tr><td><code>entry</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Directory entry to remove.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[]</code> — Updated <code>Path</code> entry list.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — if <code>scope</code> or <code>entry</code> is not a string.</li><li><code>Error</code> — with <code>code: &quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code> on non-Windows hosts, <code>&quot;VAEL_WIN32_INVALID_ARGUMENT&quot;</code> on invalid scope, entry, or NUL bytes, <code>&quot;VAEL_WIN32_ACCESS_DENIED&quot;</code> on permission error (e.g. <code>&quot;machine&quot;</code> without elevation), or <code>&quot;VAEL_WIN32_SYSTEM&quot;</code> on Win32 Registry failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { removePathSync } from "vael:win32/env";

console.log(removePathSync("user", "C:\\Tools\\bin"));
```

### broadcastChange

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> broadcastChange(timeoutMs?: <span class="vael-tok-kw">number</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Asynchronously broadcast `WM_SETTINGCHANGE` (`"Environment"`) via
`SendMessageTimeoutW(..., SMTO_ABORTIFHUNG, timeoutMs, ...)`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>timeoutMs</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Timeout in milliseconds (default: <code>5000</code>, clamped to <code>100..=60000</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — if <code>timeoutMs</code> is provided and is not an integer number.</li><li><code>RangeError</code> — if <code>timeoutMs</code> is negative or exceeds <code>u32</code> range.</li><li><code>Error</code> — with <code>code: &quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code> on non-Windows hosts or <code>&quot;VAEL_WIN32_SYSTEM&quot;</code> on <code>SendMessageTimeoutW</code> failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { broadcastChange } from "vael:win32/env";

await broadcastChange(5000);
```

### broadcastChangeSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> broadcastChangeSync(timeoutMs?: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Synchronously broadcast `WM_SETTINGCHANGE` (`"Environment"`) via
`SendMessageTimeoutW(..., SMTO_ABORTIFHUNG, timeoutMs, ...)`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>timeoutMs</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Timeout in milliseconds (default: <code>5000</code>, clamped to <code>100..=60000</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — if <code>timeoutMs</code> is provided and is not an integer number.</li><li><code>RangeError</code> — if <code>timeoutMs</code> is negative or exceeds <code>u32</code> range.</li><li><code>Error</code> — with <code>code: &quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code> on non-Windows hosts or <code>&quot;VAEL_WIN32_SYSTEM&quot;</code> on <code>SendMessageTimeoutW</code> failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { broadcastChangeSync } from "vael:win32/env";

broadcastChangeSync(5000);
```

## Type Aliases

### EnvScope

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> EnvScope = <span class="vael-tok-str">&quot;user&quot;</span> | <span class="vael-tok-str">&quot;machine&quot;</span>;</code></pre>

Persistent Windows Registry environment scope.

- `"user"` targets `HKCU\Environment`
- `"machine"` targets `HKLM\SYSTEM\CurrentControlSet\Control\Session Manager\Environment`
