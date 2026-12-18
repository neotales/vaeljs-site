---
title: "node:path"
description: "Node-compatible filesystem path manipulation utilities."
---

Node-compatible filesystem path manipulation utilities.

Available in both `vjs` and `vjs-lite` runtimes. Enabled by default unless
`--no-node-compat` is passed. Uses the host platform dialect (`posix` on
Unix/macOS, `win32` on Windows) while also exposing `.posix` and `.win32`.

<div class="vael-api-header-card">
  <div class="vael-api-header-row">
    <span class="vael-api-spec"><code>import ... from "node:path"</code></span>
    <div class="vael-api-pills"><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span> <span class="vael-pill vael-pill-v8">vjs (V8)</span> <span class="vael-pill vael-pill-lite">vjs-lite (QuickJS)</span></div>
  </div>
  <div class="vael-api-feature"><strong>Cargo feature:</strong> <code>node-compat</code> (enabled by default; disable with <code>--no-node-compat</code>)</div>

</div>

## Example

```ts
import { basename, dirname, extname, join, resolve } from "node:path";

const full = join("src", "lib", "index.ts");
console.log(dirname(full), basename(full, extname(full)));
console.log(resolve("."));
```

<div class="vael-api-toc">
<div class="vael-api-toc-title">API Symbols</div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Functions (13)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#join"><div class="vael-api-toc-name"><code>join</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Join path segments and normalize the result.</div></a>
<a class="vael-api-toc-item" href="#resolve"><div class="vael-api-toc-name"><code>resolve</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Resolve a sequence of paths into an absolute path.</div></a>
<a class="vael-api-toc-item" href="#normalize"><div class="vael-api-toc-name"><code>normalize</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Normalize a path, resolving <code>.</code> and <code>..</code> segments.</div></a>
<a class="vael-api-toc-item" href="#relative"><div class="vael-api-toc-name"><code>relative</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Solve the relative path from <code>from</code> to <code>to</code>.</div></a>
<a class="vael-api-toc-item" href="#dirname"><div class="vael-api-toc-name"><code>dirname</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Return the directory name of <code>path</code>.</div></a>
<a class="vael-api-toc-item" href="#basename"><div class="vael-api-toc-name"><code>basename</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Return the last portion of <code>path</code>, optionally stripping <code>suffix</code>.</div></a>
<a class="vael-api-toc-item" href="#extname"><div class="vael-api-toc-name"><code>extname</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Return the extension of <code>path</code>.</div></a>
<a class="vael-api-toc-item" href="#parse"><div class="vael-api-toc-name"><code>parse</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Parse <code>path</code> into <code>{ root, dir, base, ext, name }</code>.</div></a>
<a class="vael-api-toc-item" href="#format"><div class="vael-api-toc-name"><code>format</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Format a <code>FormatInputPathObject</code> into a path string.</div></a>
<a class="vael-api-toc-item" href="#isabsolute"><div class="vael-api-toc-name"><code>isAbsolute</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Return <code>true</code> if <code>path</code> is an absolute path.</div></a>
<a class="vael-api-toc-item" href="#matchesglob"><div class="vael-api-toc-name"><code>matchesGlob</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Return <code>true</code> if <code>path</code> matches the glob <code>pattern</code>.</div></a>
<a class="vael-api-toc-item" href="#tonamespacedpath"><div class="vael-api-toc-name"><code>toNamespacedPath</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Return an equivalent namespace-prefixed path on Windows, or <code>path</code> unchanged on POSIX.</div></a>
<a class="vael-api-toc-item" href="#_makelong"><div class="vael-api-toc-name"><code>_makeLong</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">Deprecated alias of <code>toNamespacedPath</code> retained for Node compatibility.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Interfaces (3)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#parsedpath"><div class="vael-api-toc-name"><code>ParsedPath</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Parsed components returned by <code>parse(path)</code>.</div></a>
<a class="vael-api-toc-item" href="#formatinputpathobject"><div class="vael-api-toc-name"><code>FormatInputPathObject</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Input object accepted by <code>format(pathObject)</code>.</div></a>
<a class="vael-api-toc-item" href="#platformpath"><div class="vael-api-toc-name"><code>PlatformPath</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Platform-specific path manipulation interface (<code>node:path</code>, <code>posix</code>, <code>win32</code>).</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Constants (4)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#sep"><div class="vael-api-toc-name"><code>sep</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Platform-specific path segment separator (<code>&quot;/&quot;</code> on POSIX, <code>&quot;\\&quot;</code> on Windows).</div></a>
<a class="vael-api-toc-item" href="#delimiter"><div class="vael-api-toc-name"><code>delimiter</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Platform-specific path list delimiter (<code>&quot;:&quot;</code> on POSIX, <code>&quot;;&quot;</code> on Windows).</div></a>
<a class="vael-api-toc-item" href="#posix"><div class="vael-api-toc-name"><code>posix</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">POSIX path utilities.</div></a>
<a class="vael-api-toc-item" href="#win32"><div class="vael-api-toc-name"><code>win32</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Windows path utilities.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Default Export (1)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#default-export-1"><div class="vael-api-toc-name"><code>default export</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Default export object providing the host <code>PlatformPath</code> API.</div></a>
</div></div>
</div>

## Functions

### join

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> join(...paths: <span class="vael-tok-kw">string</span>[]): <span class="vael-tok-kw">string</span>;</code></pre>

Join path segments and normalize the result.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>...paths</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span>[]</code></td><td>Path segments to join.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Normalized joined path string.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when any segment is not a string.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { join } from "node:path";

console.log(join("/var", "log", "..", "tmp", "app.log"));
```

### resolve

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> resolve(...paths: <span class="vael-tok-kw">string</span>[]): <span class="vael-tok-kw">string</span>;</code></pre>

Resolve a sequence of paths into an absolute path.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>...paths</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span>[]</code></td><td>Sequence of path segments processed from right to left.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Resolved absolute path string.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when any segment is not a string.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { resolve } from "node:path";

console.log(resolve("src", "index.ts"));
```

### normalize

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> normalize(path: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span>;</code></pre>

Normalize a path, resolving `.` and `..` segments.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Path string to normalize.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Normalized path string.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>path</code> is not a string.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { normalize } from "node:path";

console.log(normalize("/var/log//app/../tmp"));
```

### relative

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> relative(from: <span class="vael-tok-kw">string</span>, to: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span>;</code></pre>

Solve the relative path from `from` to `to`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>from</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Origin path.</td></tr><tr><td><code>to</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Destination path.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Relative path string from <code>from</code> to <code>to</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>from</code> or <code>to</code> is not a string.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { relative } from "node:path";

console.log(relative("/srv/app/src", "/srv/app/dist/index.js"));
```

### dirname

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> dirname(path: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span>;</code></pre>

Return the directory name of `path`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Path string to inspect.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Parent directory portion of <code>path</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>path</code> is not a string.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { dirname } from "node:path";

console.log(dirname("/etc/vael/config.json"));
```

### basename

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> basename(path: <span class="vael-tok-kw">string</span>, suffix?: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span>;</code></pre>

Return the last portion of `path`, optionally stripping `suffix`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Path string to inspect.</td></tr><tr><td><code>suffix</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Optional trailing suffix to strip when matched.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Final path component.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>path</code> or <code>suffix</code> (when provided) is not a string.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { basename } from "node:path";

console.log(basename("/var/log/server.log", ".log"));
```

### extname

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> extname(path: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span>;</code></pre>

Return the extension of `path`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Path string to inspect.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Extension including leading dot, or <code>&quot;&quot;</code> if none.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>path</code> is not a string.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { extname } from "node:path";

console.log(extname("index.d.ts")); // ".ts"
```

### parse

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> parse(path: <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#parsedpath">ParsedPath</a>;</code></pre>

Parse `path` into `{ root, dir, base, ext, name }`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Path string to parse.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#parsedpath">ParsedPath</a></code> — Parsed path components.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>path</code> is not a string.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { parse } from "node:path";

console.log(parse("/home/user/report.pdf"));
```

### format

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> format(pathObject: <a class="vael-type-link" href="#formatinputpathobject">FormatInputPathObject</a>): <span class="vael-tok-kw">string</span>;</code></pre>

Format a `FormatInputPathObject` into a path string.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>pathObject</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#formatinputpathobject">FormatInputPathObject</a></code></td><td>Object specifying path components.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Formatted path string.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>pathObject</code> is not an object or any component is not a string.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { format } from "node:path";

console.log(format({ dir: "/tmp", name: "data", ext: ".json" }));
```

### isAbsolute

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> isAbsolute(path: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">boolean</span>;</code></pre>

Return `true` if `path` is an absolute path.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Path string to test.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code> — <code>true</code> if <code>path</code> is absolute, otherwise <code>false</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>path</code> is not a string.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { isAbsolute } from "node:path";

console.log(isAbsolute("/usr/bin"), isAbsolute("relative/path"));
```

### matchesGlob

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> matchesGlob(path: <span class="vael-tok-kw">string</span>, pattern: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">boolean</span>;</code></pre>

Return `true` if `path` matches the glob `pattern`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Path string to test.</td></tr><tr><td><code>pattern</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Glob pattern string.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code> — <code>true</code> if <code>path</code> matches <code>pattern</code>, otherwise <code>false</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>path</code> or <code>pattern</code> is not a string.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { matchesGlob } from "node:path";

console.log(matchesGlob("src/utils/hash.ts", "src/utils/*.ts"));
```

### toNamespacedPath

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> toNamespacedPath(path: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span>;</code></pre>

Return an equivalent namespace-prefixed path on Windows, or `path` unchanged on POSIX.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Path string to convert.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Namespace-prefixed path on Windows, or <code>path</code> on POSIX.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>path</code> is not a string.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { toNamespacedPath } from "node:path";

console.log(toNamespacedPath("/var/tmp/file.txt"));
```

### _makeLong

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> _makeLong(path: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span>;</code></pre>

Deprecated alias of `toNamespacedPath` retained for Node compatibility.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Path string to convert.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Namespace-prefixed path on Windows, or <code>path</code> on POSIX.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { _makeLong } from "node:path";

console.log(_makeLong("/var/tmp/file.txt"));
```

## Interfaces

### ParsedPath

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> ParsedPath {
  root: <span class="vael-tok-kw">string</span>;
  dir: <span class="vael-tok-kw">string</span>;
  base: <span class="vael-tok-kw">string</span>;
  ext: <span class="vael-tok-kw">string</span>;
  name: <span class="vael-tok-kw">string</span>;
}</code></pre>

Parsed components returned by `parse(path)`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>root</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Root of the path such as <code>&quot;/&quot;</code> or <code>&quot;C:\\&quot;</code> (or <code>&quot;&quot;</code> for relative paths).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>dir</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Directory portion of the path (a separator run immediately before the final component is preserved).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>base</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Final path component including file extension (for example <code>&quot;file.txt&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>ext</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>File extension including leading dot (for example <code>&quot;.txt&quot;</code>), or <code>&quot;&quot;</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>name</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Final path component without its extension (for example <code>&quot;file&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr></tbody></table></div>

### FormatInputPathObject

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> FormatInputPathObject {
  root?: <span class="vael-tok-kw">string</span>;
  dir?: <span class="vael-tok-kw">string</span>;
  base?: <span class="vael-tok-kw">string</span>;
  ext?: <span class="vael-tok-kw">string</span>;
  name?: <span class="vael-tok-kw">string</span>;
}</code></pre>

Input object accepted by `format(pathObject)`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>root</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Root prefix used when <code>dir</code> is omitted.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>dir</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Directory portion (takes precedence over <code>root</code> when provided).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>base</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Complete filename (takes precedence over <code>name</code> and <code>ext</code> when provided).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>ext</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>File extension used when <code>base</code> is omitted.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>name</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Base filename without extension used when <code>base</code> is omitted.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr></tbody></table></div>

### PlatformPath

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> PlatformPath {
  <span class="vael-tok-kw">readonly</span> sep: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> delimiter: <span class="vael-tok-kw">string</span>;
  join(...paths: <span class="vael-tok-kw">string</span>[]): <span class="vael-tok-kw">string</span>;
  resolve(...paths: <span class="vael-tok-kw">string</span>[]): <span class="vael-tok-kw">string</span>;
  normalize(path: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span>;
  relative(from: <span class="vael-tok-kw">string</span>, to: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span>;
  dirname(path: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span>;
  basename(path: <span class="vael-tok-kw">string</span>, suffix?: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span>;
  extname(path: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span>;
  parse(path: <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#parsedpath">ParsedPath</a>;
  format(pathObject: <a class="vael-type-link" href="#formatinputpathobject">FormatInputPathObject</a>): <span class="vael-tok-kw">string</span>;
  isAbsolute(path: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">boolean</span>;
  matchesGlob(path: <span class="vael-tok-kw">string</span>, pattern: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">boolean</span>;
  toNamespacedPath(path: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span>;
  _makeLong(path: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> posix: <a class="vael-type-link" href="#platformpath">PlatformPath</a>;
  <span class="vael-tok-kw">readonly</span> win32: <a class="vael-type-link" href="#platformpath">PlatformPath</a>;
}</code></pre>

Platform-specific path manipulation interface (`node:path`, `posix`, `win32`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>sep</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Platform-specific path segment separator (<code>&quot;/&quot;</code> on POSIX, <code>&quot;\\&quot;</code> on Windows).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>delimiter</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Platform-specific <code>PATH</code> environment variable delimiter (<code>&quot;:&quot;</code> on POSIX, <code>&quot;;&quot;</code> on Windows).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>posix</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#platformpath">PlatformPath</a></code></td><td>POSIX-specific implementation of <code>PlatformPath</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>win32</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#platformpath">PlatformPath</a></code></td><td>Windows-specific implementation of <code>PlatformPath</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### PlatformPath.join

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>join(...paths: <span class="vael-tok-kw">string</span>[]): <span class="vael-tok-kw">string</span>;</code></pre>

Join all given path segments together and normalize the resulting path.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>...paths</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span>[]</code></td><td>Path segments to join.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Normalized joined path string (<code>&quot;.&quot;</code> when empty).</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when any segment is not a string.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import path, { type PlatformPath } from "node:path";

const p: PlatformPath = path;
console.log(p.join("src", "lib", "main.ts"));
```

#### PlatformPath.resolve

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>resolve(...paths: <span class="vael-tok-kw">string</span>[]): <span class="vael-tok-kw">string</span>;</code></pre>

Resolve a sequence of paths or path segments into an absolute path.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>...paths</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span>[]</code></td><td>Sequence of path segments processed from right to left.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Resolved absolute path string.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when any segment is not a string.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import path, { type PlatformPath } from "node:path";

const p: PlatformPath = path;
console.log(p.resolve("dist", "index.js"));
```

#### PlatformPath.normalize

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>normalize(path: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span>;</code></pre>

Normalize `path`, resolving `"."` and `".."` segments.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Path string to normalize.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Normalized path string.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>path</code> is not a string.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import path, { type PlatformPath } from "node:path";

const p: PlatformPath = path;
console.log(p.normalize("/foo/bar//baz/../qux"));
```

#### PlatformPath.relative

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>relative(from: <span class="vael-tok-kw">string</span>, to: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span>;</code></pre>

Return the relative path from `from` to `to` based on the current working directory.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>from</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Origin path.</td></tr><tr><td><code>to</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Destination path.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Relative path string from <code>from</code> to <code>to</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>from</code> or <code>to</code> is not a string.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import path, { type PlatformPath } from "node:path";

const p: PlatformPath = path;
console.log(p.relative("/data/orandea/test", "/data/orandea/impl"));
```

#### PlatformPath.dirname

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>dirname(path: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span>;</code></pre>

Return the directory name of `path`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Path string to inspect.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Parent directory portion of <code>path</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>path</code> is not a string.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import path, { type PlatformPath } from "node:path";

const p: PlatformPath = path;
console.log(p.dirname("/foo/bar/baz.txt"));
```

#### PlatformPath.basename

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>basename(path: <span class="vael-tok-kw">string</span>, suffix?: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span>;</code></pre>

Return the last portion of `path`, optionally stripping a trailing `suffix`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Path string to inspect.</td></tr><tr><td><code>suffix</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Optional trailing extension or suffix to remove.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Final path component.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>path</code> or <code>suffix</code> (when provided) is not a string.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import path, { type PlatformPath } from "node:path";

const p: PlatformPath = path;
console.log(p.basename("/foo/bar/baz.ts", ".ts"));
```

#### PlatformPath.extname

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>extname(path: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span>;</code></pre>

Return the extension of `path`, from the last `"."` in the basename to end of string.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Path string to inspect.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Extension string including leading dot, or <code>&quot;&quot;</code> if none.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>path</code> is not a string.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import path, { type PlatformPath } from "node:path";

const p: PlatformPath = path;
console.log(p.extname("archive.tar.gz"));
```

#### PlatformPath.parse

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>parse(path: <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#parsedpath">ParsedPath</a>;</code></pre>

Parse `path` into `{ root, dir, base, ext, name }`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Path string to parse.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#parsedpath">ParsedPath</a></code> — Object describing the constituent components of <code>path</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>path</code> is not a string.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import path, { type PlatformPath } from "node:path";

const p: PlatformPath = path;
console.log(p.parse("/home/user/index.ts").name);
```

#### PlatformPath.format

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>format(pathObject: <a class="vael-type-link" href="#formatinputpathobject">FormatInputPathObject</a>): <span class="vael-tok-kw">string</span>;</code></pre>

Format a `FormatInputPathObject` into a path string.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>pathObject</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#formatinputpathobject">FormatInputPathObject</a></code></td><td>Object specifying path components (<code>dir</code>/<code>root</code>, <code>base</code>/<code>name</code>/<code>ext</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Formatted path string.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>pathObject</code> is not an object or any present component is not a string.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import path, { type PlatformPath } from "node:path";

const p: PlatformPath = path;
console.log(p.format({ dir: "/home/user", name: "app", ext: ".ts" }));
```

#### PlatformPath.isAbsolute

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>isAbsolute(path: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">boolean</span>;</code></pre>

Return `true` if `path` is an absolute path.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Path string to test.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code> — <code>true</code> if <code>path</code> is absolute, otherwise <code>false</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>path</code> is not a string.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import path, { type PlatformPath } from "node:path";

const p: PlatformPath = path;
console.log(p.isAbsolute("/etc/hosts"));
```

#### PlatformPath.matchesGlob

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>matchesGlob(path: <span class="vael-tok-kw">string</span>, pattern: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">boolean</span>;</code></pre>

Return `true` if `path` matches the glob `pattern`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Path string to test.</td></tr><tr><td><code>pattern</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Glob pattern string.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code> — <code>true</code> if <code>path</code> matches <code>pattern</code>, otherwise <code>false</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>path</code> or <code>pattern</code> is not a string.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import path, { type PlatformPath } from "node:path";

const p: PlatformPath = path;
console.log(p.matchesGlob("src/app.ts", "src/*.ts"));
```

#### PlatformPath.toNamespacedPath

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>toNamespacedPath(path: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span>;</code></pre>

Return an equivalent namespace-prefixed path on Windows, or `path` unchanged on POSIX.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Path string to convert.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Namespace-prefixed path on Windows, or <code>path</code> on POSIX.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>path</code> is not a string.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import path, { type PlatformPath } from "node:path";

const p: PlatformPath = path;
console.log(p.toNamespacedPath("/tmp/file.txt"));
```

#### PlatformPath._makeLong

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>_makeLong(path: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span>;</code></pre>

Deprecated alias of `toNamespacedPath` retained for Node compatibility.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Path string to convert.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Namespace-prefixed path on Windows, or <code>path</code> on POSIX.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import path from "node:path";

console.log(path._makeLong("/tmp/file.txt"));
```

## Constants

### sep

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> sep: <span class="vael-tok-kw">string</span>;</code></pre>

Platform-specific path segment separator (`"/"` on POSIX, `"\\"` on Windows).

### delimiter

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> delimiter: <span class="vael-tok-kw">string</span>;</code></pre>

Platform-specific path list delimiter (`":"` on POSIX, `";"` on Windows).

### posix

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> posix: <a class="vael-type-link" href="#platformpath">PlatformPath</a>;</code></pre>

POSIX path utilities.

### win32

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> win32: <a class="vael-type-link" href="#platformpath">PlatformPath</a>;</code></pre>

Windows path utilities.

## Default Export

### default export

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">default</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">const</span> _default: <a class="vael-type-link" href="#platformpath">PlatformPath</a>;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">default</span> _default;</code></pre>

Default export object providing the host `PlatformPath` API.
