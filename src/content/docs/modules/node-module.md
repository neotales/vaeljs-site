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
<div class="vael-api-toc-cat">Functions (4)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#createrequire"><div class="vael-api-toc-name"><code>createRequire</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Confined CommonJS loader factory.</div></a>
<a class="vael-api-toc-item" href="#findpackagejson"><div class="vael-api-toc-name"><code>findPackageJSON</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Locate the nearest <code>package.json</code> file starting from <code>specifier</code>.</div></a>
<a class="vael-api-toc-item" href="#isbuiltin"><div class="vael-api-toc-name"><code>isBuiltin</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Return <code>true</code> if <code>moduleName</code> names a built-in module (with or without <code>&quot;node:&quot;</code>).</div></a>
<a class="vael-api-toc-item" href="#syncbuiltinesmexports"><div class="vael-api-toc-name"><code>syncBuiltinESMExports</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Synchronize live bindings between ESM and CommonJS views of built-in modules.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Interfaces (2)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#requireresolve"><div class="vael-api-toc-name"><code>RequireResolve</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Resolution function attached as <code>.resolve</code> on the loader returned by <code>createRequire()</code>.</div></a>
<a class="vael-api-toc-item" href="#noderequire"><div class="vael-api-toc-name"><code>NodeRequire</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Confined CommonJS loader returned by <code>createRequire()</code>.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Constants (1)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#builtinmodules"><div class="vael-api-toc-name"><code>builtinModules</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">List of bare Node built-in module names supported by this runtime.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Default Export (1)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#default-export-1"><div class="vael-api-toc-name"><code>default export</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Default export object providing the <code>node:module</code> API.</div></a>
</div></div>
</div>

## Functions

### createRequire

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> createRequire(filename: <span class="vael-tok-kw">string</span> | import(<span class="vael-tok-str">&quot;node:url&quot;</span>).URL): <a class="vael-type-link" href="#noderequire">NodeRequire</a>;</code></pre>

Confined CommonJS loader factory.

User scripts stay strict ESM. `createRequire(filename)` returns a confined
loader only when `filename` is an `npm://` URL already in the resolved
npm graph (unless `--no-npm-cjs`) or a `file://` URL / path inside an
embedder's opted-in `local_cjs_root`. Every other filename throws.

- `vjs` and `vjs-lite`: works for in-graph `npm://` URLs and opted-in local
  roots. A normal user `file:` script throws `ERR_UNSUPPORTED`.
- `wasm32`: throws `ERR_UNSUPPORTED`. Wasm does not enable `node-compat`
  or CommonJS.
- `--no-npm-cjs` with no `local_cjs_root`: throws `ERR_UNSUPPORTED`.

The returned loader cannot read host files outside its package or root,
cannot load `.node` addons, and does not install `Buffer`, `process`, or
timers on `globalThis`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>filename</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | import(<span class="vael-tok-str">&quot;node:url&quot;</span>).URL</code></td><td><code>npm://</code> URL, <code>file://</code> URL, or path used as the resolution anchor.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#noderequire">NodeRequire</a></code> — A confined CommonJS loader.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>Error</code> — <code>ERR_UNSUPPORTED</code> when <code>filename</code> is a normal user script, a path outside <code>local_cjs_root</code>, an unshipped builtin, or CommonJS is unavailable (<code>wasm32</code>, <code>--no-npm-cjs</code>, or no <code>node-compat</code>).<br><br><code>ERR_REQUIRE_ESM</code> when the confined loader targets an ECMAScript module.<br><br><code>ERR_INVALID_ARG_TYPE</code> when <code>filename</code> is not a string or URL.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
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

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>request</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Module specifier or relative path.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">{ paths?: <span class="vael-tok-kw">string</span>[] }</code></td><td>Optional search path overrides.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Resolved filesystem path or built-in specifier.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createRequire } from "node:module";

const req = createRequire("npm://registry.npmjs.org/left-pad/1.3.0/0/index.js");
console.log(req.resolve("./index.js"));

try {
  createRequire(import.meta.url);
} catch (err) {
  console.error((err as { code?: string }).code); // "ERR_UNSUPPORTED"
}
```

<div class="vael-api-sublabel">Methods</div>

#### RequireResolve.paths

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>paths(request: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span>[] | <span class="vael-tok-kw">null</span>;</code></pre>

Return candidate search directories for resolving `request`, or `null`
when `request` is a core module.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>request</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Module specifier.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span>[] | <span class="vael-tok-kw">null</span></code> — Array of lookup paths, or <code>null</code>.</div></div>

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
  <span class="vael-tok-kw">readonly</span> extensions: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;;
  <span class="vael-tok-kw">readonly</span> main: <span class="vael-tok-kw">unknown</span>;
}</code></pre>

Confined CommonJS loader returned by `createRequire()`.

On `vjs` and `vjs-lite` the function resolves only inside the `npm://`
package or opted-in `local_cjs_root` that `createRequire` was anchored to.
A user script never receives this object: `createRequire` throws first.
`wasm32` does not return it.

<div class="vael-api-sublabel">Call Signature</div>
<pre class="vael-sig"><code>(id: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">any</span>;</code></pre>

Load a confined CommonJS or JSON module.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>id</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Relative specifier, <code>node:</code> builtin, or path inside the anchor.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">any</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>Error</code> — <code>ERR_UNSUPPORTED</code> for host paths, undeclared packages, <code>.node</code> addons, and unshipped builtins.<br><br><code>ERR_REQUIRE_ESM</code> for ECMAScript targets.<br><br><code>ERR_INVALID_ARG_TYPE</code> when <code>id</code> is not a string.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import type { NodeRequire } from "node:module";

function tryRequire(req: NodeRequire, id: string): unknown {
  return req(id);
}
```

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>resolve</code> </td><td><code class="vael-type-inline"><a class="vael-type-link" href="#requireresolve">RequireResolve</a></code></td><td>Module path resolver.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>cache</code> </td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;</code></td><td>Confined module cache. Deleting a cache entry drops it so the next load evaluates that module again. <code>cache</code> is writable.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>extensions</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;</code></td><td>Empty read-only extension handler map.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>main</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td>Always <code>undefined</code> (ESM runtime).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

## Constants

### builtinModules

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> builtinModules: <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[];</code></pre>

List of bare Node built-in module names supported by this runtime.

## Default Export

### default export

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">default</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">const</span> _default: {
  <span class="vael-tok-cmt">/** Built-in module name list. @since 0.0.0-alpha.2 */</span>
  <span class="vael-tok-kw">readonly</span> builtinModules: <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[];
  <span class="vael-tok-cmt">/** Create a CommonJS loader anchored at `filename`. @since 0.0.0-alpha.2 */</span>
  createRequire: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#createrequire">createRequire</a>;
  <span class="vael-tok-cmt">/** Locate the nearest `package.json`. @since 0.0.0-alpha.2 */</span>
  findPackageJSON: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#findpackagejson">findPackageJSON</a>;
  <span class="vael-tok-cmt">/** Test whether a specifier refers to a built-in module. @since 0.0.0-alpha.2 */</span>
  isBuiltin: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#isbuiltin">isBuiltin</a>;
  <span class="vael-tok-cmt">/** Sync ESM/CJS built-in exports. @since 0.0.0-alpha.2 */</span>
  syncBuiltinESMExports: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#syncbuiltinesmexports">syncBuiltinESMExports</a>;
};
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">default</span> _default;</code></pre>

Default export object providing the `node:module` API.
