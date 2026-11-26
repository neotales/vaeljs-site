---
title: "vael:os"
description: "Build-target operating system and CPU architecture constants."
---

Build-target operating system and CPU architecture constants.

Available in both `vjs` (`vaeljs`) and `vjs-lite` (`vaeljs-lite`) runtimes.
Exposes compilation-target identifiers using standard cross-platform target
names (`"darwin"` on macOS, `"linux"`, `"windows"`, `"amd64"`, `"arm64"`,
`"386"`). Performs no host probe, reads no environment variables or files, and
installs no globals.

<div class="vael-api-header-card">
  <div class="vael-api-header-row">
    <span class="vael-api-spec"><code>import ... from "vael:os"</code></span>
    <div class="vael-api-pills"><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span> <span class="vael-pill vael-pill-v8">vjs (V8)</span> <span class="vael-pill vael-pill-lite">vjs-lite (QuickJS)</span></div>
  </div>
  <div class="vael-api-feature"><strong>Cargo feature:</strong> Always enabled in <code>vaeljs-core</code> and <code>vaeljs-lite-core</code></div>

</div>

## Example

```ts
import { arch, platform } from "vael:os";

console.log(`Running on ${platform}/${arch}`);
if (platform === "darwin" && arch === "arm64") {
  console.log("Apple Silicon target");
}
```

<div class="vael-api-toc">
<div class="vael-api-toc-title">API Symbols</div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Constants (2)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#platform"><div class="vael-api-toc-name"><code>platform</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Compilation-target operating system identifier.</div></a>
<a class="vael-api-toc-item" href="#arch"><div class="vael-api-toc-name"><code>arch</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Compilation-target CPU architecture identifier.</div></a>
</div></div>
</div>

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

```ts
import { arch } from "vael:os";

if (arch === "amd64") {
  console.log("64-bit x86 target");
}
```
