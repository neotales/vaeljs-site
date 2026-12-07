---
title: "vael:os/release"
description: "Host operating system release detection and metadata parsers."
---

Host operating system release detection and metadata parsers.

Available on native `vjs` (`vaeljs`) and `vjs-lite` (`vaeljs-lite`) runtimes
(not exposed in `wasm32` or `virtual-fs` sandboxes). Reads `/etc/os-release`
and `/proc/sys/kernel/osrelease` on Linux, `SystemVersion.plist` (XML or
binary `bplist00`) + `uname` on macOS, `uname` + `/bin/freebsd-version` on
FreeBSD, and `RtlGetVersion` + `GetProductInfo` + Registry `CurrentVersion` +
`kernel32.dll` PE `VS_VERSIONINFO` on Windows. Installs no globals.

<div class="vael-api-header-card">
  <div class="vael-api-header-row">
    <span class="vael-api-spec"><code>import ... from "vael:os/release"</code></span>
    <div class="vael-api-pills"><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span> <span class="vael-pill vael-pill-v8">vjs (V8)</span> <span class="vael-pill vael-pill-lite">vjs-lite (QuickJS)</span></div>
  </div>
  <div class="vael-api-feature"><strong>Cargo feature:</strong> Always enabled in <code>vaeljs-core</code>; <code>vael-os</code> (default) in <code>vaeljs-lite-core</code></div>
  <div class="vael-api-note">Native <code>vjs</code> and <code>vjs-lite</code> only; not available on <code>wasm32</code> / <code>virtual-fs</code>.</div>
</div>

## Example

```ts
import { parseOsRelease, release } from "vael:os/release";

const host = release();
console.log(host.prettyName, host.kernelVersion, host.architecture);

const parsed = parseOsRelease('ID=ubuntu\nID_LIKE=debian\nVERSION_ID="24.04"\n');
console.log(parsed.id, parsed.idLike);
```

<div class="vael-api-toc">
<div class="vael-api-toc-title">API Symbols</div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Functions (3)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#release"><div class="vael-api-toc-name"><code>release</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Probe the current host operating system and return a frozen <code>OsRelease</code> metadata object.</div></a>
<a class="vael-api-toc-item" href="#parseosrelease"><div class="vael-api-toc-name"><code>parseOsRelease</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Parse freedesktop <code>/etc/os-release</code> key-value content into a frozen <code>OsRelease</code> object.</div></a>
<a class="vael-api-toc-item" href="#parsesystemversionplist"><div class="vael-api-toc-name"><code>parseSystemVersionPlist</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Parse a macOS <code>SystemVersion.plist</code> payload (XML or binary <code>bplist00</code>) into a frozen <code>OsRelease</code> object.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Interfaces (1)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#osrelease"><div class="vael-api-toc-name"><code>OsRelease</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Frozen operating system release metadata returned by <code>release()</code>, <code>parseOsRelease()</code>, and <code>parseSystemVersionPlist()</code>.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Type Aliases (1)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#osvariant"><div class="vael-api-toc-name"><code>OsVariant</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">High-level operating system role or edition classification returned in <code>OsRelease.variant</code>.</div></a>
</div></div>
</div>

## Functions

### release

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> release(): <a class="vael-type-link" href="#osrelease">OsRelease</a>;</code></pre>

Probe the current host operating system and return a frozen `OsRelease`
metadata object.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#osrelease">OsRelease</a></code> — Frozen <code>OsRelease</code> record describing the host operating system.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when any argument is supplied.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { release } from "vael:os/release";

const info = release();
console.log(info.id, info.versionId, info.kernelVersion);
```

### parseOsRelease

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> parseOsRelease(
  content: <span class="vael-tok-kw">string</span>,
  kernelRelease?: <span class="vael-tok-kw">string</span>,
): <a class="vael-type-link" href="#osrelease">OsRelease</a>;</code></pre>

Parse freedesktop `/etc/os-release` key-value content into a frozen
`OsRelease` object.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>content</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Raw <code>/etc/os-release</code> text.</td></tr><tr><td><code>kernelRelease</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Optional kernel release string used for <code>kernelVersion</code> and as a fallback for <code>build</code> when <code>BUILD_ID</code> is empty.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#osrelease">OsRelease</a></code> — Frozen <code>OsRelease</code> metadata record.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>content</code> is not a string or <code>kernelRelease</code> is neither <code>undefined</code> nor a string.</li><li><code>RangeError</code> — when input exceeds bounded parser limits.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { parseOsRelease } from "vael:os/release";

const info = parseOsRelease('ID=fedora\nVERSION_ID=40\n', "6.10.3");
console.log(info.id, info.versionId, info.kernelVersion);
```

### parseSystemVersionPlist

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> parseSystemVersionPlist(
  content: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>,
): <a class="vael-type-link" href="#osrelease">OsRelease</a>;</code></pre>

Parse a macOS `SystemVersion.plist` payload (XML or binary `bplist00`)
into a frozen `OsRelease` object.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>content</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></td><td>XML string or <code>bplist00</code> / UTF-8 XML <code>Uint8Array</code>.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#osrelease">OsRelease</a></code> — Frozen <code>OsRelease</code> metadata record with <code>id: &quot;darwin&quot;</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>content</code> is neither a string nor an attached <code>Uint8Array</code>.</li><li><code>RangeError</code> — when <code>content</code> exceeds bounded parser limits.</li><li><code>Error</code> — when the plist payload is malformed.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { parseSystemVersionPlist } from "vael:os/release";

const xml = '<plist version="1.0"><dict><key>ProductName</key><string>macOS</string><key>ProductVersion</key><string>15.2</string><key>ProductBuildVersion</key><string>24C101</string></dict></plist>';
const info = parseSystemVersionPlist(xml);
console.log(info.codename, info.build);
```

## Interfaces

### OsRelease

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> OsRelease {
  <span class="vael-tok-kw">readonly</span> id: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> idLike: <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[];
  <span class="vael-tok-kw">readonly</span> name: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> prettyName: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> version: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> versionId: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> displayVersion: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> codename: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> build: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> ubr: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> edition: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> variant: <a class="vael-type-link" href="#osvariant">OsVariant</a>;
  <span class="vael-tok-kw">readonly</span> kernelVersion: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> architecture: <span class="vael-tok-kw">string</span>;
}</code></pre>

Frozen operating system release metadata returned by `release()`,
`parseOsRelease()`, and `parseSystemVersionPlist()`.

All string fields are always present (defaulting to `""` when unavailable).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>id</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Lowercase operating system identifier (for example <code>&quot;ubuntu&quot;</code>, <code>&quot;fedora&quot;</code>, <code>&quot;darwin&quot;</code>, <code>&quot;freebsd&quot;</code>, or <code>&quot;windows&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>idLike</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[]</code></td><td>Closely related parent operating system identifiers parsed from <code>ID_LIKE</code> (for example <code>[&quot;debian&quot;]</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>name</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Short operating system name (for example <code>&quot;Ubuntu&quot;</code>, <code>&quot;macOS&quot;</code>, <code>&quot;FreeBSD&quot;</code>, or <code>&quot;Windows 11&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>prettyName</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Human-readable display name (for example <code>&quot;Ubuntu 24.04.1 LTS&quot;</code> or <code>&quot;Windows 11 Pro&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>version</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Full version string (for example <code>&quot;24.04.1 LTS (Noble Numbat)&quot;</code>, <code>&quot;14.5&quot;</code>, or <code>&quot;10.0.22631&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>versionId</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Short machine-comparable version identifier (for example <code>&quot;24.04&quot;</code>, <code>&quot;14.5&quot;</code>, <code>&quot;14.1&quot;</code>, or <code>&quot;11&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>displayVersion</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Human-readable feature release label (for example <code>&quot;24H2&quot;</code> on Windows, or <code>&quot;&quot;</code> when unavailable).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>codename</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Release codename when available (for example <code>&quot;noble&quot;</code>, <code>&quot;bookworm&quot;</code>, or <code>&quot;Sonoma&quot;</code>), or <code>&quot;&quot;</code> when unavailable.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>build</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Build identifier or kernel release fallback (for example <code>&quot;rolling&quot;</code>, <code>&quot;23F79&quot;</code>, or <code>&quot;22631&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>ubr</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Windows Update Build Revision (for example <code>&quot;4317&quot;</code>), or <code>&quot;&quot;</code> on other platforms.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>edition</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Edition or variant label (for example <code>&quot;Workstation Edition&quot;</code>, <code>&quot;Pro&quot;</code>, or <code>&quot;Datacenter&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>variant</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#osvariant">OsVariant</a></code></td><td>High-level OS role classification (<code>&quot;desktop&quot;</code>, <code>&quot;server&quot;</code>, <code>&quot;domain-controller&quot;</code>, or <code>&quot;unknown&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>kernelVersion</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Host kernel release string (for example <code>&quot;6.8.0-45-generic&quot;</code>, <code>&quot;23.5.0&quot;</code>, <code>&quot;14.1-RELEASE&quot;</code>, or <code>&quot;10.0.22631.4317&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>architecture</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Normalized host CPU architecture (for example <code>&quot;amd64&quot;</code>, <code>&quot;arm64&quot;</code>, or <code>&quot;&quot;</code> for offline string parses).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr></tbody></table></div>

## Type Aliases

### OsVariant

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> OsVariant = <span class="vael-tok-str">&quot;desktop&quot;</span> | <span class="vael-tok-str">&quot;server&quot;</span> | <span class="vael-tok-str">&quot;domain-controller&quot;</span> | <span class="vael-tok-str">&quot;unknown&quot;</span>;</code></pre>

High-level operating system role or edition classification returned in
`OsRelease.variant`.
