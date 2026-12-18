---
title: "vael:win32/registry"
description: "Win32 Registry (`advapi32.dll`) read, write, enumeration, and WOW64 view management."
---

Win32 Registry (`advapi32.dll`) read, write, enumeration, and WOW64 view
management.

Available on native `vjs` (`vaeljs`) and `vjs-lite` (`vaeljs-lite`) runtimes
(not exposed in `wasm32` or `virtual-fs` sandboxes). On non-Windows hosts,
`isAvailable()` returns `false` and Registry operations reject/throw with
`code: "VAEL_UNSUPPORTED_PLATFORM"` (except pure `parseRegistryPath`).
Installs no globals.

<div class="vael-api-header-card">
  <div class="vael-api-header-row">
    <span class="vael-api-spec"><code>import ... from "vael:win32/registry"</code></span>
    <div class="vael-api-pills"><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span> <span class="vael-pill vael-pill-v8">vjs (V8)</span> <span class="vael-pill vael-pill-lite">vjs-lite (QuickJS)</span></div>
  </div>
  <div class="vael-api-feature"><strong>Cargo feature:</strong> <code>vael-win32</code> (enabled by default in <code>vaeljs-core</code> and <code>vaeljs-lite-core</code>)</div>
  <div class="vael-api-note">Importable on all native OSes (<code>isAvailable()</code> returns <code>false</code> and operations throw <code>VAEL_UNSUPPORTED_PLATFORM</code> off Windows); not available on <code>wasm32</code>.</div>
</div>

## Example

```ts
import { getValue, isAvailable, parseRegistryPath, setValue } from "vael:win32/registry";

const parsed = parseRegistryPath("HKCU\\Software\\Vael\\Demo");
if (isAvailable()) {
  await setValue(parsed.root, parsed.subkey, "Mode", { type: "sz", value: "fast" });
  console.log(await getValue(parsed.root, parsed.subkey, "Mode"));
}
```

<div class="vael-api-toc">
<div class="vael-api-toc-title">API Symbols</div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Functions (22)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#isavailable"><div class="vael-api-toc-name"><code>isAvailable</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Return <code>true</code> when running on Windows where Win32 Registry APIs are available.</div></a>
<a class="vael-api-toc-item" href="#parseregistrypath"><div class="vael-api-toc-name"><code>parseRegistryPath</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Parse a full registry path such as <code>&quot;HKLM\\Software\\Vael&quot;</code> or <code>&quot;HKEY_CURRENT_USER\\Environment&quot;</code> into <code>{ root, subkey }</code>. Pure and avail...</div></a>
<a class="vael-api-toc-item" href="#getvalue"><div class="vael-api-toc-name"><code>getValue</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Asynchronously read a typed registry value (<code>null</code> if key or value is absent).</div></a>
<a class="vael-api-toc-item" href="#getvaluesync"><div class="vael-api-toc-name"><code>getValueSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Synchronously read a typed registry value (<code>null</code> if key or value is absent).</div></a>
<a class="vael-api-toc-item" href="#setvalue"><div class="vael-api-toc-name"><code>setValue</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Asynchronously create/open <code>subkey</code> and write a typed registry value.</div></a>
<a class="vael-api-toc-item" href="#setvaluesync"><div class="vael-api-toc-name"><code>setValueSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Synchronously create/open <code>subkey</code> and write a typed registry value.</div></a>
<a class="vael-api-toc-item" href="#deletevalue"><div class="vael-api-toc-name"><code>deleteValue</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Asynchronously delete a named value from <code>subkey</code>.</div></a>
<a class="vael-api-toc-item" href="#deletevaluesync"><div class="vael-api-toc-name"><code>deleteValueSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Synchronously delete a named value from <code>subkey</code>.</div></a>
<a class="vael-api-toc-item" href="#deletekey"><div class="vael-api-toc-name"><code>deleteKey</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Asynchronously delete an empty registry subkey.</div></a>
<a class="vael-api-toc-item" href="#deletekeysync"><div class="vael-api-toc-name"><code>deleteKeySync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Synchronously delete an empty registry subkey.</div></a>
<a class="vael-api-toc-item" href="#deletetree"><div class="vael-api-toc-name"><code>deleteTree</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Asynchronously delete a registry subkey and all descendants recursively.</div></a>
<a class="vael-api-toc-item" href="#deletetreesync"><div class="vael-api-toc-name"><code>deleteTreeSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Synchronously delete a registry subkey and all descendants recursively.</div></a>
<a class="vael-api-toc-item" href="#listkeys"><div class="vael-api-toc-name"><code>listKeys</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Asynchronously list immediate subkey names under <code>subkey</code>.</div></a>
<a class="vael-api-toc-item" href="#listkeyssync"><div class="vael-api-toc-name"><code>listKeysSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Synchronously list immediate subkey names under <code>subkey</code>.</div></a>
<a class="vael-api-toc-item" href="#listvalues"><div class="vael-api-toc-name"><code>listValues</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Asynchronously enumerate all values attached to <code>subkey</code>.</div></a>
<a class="vael-api-toc-item" href="#listvaluessync"><div class="vael-api-toc-name"><code>listValuesSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Synchronously enumerate all values attached to <code>subkey</code>.</div></a>
<a class="vael-api-toc-item" href="#statkey"><div class="vael-api-toc-name"><code>statKey</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Asynchronously query subkey/value counts and metadata for <code>subkey</code>.</div></a>
<a class="vael-api-toc-item" href="#statkeysync"><div class="vael-api-toc-name"><code>statKeySync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Synchronously query subkey/value counts and metadata for <code>subkey</code>.</div></a>
<a class="vael-api-toc-item" href="#openkey"><div class="vael-api-toc-name"><code>openKey</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Asynchronously open an existing Win32 Registry key handle (<code>RegistryKey</code>).</div></a>
<a class="vael-api-toc-item" href="#openkeysync"><div class="vael-api-toc-name"><code>openKeySync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Synchronously open an existing Win32 Registry key handle (<code>RegistryKey</code>).</div></a>
<a class="vael-api-toc-item" href="#createkey"><div class="vael-api-toc-name"><code>createKey</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Asynchronously create or open a Win32 Registry key handle (<code>RegistryKey</code>).</div></a>
<a class="vael-api-toc-item" href="#createkeysync"><div class="vael-api-toc-name"><code>createKeySync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Synchronously create or open a Win32 Registry key handle (<code>RegistryKey</code>).</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Interfaces (7)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#parsedregistrypath"><div class="vael-api-toc-name"><code>ParsedRegistryPath</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Parsed <code>(root, subkey)</code> registry path components returned by <code>parseRegistryPath</code>.</div></a>
<a class="vael-api-toc-item" href="#registryoptions"><div class="vael-api-toc-name"><code>RegistryOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Options selecting WOW64 registry redirection view.</div></a>
<a class="vael-api-toc-item" href="#openkeyoptions"><div class="vael-api-toc-name"><code>OpenKeyOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Options for opening or creating a <code>RegistryKey</code> handle.</div></a>
<a class="vael-api-toc-item" href="#registrykey"><div class="vael-api-toc-name"><code>RegistryKey</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Disposable handle to an open Win32 Registry key (<code>RegCloseKey</code> on <code>close()</code> or <code>[Symbol.dispose]()</code>).</div></a>
<a class="vael-api-toc-item" href="#createkeyresult"><div class="vael-api-toc-name"><code>CreateKeyResult</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Result returned by <code>createKey</code> / <code>createKeySync</code>.</div></a>
<a class="vael-api-toc-item" href="#keystat"><div class="vael-api-toc-name"><code>KeyStat</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Key metadata returned by <code>statKey</code> / <code>statKeySync</code>.</div></a>
<a class="vael-api-toc-item" href="#namedregvalue"><div class="vael-api-toc-name"><code>NamedRegValue</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Named value entry returned by <code>listValues</code> / <code>listValuesSync</code>.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Type Aliases (5)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#rootkey"><div class="vael-api-toc-name"><code>RootKey</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Predefined Windows Registry root hive names.</div></a>
<a class="vael-api-toc-item" href="#wow64view"><div class="vael-api-toc-name"><code>Wow64View</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">WOW64 registry redirection view selector.</div></a>
<a class="vael-api-toc-item" href="#regvaluetype"><div class="vael-api-toc-name"><code>RegValueType</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Win32 registry value type tag.</div></a>
<a class="vael-api-toc-item" href="#regvalue"><div class="vael-api-toc-name"><code>RegValue</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Discriminated typed registry value payload.</div></a>
<a class="vael-api-toc-item" href="#registryrights"><div class="vael-api-toc-name"><code>RegistryRights</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Access rights mask for opening or creating registry keys (<code>openKey</code> / <code>createKey</code>).</div></a>
</div></div>
</div>

## Functions

### isAvailable

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> isAvailable(): <span class="vael-tok-kw">boolean</span>;</code></pre>

Return `true` when running on Windows where Win32 Registry APIs are available.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code> — <code>true</code> on Windows, <code>false</code> otherwise.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { isAvailable } from "vael:win32/registry";

console.log(isAvailable());
```

### parseRegistryPath

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> parseRegistryPath(path: <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#parsedregistrypath">ParsedRegistryPath</a>;</code></pre>

Parse a full registry path such as `"HKLM\\Software\\Vael"` or
`"HKEY_CURRENT_USER\\Environment"` into `{ root, subkey }`. Pure and
available on all platforms.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Full registry path beginning with a root hive.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#parsedregistrypath">ParsedRegistryPath</a></code> — Parsed <code>{ root, subkey }</code> pair.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — if <code>path</code> is not a string.</li><li><code>Error</code> — with <code>code: &quot;VAEL_WIN32_INVALID_ARGUMENT&quot;</code> on invalid hive or malformed path syntax.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { parseRegistryPath } from "vael:win32/registry";

const parsed = parseRegistryPath("HKEY_LOCAL_MACHINE\\Software\\Vael");
console.log(parsed.root, parsed.subkey);
```

### getValue

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> getValue(
  root: <a class="vael-type-link" href="#rootkey">RootKey</a>,
  subkey: <span class="vael-tok-kw">string</span>,
  name?: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>,
  options?: <a class="vael-type-link" href="#registryoptions">RegistryOptions</a>,
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#regvalue">RegValue</a> | <span class="vael-tok-kw">null</span>&gt;;</code></pre>

Asynchronously read a typed registry value (`null` if key or value is absent).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>root</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#rootkey">RootKey</a></code></td><td>Predefined root hive.</td></tr><tr><td><code>subkey</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Subkey path under <code>root</code>.</td></tr><tr><td><code>name</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span></code></td><td>Value name, or <code>null</code>/<code>undefined</code> for <code>(Default)</code>.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#registryoptions">RegistryOptions</a></code></td><td>Optional WOW64 view selector.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#regvalue">RegValue</a> | <span class="vael-tok-kw">null</span>&gt;</code> — Typed value, or <code>null</code> if missing.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — if argument types are invalid or an options/value object is a <code>Proxy</code>.</li><li><code>Error</code> — with <code>code: &quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code> on non-Windows hosts, <code>&quot;VAEL_WIN32_INVALID_ARGUMENT&quot;</code> on invalid hive, subkey, or value payload, <code>&quot;VAEL_WIN32_ACCESS_DENIED&quot;</code> on permission error, <code>&quot;VAEL_WIN32_NOT_FOUND&quot;</code> if the key does not exist (for key-opening calls), <code>&quot;VAEL_WIN32_LIMIT_EXCEEDED&quot;</code> if payload or enumeration exceeds bounds, or <code>&quot;VAEL_WIN32_SYSTEM&quot;</code> on Win32 Registry failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { getValue } from "vael:win32/registry";

const val = await getValue("HKLM", "SOFTWARE\\Microsoft\\Windows NT\\CurrentVersion", "ProductName");
console.log(val);
```

### getValueSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> getValueSync(
  root: <a class="vael-type-link" href="#rootkey">RootKey</a>,
  subkey: <span class="vael-tok-kw">string</span>,
  name?: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>,
  options?: <a class="vael-type-link" href="#registryoptions">RegistryOptions</a>,
): <a class="vael-type-link" href="#regvalue">RegValue</a> | <span class="vael-tok-kw">null</span>;</code></pre>

Synchronously read a typed registry value (`null` if key or value is absent).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>root</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#rootkey">RootKey</a></code></td><td>Predefined root hive.</td></tr><tr><td><code>subkey</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Subkey path under <code>root</code>.</td></tr><tr><td><code>name</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span></code></td><td>Value name, or <code>null</code>/<code>undefined</code> for <code>(Default)</code>.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#registryoptions">RegistryOptions</a></code></td><td>Optional WOW64 view selector.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#regvalue">RegValue</a> | <span class="vael-tok-kw">null</span></code> — Typed value, or <code>null</code> if missing.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — if argument types are invalid or an options/value object is a <code>Proxy</code>.</li><li><code>Error</code> — with <code>code: &quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code> on non-Windows hosts, <code>&quot;VAEL_WIN32_INVALID_ARGUMENT&quot;</code> on invalid hive, subkey, or value payload, <code>&quot;VAEL_WIN32_ACCESS_DENIED&quot;</code> on permission error, <code>&quot;VAEL_WIN32_NOT_FOUND&quot;</code> if the key does not exist (for key-opening calls), <code>&quot;VAEL_WIN32_LIMIT_EXCEEDED&quot;</code> if payload or enumeration exceeds bounds, or <code>&quot;VAEL_WIN32_SYSTEM&quot;</code> on Win32 Registry failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { getValueSync } from "vael:win32/registry";

const val = getValueSync("HKCU", "Environment", "Path");
console.log(val?.type);
```

### setValue

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> setValue(
  root: <a class="vael-type-link" href="#rootkey">RootKey</a>,
  subkey: <span class="vael-tok-kw">string</span>,
  name: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span> | <span class="vael-tok-kw">undefined</span>,
  value: <a class="vael-type-link" href="#regvalue">RegValue</a>,
  options?: <a class="vael-type-link" href="#registryoptions">RegistryOptions</a>,
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Asynchronously create/open `subkey` and write a typed registry value.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>root</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#rootkey">RootKey</a></code></td><td>Predefined root hive.</td></tr><tr><td><code>subkey</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Subkey path under <code>root</code>.</td></tr><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span> | <span class="vael-tok-kw">undefined</span></code></td><td>Value name, or <code>null</code>/<code>undefined</code> for <code>(Default)</code>.</td></tr><tr><td><code>value</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#regvalue">RegValue</a></code></td><td>Typed value payload.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#registryoptions">RegistryOptions</a></code></td><td>Optional WOW64 view selector.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — if argument types are invalid or an options/value object is a <code>Proxy</code>.</li><li><code>RangeError</code> — if <code>dword</code> or <code>qword</code> numeric bounds or <code>rights</code> mask are out of range.</li><li><code>Error</code> — with <code>code: &quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code> on non-Windows hosts, <code>&quot;VAEL_WIN32_INVALID_ARGUMENT&quot;</code> on invalid hive, subkey, or value payload, <code>&quot;VAEL_WIN32_ACCESS_DENIED&quot;</code> on permission error, <code>&quot;VAEL_WIN32_NOT_FOUND&quot;</code> if the key does not exist (for key-opening calls), <code>&quot;VAEL_WIN32_LIMIT_EXCEEDED&quot;</code> if payload or enumeration exceeds bounds, or <code>&quot;VAEL_WIN32_SYSTEM&quot;</code> on Win32 Registry failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { setValue } from "vael:win32/registry";

await setValue("HKCU", "Software\\Vael\\Demo", "Port", { type: "dword", value: 8080 });
```

### setValueSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> setValueSync(
  root: <a class="vael-type-link" href="#rootkey">RootKey</a>,
  subkey: <span class="vael-tok-kw">string</span>,
  name: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span> | <span class="vael-tok-kw">undefined</span>,
  value: <a class="vael-type-link" href="#regvalue">RegValue</a>,
  options?: <a class="vael-type-link" href="#registryoptions">RegistryOptions</a>,
): <span class="vael-tok-kw">void</span>;</code></pre>

Synchronously create/open `subkey` and write a typed registry value.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>root</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#rootkey">RootKey</a></code></td><td>Predefined root hive.</td></tr><tr><td><code>subkey</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Subkey path under <code>root</code>.</td></tr><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span> | <span class="vael-tok-kw">undefined</span></code></td><td>Value name, or <code>null</code>/<code>undefined</code> for <code>(Default)</code>.</td></tr><tr><td><code>value</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#regvalue">RegValue</a></code></td><td>Typed value payload.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#registryoptions">RegistryOptions</a></code></td><td>Optional WOW64 view selector.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — if argument types are invalid or an options/value object is a <code>Proxy</code>.</li><li><code>RangeError</code> — if <code>dword</code> or <code>qword</code> numeric bounds or <code>rights</code> mask are out of range.</li><li><code>Error</code> — with <code>code: &quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code> on non-Windows hosts, <code>&quot;VAEL_WIN32_INVALID_ARGUMENT&quot;</code> on invalid hive, subkey, or value payload, <code>&quot;VAEL_WIN32_ACCESS_DENIED&quot;</code> on permission error, <code>&quot;VAEL_WIN32_NOT_FOUND&quot;</code> if the key does not exist (for key-opening calls), <code>&quot;VAEL_WIN32_LIMIT_EXCEEDED&quot;</code> if payload or enumeration exceeds bounds, or <code>&quot;VAEL_WIN32_SYSTEM&quot;</code> on Win32 Registry failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { setValueSync } from "vael:win32/registry";

setValueSync("HKCU", "Software\\Vael\\Demo", "Label", { type: "sz", value: "alpha" });
```

### deleteValue

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> deleteValue(
  root: <a class="vael-type-link" href="#rootkey">RootKey</a>,
  subkey: <span class="vael-tok-kw">string</span>,
  name?: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>,
  options?: <a class="vael-type-link" href="#registryoptions">RegistryOptions</a>,
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;;</code></pre>

Asynchronously delete a named value from `subkey`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>root</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#rootkey">RootKey</a></code></td><td>Predefined root hive.</td></tr><tr><td><code>subkey</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Subkey path under <code>root</code>.</td></tr><tr><td><code>name</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span></code></td><td>Value name, or <code>null</code>/<code>undefined</code> for <code>(Default)</code>.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#registryoptions">RegistryOptions</a></code></td><td>Optional WOW64 view selector.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;</code> — <code>true</code> if deleted, <code>false</code> if absent.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — if argument types are invalid or an options/value object is a <code>Proxy</code>.</li><li><code>Error</code> — with <code>code: &quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code> on non-Windows hosts, <code>&quot;VAEL_WIN32_INVALID_ARGUMENT&quot;</code> on invalid hive, subkey, or value payload, <code>&quot;VAEL_WIN32_ACCESS_DENIED&quot;</code> on permission error, <code>&quot;VAEL_WIN32_NOT_FOUND&quot;</code> if the key does not exist (for key-opening calls), <code>&quot;VAEL_WIN32_LIMIT_EXCEEDED&quot;</code> if payload or enumeration exceeds bounds, or <code>&quot;VAEL_WIN32_SYSTEM&quot;</code> on Win32 Registry failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { deleteValue } from "vael:win32/registry";

console.log(await deleteValue("HKCU", "Software\\Vael\\Demo", "Port"));
```

### deleteValueSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> deleteValueSync(
  root: <a class="vael-type-link" href="#rootkey">RootKey</a>,
  subkey: <span class="vael-tok-kw">string</span>,
  name?: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>,
  options?: <a class="vael-type-link" href="#registryoptions">RegistryOptions</a>,
): <span class="vael-tok-kw">boolean</span>;</code></pre>

Synchronously delete a named value from `subkey`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>root</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#rootkey">RootKey</a></code></td><td>Predefined root hive.</td></tr><tr><td><code>subkey</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Subkey path under <code>root</code>.</td></tr><tr><td><code>name</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span></code></td><td>Value name, or <code>null</code>/<code>undefined</code> for <code>(Default)</code>.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#registryoptions">RegistryOptions</a></code></td><td>Optional WOW64 view selector.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code> — <code>true</code> if deleted, <code>false</code> if absent.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — if argument types are invalid or an options/value object is a <code>Proxy</code>.</li><li><code>Error</code> — with <code>code: &quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code> on non-Windows hosts, <code>&quot;VAEL_WIN32_INVALID_ARGUMENT&quot;</code> on invalid hive, subkey, or value payload, <code>&quot;VAEL_WIN32_ACCESS_DENIED&quot;</code> on permission error, <code>&quot;VAEL_WIN32_NOT_FOUND&quot;</code> if the key does not exist (for key-opening calls), <code>&quot;VAEL_WIN32_LIMIT_EXCEEDED&quot;</code> if payload or enumeration exceeds bounds, or <code>&quot;VAEL_WIN32_SYSTEM&quot;</code> on Win32 Registry failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { deleteValueSync } from "vael:win32/registry";

console.log(deleteValueSync("HKCU", "Software\\Vael\\Demo", "Label"));
```

### deleteKey

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> deleteKey(
  root: <a class="vael-type-link" href="#rootkey">RootKey</a>,
  subkey: <span class="vael-tok-kw">string</span>,
  options?: <a class="vael-type-link" href="#registryoptions">RegistryOptions</a>,
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;;</code></pre>

Asynchronously delete an empty registry subkey.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>root</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#rootkey">RootKey</a></code></td><td>Predefined root hive.</td></tr><tr><td><code>subkey</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Subkey path under <code>root</code>.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#registryoptions">RegistryOptions</a></code></td><td>Optional WOW64 view selector.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;</code> — <code>true</code> if deleted, <code>false</code> if absent.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — if argument types are invalid or an options/value object is a <code>Proxy</code>.</li><li><code>Error</code> — with <code>code: &quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code> on non-Windows hosts, <code>&quot;VAEL_WIN32_INVALID_ARGUMENT&quot;</code> on invalid hive, subkey, or value payload, <code>&quot;VAEL_WIN32_ACCESS_DENIED&quot;</code> on permission error, <code>&quot;VAEL_WIN32_NOT_FOUND&quot;</code> if the key does not exist (for key-opening calls), <code>&quot;VAEL_WIN32_LIMIT_EXCEEDED&quot;</code> if payload or enumeration exceeds bounds, or <code>&quot;VAEL_WIN32_SYSTEM&quot;</code> on Win32 Registry failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { deleteKey } from "vael:win32/registry";

await deleteKey("HKCU", "Software\\Vael\\Demo");
```

### deleteKeySync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> deleteKeySync(
  root: <a class="vael-type-link" href="#rootkey">RootKey</a>,
  subkey: <span class="vael-tok-kw">string</span>,
  options?: <a class="vael-type-link" href="#registryoptions">RegistryOptions</a>,
): <span class="vael-tok-kw">boolean</span>;</code></pre>

Synchronously delete an empty registry subkey.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>root</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#rootkey">RootKey</a></code></td><td>Predefined root hive.</td></tr><tr><td><code>subkey</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Subkey path under <code>root</code>.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#registryoptions">RegistryOptions</a></code></td><td>Optional WOW64 view selector.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code> — <code>true</code> if deleted, <code>false</code> if absent.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — if argument types are invalid or an options/value object is a <code>Proxy</code>.</li><li><code>Error</code> — with <code>code: &quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code> on non-Windows hosts, <code>&quot;VAEL_WIN32_INVALID_ARGUMENT&quot;</code> on invalid hive, subkey, or value payload, <code>&quot;VAEL_WIN32_ACCESS_DENIED&quot;</code> on permission error, <code>&quot;VAEL_WIN32_NOT_FOUND&quot;</code> if the key does not exist (for key-opening calls), <code>&quot;VAEL_WIN32_LIMIT_EXCEEDED&quot;</code> if payload or enumeration exceeds bounds, or <code>&quot;VAEL_WIN32_SYSTEM&quot;</code> on Win32 Registry failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { deleteKeySync } from "vael:win32/registry";

deleteKeySync("HKCU", "Software\\Vael\\Demo");
```

### deleteTree

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> deleteTree(
  root: <a class="vael-type-link" href="#rootkey">RootKey</a>,
  subkey: <span class="vael-tok-kw">string</span>,
  options?: <a class="vael-type-link" href="#registryoptions">RegistryOptions</a>,
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;;</code></pre>

Asynchronously delete a registry subkey and all descendants recursively.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>root</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#rootkey">RootKey</a></code></td><td>Predefined root hive.</td></tr><tr><td><code>subkey</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Subkey path under <code>root</code>.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#registryoptions">RegistryOptions</a></code></td><td>Optional WOW64 view selector.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;</code> — <code>true</code> if deleted, <code>false</code> if absent.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — if argument types are invalid or an options/value object is a <code>Proxy</code>.</li><li><code>Error</code> — with <code>code: &quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code> on non-Windows hosts, <code>&quot;VAEL_WIN32_INVALID_ARGUMENT&quot;</code> on invalid hive, subkey, or value payload, <code>&quot;VAEL_WIN32_ACCESS_DENIED&quot;</code> on permission error, <code>&quot;VAEL_WIN32_NOT_FOUND&quot;</code> if the key does not exist (for key-opening calls), <code>&quot;VAEL_WIN32_LIMIT_EXCEEDED&quot;</code> if payload or enumeration exceeds bounds, or <code>&quot;VAEL_WIN32_SYSTEM&quot;</code> on Win32 Registry failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { deleteTree } from "vael:win32/registry";

await deleteTree("HKCU", "Software\\Vael");
```

### deleteTreeSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> deleteTreeSync(
  root: <a class="vael-type-link" href="#rootkey">RootKey</a>,
  subkey: <span class="vael-tok-kw">string</span>,
  options?: <a class="vael-type-link" href="#registryoptions">RegistryOptions</a>,
): <span class="vael-tok-kw">boolean</span>;</code></pre>

Synchronously delete a registry subkey and all descendants recursively.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>root</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#rootkey">RootKey</a></code></td><td>Predefined root hive.</td></tr><tr><td><code>subkey</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Subkey path under <code>root</code>.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#registryoptions">RegistryOptions</a></code></td><td>Optional WOW64 view selector.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code> — <code>true</code> if deleted, <code>false</code> if absent.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — if argument types are invalid or an options/value object is a <code>Proxy</code>.</li><li><code>Error</code> — with <code>code: &quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code> on non-Windows hosts, <code>&quot;VAEL_WIN32_INVALID_ARGUMENT&quot;</code> on invalid hive, subkey, or value payload, <code>&quot;VAEL_WIN32_ACCESS_DENIED&quot;</code> on permission error, <code>&quot;VAEL_WIN32_NOT_FOUND&quot;</code> if the key does not exist (for key-opening calls), <code>&quot;VAEL_WIN32_LIMIT_EXCEEDED&quot;</code> if payload or enumeration exceeds bounds, or <code>&quot;VAEL_WIN32_SYSTEM&quot;</code> on Win32 Registry failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { deleteTreeSync } from "vael:win32/registry";

deleteTreeSync("HKCU", "Software\\Vael");
```

### listKeys

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> listKeys(
  root: <a class="vael-type-link" href="#rootkey">RootKey</a>,
  subkey: <span class="vael-tok-kw">string</span>,
  options?: <a class="vael-type-link" href="#registryoptions">RegistryOptions</a>,
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[]&gt;;</code></pre>

Asynchronously list immediate subkey names under `subkey`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>root</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#rootkey">RootKey</a></code></td><td>Predefined root hive.</td></tr><tr><td><code>subkey</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Subkey path under <code>root</code>.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#registryoptions">RegistryOptions</a></code></td><td>Optional WOW64 view selector.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[]&gt;</code> — Array of immediate subkey names.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — if argument types are invalid or an options/value object is a <code>Proxy</code>.</li><li><code>Error</code> — with <code>code: &quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code> on non-Windows hosts, <code>&quot;VAEL_WIN32_INVALID_ARGUMENT&quot;</code> on invalid hive, subkey, or value payload, <code>&quot;VAEL_WIN32_ACCESS_DENIED&quot;</code> on permission error, <code>&quot;VAEL_WIN32_NOT_FOUND&quot;</code> if the key does not exist (for key-opening calls), <code>&quot;VAEL_WIN32_LIMIT_EXCEEDED&quot;</code> if payload or enumeration exceeds bounds, or <code>&quot;VAEL_WIN32_SYSTEM&quot;</code> on Win32 Registry failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { listKeys } from "vael:win32/registry";

console.log(await listKeys("HKCU", "Software"));
```

### listKeysSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> listKeysSync(
  root: <a class="vael-type-link" href="#rootkey">RootKey</a>,
  subkey: <span class="vael-tok-kw">string</span>,
  options?: <a class="vael-type-link" href="#registryoptions">RegistryOptions</a>,
): <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[];</code></pre>

Synchronously list immediate subkey names under `subkey`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>root</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#rootkey">RootKey</a></code></td><td>Predefined root hive.</td></tr><tr><td><code>subkey</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Subkey path under <code>root</code>.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#registryoptions">RegistryOptions</a></code></td><td>Optional WOW64 view selector.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[]</code> — Array of immediate subkey names.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — if argument types are invalid or an options/value object is a <code>Proxy</code>.</li><li><code>Error</code> — with <code>code: &quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code> on non-Windows hosts, <code>&quot;VAEL_WIN32_INVALID_ARGUMENT&quot;</code> on invalid hive, subkey, or value payload, <code>&quot;VAEL_WIN32_ACCESS_DENIED&quot;</code> on permission error, <code>&quot;VAEL_WIN32_NOT_FOUND&quot;</code> if the key does not exist (for key-opening calls), <code>&quot;VAEL_WIN32_LIMIT_EXCEEDED&quot;</code> if payload or enumeration exceeds bounds, or <code>&quot;VAEL_WIN32_SYSTEM&quot;</code> on Win32 Registry failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { listKeysSync } from "vael:win32/registry";

console.log(listKeysSync("HKCU", "Software"));
```

### listValues

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> listValues(
  root: <a class="vael-type-link" href="#rootkey">RootKey</a>,
  subkey: <span class="vael-tok-kw">string</span>,
  options?: <a class="vael-type-link" href="#registryoptions">RegistryOptions</a>,
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#namedregvalue">NamedRegValue</a>[]&gt;;</code></pre>

Asynchronously enumerate all values attached to `subkey`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>root</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#rootkey">RootKey</a></code></td><td>Predefined root hive.</td></tr><tr><td><code>subkey</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Subkey path under <code>root</code>.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#registryoptions">RegistryOptions</a></code></td><td>Optional WOW64 view selector.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#namedregvalue">NamedRegValue</a>[]&gt;</code> — Array of named registry values.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — if argument types are invalid or an options/value object is a <code>Proxy</code>.</li><li><code>Error</code> — with <code>code: &quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code> on non-Windows hosts, <code>&quot;VAEL_WIN32_INVALID_ARGUMENT&quot;</code> on invalid hive, subkey, or value payload, <code>&quot;VAEL_WIN32_ACCESS_DENIED&quot;</code> on permission error, <code>&quot;VAEL_WIN32_NOT_FOUND&quot;</code> if the key does not exist (for key-opening calls), <code>&quot;VAEL_WIN32_LIMIT_EXCEEDED&quot;</code> if payload or enumeration exceeds bounds, or <code>&quot;VAEL_WIN32_SYSTEM&quot;</code> on Win32 Registry failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { listValues } from "vael:win32/registry";

const vals = await listValues("HKCU", "Environment");
console.log(vals.map((v) => v.name));
```

### listValuesSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> listValuesSync(
  root: <a class="vael-type-link" href="#rootkey">RootKey</a>,
  subkey: <span class="vael-tok-kw">string</span>,
  options?: <a class="vael-type-link" href="#registryoptions">RegistryOptions</a>,
): <span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#namedregvalue">NamedRegValue</a>[];</code></pre>

Synchronously enumerate all values attached to `subkey`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>root</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#rootkey">RootKey</a></code></td><td>Predefined root hive.</td></tr><tr><td><code>subkey</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Subkey path under <code>root</code>.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#registryoptions">RegistryOptions</a></code></td><td>Optional WOW64 view selector.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#namedregvalue">NamedRegValue</a>[]</code> — Array of named registry values.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — if argument types are invalid or an options/value object is a <code>Proxy</code>.</li><li><code>Error</code> — with <code>code: &quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code> on non-Windows hosts, <code>&quot;VAEL_WIN32_INVALID_ARGUMENT&quot;</code> on invalid hive, subkey, or value payload, <code>&quot;VAEL_WIN32_ACCESS_DENIED&quot;</code> on permission error, <code>&quot;VAEL_WIN32_NOT_FOUND&quot;</code> if the key does not exist (for key-opening calls), <code>&quot;VAEL_WIN32_LIMIT_EXCEEDED&quot;</code> if payload or enumeration exceeds bounds, or <code>&quot;VAEL_WIN32_SYSTEM&quot;</code> on Win32 Registry failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { listValuesSync } from "vael:win32/registry";

console.log(listValuesSync("HKCU", "Environment").length);
```

### statKey

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> statKey(
  root: <a class="vael-type-link" href="#rootkey">RootKey</a>,
  subkey: <span class="vael-tok-kw">string</span>,
  options?: <a class="vael-type-link" href="#registryoptions">RegistryOptions</a>,
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#keystat">KeyStat</a>&gt;;</code></pre>

Asynchronously query subkey/value counts and metadata for `subkey`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>root</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#rootkey">RootKey</a></code></td><td>Predefined root hive.</td></tr><tr><td><code>subkey</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Subkey path under <code>root</code>.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#registryoptions">RegistryOptions</a></code></td><td>Optional WOW64 view selector.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#keystat">KeyStat</a>&gt;</code> — Key statistics descriptor.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — if argument types are invalid or an options/value object is a <code>Proxy</code>.</li><li><code>Error</code> — with <code>code: &quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code> on non-Windows hosts, <code>&quot;VAEL_WIN32_INVALID_ARGUMENT&quot;</code> on invalid hive, subkey, or value payload, <code>&quot;VAEL_WIN32_ACCESS_DENIED&quot;</code> on permission error, <code>&quot;VAEL_WIN32_NOT_FOUND&quot;</code> if the key does not exist (for key-opening calls), <code>&quot;VAEL_WIN32_LIMIT_EXCEEDED&quot;</code> if payload or enumeration exceeds bounds, or <code>&quot;VAEL_WIN32_SYSTEM&quot;</code> on Win32 Registry failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { statKey } from "vael:win32/registry";

console.log(await statKey("HKCU", "Environment"));
```

### statKeySync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> statKeySync(
  root: <a class="vael-type-link" href="#rootkey">RootKey</a>,
  subkey: <span class="vael-tok-kw">string</span>,
  options?: <a class="vael-type-link" href="#registryoptions">RegistryOptions</a>,
): <a class="vael-type-link" href="#keystat">KeyStat</a>;</code></pre>

Synchronously query subkey/value counts and metadata for `subkey`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>root</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#rootkey">RootKey</a></code></td><td>Predefined root hive.</td></tr><tr><td><code>subkey</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Subkey path under <code>root</code>.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#registryoptions">RegistryOptions</a></code></td><td>Optional WOW64 view selector.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#keystat">KeyStat</a></code> — Key statistics descriptor.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — if argument types are invalid or an options/value object is a <code>Proxy</code>.</li><li><code>Error</code> — with <code>code: &quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code> on non-Windows hosts, <code>&quot;VAEL_WIN32_INVALID_ARGUMENT&quot;</code> on invalid hive, subkey, or value payload, <code>&quot;VAEL_WIN32_ACCESS_DENIED&quot;</code> on permission error, <code>&quot;VAEL_WIN32_NOT_FOUND&quot;</code> if the key does not exist (for key-opening calls), <code>&quot;VAEL_WIN32_LIMIT_EXCEEDED&quot;</code> if payload or enumeration exceeds bounds, or <code>&quot;VAEL_WIN32_SYSTEM&quot;</code> on Win32 Registry failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { statKeySync } from "vael:win32/registry";

console.log(statKeySync("HKCU", "Environment").valueCount);
```

### openKey

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> openKey(
  root: <a class="vael-type-link" href="#rootkey">RootKey</a>,
  subkey: <span class="vael-tok-kw">string</span>,
  options?: <a class="vael-type-link" href="#openkeyoptions">OpenKeyOptions</a>,
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#registrykey">RegistryKey</a>&gt;;</code></pre>

Asynchronously open an existing Win32 Registry key handle (`RegistryKey`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>root</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#rootkey">RootKey</a></code></td><td>Predefined root hive.</td></tr><tr><td><code>subkey</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Subkey path under <code>root</code>.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#openkeyoptions">OpenKeyOptions</a></code></td><td>Optional access rights and WOW64 view selector.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#registrykey">RegistryKey</a>&gt;</code> — Disposable <code>RegistryKey</code> handle.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — if argument types are invalid or <code>options</code> is a <code>Proxy</code>.</li><li><code>RangeError</code> — if numeric <code>rights</code> mask is out of <code>u32</code> range.</li><li><code>Error</code> — with <code>code: &quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code> on non-Windows hosts, <code>&quot;VAEL_WIN32_INVALID_ARGUMENT&quot;</code> on invalid hive or subkey, <code>&quot;VAEL_WIN32_NOT_FOUND&quot;</code> if the key does not exist, <code>&quot;VAEL_WIN32_ACCESS_DENIED&quot;</code> on permission error, or <code>&quot;VAEL_WIN32_SYSTEM&quot;</code> on Win32 Registry failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { openKey } from "vael:win32/registry";

using key = await openKey("HKCU", "Environment", { rights: "read" });
console.log(await key.stat());
```

### openKeySync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> openKeySync(
  root: <a class="vael-type-link" href="#rootkey">RootKey</a>,
  subkey: <span class="vael-tok-kw">string</span>,
  options?: <a class="vael-type-link" href="#openkeyoptions">OpenKeyOptions</a>,
): <a class="vael-type-link" href="#registrykey">RegistryKey</a>;</code></pre>

Synchronously open an existing Win32 Registry key handle (`RegistryKey`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>root</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#rootkey">RootKey</a></code></td><td>Predefined root hive.</td></tr><tr><td><code>subkey</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Subkey path under <code>root</code>.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#openkeyoptions">OpenKeyOptions</a></code></td><td>Optional access rights and WOW64 view selector.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#registrykey">RegistryKey</a></code> — Disposable <code>RegistryKey</code> handle.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — if argument types are invalid or <code>options</code> is a <code>Proxy</code>.</li><li><code>RangeError</code> — if numeric <code>rights</code> mask is out of <code>u32</code> range.</li><li><code>Error</code> — with <code>code: &quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code> on non-Windows hosts, <code>&quot;VAEL_WIN32_INVALID_ARGUMENT&quot;</code> on invalid hive or subkey, <code>&quot;VAEL_WIN32_NOT_FOUND&quot;</code> if the key does not exist, <code>&quot;VAEL_WIN32_ACCESS_DENIED&quot;</code> on permission error, or <code>&quot;VAEL_WIN32_SYSTEM&quot;</code> on Win32 Registry failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { openKeySync } from "vael:win32/registry";

using key = openKeySync("HKCU", "Environment", { rights: "read" });
console.log(key.statSync().valueCount);
```

### createKey

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> createKey(
  root: <a class="vael-type-link" href="#rootkey">RootKey</a>,
  subkey: <span class="vael-tok-kw">string</span>,
  options?: <a class="vael-type-link" href="#openkeyoptions">OpenKeyOptions</a>,
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#createkeyresult">CreateKeyResult</a>&gt;;</code></pre>

Asynchronously create or open a Win32 Registry key handle (`RegistryKey`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>root</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#rootkey">RootKey</a></code></td><td>Predefined root hive.</td></tr><tr><td><code>subkey</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Subkey path under <code>root</code>.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#openkeyoptions">OpenKeyOptions</a></code></td><td>Optional access rights and WOW64 view selector.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#createkeyresult">CreateKeyResult</a>&gt;</code> — Object containing <code>{ key, created }</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — if argument types are invalid or <code>options</code> is a <code>Proxy</code>.</li><li><code>RangeError</code> — if numeric <code>rights</code> mask is out of <code>u32</code> range.</li><li><code>Error</code> — with <code>code: &quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code> on non-Windows hosts, <code>&quot;VAEL_WIN32_INVALID_ARGUMENT&quot;</code> on invalid hive or subkey, <code>&quot;VAEL_WIN32_ACCESS_DENIED&quot;</code> on permission error, or <code>&quot;VAEL_WIN32_SYSTEM&quot;</code> on Win32 Registry failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createKey } from "vael:win32/registry";

const { key, created } = await createKey("HKCU", "Software\\Vael\\Demo", { rights: "write" });
console.log(created);
key.close();
```

### createKeySync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> createKeySync(
  root: <a class="vael-type-link" href="#rootkey">RootKey</a>,
  subkey: <span class="vael-tok-kw">string</span>,
  options?: <a class="vael-type-link" href="#openkeyoptions">OpenKeyOptions</a>,
): <a class="vael-type-link" href="#createkeyresult">CreateKeyResult</a>;</code></pre>

Synchronously create or open a Win32 Registry key handle (`RegistryKey`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>root</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#rootkey">RootKey</a></code></td><td>Predefined root hive.</td></tr><tr><td><code>subkey</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Subkey path under <code>root</code>.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#openkeyoptions">OpenKeyOptions</a></code></td><td>Optional access rights and WOW64 view selector.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#createkeyresult">CreateKeyResult</a></code> — Object containing <code>{ key, created }</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — if argument types are invalid or <code>options</code> is a <code>Proxy</code>.</li><li><code>RangeError</code> — if numeric <code>rights</code> mask is out of <code>u32</code> range.</li><li><code>Error</code> — with <code>code: &quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code> on non-Windows hosts, <code>&quot;VAEL_WIN32_INVALID_ARGUMENT&quot;</code> on invalid hive or subkey, <code>&quot;VAEL_WIN32_ACCESS_DENIED&quot;</code> on permission error, or <code>&quot;VAEL_WIN32_SYSTEM&quot;</code> on Win32 Registry failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createKeySync } from "vael:win32/registry";

const { key, created } = createKeySync("HKCU", "Software\\Vael\\Demo", { rights: "write" });
console.log(created);
key.close();
```

## Interfaces

### ParsedRegistryPath

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> ParsedRegistryPath {
  <span class="vael-tok-kw">readonly</span> root: <a class="vael-type-link" href="#rootkey">RootKey</a>;
  <span class="vael-tok-kw">readonly</span> subkey: <span class="vael-tok-kw">string</span>;
}</code></pre>

Parsed `(root, subkey)` registry path components returned by `parseRegistryPath`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>root</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#rootkey">RootKey</a></code></td><td>Normalized root hive name.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>subkey</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Subkey path relative to <code>root</code> (<code>&quot;&quot;</code> for the root hive itself).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr></tbody></table></div>

### RegistryOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> RegistryOptions {
  view?: <a class="vael-type-link" href="#wow64view">Wow64View</a>;
}</code></pre>

Options selecting WOW64 registry redirection view.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>view</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#wow64view">Wow64View</a></code></td><td>WOW64 registry view (<code>&quot;default&quot;</code>, <code>&quot;64&quot;</code>, or <code>&quot;32&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr></tbody></table></div>

### OpenKeyOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> OpenKeyOptions <span class="vael-tok-kw">extends</span> <a class="vael-type-link" href="#registryoptions">RegistryOptions</a> {
  rights?: <a class="vael-type-link" href="#registryrights">RegistryRights</a>;
}</code></pre>

Options for opening or creating a `RegistryKey` handle.

Defaults differ per operation: `openKey` defaults to `"read"`,
while `createKey` defaults to `"write"` (a read-only handle
cannot `setValue` or create subkeys, which defeats creating).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>rights</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#registryrights">RegistryRights</a></code></td><td>Requested registry access rights (<code>&quot;read&quot;</code>, <code>&quot;write&quot;</code>, <code>&quot;all-access&quot;</code>, or raw <code>REGSAM</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr></tbody></table></div>

### RegistryKey

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> RegistryKey {
  <span class="vael-tok-kw">readonly</span> closed: <span class="vael-tok-kw">boolean</span>;
  getValue(name?: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#regvalue">RegValue</a> | <span class="vael-tok-kw">null</span>&gt;;
  getValueSync(name?: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>): <a class="vael-type-link" href="#regvalue">RegValue</a> | <span class="vael-tok-kw">null</span>;
  setValue(name: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span> | <span class="vael-tok-kw">undefined</span>, value: <a class="vael-type-link" href="#regvalue">RegValue</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
  setValueSync(name: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span> | <span class="vael-tok-kw">undefined</span>, value: <a class="vael-type-link" href="#regvalue">RegValue</a>): <span class="vael-tok-kw">void</span>;
  deleteValue(name?: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;;
  deleteValueSync(name?: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>): <span class="vael-tok-kw">boolean</span>;
  listKeys(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[]&gt;;
  listKeysSync(): <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[];
  listValues(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#namedregvalue">NamedRegValue</a>[]&gt;;
  listValuesSync(): <span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#namedregvalue">NamedRegValue</a>[];
  stat(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#keystat">KeyStat</a>&gt;;
  statSync(): <a class="vael-type-link" href="#keystat">KeyStat</a>;
  close(): <span class="vael-tok-kw">void</span>;
  [Symbol.dispose](): <span class="vael-tok-kw">void</span>;
}</code></pre>

Disposable handle to an open Win32 Registry key (`RegCloseKey` on `close()` or
`[Symbol.dispose]()`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>closed</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether <code>close()</code> or <code>[Symbol.dispose]()</code> has already closed this handle.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### RegistryKey.getValue

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span></div>
<pre class="vael-sig"><code>getValue(name?: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#regvalue">RegValue</a> | <span class="vael-tok-kw">null</span>&gt;;</code></pre>

Asynchronously read a typed value from this open key (`null` if missing).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span></code></td><td>Value name, or <code>null</code>/<code>undefined</code> for <code>(Default)</code>.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#regvalue">RegValue</a> | <span class="vael-tok-kw">null</span>&gt;</code> — Typed value, or <code>null</code> if missing.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — if <code>name</code> is not a string, <code>null</code>, or <code>undefined</code>.</li><li><code>Error</code> — with <code>code: &quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code> on non-Windows hosts, <code>&quot;VAEL_WIN32_INVALID_ARGUMENT&quot;</code> if the key is closed or <code>name</code> contains NUL, <code>&quot;VAEL_WIN32_ACCESS_DENIED&quot;</code> on permission error, <code>&quot;VAEL_WIN32_LIMIT_EXCEEDED&quot;</code> if value exceeds 16 MiB, or <code>&quot;VAEL_WIN32_SYSTEM&quot;</code> on Win32 failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { openKey } from "vael:win32/registry";

using key = await openKey("HKCU", "Environment");
console.log(await key.getValue("Path"));
```

#### RegistryKey.getValueSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span></div>
<pre class="vael-sig"><code>getValueSync(name?: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>): <a class="vael-type-link" href="#regvalue">RegValue</a> | <span class="vael-tok-kw">null</span>;</code></pre>

Synchronously read a typed value from this open key (`null` if missing).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span></code></td><td>Value name, or <code>null</code>/<code>undefined</code> for <code>(Default)</code>.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#regvalue">RegValue</a> | <span class="vael-tok-kw">null</span></code> — Typed value, or <code>null</code> if missing.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — if <code>name</code> is not a string, <code>null</code>, or <code>undefined</code>.</li><li><code>Error</code> — with <code>code: &quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code> on non-Windows hosts, <code>&quot;VAEL_WIN32_INVALID_ARGUMENT&quot;</code> if the key is closed or <code>name</code> contains NUL, <code>&quot;VAEL_WIN32_ACCESS_DENIED&quot;</code> on permission error, <code>&quot;VAEL_WIN32_LIMIT_EXCEEDED&quot;</code> if value exceeds 16 MiB, or <code>&quot;VAEL_WIN32_SYSTEM&quot;</code> on Win32 failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { openKeySync } from "vael:win32/registry";

using key = openKeySync("HKCU", "Environment");
console.log(key.getValueSync("Path"));
```

#### RegistryKey.setValue

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span></div>
<pre class="vael-sig"><code>setValue(name: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span> | <span class="vael-tok-kw">undefined</span>, value: <a class="vael-type-link" href="#regvalue">RegValue</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Asynchronously write a typed value onto this open key.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span> | <span class="vael-tok-kw">undefined</span></code></td><td>Value name, or <code>null</code>/<code>undefined</code> for <code>(Default)</code>.</td></tr><tr><td><code>value</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#regvalue">RegValue</a></code></td><td>Typed registry value payload.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — if arguments or <code>value</code> are invalid or a <code>Proxy</code>.</li><li><code>RangeError</code> — if <code>dword</code> or <code>qword</code> numeric bounds are exceeded.</li><li><code>Error</code> — with <code>code: &quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code> on non-Windows hosts, <code>&quot;VAEL_WIN32_INVALID_ARGUMENT&quot;</code> if the key is closed or input contains NUL, <code>&quot;VAEL_WIN32_ACCESS_DENIED&quot;</code> if opened without write access, or <code>&quot;VAEL_WIN32_SYSTEM&quot;</code> on Win32 failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createKey } from "vael:win32/registry";

const { key } = await createKey("HKCU", "Software\\Vael\\Demo", { rights: "write" });
await key.setValue("Mode", { type: "sz", value: "fast" });
key.close();
```

#### RegistryKey.setValueSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span></div>
<pre class="vael-sig"><code>setValueSync(name: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span> | <span class="vael-tok-kw">undefined</span>, value: <a class="vael-type-link" href="#regvalue">RegValue</a>): <span class="vael-tok-kw">void</span>;</code></pre>

Synchronously write a typed value onto this open key.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span> | <span class="vael-tok-kw">undefined</span></code></td><td>Value name, or <code>null</code>/<code>undefined</code> for <code>(Default)</code>.</td></tr><tr><td><code>value</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#regvalue">RegValue</a></code></td><td>Typed registry value payload.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — if arguments or <code>value</code> are invalid or a <code>Proxy</code>.</li><li><code>RangeError</code> — if <code>dword</code> or <code>qword</code> numeric bounds are exceeded.</li><li><code>Error</code> — with <code>code: &quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code> on non-Windows hosts, <code>&quot;VAEL_WIN32_INVALID_ARGUMENT&quot;</code> if the key is closed or input contains NUL, <code>&quot;VAEL_WIN32_ACCESS_DENIED&quot;</code> if opened without write access, or <code>&quot;VAEL_WIN32_SYSTEM&quot;</code> on Win32 failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createKeySync } from "vael:win32/registry";

const { key } = createKeySync("HKCU", "Software\\Vael\\Demo", { rights: "write" });
key.setValueSync("Port", { type: "dword", value: 8080 });
key.close();
```

#### RegistryKey.deleteValue

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span></div>
<pre class="vael-sig"><code>deleteValue(name?: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;;</code></pre>

Asynchronously delete a named value from this open key.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span></code></td><td>Value name, or <code>null</code>/<code>undefined</code> for <code>(Default)</code>.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;</code> — <code>true</code> if deleted, <code>false</code> if absent.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — if <code>name</code> is not a string, <code>null</code>, or <code>undefined</code>.</li><li><code>Error</code> — with <code>code: &quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code> on non-Windows hosts, <code>&quot;VAEL_WIN32_INVALID_ARGUMENT&quot;</code> if the key is closed or <code>name</code> contains NUL, <code>&quot;VAEL_WIN32_ACCESS_DENIED&quot;</code> if opened without write access, or <code>&quot;VAEL_WIN32_SYSTEM&quot;</code> on Win32 failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { openKey } from "vael:win32/registry";

using key = await openKey("HKCU", "Software\\Vael\\Demo", { rights: "write" });
console.log(await key.deleteValue("Mode"));
```

#### RegistryKey.deleteValueSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span></div>
<pre class="vael-sig"><code>deleteValueSync(name?: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>): <span class="vael-tok-kw">boolean</span>;</code></pre>

Synchronously delete a named value from this open key.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span></code></td><td>Value name, or <code>null</code>/<code>undefined</code> for <code>(Default)</code>.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code> — <code>true</code> if deleted, <code>false</code> if absent.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — if <code>name</code> is not a string, <code>null</code>, or <code>undefined</code>.</li><li><code>Error</code> — with <code>code: &quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code> on non-Windows hosts, <code>&quot;VAEL_WIN32_INVALID_ARGUMENT&quot;</code> if the key is closed or <code>name</code> contains NUL, <code>&quot;VAEL_WIN32_ACCESS_DENIED&quot;</code> if opened without write access, or <code>&quot;VAEL_WIN32_SYSTEM&quot;</code> on Win32 failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { openKeySync } from "vael:win32/registry";

using key = openKeySync("HKCU", "Software\\Vael\\Demo", { rights: "write" });
console.log(key.deleteValueSync("Port"));
```

#### RegistryKey.listKeys

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span></div>
<pre class="vael-sig"><code>listKeys(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[]&gt;;</code></pre>

Asynchronously enumerate immediate subkey names under this open key.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[]&gt;</code> — Array of immediate subkey names.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>Error</code> — with <code>code: &quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code> on non-Windows hosts, <code>&quot;VAEL_WIN32_INVALID_ARGUMENT&quot;</code> if the key is closed, <code>&quot;VAEL_WIN32_ACCESS_DENIED&quot;</code> on permission error, <code>&quot;VAEL_WIN32_LIMIT_EXCEEDED&quot;</code> if subkey count exceeds limits, or <code>&quot;VAEL_WIN32_SYSTEM&quot;</code> on Win32 failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { openKey } from "vael:win32/registry";

using key = await openKey("HKCU", "Software");
console.log(await key.listKeys());
```

#### RegistryKey.listKeysSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span></div>
<pre class="vael-sig"><code>listKeysSync(): <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[];</code></pre>

Synchronously enumerate immediate subkey names under this open key.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[]</code> — Array of immediate subkey names.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>Error</code> — with <code>code: &quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code> on non-Windows hosts, <code>&quot;VAEL_WIN32_INVALID_ARGUMENT&quot;</code> if the key is closed, <code>&quot;VAEL_WIN32_ACCESS_DENIED&quot;</code> on permission error, <code>&quot;VAEL_WIN32_LIMIT_EXCEEDED&quot;</code> if subkey count exceeds limits, or <code>&quot;VAEL_WIN32_SYSTEM&quot;</code> on Win32 failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { openKeySync } from "vael:win32/registry";

using key = openKeySync("HKCU", "Software");
console.log(key.listKeysSync());
```

#### RegistryKey.listValues

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span></div>
<pre class="vael-sig"><code>listValues(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#namedregvalue">NamedRegValue</a>[]&gt;;</code></pre>

Asynchronously enumerate all values attached to this open key.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#namedregvalue">NamedRegValue</a>[]&gt;</code> — Array of named registry values.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>Error</code> — with <code>code: &quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code> on non-Windows hosts, <code>&quot;VAEL_WIN32_INVALID_ARGUMENT&quot;</code> if the key is closed, <code>&quot;VAEL_WIN32_ACCESS_DENIED&quot;</code> on permission error, <code>&quot;VAEL_WIN32_LIMIT_EXCEEDED&quot;</code> if value count exceeds limits, or <code>&quot;VAEL_WIN32_SYSTEM&quot;</code> on Win32 failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { openKey } from "vael:win32/registry";

using key = await openKey("HKCU", "Environment");
console.log(await key.listValues());
```

#### RegistryKey.listValuesSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span></div>
<pre class="vael-sig"><code>listValuesSync(): <span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#namedregvalue">NamedRegValue</a>[];</code></pre>

Synchronously enumerate all values attached to this open key.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#namedregvalue">NamedRegValue</a>[]</code> — Array of named registry values.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>Error</code> — with <code>code: &quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code> on non-Windows hosts, <code>&quot;VAEL_WIN32_INVALID_ARGUMENT&quot;</code> if the key is closed, <code>&quot;VAEL_WIN32_ACCESS_DENIED&quot;</code> on permission error, <code>&quot;VAEL_WIN32_LIMIT_EXCEEDED&quot;</code> if value count exceeds limits, or <code>&quot;VAEL_WIN32_SYSTEM&quot;</code> on Win32 failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { openKeySync } from "vael:win32/registry";

using key = openKeySync("HKCU", "Environment");
console.log(key.listValuesSync().length);
```

#### RegistryKey.stat

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span></div>
<pre class="vael-sig"><code>stat(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#keystat">KeyStat</a>&gt;;</code></pre>

Asynchronously query subkey/value counts and metadata for this open key.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#keystat">KeyStat</a>&gt;</code> — Key statistics descriptor.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>Error</code> — with <code>code: &quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code> on non-Windows hosts, <code>&quot;VAEL_WIN32_INVALID_ARGUMENT&quot;</code> if the key is closed, <code>&quot;VAEL_WIN32_ACCESS_DENIED&quot;</code> on permission error, or <code>&quot;VAEL_WIN32_SYSTEM&quot;</code> on Win32 failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { openKey } from "vael:win32/registry";

using key = await openKey("HKCU", "Environment");
console.log(await key.stat());
```

#### RegistryKey.statSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span></div>
<pre class="vael-sig"><code>statSync(): <a class="vael-type-link" href="#keystat">KeyStat</a>;</code></pre>

Synchronously query subkey/value counts and metadata for this open key.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#keystat">KeyStat</a></code> — Key statistics descriptor.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>Error</code> — with <code>code: &quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code> on non-Windows hosts, <code>&quot;VAEL_WIN32_INVALID_ARGUMENT&quot;</code> if the key is closed, <code>&quot;VAEL_WIN32_ACCESS_DENIED&quot;</code> on permission error, or <code>&quot;VAEL_WIN32_SYSTEM&quot;</code> on Win32 failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { openKeySync } from "vael:win32/registry";

using key = openKeySync("HKCU", "Environment");
console.log(key.statSync().valueCount);
```

#### RegistryKey.close

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span></div>
<pre class="vael-sig"><code>close(): <span class="vael-tok-kw">void</span>;</code></pre>

Close the underlying `HKEY` handle immediately. Safe to call multiple times.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { openKeySync } from "vael:win32/registry";

const key = openKeySync("HKCU", "Environment");
key.close();
```

#### RegistryKey.[Symbol.dispose]

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span></div>
<pre class="vael-sig"><code>[Symbol.dispose](): <span class="vael-tok-kw">void</span>;</code></pre>

Dispose this handle via `using`, closing the underlying `HKEY`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { openKeySync } from "vael:win32/registry";

using key = openKeySync("HKCU", "Environment");
console.log(key.closed);
```

### CreateKeyResult

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> CreateKeyResult {
  <span class="vael-tok-kw">readonly</span> key: <a class="vael-type-link" href="#registrykey">RegistryKey</a>;
  <span class="vael-tok-kw">readonly</span> created: <span class="vael-tok-kw">boolean</span>;
}</code></pre>

Result returned by `createKey` / `createKeySync`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>key</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#registrykey">RegistryKey</a></code></td><td>Disposable handle to the created or opened registry key.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>created</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><code>true</code> if a new key was created, <code>false</code> if an existing key was opened.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr></tbody></table></div>

### KeyStat

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> KeyStat {
  <span class="vael-tok-kw">readonly</span> subkeyCount: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> valueCount: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> maxSubkeyLen: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> maxValueNameLen: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> maxValueLen: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> lastWrittenUnixMs: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span>;
}</code></pre>

Key metadata returned by `statKey` / `statKeySync`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>subkeyCount</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Number of immediate subkeys.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>valueCount</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Number of values attached to the key.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>maxSubkeyLen</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Longest subkey name length in UTF-16 code units.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>maxValueNameLen</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Longest value name length in UTF-16 code units.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>maxValueLen</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Longest value payload length in bytes.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>lastWrittenUnixMs</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span></code></td><td>Last write timestamp in Unix epoch milliseconds, or <code>null</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr></tbody></table></div>

### NamedRegValue

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> NamedRegValue {
  <span class="vael-tok-kw">readonly</span> name: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> data: <a class="vael-type-link" href="#regvalue">RegValue</a>;
}</code></pre>

Named value entry returned by `listValues` / `listValuesSync`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>name</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Value name (<code>&quot;&quot;</code> for the <code>(Default)</code> value).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>data</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#regvalue">RegValue</a></code></td><td>Typed registry value payload.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr></tbody></table></div>

## Type Aliases

### RootKey

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> RootKey = <span class="vael-tok-str">&quot;HKCR&quot;</span> | <span class="vael-tok-str">&quot;HKCU&quot;</span> | <span class="vael-tok-str">&quot;HKLM&quot;</span> | <span class="vael-tok-str">&quot;HKU&quot;</span> | <span class="vael-tok-str">&quot;HKPD&quot;</span> | <span class="vael-tok-str">&quot;HKCC&quot;</span>;</code></pre>

Predefined Windows Registry root hive names.

### Wow64View

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> Wow64View = <span class="vael-tok-str">&quot;default&quot;</span> | <span class="vael-tok-str">&quot;64&quot;</span> | <span class="vael-tok-str">&quot;32&quot;</span>;</code></pre>

WOW64 registry redirection view selector.

### RegValueType

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> RegValueType =
  | <span class="vael-tok-str">&quot;sz&quot;</span>
  | <span class="vael-tok-str">&quot;expand-sz&quot;</span>
  | <span class="vael-tok-str">&quot;multi-sz&quot;</span>
  | <span class="vael-tok-str">&quot;binary&quot;</span>
  | <span class="vael-tok-str">&quot;dword&quot;</span>
  | <span class="vael-tok-str">&quot;qword&quot;</span>
  | <span class="vael-tok-str">&quot;raw&quot;</span>;</code></pre>

Win32 registry value type tag.

### RegValue

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> RegValue =
  | { <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">type</span>: <span class="vael-tok-str">&quot;sz&quot;</span>; <span class="vael-tok-kw">readonly</span> value: <span class="vael-tok-kw">string</span> }
  | { <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">type</span>: <span class="vael-tok-str">&quot;expand-sz&quot;</span>; <span class="vael-tok-kw">readonly</span> value: <span class="vael-tok-kw">string</span> }
  | { <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">type</span>: <span class="vael-tok-str">&quot;multi-sz&quot;</span>; <span class="vael-tok-kw">readonly</span> value: <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[] }
  | { <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">type</span>: <span class="vael-tok-str">&quot;binary&quot;</span>; <span class="vael-tok-kw">readonly</span> value: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> }
  | { <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">type</span>: <span class="vael-tok-str">&quot;dword&quot;</span>; <span class="vael-tok-kw">readonly</span> value: <span class="vael-tok-kw">number</span> }
  | { <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">type</span>: <span class="vael-tok-str">&quot;qword&quot;</span>; <span class="vael-tok-kw">readonly</span> value: <span class="vael-tok-kw">bigint</span> }
  <span class="vael-tok-cmt">// Unrecognized `REG_*` types are preserved verbatim: writing a</span>
  <span class="vael-tok-cmt">// `raw` value back restores the original `REG_VALUE_TYPE`</span>
  <span class="vael-tok-cmt">// instead of mutating e.g. `REG_LINK` into `REG_BINARY`.</span>
  | {
      <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">type</span>: <span class="vael-tok-str">&quot;raw&quot;</span>;
      <span class="vael-tok-kw">readonly</span> rawType: <span class="vael-tok-kw">number</span>;
      <span class="vael-tok-kw">readonly</span> value: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>;
    };</code></pre>

Discriminated typed registry value payload.

### RegistryRights

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> RegistryRights = <span class="vael-tok-str">&quot;read&quot;</span> | <span class="vael-tok-str">&quot;write&quot;</span> | <span class="vael-tok-str">&quot;all-access&quot;</span> | <span class="vael-tok-kw">number</span>;</code></pre>

Access rights mask for opening or creating registry keys (`openKey` / `createKey`).
