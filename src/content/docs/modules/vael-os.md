---
title: "vael:os"
description: "Pure compile-time operating system target constants."
---

Pure compile-time operating system target constants.

Available in both `vjs` (`vaeljs`) and `vjs-lite` (`vaeljs-lite`) runtimes,
including `virtual-fs` and `wasm32` playgrounds. Exposes normalized target
identifiers (`platform`, `arch`), boolean target predicates (`WINDOWS`,
`LINUX`, `DARWIN`, `FREEBSD`, `UNIX`), and platform convention strings
(`EOL`, `PATH_SEP`, `DIR_SEP`, `DEV_NULL`, `EXE_EXT`). Performs no runtime
host probe and installs no globals.

For live host OS release probing, see `vael:os/release`. For user and group
queries, see `vael:os/user`. For standard directories, see `vael:os/dirs`.

<div class="vael-api-header-card">
  <div class="vael-api-header-row">
    <span class="vael-api-spec"><code>import ... from "vael:os"</code></span>
    <div class="vael-api-pills"><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span> <span class="vael-pill vael-pill-v8">vjs (V8)</span> <span class="vael-pill vael-pill-lite">vjs-lite (QuickJS)</span></div>
  </div>
  <div class="vael-api-feature"><strong>Cargo feature:</strong> Always enabled in <code>vaeljs-core</code>; <code>vael-os</code> (default) in <code>vaeljs-lite-core</code></div>
  <div class="vael-api-note">12 pure compile-time constants (<code>platform</code>, <code>arch</code>, <code>WINDOWS</code>, <code>LINUX</code>, <code>DARWIN</code>, <code>FREEBSD</code>, <code>UNIX</code>, <code>EOL</code>, <code>PATH_SEP</code>, <code>DIR_SEP</code>, <code>DEV_NULL</code>, <code>EXE_EXT</code>); <code>wasm32</code>-safe (<code>release()</code> moved to <code>vael:os/release</code>).</div>
</div>

## Example

```ts
import { arch, DIR_SEP, EOL, platform, WINDOWS } from "vael:os";

console.log(`Target: ${platform}/${arch} windows=${WINDOWS} sep=${DIR_SEP}`);
console.log(`Line ending length: ${EOL.length}`);
```

<div class="vael-api-toc">
<div class="vael-api-toc-title">API Symbols</div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Constants (12)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#platform"><div class="vael-api-toc-name"><code>platform</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Compilation-target operating system identifier.</div></a>
<a class="vael-api-toc-item" href="#arch"><div class="vael-api-toc-name"><code>arch</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Compilation-target CPU architecture identifier.</div></a>
<a class="vael-api-toc-item" href="#windows"><div class="vael-api-toc-name"><code>WINDOWS</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc"><code>true</code> when compiled for Windows (<code>platform === &quot;windows&quot;</code>).</div></a>
<a class="vael-api-toc-item" href="#linux"><div class="vael-api-toc-name"><code>LINUX</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc"><code>true</code> when compiled for Linux (<code>platform === &quot;linux&quot;</code>).</div></a>
<a class="vael-api-toc-item" href="#darwin"><div class="vael-api-toc-name"><code>DARWIN</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc"><code>true</code> when compiled for macOS / Darwin (<code>platform === &quot;darwin&quot;</code>).</div></a>
<a class="vael-api-toc-item" href="#freebsd"><div class="vael-api-toc-name"><code>FREEBSD</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc"><code>true</code> when compiled for FreeBSD (<code>platform === &quot;freebsd&quot;</code>).</div></a>
<a class="vael-api-toc-item" href="#unix"><div class="vael-api-toc-name"><code>UNIX</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc"><code>true</code> when compiled for a Unix-family operating system.</div></a>
<a class="vael-api-toc-item" href="#eol"><div class="vael-api-toc-name"><code>EOL</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Platform end-of-line sequence (<code>&quot;\r\n&quot;</code> on Windows, <code>&quot;\n&quot;</code> elsewhere).</div></a>
<a class="vael-api-toc-item" href="#path_sep"><div class="vael-api-toc-name"><code>PATH_SEP</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Platform <code>PATH</code> environment variable list separator (<code>&quot;;&quot;</code> on Windows, <code>&quot;:&quot;</code> elsewhere).</div></a>
<a class="vael-api-toc-item" href="#dir_sep"><div class="vael-api-toc-name"><code>DIR_SEP</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Platform filesystem directory separator (<code>&quot;\\&quot;</code> on Windows, <code>&quot;/&quot;</code> elsewhere).</div></a>
<a class="vael-api-toc-item" href="#dev_null"><div class="vael-api-toc-name"><code>DEV_NULL</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Platform null device path (<code>&quot;\\\\.\\nul&quot;</code> on Windows, <code>&quot;/dev/null&quot;</code> elsewhere).</div></a>
<a class="vael-api-toc-item" href="#exe_ext"><div class="vael-api-toc-name"><code>EXE_EXT</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Platform executable filename extension (<code>&quot;.exe&quot;</code> on Windows, <code>&quot;&quot;</code> elsewhere).</div></a>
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

### WINDOWS

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> WINDOWS: <span class="vael-tok-kw">boolean</span>;</code></pre>

`true` when compiled for Windows (`platform === "windows"`).

<div class="vael-api-sublabel">Example</div>

```ts
import { WINDOWS } from "vael:os";

console.log(WINDOWS);
```

### LINUX

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> LINUX: <span class="vael-tok-kw">boolean</span>;</code></pre>

`true` when compiled for Linux (`platform === "linux"`).

<div class="vael-api-sublabel">Example</div>

```ts
import { LINUX } from "vael:os";

console.log(LINUX);
```

### DARWIN

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> DARWIN: <span class="vael-tok-kw">boolean</span>;</code></pre>

`true` when compiled for macOS / Darwin (`platform === "darwin"`).

<div class="vael-api-sublabel">Example</div>

```ts
import { DARWIN } from "vael:os";

console.log(DARWIN);
```

### FREEBSD

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> FREEBSD: <span class="vael-tok-kw">boolean</span>;</code></pre>

`true` when compiled for FreeBSD (`platform === "freebsd"`).

<div class="vael-api-sublabel">Example</div>

```ts
import { FREEBSD } from "vael:os";

console.log(FREEBSD);
```

### UNIX

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> UNIX: <span class="vael-tok-kw">boolean</span>;</code></pre>

`true` when compiled for a Unix-family operating system.

<div class="vael-api-sublabel">Example</div>

```ts
import { UNIX } from "vael:os";

console.log(UNIX);
```

### EOL

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> EOL: <span class="vael-tok-str">&quot;\r\n&quot;</span> | <span class="vael-tok-str">&quot;\n&quot;</span>;</code></pre>

Platform end-of-line sequence (`"\r\n"` on Windows, `"\n"` elsewhere).

<div class="vael-api-sublabel">Example</div>

```ts
import { EOL } from "vael:os";

const lines = ["a", "b"].join(EOL);
console.log(lines);
```

### PATH_SEP

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> PATH_SEP: <span class="vael-tok-str">&quot;;&quot;</span> | <span class="vael-tok-str">&quot;:&quot;</span>;</code></pre>

Platform `PATH` environment variable list separator (`";"` on Windows,
`":"` elsewhere).

<div class="vael-api-sublabel">Example</div>

```ts
import { PATH_SEP } from "vael:os";

const joined = ["/usr/local/bin", "/usr/bin"].join(PATH_SEP);
console.log(joined);
```

### DIR_SEP

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> DIR_SEP: <span class="vael-tok-str">&quot;\\&quot;</span> | <span class="vael-tok-str">&quot;/&quot;</span>;</code></pre>

Platform filesystem directory separator (`"\\"` on Windows, `"/"`
elsewhere).

<div class="vael-api-sublabel">Example</div>

```ts
import { DIR_SEP } from "vael:os";

console.log(`a${DIR_SEP}b`);
```

### DEV_NULL

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> DEV_NULL: <span class="vael-tok-str">&quot;\\\\.\\nul&quot;</span> | <span class="vael-tok-str">&quot;/dev/null&quot;</span>;</code></pre>

Platform null device path (`"\\\\.\\nul"` on Windows, `"/dev/null"`
elsewhere).

<div class="vael-api-sublabel">Example</div>

```ts
import { DEV_NULL } from "vael:os";

console.log(DEV_NULL);
```

### EXE_EXT

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> EXE_EXT: <span class="vael-tok-str">&quot;.exe&quot;</span> | <span class="vael-tok-str">&quot;&quot;</span>;</code></pre>

Platform executable filename extension (`".exe"` on Windows, `""`
elsewhere).

<div class="vael-api-sublabel">Example</div>

```ts
import { EXE_EXT } from "vael:os";

console.log(`mytool${EXE_EXT}`);
```
