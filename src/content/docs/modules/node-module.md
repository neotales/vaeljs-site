---
title: "node:module"
description: "Node-compatible module metadata and CommonJS loader helpers (`node:module`)."
---

Node-compatible module metadata and CommonJS loader helpers (`node:module`).

Available in both `vjs` and `vjs-lite` runtimes. Enabled by default unless
`--no-node-compat` is passed.

<div class="vael-api-header-card">
  <div class="vael-api-header-row">
    <span class="vael-api-spec"><code>import ... from "node:module"</code></span>
    <div class="vael-api-pills"><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span> <span class="vael-pill vael-pill-v8">vjs (V8)</span> <span class="vael-pill vael-pill-lite">vjs-lite (QuickJS)</span></div>
  </div>
  <div class="vael-api-feature"><strong>Cargo feature:</strong> <code>node-compat</code> (enabled by default; disable with <code>--no-node-compat</code>)</div>
  <div class="vael-api-note"><code>Module</code> is exported; <code>_extensions</code>, <code>require.extensions</code>, and <code>_findPath</code> are inert compatibility surfaces, not loader hooks (except <code>_extensions[&quot;.node&quot;]</code> delegating to <code>process.dlopen</code>). <code>createRequire()</code> is confined to <code>npm://</code> graphs unless <code>--local-cjs-root &lt;dir&gt;</code> (or <code>RuntimeOptions::with_local_cjs_root</code>) opts in. Trusted local <code>.node</code> addons require building <code>vjs</code> / <code>vaeljs-core</code> with <code>--features native-addons</code> and opting in with <code>--allow-native</code>.</div>
</div>

## Example

```ts
import { builtinModules, isBuiltin } from "node:module";

console.log(isBuiltin("node:fs"));
console.log(builtinModules.includes("fs"));
```

<div class="vael-api-toc">
<div class="vael-api-toc-title">API Symbols</div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Functions (8)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#_findpath"><div class="vael-api-toc-name"><code>_findPath</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></span></div><div class="vael-api-toc-desc">Confined legacy module path finder (<code>Module._findPath</code>).</div></a>
<a class="vael-api-toc-item" href="#_nodemodulepaths"><div class="vael-api-toc-name"><code>_nodeModulePaths</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></span></div><div class="vael-api-toc-desc">Compute <code>node_modules</code> lookup paths from a directory (<code>Module._nodeModulePaths</code>).</div></a>
<a class="vael-api-toc-item" href="#_resolvefilename"><div class="vael-api-toc-name"><code>_resolveFilename</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></span></div><div class="vael-api-toc-desc">Confined legacy filename resolver (<code>Module._resolveFilename</code>).</div></a>
<a class="vael-api-toc-item" href="#wrap"><div class="vael-api-toc-name"><code>wrap</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></span></div><div class="vael-api-toc-desc">Wrap CommonJS body text with <code>Module.wrapper</code>.</div></a>
<a class="vael-api-toc-item" href="#createrequire"><div class="vael-api-toc-name"><code>createRequire</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Confined CommonJS loader factory.</div></a>
<a class="vael-api-toc-item" href="#findpackagejson"><div class="vael-api-toc-name"><code>findPackageJSON</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Locate the nearest <code>package.json</code> file starting from <code>specifier</code>.</div></a>
<a class="vael-api-toc-item" href="#isbuiltin"><div class="vael-api-toc-name"><code>isBuiltin</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Return <code>true</code> if <code>moduleName</code> names a built-in module (with or without <code>&quot;node:&quot;</code>).</div></a>
<a class="vael-api-toc-item" href="#syncbuiltinesmexports"><div class="vael-api-toc-name"><code>syncBuiltinESMExports</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Synchronize live bindings between ESM and CommonJS views of built-in modules.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Classes (1)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#module"><div class="vael-api-toc-name"><code>Module</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></span></div><div class="vael-api-toc-desc">Node-compatible <code>Module</code> constructor and metadata class.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Interfaces (3)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#requireresolve"><div class="vael-api-toc-name"><code>RequireResolve</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Resolution function attached as <code>.resolve</code> on the loader returned by <code>createRequire()</code>.</div></a>
<a class="vael-api-toc-item" href="#noderequire"><div class="vael-api-toc-name"><code>NodeRequire</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Confined CommonJS loader returned by <code>createRequire()</code>.</div></a>
<a class="vael-api-toc-item" href="#moduleextensions"><div class="vael-api-toc-name"><code>ModuleExtensions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></span></div><div class="vael-api-toc-desc">Inert compatibility extension table (<code>Module._extensions</code> and CommonJS <code>.extensions</code>).</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Type Aliases (1)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#moduleextensionhandler"><div class="vael-api-toc-name"><code>ModuleExtensionHandler</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></span></div><div class="vael-api-toc-desc">Stub extension handler signature in <code>Module._extensions</code> and <code>NodeRequire.extensions</code>.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Constants (5)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#_cache"><div class="vael-api-toc-name"><code>_cache</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></span></div><div class="vael-api-toc-desc">Confined legacy cache object on <code>Module._cache</code>.</div></a>
<a class="vael-api-toc-item" href="#_extensions"><div class="vael-api-toc-name"><code>_extensions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></span></div><div class="vael-api-toc-desc">Inert compatibility extension handler map (<code>Module._extensions</code>); writes do not affect loading and built-in handlers throw...</div></a>
<a class="vael-api-toc-item" href="#globalpaths"><div class="vael-api-toc-name"><code>globalPaths</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></span></div><div class="vael-api-toc-desc">Read-only global module lookup paths.</div></a>
<a class="vael-api-toc-item" href="#wrapper"><div class="vael-api-toc-name"><code>wrapper</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></span></div><div class="vael-api-toc-desc">Two-element <code>[prefix, suffix]</code> wrapper array (<code>Module.wrapper</code>).</div></a>
<a class="vael-api-toc-item" href="#builtinmodules"><div class="vael-api-toc-name"><code>builtinModules</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">List of bare Node built-in module names supported by this runtime.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Default Export (1)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#default-export-1"><div class="vael-api-toc-name"><code>default export</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Default export: the <code>Module</code> constructor with all <code>node:module</code> helpers attached.</div></a>
</div></div>
</div>

## Functions

### _findPath

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> _findPath(request: <span class="vael-tok-kw">string</span>, paths: <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[], isMain?: <span class="vael-tok-kw">boolean</span>): <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">false</span>;</code></pre>

Confined legacy module path finder (`Module._findPath`).

Never scans host or confined directories and always returns `false` for
valid string `request` values.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>request</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>paths</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[]</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>isMain</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">false</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — <code>ERR_INVALID_ARG_TYPE</code> when <code>request</code> is not a string.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { _findPath } from "node:module";

console.log(_findPath("./missing.js", [])); // false
```

### _nodeModulePaths

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> _nodeModulePaths(from: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span>[];</code></pre>

Compute `node_modules` lookup paths from a directory (`Module._nodeModulePaths`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>from</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span>[]</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { _nodeModulePaths } from "node:module";

console.log(_nodeModulePaths("/app/src"));
```

### _resolveFilename

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> _resolveFilename(request: <span class="vael-tok-kw">string</span>, parent?: <a class="vael-type-link" href="#module">Module</a> | <span class="vael-tok-kw">null</span>, isMain?: <span class="vael-tok-kw">boolean</span>, options?: { paths?: <span class="vael-tok-kw">string</span>[] }): <span class="vael-tok-kw">string</span>;</code></pre>

Confined legacy filename resolver (`Module._resolveFilename`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>request</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>parent</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#module">Module</a> | <span class="vael-tok-kw">null</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>isMain</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">{ paths?: <span class="vael-tok-kw">string</span>[] }</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { _resolveFilename } from "node:module";

console.log(_resolveFilename("node:path"));
```

### wrap

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> wrap(script: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span>;</code></pre>

Wrap CommonJS body text with `Module.wrapper`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>script</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { wrap } from "node:module";

console.log(wrap("exports.ok = true;"));
```

### createRequire

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> createRequire(filename: <span class="vael-tok-kw">string</span> | import(<span class="vael-tok-str">&quot;node:url&quot;</span>).URL): <a class="vael-type-link" href="#noderequire">NodeRequire</a>;</code></pre>

Confined CommonJS loader factory.

User scripts stay strict ESM. `createRequire(filename)` returns a confined
loader only when `filename` is an `npm://` URL already in the resolved
npm graph (unless `--no-npm-cjs`) or when both the local caller and the
`file://` URL or path are inside the opted-in root. Every other filename
throws.

- `vjs` and `vjs-lite`: pass `--local-cjs-root <dir>` before the entry
  script to opt in, or set `local_cjs_root` when embedding. Local files
  are denied by default.
- `wasm32`: throws `ERR_UNSUPPORTED`. Wasm does not enable `node-compat`
  or CommonJS.
- `--no-npm-cjs` with no `local_cjs_root`: throws `ERR_UNSUPPORTED`.

The returned loader cannot read host files outside its package or root,
cannot load `.node` addons, and does not install `Buffer`, `process`, or
timers on `globalThis`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>filename</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | import(<span class="vael-tok-str">&quot;node:url&quot;</span>).URL</code></td><td><code>npm://</code> URL, <code>file://</code> URL, or path used as the resolution anchor.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#noderequire">NodeRequire</a></code> — A confined CommonJS loader.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>Error</code> — <code>ERR_UNSUPPORTED</code> for ungranted local files, paths outside the grant, or unavailable CommonJS support.<br><br><code>ERR_REQUIRE_ESM</code> when the confined loader targets an ECMAScript module.<br><br><code>ERR_INVALID_ARG_TYPE</code> when <code>filename</code> is not a string or URL.</li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
// main.mjs: run with `vjs --local-cjs-root . main.mjs` (also works with vjs-lite).
import { createRequire } from "node:module";

const load = createRequire(import.meta.url);
console.log(load("node:path").join("dir", "file"));
```

```ts
// The same local entry without --local-cjs-root is denied.
import { createRequire } from "node:module";

try {
  createRequire(import.meta.url);
} catch (err) {
  console.error((err as { code?: string }).code); // "ERR_UNSUPPORTED"
}
```

### findPackageJSON

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> findPackageJSON(
  specifier: <span class="vael-tok-kw">string</span> | import(<span class="vael-tok-str">&quot;node:url&quot;</span>).URL,
  base?: <span class="vael-tok-kw">string</span> | import(<span class="vael-tok-str">&quot;node:url&quot;</span>).URL,
): <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">undefined</span>;</code></pre>

Locate the nearest `package.json` file starting from `specifier`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>specifier</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | import(<span class="vael-tok-str">&quot;node:url&quot;</span>).URL</code></td><td>Starting file path, directory path, or <code>file://</code> URL.</td></tr><tr><td><code>base</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | import(<span class="vael-tok-str">&quot;node:url&quot;</span>).URL</code></td><td>Optional base path or URL when <code>specifier</code> is a package name.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">undefined</span></code> — Path to the nearest <code>package.json</code>, or <code>undefined</code> if none is found.</div></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { findPackageJSON } from "node:module";

const pkgPath = findPackageJSON(import.meta.url);
console.log(pkgPath);
```

```ts
import { findPackageJSON } from "node:module";

const depPkg = findPackageJSON("some-package", import.meta.url);
console.log(depPkg);
```

### isBuiltin

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> isBuiltin(moduleName: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">boolean</span>;</code></pre>

Return `true` if `moduleName` names a built-in module (with or without `"node:"`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>moduleName</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Module specifier to test.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code> — <code>true</code> if built-in, otherwise <code>false</code>.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { isBuiltin } from "node:module";

console.log(isBuiltin("node:fs")); // true
console.log(isBuiltin("lodash")); // false
```

### syncBuiltinESMExports

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> syncBuiltinESMExports(): <span class="vael-tok-kw">void</span>;</code></pre>

Synchronize live bindings between ESM and CommonJS views of built-in modules.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { syncBuiltinESMExports } from "node:module";

syncBuiltinESMExports();
```

## Classes

### Module

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> Module {
  <span class="vael-tok-kw">constructor</span>(id?: <span class="vael-tok-kw">string</span>, parent?: <a class="vael-type-link" href="#module">Module</a> | <span class="vael-tok-kw">null</span>);
  id: <span class="vael-tok-kw">string</span>;
  path: <span class="vael-tok-kw">string</span>;
  exports: <span class="vael-tok-kw">unknown</span>;
  parent: <a class="vael-type-link" href="#module">Module</a> | <span class="vael-tok-kw">null</span>;
  filename: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;
  loaded: <span class="vael-tok-kw">boolean</span>;
  children: <a class="vael-type-link" href="#module">Module</a>[];
  paths: <span class="vael-tok-kw">string</span>[];
  load(filename: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">void</span>;
  require(id: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">unknown</span>;
  _compile(content: <span class="vael-tok-kw">string</span>, filename: <span class="vael-tok-kw">string</span>, format?: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">unknown</span>;
  <span class="vael-tok-kw">static</span> Module: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#module">Module</a>;
  <span class="vael-tok-kw">static</span> _cache: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <a class="vael-type-link" href="#module">Module</a>&gt;;
  <span class="vael-tok-kw">static</span> _extensions: <a class="vael-type-link" href="#moduleextensions">ModuleExtensions</a>;
  <span class="vael-tok-kw">static</span> _findPath(request: <span class="vael-tok-kw">string</span>, paths: <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[], isMain?: <span class="vael-tok-kw">boolean</span>): <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">false</span>;
  <span class="vael-tok-kw">static</span> _nodeModulePaths(from: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span>[];
  <span class="vael-tok-kw">static</span> _resolveFilename(request: <span class="vael-tok-kw">string</span>, parent?: <a class="vael-type-link" href="#module">Module</a> | <span class="vael-tok-kw">null</span>, isMain?: <span class="vael-tok-kw">boolean</span>, options?: { paths?: <span class="vael-tok-kw">string</span>[] }): <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">static</span> <span class="vael-tok-kw">readonly</span> builtinModules: <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[];
  <span class="vael-tok-kw">static</span> createRequire: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#createrequire">createRequire</a>;
  <span class="vael-tok-kw">static</span> findPackageJSON: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#findpackagejson">findPackageJSON</a>;
  <span class="vael-tok-kw">static</span> <span class="vael-tok-kw">readonly</span> globalPaths: <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[];
  <span class="vael-tok-kw">static</span> isBuiltin: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#isbuiltin">isBuiltin</a>;
  <span class="vael-tok-kw">static</span> syncBuiltinESMExports: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#syncbuiltinesmexports">syncBuiltinESMExports</a>;
  <span class="vael-tok-kw">static</span> wrap(script: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">static</span> <span class="vael-tok-kw">readonly</span> wrapper: <span class="vael-tok-kw">readonly</span> [<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span>];
}</code></pre>

Node-compatible `Module` constructor and metadata class.

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code><span class="vael-tok-kw">constructor</span>(id?: <span class="vael-tok-kw">string</span>, parent?: <a class="vael-type-link" href="#module">Module</a> | <span class="vael-tok-kw">null</span>);</code></pre>

Construct a confined `Module` metadata record.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>id</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>parent</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#module">Module</a> | <span class="vael-tok-kw">null</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Module } from "node:module";

const record = new Module("./entry.js");
console.log(record.id, record.loaded);
```

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>id</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>path</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>exports</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>parent</code> </td><td><code class="vael-type-inline"><a class="vael-type-link" href="#module">Module</a> | <span class="vael-tok-kw">null</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>filename</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>loaded</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>children</code> </td><td><code class="vael-type-inline"><a class="vael-type-link" href="#module">Module</a>[]</code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>paths</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span>[]</code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>Module</code> <span class="vael-pill vael-pill-kind">static</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#module">Module</a></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>_cache</code> <span class="vael-pill vael-pill-kind">static</span></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <a class="vael-type-link" href="#module">Module</a>&gt;</code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>_extensions</code> <span class="vael-pill vael-pill-kind">static</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#moduleextensions">ModuleExtensions</a></code></td><td>Inert compatibility extension table (<code>NodeRequire.extensions</code>); writes do not affect loading and built-in handlers throw <code>ERR_UNSUPPORTED</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>builtinModules</code> <span class="vael-pill vael-pill-kind">static</span> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[]</code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>createRequire</code> <span class="vael-pill vael-pill-kind">static</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#createrequire">createRequire</a></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>findPackageJSON</code> <span class="vael-pill vael-pill-kind">static</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#findpackagejson">findPackageJSON</a></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>globalPaths</code> <span class="vael-pill vael-pill-kind">static</span> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[]</code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>isBuiltin</code> <span class="vael-pill vael-pill-kind">static</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#isbuiltin">isBuiltin</a></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>syncBuiltinESMExports</code> <span class="vael-pill vael-pill-kind">static</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#syncbuiltinesmexports">syncBuiltinESMExports</a></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>wrapper</code> <span class="vael-pill vael-pill-kind">static</span> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> [<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span>]</code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### Module.load

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>load(filename: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Confined placeholder for `Module.prototype.load`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>filename</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Module } from "node:module";

console.log(typeof Module.prototype.load);
```

#### Module.require

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>require(id: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">unknown</span>;</code></pre>

Confined placeholder for the CommonJS module loader method on `Module.prototype`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>id</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Module } from "node:module";

const mod = new Module("./entry.js");
console.log(mod.id);
```

#### Module._compile

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>_compile(content: <span class="vael-tok-kw">string</span>, filename: <span class="vael-tok-kw">string</span>, format?: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">unknown</span>;</code></pre>

Confined placeholder for `Module.prototype._compile` (arity 3).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>content</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>filename</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>format</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Module } from "node:module";

console.log(Module.prototype._compile.length);
```

#### Module._findPath

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-kind">static</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">static</span> _findPath(request: <span class="vael-tok-kw">string</span>, paths: <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[], isMain?: <span class="vael-tok-kw">boolean</span>): <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">false</span>;</code></pre>

Confined `_findPath` compatibility stub.

Never scans host or confined directories and always returns `false` for
valid string `request` values.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>request</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>paths</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[]</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>isMain</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">false</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — <code>ERR_INVALID_ARG_TYPE</code> when <code>request</code> is not a string.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Module } from "node:module";

console.log(Module._findPath("./missing.js", [])); // false
```

#### Module._nodeModulePaths

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-kind">static</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">static</span> _nodeModulePaths(from: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span>[];</code></pre>

Compute candidate `node_modules` directory paths above `from`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>from</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span>[]</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Module } from "node:module";

console.log(Module._nodeModulePaths("/app/src"));
```

#### Module._resolveFilename

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-kind">static</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">static</span> _resolveFilename(request: <span class="vael-tok-kw">string</span>, parent?: <a class="vael-type-link" href="#module">Module</a> | <span class="vael-tok-kw">null</span>, isMain?: <span class="vael-tok-kw">boolean</span>, options?: { paths?: <span class="vael-tok-kw">string</span>[] }): <span class="vael-tok-kw">string</span>;</code></pre>

Confined static alias of `_resolveFilename`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>request</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>parent</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#module">Module</a> | <span class="vael-tok-kw">null</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>isMain</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">{ paths?: <span class="vael-tok-kw">string</span>[] }</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Module } from "node:module";

console.log(Module._resolveFilename("node:path"));
```

#### Module.wrap

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-kind">static</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">static</span> wrap(script: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span>;</code></pre>

Wrap CommonJS module body source with `Module.wrapper`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>script</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Module } from "node:module";

console.log(Module.wrap("module.exports = 1;"));
```

## Interfaces

### RequireResolve

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> RequireResolve {
  (request: <span class="vael-tok-kw">string</span>, options?: { paths?: <span class="vael-tok-kw">string</span>[] }): <span class="vael-tok-kw">string</span>;
  paths(request: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span>[] | <span class="vael-tok-kw">null</span>;
}</code></pre>

Resolution function attached as `.resolve` on the loader returned by `createRequire()`.

<div class="vael-api-sublabel">Call Signature</div>
<pre class="vael-sig"><code>(request: <span class="vael-tok-kw">string</span>, options?: { paths?: <span class="vael-tok-kw">string</span>[] }): <span class="vael-tok-kw">string</span>;</code></pre>

Resolve a module specifier relative to the base path of `createRequire()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>request</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Module specifier or relative path.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">{ paths?: <span class="vael-tok-kw">string</span>[] }</code></td><td>Omit <code>paths</code> or pass an empty array. Nonempty <code>paths</code> overrides throw <code>ERR_UNSUPPORTED</code>.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Resolved filesystem path or built-in specifier.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createRequire } from "node:module";

// Run with: vjs --local-cjs-root . main.mjs
const req = createRequire(import.meta.url);
console.log(req.resolve("node:path", { paths: [] }));
```

<div class="vael-api-sublabel">Methods</div>

#### RequireResolve.paths

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>paths(request: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span>[] | <span class="vael-tok-kw">null</span>;</code></pre>

Confined loaders do not expose search directories.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>request</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Module specifier.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span>[] | <span class="vael-tok-kw">null</span></code> — Always <code>[]</code> on VaelJS, including for built-ins.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import type { RequireResolve } from "node:module";

function inspectPaths(resolve: RequireResolve, id: string): string[] | null {
  return resolve.paths(id);
}
```

### NodeRequire

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> NodeRequire {
  (id: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">any</span>;
  resolve: <a class="vael-type-link" href="#requireresolve">RequireResolve</a>;
  cache: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;;
  extensions: <a class="vael-type-link" href="#moduleextensions">ModuleExtensions</a>;
  <span class="vael-tok-kw">readonly</span> main: <span class="vael-tok-kw">unknown</span>;
}</code></pre>

Confined CommonJS loader returned by `createRequire()`.

On `vjs` and `vjs-lite`, the loader uses the resolved `npm://` graph or
the local directory granted by `--local-cjs-root <dir>` (or the embedder's
`local_cjs_root`). Local scripts without that opt-in and `wasm32` do not
receive this loader.

<div class="vael-api-sublabel">Call Signature</div>
<pre class="vael-sig"><code>(id: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">any</span>;</code></pre>

Load a confined CommonJS or JSON module.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>id</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Relative specifier, <code>node:</code> builtin, or path inside the anchor.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">any</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>Error</code> — <code>ERR_UNSUPPORTED</code> for host paths, undeclared packages, and unshipped builtins.<br><br><code>ERR_NATIVE_NOT_BUILT</code>, <code>ERR_NATIVE_DENIED</code>, or <code>ERR_NATIVE_UNSUPPORTED_ENGINE</code> for a <code>.node</code> addon.<br><br><code>ERR_REQUIRE_ESM</code> for ECMAScript targets.<br><br><code>ERR_INVALID_ARG_TYPE</code> when <code>id</code> is not a string.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import type { NodeRequire } from "node:module";

function tryRequire(req: NodeRequire, id: string): unknown {
  return req(id);
}
```

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>resolve</code> </td><td><code class="vael-type-inline"><a class="vael-type-link" href="#requireresolve">RequireResolve</a></code></td><td>Module path resolver.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>cache</code> </td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;</code></td><td>Confined module cache. Deleting a cache entry drops it so the next load evaluates that module again. <code>cache</code> is writable.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>extensions</code> </td><td><code class="vael-type-inline"><a class="vael-type-link" href="#moduleextensions">ModuleExtensions</a></code></td><td>Inert compatibility extension table shared with <code>Module._extensions</code>.<br><br>Contains built-in <code>.js</code> and <code>.json</code> stubs that throw <code>ERR_UNSUPPORTED</code>; the <code>.node</code> handler delegates to <code>process.dlopen</code> and throws the engine's native error (<code>ERR_NATIVE_NOT_BUILT</code>, <code>ERR_NATIVE_DENIED</code>, or <code>ERR_NATIVE_UNSUPPORTED_ENGINE</code>). Writes to this table do not affect confined CommonJS loading.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>main</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td>Always <code>undefined</code> (ESM runtime).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

### ModuleExtensions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> ModuleExtensions {
  <span class="vael-tok-str">&quot;.js&quot;</span>: <a class="vael-type-link" href="#moduleextensionhandler">ModuleExtensionHandler</a>;
  <span class="vael-tok-str">&quot;.json&quot;</span>: <a class="vael-type-link" href="#moduleextensionhandler">ModuleExtensionHandler</a>;
  <span class="vael-tok-str">&quot;.node&quot;</span>: <a class="vael-type-link" href="#moduleextensionhandler">ModuleExtensionHandler</a>;
  [ext: <span class="vael-tok-kw">string</span>]: <a class="vael-type-link" href="#moduleextensionhandler">ModuleExtensionHandler</a> | <span class="vael-tok-kw">undefined</span>;
}</code></pre>

Inert compatibility extension table (`Module._extensions` and CommonJS `.extensions`).

Mutations to this object are retained as plain properties but do not affect
CommonJS module loading; built-in `.js` and `.json` handlers throw
`ERR_UNSUPPORTED`, and the `.node` handler delegates to `process.dlopen`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>&quot;.js&quot;</code> </td><td><code class="vael-type-inline"><a class="vael-type-link" href="#moduleextensionhandler">ModuleExtensionHandler</a></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>&quot;.json&quot;</code> </td><td><code class="vael-type-inline"><a class="vael-type-link" href="#moduleextensionhandler">ModuleExtensionHandler</a></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>&quot;.node&quot;</code> </td><td><code class="vael-type-inline"><a class="vael-type-link" href="#moduleextensionhandler">ModuleExtensionHandler</a></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr></tbody></table></div>

## Type Aliases

### ModuleExtensionHandler

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> ModuleExtensionHandler = (module: <a class="vael-type-link" href="#module">Module</a>, filename: <span class="vael-tok-kw">string</span>) =&gt; <span class="vael-tok-kw">unknown</span>;</code></pre>

Stub extension handler signature in `Module._extensions` and `NodeRequire.extensions`.

Confined CommonJS loading never consults `Module._extensions`. The built-in
`.js` and `.json` handlers throw `ERR_UNSUPPORTED`; the `.node` handler
delegates to `process.dlopen` and throws the engine's native error.

## Constants

### _cache

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> _cache: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <a class="vael-type-link" href="#module">Module</a>&gt;;</code></pre>

Confined legacy cache object on `Module._cache`.

### _extensions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> _extensions: <a class="vael-type-link" href="#moduleextensions">ModuleExtensions</a>;</code></pre>

Inert compatibility extension handler map (`Module._extensions`); writes do
not affect loading and built-in handlers throw `ERR_UNSUPPORTED`.

### globalPaths

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> globalPaths: <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[];</code></pre>

Read-only global module lookup paths.

### wrapper

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> wrapper: <span class="vael-tok-kw">readonly</span> [<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span>];</code></pre>

Two-element `[prefix, suffix]` wrapper array (`Module.wrapper`).

### builtinModules

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> builtinModules: <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[];</code></pre>

List of bare Node built-in module names supported by this runtime.

## Default Export

### default export

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">default</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">default</span> Module;</code></pre>

Default export: the `Module` constructor with all `node:module` helpers attached.
