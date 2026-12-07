---
title: "vael:os/sysinfo"
description: "Operating system hardware, memory, disk, load, and network interface queries."
---

Operating system hardware, memory, disk, load, and network interface queries.

Available on native `vjs` (`vaeljs`) and `vjs-lite` (`vaeljs-lite`) runtimes
(not exposed in `wasm32` or `virtual-fs` sandboxes). Installs no globals.

<div class="vael-api-header-card">
  <div class="vael-api-header-row">
    <span class="vael-api-spec"><code>import ... from "vael:os/sysinfo"</code></span>
    <div class="vael-api-pills"><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span> <span class="vael-pill vael-pill-v8">vjs (V8)</span> <span class="vael-pill vael-pill-lite">vjs-lite (QuickJS)</span></div>
  </div>
  <div class="vael-api-feature"><strong>Cargo feature:</strong> Always enabled in <code>vaeljs-core</code>; <code>vael-os</code> (default) in <code>vaeljs-lite-core</code></div>
  <div class="vael-api-note">Native <code>vjs</code> and <code>vjs-lite</code> only; not available on <code>wasm32</code> / <code>virtual-fs</code>.</div>
</div>

## Example

```ts
import { hostname, uptime, cpus, memory, diskUsage, loadavg, networkInterfaces } from "vael:os/sysinfo";

console.log(hostname(), uptime(), cpus().length);
console.log(memory().totalBytes, loadavg());
console.log(diskUsage(".").availableBytes, Object.keys(networkInterfaces()));
```

<div class="vael-api-toc">
<div class="vael-api-toc-title">API Symbols</div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Functions (7)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#hostname"><div class="vael-api-toc-name"><code>hostname</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Return the operating system host name.</div></a>
<a class="vael-api-toc-item" href="#uptime"><div class="vael-api-toc-name"><code>uptime</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Return system uptime in finite non-negative seconds.</div></a>
<a class="vael-api-toc-item" href="#cpus"><div class="vael-api-toc-name"><code>cpus</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Return a frozen array describing each logical CPU core on the host.</div></a>
<a class="vael-api-toc-item" href="#memory"><div class="vael-api-toc-name"><code>memory</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Return frozen physical and swap memory statistics in bytes.</div></a>
<a class="vael-api-toc-item" href="#diskusage"><div class="vael-api-toc-name"><code>diskUsage</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Return frozen disk capacity and free space statistics for the filesystem containing <code>path</code>.</div></a>
<a class="vael-api-toc-item" href="#loadavg"><div class="vael-api-toc-name"><code>loadavg</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Return a frozen 3-tuple of 1-, 5-, and 15-minute system load averages (<code>[0, 0, 0]</code> on Windows).</div></a>
<a class="vael-api-toc-item" href="#networkinterfaces"><div class="vael-api-toc-name"><code>networkInterfaces</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Return a frozen null-prototype record mapping each network interface name to a frozen array of NetworkInterfaceInfo entries.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Interfaces (4)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#cpuinfo"><div class="vael-api-toc-name"><code>CpuInfo</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Frozen logical CPU descriptor returned by cpus.</div></a>
<a class="vael-api-toc-item" href="#memoryinfo"><div class="vael-api-toc-name"><code>MemoryInfo</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Frozen physical and swap memory statistics in bytes returned by memory.</div></a>
<a class="vael-api-toc-item" href="#diskusage-1"><div class="vael-api-toc-name"><code>DiskUsage</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Frozen filesystem disk capacity and free space statistics in bytes returned by diskUsage.</div></a>
<a class="vael-api-toc-item" href="#networkinterfaceinfo"><div class="vael-api-toc-name"><code>NetworkInterfaceInfo</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Frozen network interface address descriptor returned by networkInterfaces.</div></a>
</div></div>
</div>

## Functions

### hostname

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> hostname(): <span class="vael-tok-kw">string</span>;</code></pre>

Return the operating system host name.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Non-empty host name string.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when any argument is supplied.</li><li><code>Error</code> — when the OS host name lookup fails.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { hostname } from "vael:os/sysinfo";

console.log(hostname());
```

### uptime

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> uptime(): <span class="vael-tok-kw">number</span>;</code></pre>

Return system uptime in finite non-negative seconds.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code> — System uptime in seconds.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when any argument is supplied.</li><li><code>Error</code> — when uptime cannot be queried.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { uptime } from "vael:os/sysinfo";

console.log(uptime());
```

### cpus

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> cpus(): <span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#cpuinfo">CpuInfo</a>[];</code></pre>

Return a frozen array describing each logical CPU core on the host.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#cpuinfo">CpuInfo</a>[]</code> — Frozen array of frozen CpuInfo records.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when any argument is supplied.</li><li><code>Error</code> — when CPU enumeration fails.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { cpus } from "vael:os/sysinfo";

console.log(cpus().map((c) => c.model));
```

### memory

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> memory(): <a class="vael-type-link" href="#memoryinfo">MemoryInfo</a>;</code></pre>

Return frozen physical and swap memory statistics in bytes.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#memoryinfo">MemoryInfo</a></code> — Frozen MemoryInfo record.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when any argument is supplied.</li><li><code>Error</code> — when memory statistics cannot be queried.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { memory } from "vael:os/sysinfo";

const mem = memory();
console.log(mem.availableBytes, mem.totalBytes);
```

### diskUsage

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> diskUsage(path: <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#diskusage-1">DiskUsage</a>;</code></pre>

Return frozen disk capacity and free space statistics for the filesystem
containing `path`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Non-empty filesystem path without NUL bytes.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#diskusage-1">DiskUsage</a></code> — Frozen DiskUsage record.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>path</code> is not a non-empty string or contains NUL bytes.</li><li><code>Error</code> — when the OS disk query fails.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { diskUsage } from "vael:os/sysinfo";

const usage = diskUsage(".");
console.log(usage.availableBytes, usage.totalBytes);
```

### loadavg

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> loadavg(): <span class="vael-tok-kw">readonly</span> [<span class="vael-tok-kw">number</span>, <span class="vael-tok-kw">number</span>, <span class="vael-tok-kw">number</span>];</code></pre>

Return a frozen 3-tuple of 1-, 5-, and 15-minute system load averages
(`[0, 0, 0]` on Windows).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> [<span class="vael-tok-kw">number</span>, <span class="vael-tok-kw">number</span>, <span class="vael-tok-kw">number</span>]</code> — Frozen <code>[load1, load5, load15]</code> tuple.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when any argument is supplied.</li><li><code>Error</code> — when load averages cannot be queried.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { loadavg } from "vael:os/sysinfo";

const [one, five, fifteen] = loadavg();
console.log(one, five, fifteen);
```

### networkInterfaces

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> networkInterfaces(): <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#networkinterfaceinfo">NetworkInterfaceInfo</a>[]&gt;;</code></pre>

Return a frozen null-prototype record mapping each network interface name
to a frozen array of NetworkInterfaceInfo entries.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#networkinterfaceinfo">NetworkInterfaceInfo</a>[]&gt;</code> — Frozen map of interface names to address entries.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when any argument is supplied.</li><li><code>Error</code> — when network interface enumeration fails.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { networkInterfaces } from "vael:os/sysinfo";

console.log(Object.keys(networkInterfaces()));
```

## Interfaces

### CpuInfo

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> CpuInfo {
  <span class="vael-tok-kw">readonly</span> model: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> speedMHz: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> logicalIndex: <span class="vael-tok-kw">number</span>;
}</code></pre>

Frozen logical CPU descriptor returned by cpus.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>model</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Processor model string (or <code>&quot;unknown&quot;</code> if unavailable).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>speedMHz</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Reported clock frequency in megahertz (<code>0</code> if unavailable).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>logicalIndex</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Zero-based logical processor index.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr></tbody></table></div>

### MemoryInfo

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> MemoryInfo {
  <span class="vael-tok-kw">readonly</span> totalBytes: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> freeBytes: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> availableBytes: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> usedBytes: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> swapTotalBytes: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> swapFreeBytes: <span class="vael-tok-kw">number</span>;
}</code></pre>

Frozen physical and swap memory statistics in bytes returned by memory.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>totalBytes</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Total installed physical RAM in bytes.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>freeBytes</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Completely free physical RAM in bytes.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>availableBytes</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>RAM available for new allocations without swapping, in bytes.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>usedBytes</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Used physical RAM in bytes (<code>totalBytes - availableBytes</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>swapTotalBytes</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Total swap capacity in bytes (<code>0</code> if swap is absent).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>swapFreeBytes</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Free swap capacity in bytes.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr></tbody></table></div>

### DiskUsage

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> DiskUsage {
  <span class="vael-tok-kw">readonly</span> path: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> totalBytes: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> freeBytes: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> availableBytes: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> usedBytes: <span class="vael-tok-kw">number</span>;
}</code></pre>

Frozen filesystem disk capacity and free space statistics in bytes returned
by diskUsage.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>path</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Path passed to diskUsage.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>totalBytes</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Total filesystem capacity in bytes.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>freeBytes</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Total free space (including privileged blocks) in bytes.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>availableBytes</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Free space available to unprivileged callers in bytes.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>usedBytes</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Used filesystem space in bytes (<code>totalBytes - freeBytes</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr></tbody></table></div>

### NetworkInterfaceInfo

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> NetworkInterfaceInfo {
  <span class="vael-tok-kw">readonly</span> address: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> netmask: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> family: <span class="vael-tok-str">&quot;IPv4&quot;</span> | <span class="vael-tok-str">&quot;IPv6&quot;</span>;
  <span class="vael-tok-kw">readonly</span> mac: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> internal: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">readonly</span> cidr: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;
  <span class="vael-tok-kw">readonly</span> scopeId?: <span class="vael-tok-kw">number</span>;
}</code></pre>

Frozen network interface address descriptor returned by networkInterfaces.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>address</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Formatted IPv4 or IPv6 address string.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>netmask</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Formatted subnet mask string.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>family</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;IPv4&quot;</span> | <span class="vael-tok-str">&quot;IPv6&quot;</span></code></td><td>Address family (<code>&quot;IPv4&quot;</code> or <code>&quot;IPv6&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>mac</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Lowercase colon-separated MAC address (or <code>&quot;00:00:00:00:00:00&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>internal</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><code>true</code> for loopback interfaces.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>cidr</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span></code></td><td>CIDR notation (<code>&quot;address/prefix&quot;</code>), or <code>null</code> if unavailable.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>scopeId</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Numeric IPv6 scope ID (present on <code>&quot;IPv6&quot;</code> entries).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr></tbody></table></div>
