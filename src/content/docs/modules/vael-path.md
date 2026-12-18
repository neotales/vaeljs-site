---
title: "vael:path"
description: "Lexical POSIX and Windows path manipulation utilities."
---

Lexical POSIX and Windows path manipulation utilities.

Available in both `vjs` (`vaeljs`) and `vjs-lite` (`vaeljs-lite`) runtimes.
Provides host-dialect top-level helpers as well as explicit `posix` and
`win32` dialects without touching the filesystem (except `resolve`,
`relative`, and Windows `toNamespacedPath` when reading the working directory).

<div class="vael-api-header-card">
  <div class="vael-api-header-row">
    <span class="vael-api-spec"><code>import ... from "vael:path"</code></span>
    <div class="vael-api-pills"><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span> <span class="vael-pill vael-pill-v8">vjs (V8)</span> <span class="vael-pill vael-pill-lite">vjs-lite (QuickJS)</span></div>
  </div>
  <div class="vael-api-feature"><strong>Cargo feature:</strong> Always enabled in <code>vaeljs-core</code>; <code>vael-path</code> (default) in <code>vaeljs-lite-core</code></div>

</div>

## Example

```ts
import { basename, dirname, extname, join, posix } from "vael:path";

const full = join("src", "app", "main.ts");
console.log(dirname(full), basename(full), extname(full));
console.log(posix.join("/etc", "nginx", "..", "hosts")); // "/etc/hosts"
```

<div class="vael-api-toc">
<div class="vael-api-toc-title">API Symbols</div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Functions (12)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#join"><div class="vael-api-toc-name"><code>join</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Join and normalize path segments using the build host's path dialect.</div></a>
<a class="vael-api-toc-item" href="#normalize"><div class="vael-api-toc-name"><code>normalize</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Normalize <code>.</code> and <code>..</code> segments and separators using the host dialect.</div></a>
<a class="vael-api-toc-item" href="#basename"><div class="vael-api-toc-name"><code>basename</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Return the final path component, optionally stripping <code>suffix</code>.</div></a>
<a class="vael-api-toc-item" href="#dirname"><div class="vael-api-toc-name"><code>dirname</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Return the directory portion of <code>path</code>.</div></a>
<a class="vael-api-toc-item" href="#extname"><div class="vael-api-toc-name"><code>extname</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Return the extension (including leading <code>&quot;.&quot;</code>) of the last component, or <code>&quot;&quot;</code>.</div></a>
<a class="vael-api-toc-item" href="#isabsolute"><div class="vael-api-toc-name"><code>isAbsolute</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Return <code>true</code> if <code>path</code> is absolute in the host dialect.</div></a>
<a class="vael-api-toc-item" href="#parse"><div class="vael-api-toc-name"><code>parse</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Split <code>path</code> into <code>{ root, dir, base, ext, name }</code>.</div></a>
<a class="vael-api-toc-item" href="#format"><div class="vael-api-toc-name"><code>format</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Format a <code>{ root, dir, base, ext, name }</code> object into a path string.</div></a>
<a class="vael-api-toc-item" href="#common"><div class="vael-api-toc-name"><code>common</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Return the shared lexical prefix at component boundaries across <code>paths</code> without normalizing or resolving <code>..</code>. This is not a containment...</div></a>
<a class="vael-api-toc-item" href="#resolve"><div class="vael-api-toc-name"><code>resolve</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Resolve a sequence of paths into an absolute path using the host dialect.</div></a>
<a class="vael-api-toc-item" href="#relative"><div class="vael-api-toc-name"><code>relative</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Compute the relative path from <code>from</code> to <code>to</code> in the host dialect.</div></a>
<a class="vael-api-toc-item" href="#tonamespacedpath"><div class="vael-api-toc-name"><code>toNamespacedPath</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Convert <code>path</code> to a Windows <code>\\?\</code> namespaced path on Windows, or return <code>path</code> unchanged on POSIX.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Interfaces (3)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#parsedpath"><div class="vael-api-toc-name"><code>ParsedPath</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Parsed components returned by <code>parse(path)</code>.</div></a>
<a class="vael-api-toc-item" href="#formatinputpathobject"><div class="vael-api-toc-name"><code>FormatInputPathObject</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Input object accepted by <code>format(pathObject)</code>.</div></a>
<a class="vael-api-toc-item" href="#pathdialect"><div class="vael-api-toc-name"><code>PathDialect</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Lexical path operations for a fixed syntax dialect (<code>posix</code> or <code>win32</code>).</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Type Aliases (1)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#patherrorcode"><div class="vael-api-toc-name"><code>PathErrorCode</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Error codes thrown by <code>vael:path</code> on <code>PathError.code</code> when resolving against the working directory or invalid Windows roots. On Windows...</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Constants (7)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#posix"><div class="vael-api-toc-name"><code>posix</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Frozen POSIX lexical path dialect.</div></a>
<a class="vael-api-toc-item" href="#win32"><div class="vael-api-toc-name"><code>win32</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Frozen Windows lexical path dialect.</div></a>
<a class="vael-api-toc-item" href="#separator"><div class="vael-api-toc-name"><code>SEPARATOR</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Host path component separator (<code>&quot;/&quot;</code> on POSIX, <code>&quot;\\&quot;</code> on Windows).</div></a>
<a class="vael-api-toc-item" href="#delimiter"><div class="vael-api-toc-name"><code>DELIMITER</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Host path list delimiter (<code>&quot;:&quot;</code> on POSIX, <code>&quot;;&quot;</code> on Windows).</div></a>
<a class="vael-api-toc-item" href="#separator_pattern"><div class="vael-api-toc-name"><code>SEPARATOR_PATTERN</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Host path separator pattern (<code>/\/+/</code> on POSIX, <code>/[\\/]+/</code> on Windows). Each property access returns a fresh genuine <code>RegExp</code>, so every...</div></a>
<a class="vael-api-toc-item" href="#sep"><div class="vael-api-toc-name"><code>sep</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Alias of <code>SEPARATOR</code> using the <code>node:path</code> spelling.</div></a>
<a class="vael-api-toc-item" href="#delimiter-1"><div class="vael-api-toc-name"><code>delimiter</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Alias of <code>DELIMITER</code> using the <code>node:path</code> spelling.</div></a>
</div></div>
</div>

## Functions

### join

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> join(...paths: <span class="vael-tok-kw">string</span>[]): <span class="vael-tok-kw">string</span>;</code></pre>

Join and normalize path segments using the build host's path dialect.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>...paths</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span>[]</code></td><td>Path segments to join.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Normalized joined path string.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when any segment is not a string or contains NUL.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { join } from "vael:path";

console.log(join("var", "log", "..", "lib", "app.db"));
```

### normalize

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> normalize(path: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span>;</code></pre>

Normalize `.` and `..` segments and separators using the host dialect.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Path string to normalize.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Normalized path string.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>path</code> is not a string or contains NUL.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { normalize } from "vael:path";

console.log(normalize("src/utils/../main.ts"));
```

### basename

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> basename(path: <span class="vael-tok-kw">string</span>, suffix?: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span>;</code></pre>

Return the final path component, optionally stripping `suffix`.

On Windows a complete UNC root-only path returns `""`, matching `parse`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Path string.</td></tr><tr><td><code>suffix</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Optional trailing suffix to strip when matched.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Final path component.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on non-string arguments or NUL bytes.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { basename } from "vael:path";

console.log(basename("/srv/app/config.json", ".json")); // "config"
```

### dirname

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> dirname(path: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span>;</code></pre>

Return the directory portion of `path`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Path string.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Directory portion of <code>path</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on non-string <code>path</code> or NUL bytes.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { dirname } from "vael:path";

console.log(dirname("/srv/app/config.json")); // "/srv/app"
```

### extname

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> extname(path: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span>;</code></pre>

Return the extension (including leading `"."`) of the last component, or `""`.

On a Windows complete UNC root-only path returns `""`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Path string.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Extension string or <code>&quot;&quot;</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on non-string <code>path</code> or NUL bytes.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { extname } from "vael:path";

console.log(extname("README.md")); // ".md"
```

### isAbsolute

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> isAbsolute(path: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">boolean</span>;</code></pre>

Return `true` if `path` is absolute in the host dialect.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Path string to test.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code> — <code>true</code> if <code>path</code> is absolute.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on non-string <code>path</code> or NUL bytes.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { isAbsolute } from "vael:path";

console.log(isAbsolute("/etc/hosts"), isAbsolute("relative/file.txt"));
```

### parse

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> parse(path: <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#parsedpath">ParsedPath</a>;</code></pre>

Split `path` into `{ root, dir, base, ext, name }`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Path string to parse.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#parsedpath">ParsedPath</a></code> — <code>ParsedPath</code> component record.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on non-string <code>path</code> or NUL bytes.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { parse } from "vael:path";

console.log(parse("/home/user/notes.md"));
```

### format

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> format(pathObject: <a class="vael-type-link" href="#formatinputpathobject">FormatInputPathObject</a>): <span class="vael-tok-kw">string</span>;</code></pre>

Format a `{ root, dir, base, ext, name }` object into a path string.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>pathObject</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#formatinputpathobject">FormatInputPathObject</a></code></td><td>Partial path component object.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Formatted path string.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on invalid <code>pathObject</code> or NUL bytes.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { format } from "vael:path";

console.log(format({ dir: "/etc/nginx", base: "nginx.conf" }));
```

### common

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> common(paths: <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[]): <span class="vael-tok-kw">string</span>;</code></pre>

Return the shared lexical prefix at component boundaries across `paths`
without normalizing or resolving `..`. This is not a containment check;
resolve or normalize targets first. A trailing separator is included only
when the comparison diverges inside a directory prefix; the `win32` dialect
splits on `\` only. At most `1 << 20` path entries are accepted.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>paths</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[]</code></td><td>Array of path strings to compare.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Shared component-boundary prefix string.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on invalid array or path strings.</li><li><code>RangeError</code> — when <code>paths.length</code> exceeds <code>1048576</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { common } from "vael:path";

console.log(common(["/srv/app/a.ts", "/srv/app/b.ts"])); // "/srv/app/"
```

### resolve

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> resolve(...paths: <span class="vael-tok-kw">string</span>[]): <span class="vael-tok-kw">string</span>;</code></pre>

Resolve a sequence of paths into an absolute path using the host dialect.

Reads the working directory at most once if inputs lack an absolute base.
On Windows a drive-relative input on a different drive throws
`PATH_WINDOWS_ROOT`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>...paths</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span>[]</code></td><td>Path segments resolved right-to-left.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Absolute resolved path string.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on non-string segments or NUL bytes.</li><li><code>Error</code> — with <code>code: PathErrorCode</code> if the working directory is unavailable.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { resolve } from "vael:path";

console.log(resolve("examples", "webapp", "main.ts"));
```

### relative

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> relative(from: <span class="vael-tok-kw">string</span>, to: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span>;</code></pre>

Compute the relative path from `from` to `to` in the host dialect.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>from</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Origin path.</td></tr><tr><td><code>to</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Destination path.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Relative path string from <code>from</code> to <code>to</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on non-string arguments or NUL bytes.</li><li><code>Error</code> — with <code>code: PathErrorCode</code> if the working directory is unavailable.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { relative } from "vael:path";

console.log(relative("/srv/app/src", "/srv/app/README.md"));
```

### toNamespacedPath

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> toNamespacedPath(path: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span>;</code></pre>

Convert `path` to a Windows `\\?\` namespaced path on Windows, or return `path` unchanged on POSIX.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Path string to convert.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Namespaced path on Windows, or <code>path</code> unchanged on POSIX.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on non-string <code>path</code> or NUL bytes.</li><li><code>Error</code> — with <code>code: PathErrorCode</code> if working directory resolution fails.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { toNamespacedPath } from "vael:path";

console.log(toNamespacedPath("README.md"));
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

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>root</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Root prefix (<code>&quot;/&quot;</code>, <code>&quot;C:\\&quot;</code>, <code>&quot;\\\\server\\share\\&quot;</code>, or <code>&quot;&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>dir</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Directory portion without trailing separator (except root).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>base</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Final path component including extension.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>ext</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Extension including leading <code>&quot;.&quot;</code>, or <code>&quot;&quot;</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>name</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>File name without extension.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr></tbody></table></div>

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

`dir` takes precedence over `root`; `base` takes precedence over `name` + `ext`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>root</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Root prefix used when <code>dir</code> is omitted.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>dir</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Directory path (takes precedence over <code>root</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>base</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>File base name including extension (takes precedence over <code>name</code> + <code>ext</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>ext</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>File extension including leading <code>&quot;.&quot;</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>name</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>File name without extension.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr></tbody></table></div>

### PathDialect

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> PathDialect {
  <span class="vael-tok-kw">readonly</span> sep: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> delimiter: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> SEPARATOR: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> DELIMITER: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> SEPARATOR_PATTERN: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp" target="_blank" rel="noopener">RegExp</a>;
  join(...paths: <span class="vael-tok-kw">string</span>[]): <span class="vael-tok-kw">string</span>;
  normalize(path: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span>;
  basename(path: <span class="vael-tok-kw">string</span>, suffix?: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span>;
  dirname(path: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span>;
  extname(path: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span>;
  isAbsolute(path: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">boolean</span>;
  parse(path: <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#parsedpath">ParsedPath</a>;
  format(pathObject: <a class="vael-type-link" href="#formatinputpathobject">FormatInputPathObject</a>): <span class="vael-tok-kw">string</span>;
  common(paths: <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[]): <span class="vael-tok-kw">string</span>;
  resolve(...paths: <span class="vael-tok-kw">string</span>[]): <span class="vael-tok-kw">string</span>;
  relative(from: <span class="vael-tok-kw">string</span>, to: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span>;
  toNamespacedPath(path: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span>;
}</code></pre>

Lexical path operations for a fixed syntax dialect (`posix` or `win32`).

All arguments must be strings without NUL (`\0`) characters; performs no
filesystem I/O (only `resolve`, `relative`, and Windows `toNamespacedPath`
read the working directory when inputs lack an absolute base).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>sep</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Path component separator (<code>&quot;/&quot;</code> for <code>posix</code>, <code>&quot;\\&quot;</code> for <code>win32</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>delimiter</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Path list delimiter (<code>&quot;:&quot;</code> for <code>posix</code>, <code>&quot;;&quot;</code> for <code>win32</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>SEPARATOR</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Alias of <code>sep</code> using the <code>@std/path</code> spelling.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>DELIMITER</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Alias of <code>delimiter</code> using the <code>@std/path</code> spelling.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>SEPARATOR_PATTERN</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp" target="_blank" rel="noopener">RegExp</a></code></td><td>Dialect separator pattern (<code>/\/+/</code> or <code>/[\\/]+/</code>). Each access returns a fresh genuine <code>RegExp</code>, so mutating or recompiling an instance cannot affect later reads.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### PathDialect.join

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>join(...paths: <span class="vael-tok-kw">string</span>[]): <span class="vael-tok-kw">string</span>;</code></pre>

Join and normalize path segments using this dialect.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>...paths</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span>[]</code></td><td>Path segments to join.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Normalized joined path string.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when any segment is not a string or contains NUL.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { posix, win32 } from "vael:path";

console.log(posix.join("/etc", "nginx", "conf.d")); // "/etc/nginx/conf.d"
console.log(win32.join("C:\\app", "bin", "vjs.exe")); // "C:\\app\\bin\\vjs.exe"
```

#### PathDialect.normalize

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>normalize(path: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span>;</code></pre>

Normalize `.` and `..` segments and separators using this dialect.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Path string to normalize.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Normalized path string.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>path</code> is not a string or contains NUL.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { posix } from "vael:path";

console.log(posix.normalize("/var/log/../lib//app/")); // "/var/lib/app/"
```

#### PathDialect.basename

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>basename(path: <span class="vael-tok-kw">string</span>, suffix?: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span>;</code></pre>

Return the final path component, optionally stripping `suffix`.

For a Windows complete UNC root-only path (`\\server\share` or
`\\server\share.txt`), returns `""` (the share is the root, not a file
component), matching `parse`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Path string.</td></tr><tr><td><code>suffix</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Optional trailing suffix to strip when matched.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Final path component.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on non-string arguments or NUL bytes.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { posix } from "vael:path";

console.log(posix.basename("/srv/app/server.ts", ".ts")); // "server"
```

#### PathDialect.dirname

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>dirname(path: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span>;</code></pre>

Return the directory portion of `path`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Path string.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Directory portion of <code>path</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on non-string <code>path</code> or NUL bytes.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { posix } from "vael:path";

console.log(posix.dirname("/srv/app/server.ts")); // "/srv/app"
```

#### PathDialect.extname

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>extname(path: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span>;</code></pre>

Return the extension (including leading `"."`) of the last component, or `""`.

For a Windows complete UNC root-only path returns `""` even when the
share name contains a dot.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Path string.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Extension string or <code>&quot;&quot;</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on non-string <code>path</code> or NUL bytes.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { posix } from "vael:path";

console.log(posix.extname("archive.tar.gz")); // ".gz"
```

#### PathDialect.isAbsolute

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>isAbsolute(path: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">boolean</span>;</code></pre>

Return `true` if `path` is absolute in this dialect.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Path string to test.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code> — <code>true</code> when <code>path</code> is absolute in this dialect.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on non-string <code>path</code> or NUL bytes.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { posix, win32 } from "vael:path";

console.log(posix.isAbsolute("/etc/hosts")); // true
console.log(win32.isAbsolute("C:\\Windows")); // true
```

#### PathDialect.parse

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>parse(path: <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#parsedpath">ParsedPath</a>;</code></pre>

Split `path` into `{ root, dir, base, ext, name }`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Path string to split.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#parsedpath">ParsedPath</a></code> — <code>ParsedPath</code> component record.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on non-string <code>path</code> or NUL bytes.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { posix } from "vael:path";

console.log(posix.parse("/home/user/notes.md"));
```

#### PathDialect.format

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>format(pathObject: <a class="vael-type-link" href="#formatinputpathobject">FormatInputPathObject</a>): <span class="vael-tok-kw">string</span>;</code></pre>

Format a `{ root, dir, base, ext, name }` object into a path string.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>pathObject</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#formatinputpathobject">FormatInputPathObject</a></code></td><td>Partial path component object.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Formatted path string.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on invalid <code>pathObject</code> or NUL bytes.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { posix } from "vael:path";

console.log(posix.format({ dir: "/var/log", name: "app", ext: ".log" }));
```

#### PathDialect.common

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>common(paths: <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[]): <span class="vael-tok-kw">string</span>;</code></pre>

Return the shared lexical prefix at component boundaries across `paths`,
without normalizing or folding case. This is not a containment check:
`common(["/srv/app", "/srv/app/../secret"]) === "/srv/app"`, so resolve or
normalize targets first. A trailing separator is included only when the
comparison diverges inside a directory prefix; the `win32` dialect splits
on `\` only (so `C:/a/b` and `C:/a/c` share only `""`). At most `1 << 20`
path entries are accepted.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>paths</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[]</code></td><td>Array of path strings to compare.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Common lexical prefix string.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on invalid array or path strings.</li><li><code>RangeError</code> — when <code>paths.length</code> exceeds <code>1048576</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { posix } from "vael:path";

console.log(posix.common(["/srv/app/a.ts", "/srv/app/b/c.ts"])); // "/srv/app/"
```

#### PathDialect.resolve

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>resolve(...paths: <span class="vael-tok-kw">string</span>[]): <span class="vael-tok-kw">string</span>;</code></pre>

Resolve a sequence of paths into an absolute path in this dialect.

On `win32`, a drive-relative path (for example `D:foo`) is resolved only
when its drive matches the current working directory's drive; otherwise
`PATH_WINDOWS_ROOT` is thrown because no per-drive cwd lookup exists.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>...paths</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span>[]</code></td><td>Sequence of path segments resolved right-to-left.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Absolute resolved path string.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on non-string segments or NUL bytes.</li><li><code>Error</code> — with <code>code: PathErrorCode</code> if working directory resolution fails.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { posix } from "vael:path";

console.log(posix.resolve("/srv/app", "../config/app.json")); // "/srv/config/app.json"
```

#### PathDialect.relative

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>relative(from: <span class="vael-tok-kw">string</span>, to: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span>;</code></pre>

Compute the relative path from `from` to `to` in this dialect.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>from</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Origin path.</td></tr><tr><td><code>to</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Destination path.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Relative path from <code>from</code> to <code>to</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on non-string arguments or NUL bytes.</li><li><code>Error</code> — with <code>code: PathErrorCode</code> if working directory resolution fails.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { posix } from "vael:path";

console.log(posix.relative("/srv/app/src", "/srv/app/dist/main.js")); // "../dist/main.js"
```

#### PathDialect.toNamespacedPath

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>toNamespacedPath(path: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span>;</code></pre>

Convert `path` to a Windows `\\?\` namespaced path when applicable.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Path string to namespace.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Namespaced path (on <code>win32</code>) or <code>path</code> unchanged (on <code>posix</code>).</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on non-string <code>path</code> or NUL bytes.</li><li><code>Error</code> — with <code>code: PathErrorCode</code> if working directory resolution fails.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { win32 } from "vael:path";

console.log(win32.toNamespacedPath("C:\\data\\file.txt"));
```

## Type Aliases

### PathErrorCode

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> PathErrorCode = <span class="vael-tok-str">&quot;PATH_CWD&quot;</span> | <span class="vael-tok-str">&quot;PATH_CWD_DIALECT&quot;</span> | <span class="vael-tok-str">&quot;PATH_WINDOWS_ROOT&quot;</span>;</code></pre>

Error codes thrown by `vael:path` on `PathError.code` when resolving against
the working directory or invalid Windows roots. On Windows, a drive-relative
input such as `D:foo` whose drive differs from the current working directory throws
`PATH_WINDOWS_ROOT` because there is no per-drive cwd lookup; pass an
absolute base on that drive instead.

## Constants

### posix

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> posix: <a class="vael-type-link" href="#pathdialect">PathDialect</a>;</code></pre>

Frozen POSIX lexical path dialect.

### win32

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> win32: <a class="vael-type-link" href="#pathdialect">PathDialect</a>;</code></pre>

Frozen Windows lexical path dialect.

### SEPARATOR

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> SEPARATOR: <span class="vael-tok-str">&quot;/&quot;</span> | <span class="vael-tok-str">&quot;\\&quot;</span>;</code></pre>

Host path component separator (`"/"` on POSIX, `"\\"` on Windows).

### DELIMITER

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> DELIMITER: <span class="vael-tok-str">&quot;:&quot;</span> | <span class="vael-tok-str">&quot;;&quot;</span>;</code></pre>

Host path list delimiter (`":"` on POSIX, `";"` on Windows).

### SEPARATOR_PATTERN

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> SEPARATOR_PATTERN: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp" target="_blank" rel="noopener">RegExp</a>;</code></pre>

Host path separator pattern (`/\/+/` on POSIX, `/[\\/]+/` on Windows).
Each property access returns a fresh genuine `RegExp`, so every `RegExp`
and string method works and mutating or `compile`-ing one instance cannot
change what a later access sees.

### sep

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> sep: <span class="vael-tok-str">&quot;/&quot;</span> | <span class="vael-tok-str">&quot;\\&quot;</span>;</code></pre>

Alias of `SEPARATOR` using the `node:path` spelling.

### delimiter

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> delimiter: <span class="vael-tok-str">&quot;:&quot;</span> | <span class="vael-tok-str">&quot;;&quot;</span>;</code></pre>

Alias of `DELIMITER` using the `node:path` spelling.
