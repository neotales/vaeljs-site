---
title: "vael:os"
description: "Operating system target constants and host OS release metadata."
---

Operating system target constants and host OS release metadata.

Available in both `vjs` (`vaeljs`) and `vjs-lite` (`vaeljs-lite`) runtimes.
Exposes compilation-target identifiers (`platform`, `arch`) using standard
cross-platform target names (`"darwin"` on macOS, `"linux"`, `"windows"`,
`"amd64"`, `"arm64"`, `"386"`), alongside `release()` for probing host OS
release and edition metadata. Installs no globals.

<div class="vael-api-header-card">
  <div class="vael-api-header-row">
    <span class="vael-api-spec"><code>import ... from "vael:os"</code></span>
    <div class="vael-api-pills"><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span> <span class="vael-pill vael-pill-v8">vjs (V8)</span> <span class="vael-pill vael-pill-lite">vjs-lite (QuickJS)</span></div>
  </div>
  <div class="vael-api-feature"><strong>Cargo feature:</strong> Always enabled in <code>vaeljs-core</code>; <code>vael-os</code> (default) in <code>vaeljs-lite-core</code></div>

</div>

## Example

```ts
import { arch, platform, release } from "vael:os";

console.log(`Running on ${platform}/${arch}`);
const info = release();
console.log(info.prettyName, info.variant);
```

<div class="vael-api-toc">
<div class="vael-api-toc-title">API Symbols</div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Functions (1)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#release"><div class="vael-api-toc-name"><code>release</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Probe the host operating system and return a frozen <code>OsRelease</code> metadata object.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Interfaces (1)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#osrelease"><div class="vael-api-toc-name"><code>OsRelease</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Frozen operating system release metadata returned by <code>release()</code>.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Type Aliases (1)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#osvariant"><div class="vael-api-toc-name"><code>OsVariant</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">High-level operating system role or edition classification returned in <code>OsRelease.variant</code>.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Constants (2)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#platform"><div class="vael-api-toc-name"><code>platform</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Compilation-target operating system identifier.</div></a>
<a class="vael-api-toc-item" href="#arch"><div class="vael-api-toc-name"><code>arch</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Compilation-target CPU architecture identifier.</div></a>
</div></div>
</div>

## Functions

### release

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> release(): <a class="vael-type-link" href="#osrelease">OsRelease</a>;</code></pre>

Probe the host operating system and return a frozen `OsRelease` metadata
object.

Reads `/etc/os-release` (falling back to `/usr/lib/os-release`) on Linux,
`SystemVersion.plist` on macOS, and `RtlGetVersion` / `GetProductInfo` on
Windows.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#osrelease">OsRelease</a></code> — Frozen <code>OsRelease</code> record describing the host operating system.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when any argument is supplied.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { release } from "vael:os";

const info = release();
console.log(info.id, info.versionId, info.variant);
```

## Interfaces

### OsRelease

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> OsRelease {
  <span class="vael-tok-kw">readonly</span> id: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> name: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> prettyName: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> version: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> versionId: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> codename: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> build: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> edition: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> variant: <a class="vael-type-link" href="#osvariant">OsVariant</a>;
}</code></pre>

Frozen operating system release metadata returned by `release()`.

All string fields are always present (defaulting to `""` when unavailable
on the host OS).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>id</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Lowercase operating system identifier (for example <code>&quot;ubuntu&quot;</code>, <code>&quot;fedora&quot;</code>, <code>&quot;darwin&quot;</code>, or <code>&quot;windows&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>name</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Short operating system name (for example <code>&quot;Ubuntu&quot;</code>, <code>&quot;macOS&quot;</code>, or <code>&quot;Windows 11&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>prettyName</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Human-readable display name (for example <code>&quot;Ubuntu 24.04.1 LTS&quot;</code> or <code>&quot;Windows 11 Pro&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>version</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Full version string (for example <code>&quot;24.04.1 LTS (Noble Numbat)&quot;</code>, <code>&quot;14.5&quot;</code>, or <code>&quot;10.0.22631&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>versionId</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Short machine-comparable version identifier (for example <code>&quot;24.04&quot;</code>, <code>&quot;14.5&quot;</code>, or <code>&quot;11&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>codename</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Release codename when available (for example <code>&quot;noble&quot;</code>, <code>&quot;bookworm&quot;</code>, or <code>&quot;Sonoma&quot;</code>), or <code>&quot;&quot;</code> when unavailable.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>build</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Build identifier or kernel release fallback (for example <code>&quot;rolling&quot;</code>, <code>&quot;23F79&quot;</code>, or <code>&quot;22631&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>edition</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Edition or variant label (for example <code>&quot;Workstation Edition&quot;</code>, <code>&quot;Pro&quot;</code>, or <code>&quot;Datacenter&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>variant</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#osvariant">OsVariant</a></code></td><td>High-level OS role classification (<code>&quot;desktop&quot;</code>, <code>&quot;server&quot;</code>, <code>&quot;domain-controller&quot;</code>, or <code>&quot;unknown&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

## Type Aliases

### OsVariant

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> OsVariant = <span class="vael-tok-str">&quot;desktop&quot;</span> | <span class="vael-tok-str">&quot;server&quot;</span> | <span class="vael-tok-str">&quot;domain-controller&quot;</span> | <span class="vael-tok-str">&quot;unknown&quot;</span>;</code></pre>

High-level operating system role or edition classification returned in
`OsRelease.variant`.

## Constants

### platform

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> platform:
  | <span class="vael-tok-str">&quot;darwin&quot;</span>
  | <span class="vael-tok-str">&quot;linux&quot;</span>
  | <span class="vael-tok-str">&quot;windows&quot;</span>
  | <span class="vael-tok-str">&quot;freebsd&quot;</span>
  | <span class="vael-tok-str">&quot;netbsd&quot;</span>
  | <span class="vael-tok-str">&quot;aix&quot;</span>
  | <span class="vael-tok-str">&quot;solaris&quot;</span>
  | <span class="vael-tok-str">&quot;illumos&quot;</span>
  | <span class="vael-tok-str">&quot;android&quot;</span>
  | (<span class="vael-tok-kw">string</span> &amp; {});</code></pre>

Compilation-target operating system identifier.

Uses standard cross-platform target names (`"darwin"` on macOS, `"linux"`,
`"windows"`, `"freebsd"`, `"netbsd"`, `"aix"`, `"solaris"`, `"illumos"`,
`"android"`) rather than legacy names. Constant from build time; performs
no runtime host probe.

<div class="vael-api-sublabel">Example</div>

```ts
import { platform } from "vael:os";

const sep = platform === "windows" ? "\\" : "/";
console.log(sep);
```

### arch

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> arch:
  | <span class="vael-tok-str">&quot;amd64&quot;</span>
  | <span class="vael-tok-str">&quot;arm64&quot;</span>
  | <span class="vael-tok-str">&quot;386&quot;</span>
  | <span class="vael-tok-str">&quot;arm&quot;</span>
  | <span class="vael-tok-str">&quot;riscv64&quot;</span>
  | <span class="vael-tok-str">&quot;ppc64le&quot;</span>
  | <span class="vael-tok-str">&quot;ppc64&quot;</span>
  | <span class="vael-tok-str">&quot;s390x&quot;</span>
  | <span class="vael-tok-str">&quot;loong64&quot;</span>
  | (<span class="vael-tok-kw">string</span> &amp; {});</code></pre>

Compilation-target CPU architecture identifier.

Uses normalized OCI/Go-style short architecture names (`"amd64"`,
`"arm64"`, `"386"`, `"arm"`, `"riscv64"`, `"ppc64le"`, `"ppc64"`,
`"s390x"`, `"loong64"`). Constant from build time; performs no runtime
host probe.

<div class="vael-api-sublabel">Example</div>

```ts
import { arch } from "vael:os";

if (arch === "amd64") {
  console.log("64-bit x86 target");
}
```
