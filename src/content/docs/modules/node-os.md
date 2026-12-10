---
title: "node:os"
description: "Node-compatible operating system metadata utilities."
---

Node-compatible operating system metadata utilities.

Available in both `vjs` and `vjs-lite` runtimes. Enabled by default unless
`--no-node-compat` is passed.

<div class="vael-api-header-card">
  <div class="vael-api-header-row">
    <span class="vael-api-spec"><code>import ... from "node:os"</code></span>
    <div class="vael-api-pills"><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span> <span class="vael-pill vael-pill-v8">vjs (V8)</span> <span class="vael-pill vael-pill-lite">vjs-lite (QuickJS)</span></div>
  </div>
  <div class="vael-api-feature"><strong>Cargo feature:</strong> <code>node-compat</code> (enabled by default; disable with <code>--no-node-compat</code>)</div>

</div>

## Example

```ts
import { arch, cpus, homedir, hostname, platform, tmpdir } from "node:os";

console.log(platform(), arch(), cpus().length);
console.log(hostname(), homedir(), tmpdir());
```

<div class="vael-api-toc">
<div class="vael-api-toc-title">API Symbols</div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Functions (13)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#platform"><div class="vael-api-toc-name"><code>platform</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Return the operating system platform identifier.</div></a>
<a class="vael-api-toc-item" href="#arch"><div class="vael-api-toc-name"><code>arch</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Return the operating system CPU architecture identifier.</div></a>
<a class="vael-api-toc-item" href="#homedir"><div class="vael-api-toc-name"><code>homedir</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Return the current user's home directory path.</div></a>
<a class="vael-api-toc-item" href="#tmpdir"><div class="vael-api-toc-name"><code>tmpdir</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Return the operating system's default directory for temporary files.</div></a>
<a class="vael-api-toc-item" href="#hostname"><div class="vael-api-toc-name"><code>hostname</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Return the host name of the operating system.</div></a>
<a class="vael-api-toc-item" href="#cpus"><div class="vael-api-toc-name"><code>cpus</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Return an array of objects containing information about each logical CPU core.</div></a>
<a class="vael-api-toc-item" href="#endianness"><div class="vael-api-toc-name"><code>endianness</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Return the CPU endianness (<code>&quot;BE&quot;</code> or <code>&quot;LE&quot;</code>).</div></a>
<a class="vael-api-toc-item" href="#type"><div class="vael-api-toc-name"><code>type</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Return the operating system name.</div></a>
<a class="vael-api-toc-item" href="#machine"><div class="vael-api-toc-name"><code>machine</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Return the machine type string.</div></a>
<a class="vael-api-toc-item" href="#availableparallelism"><div class="vael-api-toc-name"><code>availableParallelism</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Return an estimate of the default amount of parallelism a program should use.</div></a>
<a class="vael-api-toc-item" href="#release"><div class="vael-api-toc-name"><code>release</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Return the operating system release string.</div></a>
<a class="vael-api-toc-item" href="#userinfo"><div class="vael-api-toc-name"><code>userInfo</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.12</span></span></div><div class="vael-api-toc-desc">Return the current user's uid, gid, username, home directory, and shell.</div></a>
<a class="vael-api-toc-item" href="#networkinterfaces"><div class="vael-api-toc-name"><code>networkInterfaces</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.12</span></span></div><div class="vael-api-toc-desc">Return a map of network interface name to address records.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Interfaces (5)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#cpuinfo"><div class="vael-api-toc-name"><code>CpuInfo</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">CPU core descriptor returned in the array from <code>cpus()</code>.</div></a>
<a class="vael-api-toc-item" href="#osconstants"><div class="vael-api-toc-name"><code>OsConstants</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Operating system constants exposed on <code>os.constants</code>.</div></a>
<a class="vael-api-toc-item" href="#userinfo-1"><div class="vael-api-toc-name"><code>UserInfo</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.12</span></span></div><div class="vael-api-toc-desc">User identity returned by userInfo.</div></a>
<a class="vael-api-toc-item" href="#userinfooptions"><div class="vael-api-toc-name"><code>UserInfoOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.12</span></span></div><div class="vael-api-toc-desc">Encoding selector for userInfo.</div></a>
<a class="vael-api-toc-item" href="#networkinterfaceinfo"><div class="vael-api-toc-name"><code>NetworkInterfaceInfo</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.12</span></span></div><div class="vael-api-toc-desc">One address record from networkInterfaces.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Constants (3)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#eol"><div class="vael-api-toc-name"><code>EOL</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Operating system end-of-line marker (<code>&quot;\n&quot;</code> or <code>&quot;\r\n&quot;</code>).</div></a>
<a class="vael-api-toc-item" href="#devnull"><div class="vael-api-toc-name"><code>devNull</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Platform-specific path to the null device (<code>&quot;/dev/null&quot;</code> on POSIX, <code>&quot;\\\\.\\nul&quot;</code> on Windows).</div></a>
<a class="vael-api-toc-item" href="#constants-1"><div class="vael-api-toc-name"><code>constants</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Operating system signal, errno, priority, and dlopen constants.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Default Export (1)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#default-export-1"><div class="vael-api-toc-name"><code>default export</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Default export object providing all <code>node:os</code> functions and <code>EOL</code>.</div></a>
</div></div>
</div>

## Functions

### platform

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> platform(): <span class="vael-tok-kw">string</span>;</code></pre>

Return the operating system platform identifier.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Node-compatible platform string such as <code>&quot;linux&quot;</code>, <code>&quot;darwin&quot;</code>, or <code>&quot;win32&quot;</code>.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { platform } from "node:os";

console.log(platform());
```

### arch

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> arch(): <span class="vael-tok-kw">string</span>;</code></pre>

Return the operating system CPU architecture identifier.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Node-compatible architecture string such as <code>&quot;x64&quot;</code> or <code>&quot;arm64&quot;</code>.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { arch } from "node:os";

console.log(arch());
```

### homedir

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> homedir(): <span class="vael-tok-kw">string</span>;</code></pre>

Return the current user's home directory path.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Path string of the current user's home directory.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>Error</code> — with <code>code = &quot;ERR_UNAVAILABLE&quot;</code> or <code>&quot;EINVAL&quot;</code> if the home directory cannot be determined or is not valid UTF-8.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { homedir } from "node:os";

console.log(homedir());
```

### tmpdir

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> tmpdir(): <span class="vael-tok-kw">string</span>;</code></pre>

Return the operating system's default directory for temporary files.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Path string of the system temporary directory.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>Error</code> — with <code>code = &quot;EINVAL&quot;</code> if the temporary directory path is not valid UTF-8.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { tmpdir } from "node:os";

console.log(tmpdir());
```

### hostname

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> hostname(): <span class="vael-tok-kw">string</span>;</code></pre>

Return the host name of the operating system.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Hostname string of the machine.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>Error</code> — with <code>code = &quot;ERR_UNAVAILABLE&quot;</code> or <code>&quot;EINVAL&quot;</code> if querying the hostname fails or returns invalid UTF-8.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { hostname } from "node:os";

console.log(hostname());
```

### cpus

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> cpus(): <a class="vael-type-link" href="#cpuinfo">CpuInfo</a>[];</code></pre>

Return an array of objects containing information about each logical CPU core.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#cpuinfo">CpuInfo</a>[]</code> — Array of <code>CpuInfo</code> descriptors matching the host logical CPU count.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { cpus } from "node:os";

console.log(`Logical cores: ${cpus().length}`);
```

### endianness

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> endianness(): <span class="vael-tok-str">&quot;BE&quot;</span> | <span class="vael-tok-str">&quot;LE&quot;</span>;</code></pre>

Return the CPU endianness (`"BE"` or `"LE"`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-str">&quot;BE&quot;</span> | <span class="vael-tok-str">&quot;LE&quot;</span></code> — <code>&quot;BE&quot;</code> for big-endian or <code>&quot;LE&quot;</code> for little-endian architectures.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { endianness } from "node:os";

console.log(endianness());
```

### type

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> <span class="vael-tok-kw">type</span>(): <span class="vael-tok-kw">string</span>;</code></pre>

Return the operating system name.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — OS name such as <code>&quot;Linux&quot;</code>, <code>&quot;Darwin&quot;</code>, or <code>&quot;Windows_NT&quot;</code>.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { type } from "node:os";

console.log(type());
```

### machine

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> machine(): <span class="vael-tok-kw">string</span>;</code></pre>

Return the machine type string.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Machine hardware identifier such as <code>&quot;x86_64&quot;</code> or <code>&quot;arm64&quot;</code>.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { machine } from "node:os";

console.log(machine());
```

### availableParallelism

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> availableParallelism(): <span class="vael-tok-kw">number</span>;</code></pre>

Return an estimate of the default amount of parallelism a program should use.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code> — Positive integer count of available parallel execution units.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { availableParallelism } from "node:os";

console.log(availableParallelism());
```

### release

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> release(): <span class="vael-tok-kw">string</span>;</code></pre>

Return the operating system release string.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — OS release version string (for example <code>&quot;6.8.0&quot;</code> or <code>&quot;23.4.0&quot;</code>).</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { release } from "node:os";

console.log(release());
```

### userInfo

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.12</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> userInfo(): <a class="vael-type-link" href="#userinfo-1">UserInfo</a>&lt;<span class="vael-tok-kw">string</span>&gt;;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> userInfo(options: { encoding?: <span class="vael-tok-str">&quot;utf8&quot;</span> }): <a class="vael-type-link" href="#userinfo-1">UserInfo</a>&lt;<span class="vael-tok-kw">string</span>&gt;;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> userInfo(options: { encoding: <span class="vael-tok-str">&quot;buffer&quot;</span> }): <a class="vael-type-link" href="#userinfo-1">UserInfo</a>&lt;<a class="vael-type-link" href="/modules/node-buffer/#buffer">Buffer</a>&gt;;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> userInfo(options?: <a class="vael-type-link" href="#userinfooptions">UserInfoOptions</a>): <a class="vael-type-link" href="#userinfo-1">UserInfo</a>&lt;<span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="/modules/node-buffer/#buffer">Buffer</a>&gt;;</code></pre>

Return the current user's uid, gid, username, home directory, and shell.

Available in both `vjs` and `vjs-lite` on Linux, macOS, and Windows.
`wasm32` throws `ERR_UNSUPPORTED`.

Return string user fields. Omitted `encoding` defaults to `"utf8"`.

Return `Buffer` user fields.

Return user fields as strings or `Buffer`s depending on `encoding`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">{ encoding?: <span class="vael-tok-str">&quot;utf8&quot;</span> } | { encoding: <span class="vael-tok-str">&quot;buffer&quot;</span> } | <a class="vael-type-link" href="#userinfooptions">UserInfoOptions</a></code></td><td>Encoding selector. <code>&quot;utf8&quot;</code> and omitted both return strings.<br><br>Encoding selector with <code>encoding</code> set to <code>&quot;buffer&quot;</code>.<br><br>Optional encoding selector.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><ul class="vael-api-throws"><li><code class="vael-type-inline"><a class="vael-type-link" href="#userinfo-1">UserInfo</a>&lt;<span class="vael-tok-kw">string</span>&gt;</code> — User identity with string fields.</li><li><code class="vael-type-inline"><a class="vael-type-link" href="#userinfo-1">UserInfo</a>&lt;<a class="vael-type-link" href="/modules/node-buffer/#buffer">Buffer</a>&gt;</code> — User identity whose string fields are <code>Buffer</code>s.</li><li><code class="vael-type-inline"><a class="vael-type-link" href="#userinfo-1">UserInfo</a>&lt;<span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="/modules/node-buffer/#buffer">Buffer</a>&gt;</code> — User identity. String fields are <code>Buffer</code>s when <code>encoding</code> is <code>&quot;buffer&quot;</code>.</li></ul></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>Error</code> — with <code>code = &quot;ERR_UNSUPPORTED&quot;</code> on <code>wasm32</code> or when the host cannot identify the user.</li><li><code>TypeError</code> — with <code>code = &quot;ERR_INVALID_ARG_TYPE&quot;</code> when <code>options</code> is not an object.<br><br>with <code>code = &quot;ERR_INVALID_ARG_VALUE&quot;</code> when <code>encoding</code> is not <code>&quot;utf8&quot;</code> or <code>&quot;buffer&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { userInfo } from "node:os";

const user = userInfo();
console.log(user.username, user.homedir);
const buffered = userInfo({ encoding: "buffer" });
console.log(buffered.username.length);
```

```ts
import { userInfo } from "node:os";

console.log(userInfo({ encoding: "utf8" }).username);
```

```ts
import { userInfo } from "node:os";

console.log(userInfo({ encoding: "buffer" }).homedir.length);
```

```ts
import { userInfo } from "node:os";

const user = userInfo({ encoding: "utf8" });
console.log(user.uid, user.gid);
```

### networkInterfaces

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.12</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> networkInterfaces(): <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <a class="vael-type-link" href="#networkinterfaceinfo">NetworkInterfaceInfo</a>[]&gt;;</code></pre>

Return a map of network interface name to address records.

Available in both `vjs` and `vjs-lite` on Linux, macOS, and Windows.
`wasm32` throws `ERR_UNSUPPORTED`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <a class="vael-type-link" href="#networkinterfaceinfo">NetworkInterfaceInfo</a>[]&gt;</code> — Interface name to address list. The map has a null prototype.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>Error</code> — with <code>code = &quot;ERR_UNSUPPORTED&quot;</code> on <code>wasm32</code> or when enumeration fails.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { networkInterfaces } from "node:os";

const ifaces = networkInterfaces();
const first = Object.values(ifaces)[0];
console.log(first?.[0]?.address);
```

## Interfaces

### CpuInfo

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> CpuInfo {
  model: <span class="vael-tok-kw">string</span>;
  speed: <span class="vael-tok-kw">number</span>;
  times: {
      <span class="vael-tok-cmt">/**
       * Milliseconds spent in user mode.
       *
       * @since 0.0.0-alpha.0
       */</span>
      user: <span class="vael-tok-kw">number</span>;
      <span class="vael-tok-cmt">/**
       * Milliseconds spent in nice mode.
       *
       * @since 0.0.0-alpha.0
       */</span>
      nice: <span class="vael-tok-kw">number</span>;
      <span class="vael-tok-cmt">/**
       * Milliseconds spent in system (kernel) mode.
       *
       * @since 0.0.0-alpha.0
       */</span>
      sys: <span class="vael-tok-kw">number</span>;
      <span class="vael-tok-cmt">/**
       * Milliseconds spent in idle mode.
       *
       * @since 0.0.0-alpha.0
       */</span>
      idle: <span class="vael-tok-kw">number</span>;
      <span class="vael-tok-cmt">/**
       * Milliseconds spent servicing hardware interrupts.
       *
       * @since 0.0.0-alpha.0
       */</span>
      irq: <span class="vael-tok-kw">number</span>;
    };
}</code></pre>

CPU core descriptor returned in the array from `cpus()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>model</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>CPU model string (currently <code>&quot;unknown&quot;</code> in <code>vaeljs</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>speed</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>CPU clock speed in MHz (currently <code>0</code> in <code>vaeljs</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>times</code> </td><td><code class="vael-type-inline">{
      <span class="vael-tok-cmt">/**
       * Milliseconds spent in user mode.
       *
       * @since 0.0.0-alpha.0
       */</span>
      user: <span class="vael-tok-kw">number</span>;
      <span class="vael-tok-cmt">/**
       * Milliseconds spent in nice mode.
       *
       * @since 0.0.0-alpha.0
       */</span>
      nice: <span class="vael-tok-kw">number</span>;
      <span class="vael-tok-cmt">/**
       * Milliseconds spent in system (kernel) mode.
       *
       * @since 0.0.0-alpha.0
       */</span>
      sys: <span class="vael-tok-kw">number</span>;
      <span class="vael-tok-cmt">/**
       * Milliseconds spent in idle mode.
       *
       * @since 0.0.0-alpha.0
       */</span>
      idle: <span class="vael-tok-kw">number</span>;
      <span class="vael-tok-cmt">/**
       * Milliseconds spent servicing hardware interrupts.
       *
       * @since 0.0.0-alpha.0
       */</span>
      irq: <span class="vael-tok-kw">number</span>;
    }</code></td><td>Cumulative CPU time breakdown in milliseconds (zero-initialized in <code>vaeljs</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr></tbody></table></div>

### OsConstants

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> OsConstants {
  <span class="vael-tok-kw">readonly</span> signals: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#readonlytype" target="_blank" rel="noopener">Readonly</a>&lt;<a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">number</span>&gt;&gt;;
  <span class="vael-tok-kw">readonly</span> errno: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#readonlytype" target="_blank" rel="noopener">Readonly</a>&lt;<a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">number</span>&gt;&gt;;
  <span class="vael-tok-kw">readonly</span> priority: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#readonlytype" target="_blank" rel="noopener">Readonly</a>&lt;<a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">number</span>&gt;&gt;;
  <span class="vael-tok-kw">readonly</span> dlopen: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#readonlytype" target="_blank" rel="noopener">Readonly</a>&lt;<a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">number</span>&gt;&gt;;
  <span class="vael-tok-kw">readonly</span> UV_UDP_REUSEADDR: <span class="vael-tok-kw">number</span>;
}</code></pre>

Operating system constants exposed on `os.constants`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>signals</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#readonlytype" target="_blank" rel="noopener">Readonly</a>&lt;<a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">number</span>&gt;&gt;</code></td><td>POSIX/platform signal numbers (<code>SIGINT</code>, <code>SIGTERM</code>, etc.).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>errno</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#readonlytype" target="_blank" rel="noopener">Readonly</a>&lt;<a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">number</span>&gt;&gt;</code></td><td>POSIX/platform <code>errno</code> error codes (<code>ENOENT</code>, <code>EACCES</code>, etc.).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>priority</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#readonlytype" target="_blank" rel="noopener">Readonly</a>&lt;<a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">number</span>&gt;&gt;</code></td><td>Process scheduling priority constants (<code>PRIORITY_LOW</code>, <code>PRIORITY_NORMAL</code>, etc.).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>dlopen</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#readonlytype" target="_blank" rel="noopener">Readonly</a>&lt;<a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">number</span>&gt;&gt;</code></td><td>Dynamic linker flags (<code>RTLD_LAZY</code>, <code>RTLD_NOW</code>, etc.).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>UV_UDP_REUSEADDR</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Socket address reuse constant (<code>UV_UDP_REUSEADDR</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

### UserInfo

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.12</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> UserInfo&lt;T <span class="vael-tok-kw">extends</span> <span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="/modules/node-buffer/#buffer">Buffer</a> = <span class="vael-tok-kw">string</span>&gt; {
  uid: <span class="vael-tok-kw">number</span>;
  gid: <span class="vael-tok-kw">number</span>;
  username: T;
  homedir: T;
  shell: T | <span class="vael-tok-kw">null</span>;
}</code></pre>

User identity returned by userInfo.

On `vjs` and `vjs-lite` native targets this is the real process user.
`wasm32` throws instead of returning this object.

`T` is `string` by default and `Buffer` when `encoding` is `"buffer"`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>uid</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Numeric uid, or <code>-1</code> when the platform has none.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.12</span></td></tr><tr><td><code>gid</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Numeric gid, or <code>-1</code> when the platform has none.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.12</span></td></tr><tr><td><code>username</code> </td><td><code class="vael-type-inline">T</code></td><td>Account name.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.12</span></td></tr><tr><td><code>homedir</code> </td><td><code class="vael-type-inline">T</code></td><td>Home directory.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.12</span></td></tr><tr><td><code>shell</code> </td><td><code class="vael-type-inline">T | <span class="vael-tok-kw">null</span></code></td><td>Login shell, or <code>null</code> when unavailable.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.12</span></td></tr></tbody></table></div>

### UserInfoOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.12</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> UserInfoOptions {
  encoding?: <span class="vael-tok-str">&quot;utf8&quot;</span> | <span class="vael-tok-str">&quot;buffer&quot;</span>;
}</code></pre>

Encoding selector for userInfo.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>encoding</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;utf8&quot;</span> | <span class="vael-tok-str">&quot;buffer&quot;</span></code></td><td><code>&quot;utf8&quot;</code> returns strings. <code>&quot;buffer&quot;</code> returns <code>Buffer</code>s.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.12</span></td></tr></tbody></table></div>

### NetworkInterfaceInfo

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.12</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> NetworkInterfaceInfo {
  address: <span class="vael-tok-kw">string</span>;
  netmask: <span class="vael-tok-kw">string</span>;
  family: <span class="vael-tok-str">&quot;IPv4&quot;</span> | <span class="vael-tok-str">&quot;IPv6&quot;</span>;
  mac: <span class="vael-tok-kw">string</span>;
  internal: <span class="vael-tok-kw">boolean</span>;
  cidr: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;
  scopeid?: <span class="vael-tok-kw">number</span>;
}</code></pre>

One address record from networkInterfaces.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>address</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>IP address string.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.12</span></td></tr><tr><td><code>netmask</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Subnet mask string.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.12</span></td></tr><tr><td><code>family</code> </td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;IPv4&quot;</span> | <span class="vael-tok-str">&quot;IPv6&quot;</span></code></td><td><code>&quot;IPv4&quot;</code> or <code>&quot;IPv6&quot;</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.12</span></td></tr><tr><td><code>mac</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Lowercase MAC address.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.12</span></td></tr><tr><td><code>internal</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><code>true</code> for loopback interfaces.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.12</span></td></tr><tr><td><code>cidr</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span></code></td><td>CIDR notation, or <code>null</code> when unavailable.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.12</span></td></tr><tr><td><code>scopeid</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>IPv6 scope id. Absent for IPv4.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.12</span></td></tr></tbody></table></div>

## Constants

### EOL

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> EOL: <span class="vael-tok-str">&quot;\n&quot;</span> | <span class="vael-tok-str">&quot;\r\n&quot;</span>;</code></pre>

Operating system end-of-line marker (`"\n"` or `"\r\n"`).

### devNull

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> devNull: <span class="vael-tok-str">&quot;/dev/null&quot;</span> | <span class="vael-tok-str">&quot;\\\\.\\nul&quot;</span>;</code></pre>

Platform-specific path to the null device (`"/dev/null"` on POSIX, `"\\\\.\\nul"` on Windows).

### constants

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> constants: <a class="vael-type-link" href="#osconstants">OsConstants</a>;</code></pre>

Operating system signal, errno, priority, and dlopen constants.

## Default Export

### default export

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">default</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">const</span> _default: {
  <span class="vael-tok-cmt">/** Return the operating system platform identifier. @since 0.0.0-alpha.0 */</span>
  platform: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#platform">platform</a>;
  <span class="vael-tok-cmt">/** Return the operating system CPU architecture identifier. @since 0.0.0-alpha.0 */</span>
  arch: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#arch">arch</a>;
  <span class="vael-tok-cmt">/** Operating system end-of-line marker (`&quot;\n&quot;` or `&quot;\r\n&quot;`). @since 0.0.0-alpha.0 */</span>
  EOL: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#eol">EOL</a>;
  <span class="vael-tok-cmt">/** Return the current user's home directory path. @since 0.0.0-alpha.0 */</span>
  homedir: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#homedir">homedir</a>;
  <span class="vael-tok-cmt">/** Return the system temporary directory path. @since 0.0.0-alpha.0 */</span>
  tmpdir: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#tmpdir">tmpdir</a>;
  <span class="vael-tok-cmt">/** Return the operating system host name. @since 0.0.0-alpha.0 */</span>
  hostname: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#hostname">hostname</a>;
  <span class="vael-tok-cmt">/** Return an array of logical CPU core descriptors. @since 0.0.0-alpha.0 */</span>
  cpus: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#cpus">cpus</a>;
  <span class="vael-tok-cmt">/** Return the CPU endianness (`&quot;BE&quot;` or `&quot;LE&quot;`). @since 0.0.0-alpha.0 */</span>
  endianness: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#endianness">endianness</a>;
  <span class="vael-tok-cmt">/** Return the operating system name. @since 0.0.0-alpha.0 */</span>
  <span class="vael-tok-kw">type</span>: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#type">type</a>;
  <span class="vael-tok-cmt">/** Return the machine hardware type string. @since 0.0.0-alpha.0 */</span>
  machine: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#machine">machine</a>;
  <span class="vael-tok-cmt">/** Return estimated default parallelism count. @since 0.0.0-alpha.2 */</span>
  availableParallelism: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#availableparallelism">availableParallelism</a>;
  <span class="vael-tok-cmt">/** Return the operating system release string. @since 0.0.0-alpha.2 */</span>
  release: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#release">release</a>;
  <span class="vael-tok-cmt">/** Platform-specific path to the null device. @since 0.0.0-alpha.2 */</span>
  <span class="vael-tok-kw">readonly</span> devNull: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#devnull">devNull</a>;
  <span class="vael-tok-cmt">/** Operating system constants. @since 0.0.0-alpha.2 */</span>
  <span class="vael-tok-kw">readonly</span> constants: <a class="vael-type-link" href="#osconstants">OsConstants</a>;
  <span class="vael-tok-cmt">/** Return the current user identity. @since 0.0.0-alpha.12 */</span>
  userInfo: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#userinfo">userInfo</a>;
  <span class="vael-tok-cmt">/** Return network interface addresses. @since 0.0.0-alpha.12 */</span>
  networkInterfaces: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#networkinterfaces">networkInterfaces</a>;
};
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">default</span> _default;</code></pre>

Default export object providing all `node:os` functions and `EOL`.
