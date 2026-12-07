---
title: "vael:linux/mounts"
description: "Bounded `/proc/self/mountinfo` parser and active mount point lookup."
---

Bounded `/proc/self/mountinfo` parser and active mount point lookup.

Available on native `vjs` (`vaeljs`) and `vjs-lite` (`vaeljs-lite`) runtimes
on Linux hosts (`parseMountinfo()` works on all platforms). On non-Linux
hosts, `isAvailable()` returns `false` and `list` / `findMount` reject/throw
with `.code` `"VAEL_UNSUPPORTED_PLATFORM"`. Installs no globals.

<div class="vael-api-header-card">
  <div class="vael-api-header-row">
    <span class="vael-api-spec"><code>import ... from "vael:linux/mounts"</code></span>
    <div class="vael-api-pills"><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span> <span class="vael-pill vael-pill-v8">vjs (V8)</span> <span class="vael-pill vael-pill-lite">vjs-lite (QuickJS)</span></div>
  </div>
  <div class="vael-api-feature"><strong>Cargo feature:</strong> <code>vael-linux</code> (enabled by default in <code>vaeljs-core</code> and <code>vaeljs-lite-core</code>)</div>
  <div class="vael-api-note">Importable on all native OSes (<code>isAvailable()</code> returns <code>false</code> off Linux); not available on <code>wasm32</code>.</div>
</div>

## Example

```ts
import { findMount, isAvailable, list } from "vael:linux/mounts";

if (isAvailable()) {
  const all = await list();
  const root = await findMount("/");
  console.log(all.length, root?.fsType);
}
```

<div class="vael-api-toc">
<div class="vael-api-toc-title">API Symbols</div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Functions (6)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#isavailable"><div class="vael-api-toc-name"><code>isAvailable</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Return <code>true</code> when <code>/proc/self/mountinfo</code> is available on this Linux host.</div></a>
<a class="vael-api-toc-item" href="#list"><div class="vael-api-toc-name"><code>list</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Asynchronously read and parse <code>/proc/self/mountinfo</code>.</div></a>
<a class="vael-api-toc-item" href="#listsync"><div class="vael-api-toc-name"><code>listSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Synchronously read and parse <code>/proc/self/mountinfo</code>.</div></a>
<a class="vael-api-toc-item" href="#findmount"><div class="vael-api-toc-name"><code>findMount</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Asynchronously resolve the mount entry containing <code>path</code> (longest matching mount point prefix after canonicalizing <code>path</code>).</div></a>
<a class="vael-api-toc-item" href="#findmountsync"><div class="vael-api-toc-name"><code>findMountSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Synchronously resolve the mount entry containing <code>path</code>.</div></a>
<a class="vael-api-toc-item" href="#parsemountinfo"><div class="vael-api-toc-name"><code>parseMountinfo</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Pure bounded parser for <code>/proc/self/mountinfo</code> text (runs on all platforms).</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Interfaces (1)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#mountinfo"><div class="vael-api-toc-name"><code>MountInfo</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Parsed <code>/proc/self/mountinfo</code> entry with octal escapes (<code>\040</code>, <code>\011</code>, <code>\012</code>, <code>\134</code>) decoded.</div></a>
</div></div>
</div>

## Functions

### isAvailable

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> isAvailable(): <span class="vael-tok-kw">boolean</span>;</code></pre>

Return `true` when `/proc/self/mountinfo` is available on this Linux host.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code> — <code>true</code> on Linux hosts, <code>false</code> otherwise.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { isAvailable } from "vael:linux/mounts";

console.log(isAvailable());
```

### list

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> list(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#mountinfo">MountInfo</a>[]&gt;;</code></pre>

Asynchronously read and parse `/proc/self/mountinfo`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#mountinfo">MountInfo</a>[]&gt;</code> — Promise resolving to an array of <code>MountInfo</code> entries.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when any argument is supplied.</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code>, <code>&quot;VAEL_LINUX_NOT_FOUND&quot;</code>, <code>&quot;VAEL_LINUX_PERMISSION_DENIED&quot;</code>, <code>&quot;VAEL_LINUX_LIMIT_EXCEEDED&quot;</code> (exceeds <code>8 MiB</code> or <code>16_384</code> entries), <code>&quot;VAEL_LINUX_INVALID_FORMAT&quot;</code>, or <code>&quot;VAEL_LINUX_SYSTEM&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { isAvailable, list } from "vael:linux/mounts";

if (isAvailable()) {
  console.log((await list()).map((m) => m.mountPoint));
}
```

### listSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> listSync(): <span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#mountinfo">MountInfo</a>[];</code></pre>

Synchronously read and parse `/proc/self/mountinfo`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#mountinfo">MountInfo</a>[]</code> — Frozen array of <code>MountInfo</code> entries.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when any argument is supplied.</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code>, <code>&quot;VAEL_LINUX_NOT_FOUND&quot;</code>, <code>&quot;VAEL_LINUX_PERMISSION_DENIED&quot;</code>, <code>&quot;VAEL_LINUX_LIMIT_EXCEEDED&quot;</code> (exceeds <code>8 MiB</code> or <code>16_384</code> entries), <code>&quot;VAEL_LINUX_INVALID_FORMAT&quot;</code>, or <code>&quot;VAEL_LINUX_SYSTEM&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { isAvailable, listSync } from "vael:linux/mounts";

if (isAvailable()) {
  console.log(listSync().length);
}
```

### findMount

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> findMount(path: <span class="vael-tok-kw">string</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#mountinfo">MountInfo</a> | <span class="vael-tok-kw">null</span>&gt;;</code></pre>

Asynchronously resolve the mount entry containing `path` (longest matching
mount point prefix after canonicalizing `path`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Filesystem path to resolve.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#mountinfo">MountInfo</a> | <span class="vael-tok-kw">null</span>&gt;</code> — Promise resolving to the matching <code>MountInfo</code>, or <code>null</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>path</code> is not a string or contains NUL bytes.</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code>, <code>&quot;VAEL_LINUX_INVALID_INPUT&quot;</code> (empty path), <code>&quot;VAEL_LINUX_NOT_FOUND&quot;</code> (missing path or mountinfo), <code>&quot;VAEL_LINUX_PERMISSION_DENIED&quot;</code>, <code>&quot;VAEL_LINUX_LIMIT_EXCEEDED&quot;</code>, <code>&quot;VAEL_LINUX_INVALID_FORMAT&quot;</code>, or <code>&quot;VAEL_LINUX_SYSTEM&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { findMount, isAvailable } from "vael:linux/mounts";

if (isAvailable()) {
  console.log((await findMount("/"))?.fsType);
}
```

### findMountSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> findMountSync(path: <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#mountinfo">MountInfo</a> | <span class="vael-tok-kw">null</span>;</code></pre>

Synchronously resolve the mount entry containing `path`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Filesystem path to resolve.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#mountinfo">MountInfo</a> | <span class="vael-tok-kw">null</span></code> — Matching <code>MountInfo</code>, or <code>null</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>path</code> is not a string or contains NUL bytes.</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code>, <code>&quot;VAEL_LINUX_INVALID_INPUT&quot;</code> (empty path), <code>&quot;VAEL_LINUX_NOT_FOUND&quot;</code> (missing path or mountinfo), <code>&quot;VAEL_LINUX_PERMISSION_DENIED&quot;</code>, <code>&quot;VAEL_LINUX_LIMIT_EXCEEDED&quot;</code>, <code>&quot;VAEL_LINUX_INVALID_FORMAT&quot;</code>, or <code>&quot;VAEL_LINUX_SYSTEM&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { findMountSync, isAvailable } from "vael:linux/mounts";

if (isAvailable()) {
  console.log(findMountSync("/")?.mountPoint);
}
```

### parseMountinfo

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> parseMountinfo(text: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#mountinfo">MountInfo</a>[];</code></pre>

Pure bounded parser for `/proc/self/mountinfo` text (runs on all
platforms).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>text</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Raw <code>/proc/self/mountinfo</code> text.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#mountinfo">MountInfo</a>[]</code> — Frozen array of <code>MountInfo</code> records.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>text</code> is not a string.</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_LINUX_INVALID_FORMAT&quot;</code> (malformed line or empty mount point) or <code>&quot;VAEL_LINUX_LIMIT_EXCEEDED&quot;</code> (exceeds <code>8 MiB</code> or <code>16_384</code> entries).</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { parseMountinfo } from "vael:linux/mounts";

const mounts = parseMountinfo(
  "30 1 259:2 / / rw,relatime shared:1 - ext4 /dev/nvme0n1p2 rw\n",
);
console.log(mounts[0].fsType, mounts[0].mountPoint);
```

## Interfaces

### MountInfo

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> MountInfo {
  <span class="vael-tok-kw">readonly</span> mountId: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> parentId: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> major: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> minor: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> root: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> mountPoint: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> mountOptions: <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[];
  <span class="vael-tok-kw">readonly</span> optionalFields: <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[];
  <span class="vael-tok-kw">readonly</span> fsType: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> source: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> superOptions: <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[];
}</code></pre>

Parsed `/proc/self/mountinfo` entry with octal escapes (`\040`, `\011`,
`\012`, `\134`) decoded.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>mountId</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Unique mount identifier.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>parentId</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Parent mount identifier.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>major</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Device major number.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>minor</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Device minor number.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>root</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Root path within the mounted filesystem.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>mountPoint</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Mount point path relative to the caller's root.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>mountOptions</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[]</code></td><td>Per-mount options (for example <code>[&quot;rw&quot;, &quot;relatime&quot;]</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>optionalFields</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[]</code></td><td>Optional tagged fields preceding <code>-</code> (for example <code>[&quot;shared:1&quot;]</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>fsType</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Filesystem type (for example <code>&quot;ext4&quot;</code>, <code>&quot;tmpfs&quot;</code>, <code>&quot;btrfs&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>source</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Mount source (for example <code>&quot;/dev/nvme0n1p2&quot;</code>, <code>&quot;tmpfs&quot;</code>, or <code>&quot;&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>superOptions</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[]</code></td><td>Superblock mount options.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr></tbody></table></div>
