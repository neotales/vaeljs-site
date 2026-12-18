---
title: "vael:win32/shortcut"
description: "Windows `.lnk` shell shortcut creation and inspection via COM `IShellLinkW` and `IPersistFile`."
---

Windows `.lnk` shell shortcut creation and inspection via COM `IShellLinkW`
and `IPersistFile`.

Available on native `vjs` (`vaeljs`) and `vjs-lite` (`vaeljs-lite`) runtimes
(not exposed in `wasm32` or `virtual-fs` sandboxes). On non-Windows hosts,
`isAvailable()` returns `false` and shortcut operations reject/throw with
`code: "VAEL_UNSUPPORTED_PLATFORM"`. Installs no globals.

<div class="vael-api-header-card">
  <div class="vael-api-header-row">
    <span class="vael-api-spec"><code>import ... from "vael:win32/shortcut"</code></span>
    <div class="vael-api-pills"><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span> <span class="vael-pill vael-pill-v8">vjs (V8)</span> <span class="vael-pill vael-pill-lite">vjs-lite (QuickJS)</span></div>
  </div>
  <div class="vael-api-feature"><strong>Cargo feature:</strong> <code>vael-win32</code> (enabled by default in <code>vaeljs-core</code> and <code>vaeljs-lite-core</code>)</div>
  <div class="vael-api-note">Importable on all native OSes (<code>isAvailable()</code> returns <code>false</code> and operations throw <code>VAEL_UNSUPPORTED_PLATFORM</code> off Windows); not available on <code>wasm32</code>.</div>
</div>

## Example

```ts
import { create, isAvailable, read } from "vael:win32/shortcut";

if (isAvailable()) {
  await create({
    lnkPath: "C:\\Users\\Public\\Desktop\\Vael.lnk",
    target: "C:\\Program Files\\Vael\\vjs.exe",
    arguments: "--help",
    description: "Launch VaelJS",
  });
  console.log(await read("C:\\Users\\Public\\Desktop\\Vael.lnk"));
}
```

<div class="vael-api-toc">
<div class="vael-api-toc-title">API Symbols</div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Functions (5)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#isavailable"><div class="vael-api-toc-name"><code>isAvailable</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Return <code>true</code> when running on Windows where Shell Link COM APIs are available.</div></a>
<a class="vael-api-toc-item" href="#create"><div class="vael-api-toc-name"><code>create</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Asynchronously create or overwrite a Windows <code>.lnk</code> shortcut.</div></a>
<a class="vael-api-toc-item" href="#createsync"><div class="vael-api-toc-name"><code>createSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Synchronously create or overwrite a Windows <code>.lnk</code> shortcut.</div></a>
<a class="vael-api-toc-item" href="#read"><div class="vael-api-toc-name"><code>read</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Asynchronously read properties from an existing Windows <code>.lnk</code> shortcut.</div></a>
<a class="vael-api-toc-item" href="#readsync"><div class="vael-api-toc-name"><code>readSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Synchronously read properties from an existing Windows <code>.lnk</code> shortcut.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Interfaces (2)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#createshortcutoptions"><div class="vael-api-toc-name"><code>CreateShortcutOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Options for creating or updating a <code>.lnk</code> shortcut via <code>create</code> / <code>createSync</code>.</div></a>
<a class="vael-api-toc-item" href="#shortcutinfo"><div class="vael-api-toc-name"><code>ShortcutInfo</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Parsed <code>.lnk</code> shortcut metadata returned by <code>read</code> / <code>readSync</code>.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Type Aliases (1)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#shortcutshowcmd"><div class="vael-api-toc-name"><code>ShortcutShowCmd</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Initial show state stored inside a <code>.lnk</code> shell shortcut.</div></a>
</div></div>
</div>

## Functions

### isAvailable

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> isAvailable(): <span class="vael-tok-kw">boolean</span>;</code></pre>

Return `true` when running on Windows where Shell Link COM APIs are available.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code> — <code>true</code> on Windows, <code>false</code> otherwise.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { isAvailable } from "vael:win32/shortcut";

console.log(isAvailable());
```

### create

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> create(options: <a class="vael-type-link" href="#createshortcutoptions">CreateShortcutOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Asynchronously create or overwrite a Windows `.lnk` shortcut.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#createshortcutoptions">CreateShortcutOptions</a></code></td><td>Shortcut properties and destination <code>.lnk</code> path.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — if <code>options</code> is invalid or a <code>Proxy</code>.</li><li><code>RangeError</code> — if <code>iconIndex</code> or <code>hotkey</code> is out of range.</li><li><code>Error</code> — with <code>code: &quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code> on non-Windows hosts, <code>&quot;VAEL_WIN32_INVALID_ARGUMENT&quot;</code> if <code>.lnk</code> path or target is invalid, <code>&quot;VAEL_WIN32_ACCESS_DENIED&quot;</code> on permission error, or <code>&quot;VAEL_WIN32_SYSTEM&quot;</code> on COM <code>IShellLinkW</code> / <code>IPersistFile</code> failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { create } from "vael:win32/shortcut";

await create({
  lnkPath: "./App.lnk",
  target: "C:\\Windows\\notepad.exe",
  showCmd: "normal",
});
```

### createSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> createSync(options: <a class="vael-type-link" href="#createshortcutoptions">CreateShortcutOptions</a>): <span class="vael-tok-kw">void</span>;</code></pre>

Synchronously create or overwrite a Windows `.lnk` shortcut.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#createshortcutoptions">CreateShortcutOptions</a></code></td><td>Shortcut properties and destination <code>.lnk</code> path.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — if <code>options</code> is invalid or a <code>Proxy</code>.</li><li><code>RangeError</code> — if <code>iconIndex</code> or <code>hotkey</code> is out of range.</li><li><code>Error</code> — with <code>code: &quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code> on non-Windows hosts, <code>&quot;VAEL_WIN32_INVALID_ARGUMENT&quot;</code> if <code>.lnk</code> path or target is invalid, <code>&quot;VAEL_WIN32_ACCESS_DENIED&quot;</code> on permission error, or <code>&quot;VAEL_WIN32_SYSTEM&quot;</code> on COM <code>IShellLinkW</code> / <code>IPersistFile</code> failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createSync } from "vael:win32/shortcut";

createSync({ lnkPath: "./App.lnk", target: "C:\\Windows\\notepad.exe" });
```

### read

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> read(lnkPath: <span class="vael-tok-kw">string</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#shortcutinfo">ShortcutInfo</a>&gt;;</code></pre>

Asynchronously read properties from an existing Windows `.lnk` shortcut.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>lnkPath</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Path to the <code>.lnk</code> file.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#shortcutinfo">ShortcutInfo</a>&gt;</code> — Parsed shortcut properties.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — if <code>lnkPath</code> is not a string.</li><li><code>Error</code> — with <code>code: &quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code> on non-Windows hosts, <code>&quot;VAEL_WIN32_INVALID_ARGUMENT&quot;</code> if <code>lnkPath</code> is invalid, <code>&quot;VAEL_WIN32_NOT_FOUND&quot;</code> if the shortcut file does not exist, <code>&quot;VAEL_WIN32_ACCESS_DENIED&quot;</code> on permission error, or <code>&quot;VAEL_WIN32_SYSTEM&quot;</code> on COM <code>IPersistFile</code> / <code>IShellLinkW</code> failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { read } from "vael:win32/shortcut";

const info = await read("./App.lnk");
console.log(info.target, info.arguments);
```

### readSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> readSync(lnkPath: <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#shortcutinfo">ShortcutInfo</a>;</code></pre>

Synchronously read properties from an existing Windows `.lnk` shortcut.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>lnkPath</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Path to the <code>.lnk</code> file.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#shortcutinfo">ShortcutInfo</a></code> — Parsed shortcut properties.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — if <code>lnkPath</code> is not a string.</li><li><code>Error</code> — with <code>code: &quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code> on non-Windows hosts, <code>&quot;VAEL_WIN32_INVALID_ARGUMENT&quot;</code> if <code>lnkPath</code> is invalid, <code>&quot;VAEL_WIN32_NOT_FOUND&quot;</code> if the shortcut file does not exist, <code>&quot;VAEL_WIN32_ACCESS_DENIED&quot;</code> on permission error, or <code>&quot;VAEL_WIN32_SYSTEM&quot;</code> on COM <code>IPersistFile</code> / <code>IShellLinkW</code> failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { readSync } from "vael:win32/shortcut";

console.log(readSync("./App.lnk").target);
```

## Interfaces

### CreateShortcutOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> CreateShortcutOptions {
  lnkPath: <span class="vael-tok-kw">string</span>;
  target: <span class="vael-tok-kw">string</span>;
  arguments?: <span class="vael-tok-kw">string</span>;
  workingDir?: <span class="vael-tok-kw">string</span>;
  description?: <span class="vael-tok-kw">string</span>;
  iconLocation?: <span class="vael-tok-kw">string</span>;
  iconIndex?: <span class="vael-tok-kw">number</span>;
  hotkey?: <span class="vael-tok-kw">number</span>;
  showCmd?: <a class="vael-type-link" href="#shortcutshowcmd">ShortcutShowCmd</a>;
}</code></pre>

Options for creating or updating a `.lnk` shortcut via `create` / `createSync`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>lnkPath</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Destination <code>.lnk</code> file path (must end with <code>.lnk</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>target</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Target executable, file, or folder path.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>arguments</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Optional command-line arguments passed to <code>target</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>workingDir</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Optional working directory when launching <code>target</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>description</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Optional shortcut description / tooltip text.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>iconLocation</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Optional icon resource file path (<code>.exe</code>, <code>.dll</code>, or <code>.ico</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>iconIndex</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Zero-based icon index inside <code>iconLocation</code> (default: <code>0</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>hotkey</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Packed Win32 hotkey word (<code>0</code> = none).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>showCmd</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#shortcutshowcmd">ShortcutShowCmd</a></code></td><td>Initial launch display state (default: <code>&quot;normal&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr></tbody></table></div>

### ShortcutInfo

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> ShortcutInfo {
  <span class="vael-tok-kw">readonly</span> path: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> target: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> arguments: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> workingDir: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> description: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> iconLocation: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> iconIndex: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> hotkey: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> showCmd: <a class="vael-type-link" href="#shortcutshowcmd">ShortcutShowCmd</a>;
}</code></pre>

Parsed `.lnk` shortcut metadata returned by `read` / `readSync`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>path</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Path of the <code>.lnk</code> file that was inspected.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>target</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Target executable or file path.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>arguments</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Command-line arguments string.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>workingDir</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Configured working directory.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>description</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Configured description / tooltip text.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>iconLocation</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Configured icon resource path.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>iconIndex</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Icon index inside <code>iconLocation</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>hotkey</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Packed Win32 hotkey word.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>showCmd</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#shortcutshowcmd">ShortcutShowCmd</a></code></td><td>Configured launch display state.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr></tbody></table></div>

## Type Aliases

### ShortcutShowCmd

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> ShortcutShowCmd =
  | <span class="vael-tok-str">&quot;normal&quot;</span>
  | <span class="vael-tok-str">&quot;maximized&quot;</span>
  | <span class="vael-tok-str">&quot;minimized&quot;</span>
  | <span class="vael-tok-str">&quot;minimized-active&quot;</span>;</code></pre>

Initial show state stored inside a `.lnk` shell shortcut.
