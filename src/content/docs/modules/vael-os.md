---
title: "vael:os"
description: "Host compilation-target operating system and CPU architecture constants."
---

Host compilation-target operating system and CPU architecture constants.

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

console.log({ platform, arch });
```

<div class="vael-api-toc">
<div class="vael-api-toc-title">API Symbols</div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Constants (2)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#platform"><div class="vael-api-toc-name"><code>platform</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Compilation-target operating system (<code>std::env::consts::OS</code>).</div></a>
<a class="vael-api-toc-item" href="#arch"><div class="vael-api-toc-name"><code>arch</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Compilation-target CPU architecture (<code>std::env::consts::ARCH</code>).</div></a>
</div></div>
</div>

## Constants

### platform

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> platform: <span class="vael-tok-str">&quot;linux&quot;</span> | <span class="vael-tok-str">&quot;macos&quot;</span> | <span class="vael-tok-str">&quot;windows&quot;</span> | (<span class="vael-tok-kw">string</span> &amp; {});</code></pre>

Compilation-target operating system (`std::env::consts::OS`).

Uses Rust target vocabulary (for example `"linux"`, `"macos"`, `"windows"`)
rather than legacy platform names. Constant from build time; performs no
runtime host probe.

### arch

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> arch: <span class="vael-tok-str">&quot;x86_64&quot;</span> | <span class="vael-tok-str">&quot;aarch64&quot;</span> | (<span class="vael-tok-kw">string</span> &amp; {});</code></pre>

Compilation-target CPU architecture (`std::env::consts::ARCH`).

Uses Rust target vocabulary (for example `"x86_64"`, `"aarch64"`).
Constant from build time; performs no runtime host probe.
