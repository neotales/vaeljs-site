---
title: "node:ffi"
description: "Native C ABI access (`node:ffi`)."
---

Native C ABI access (`node:ffi`).

`node:ffi` is prefix-only: import `"node:ffi"`, never `"ffi"`. It is enabled
by default on native `vjs` and `vjs-lite` builds and is unavailable on
`wasm32` or in a build compiled without the `node-ffi` Cargo feature.

This module is an explicitly unsafe capability. Loading a shared library
runs native initialization code and calling an arbitrary address can violate
memory safety. VaelJS bounds open libraries (64), active callbacks (256),
and byte transfers (64 MiB) and rejects null pointers, but it cannot prove
that a non-null pointer refers to a live allocation.

Errors carry `error.code`:

- `ERR_CONSTRUCT_CALL_REQUIRED`: `DynamicLibrary` called without `new`.
- `ERR_INVALID_ARG_TYPE`: wrong library path, symbol, callback, or view type.
- `ERR_INVALID_ARG_VALUE`: unknown FFI type, `0n` function pointer, or bad
  callback argument/return.
- `ERR_OUT_OF_RANGE`: integer overflow, byte-cap, or `export*` length error.
- `ERR_FFI_CALL_FAILED`: `dlopen`, `dlsym`, or libffi failure.
- `ERR_FFI_LIBRARY_CLOSED`: use after `close()`.
- `ERR_FFI_INVALID_POINTER`: a null pointer was dereferenced.
- `ERR_ACCESS_DENIED`: runtime policy denied native FFI.
- `ERR_NOT_IMPLEMENTED`: `getCurrentEventLoop()` (no libuv).

<div class="vael-api-header-card">
  <div class="vael-api-header-row">
    <span class="vael-api-spec"><code>import ... from "node:ffi"</code></span>
    <div class="vael-api-pills"><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.17</span> <span class="vael-pill vael-pill-v8">vjs (V8)</span> <span class="vael-pill vael-pill-lite">vjs-lite (QuickJS)</span></div>
  </div>
  <div class="vael-api-feature"><strong>Cargo feature:</strong> <code>node-ffi</code> (implies <code>node-compat</code>, enabled by default on native targets; absent on <code>wasm32</code>)</div>
  <div class="vael-api-note">Native C ABI access via <code>libloading</code> and <code>libffi</code> (<code>vaeljs-ffi</code>) on both <code>vjs</code> and native <code>vjs-lite</code>. Bounds open libraries (64), active callbacks (256), and byte transfers (64 MiB), rejects null pointers, and exposes policy denials as <code>ERR_ACCESS_DENIED</code>; unavailable on <code>wasm32</code>.</div>
</div>

## Example

```ts
import { DynamicLibrary } from "node:ffi";

const lib = new DynamicLibrary(null);
const strlen = lib.getFunction("strlen", {
  arguments: ["string"],
  return: "int32",
});
console.log(strlen("vaeljs")); // 6
lib.close();
```

<div class="vael-api-toc">
<div class="vael-api-toc-title">API Symbols</div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Functions (32)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#dlopen"><div class="vael-api-toc-name"><code>dlopen</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></span></div><div class="vael-api-toc-desc">Open a library and optionally resolve a function set.</div></a>
<a class="vael-api-toc-item" href="#dlclose"><div class="vael-api-toc-name"><code>dlclose</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></span></div><div class="vael-api-toc-desc">Close a library handle.</div></a>
<a class="vael-api-toc-item" href="#dlsym"><div class="vael-api-toc-name"><code>dlsym</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></span></div><div class="vael-api-toc-desc">Resolve a symbol from a library handle.</div></a>
<a class="vael-api-toc-item" href="#exportarraybuffer"><div class="vael-api-toc-name"><code>exportArrayBuffer</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></span></div><div class="vael-api-toc-desc">Copy an <code>ArrayBuffer</code> into a native address.</div></a>
<a class="vael-api-toc-item" href="#exportarraybufferview"><div class="vael-api-toc-name"><code>exportArrayBufferView</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></span></div><div class="vael-api-toc-desc">Copy an <code>ArrayBufferView</code> into a native address.</div></a>
<a class="vael-api-toc-item" href="#exportstring"><div class="vael-api-toc-name"><code>exportString</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></span></div><div class="vael-api-toc-desc">Encode a string with a trailing NUL and copy it into a native address.</div></a>
<a class="vael-api-toc-item" href="#exportbuffer"><div class="vael-api-toc-name"><code>exportBuffer</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></span></div><div class="vael-api-toc-desc">Copy a <code>Buffer</code> into a native address.</div></a>
<a class="vael-api-toc-item" href="#getint8"><div class="vael-api-toc-name"><code>getInt8</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></span></div><div class="vael-api-toc-desc">Read a signed 8-bit integer.</div></a>
<a class="vael-api-toc-item" href="#getuint8"><div class="vael-api-toc-name"><code>getUint8</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></span></div><div class="vael-api-toc-desc">Read an unsigned 8-bit integer.</div></a>
<a class="vael-api-toc-item" href="#getint16"><div class="vael-api-toc-name"><code>getInt16</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></span></div><div class="vael-api-toc-desc">Read a signed 16-bit integer.</div></a>
<a class="vael-api-toc-item" href="#getuint16"><div class="vael-api-toc-name"><code>getUint16</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></span></div><div class="vael-api-toc-desc">Read an unsigned 16-bit integer.</div></a>
<a class="vael-api-toc-item" href="#getint32"><div class="vael-api-toc-name"><code>getInt32</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></span></div><div class="vael-api-toc-desc">Read a signed 32-bit integer.</div></a>
<a class="vael-api-toc-item" href="#getuint32"><div class="vael-api-toc-name"><code>getUint32</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></span></div><div class="vael-api-toc-desc">Read an unsigned 32-bit integer.</div></a>
<a class="vael-api-toc-item" href="#getint64"><div class="vael-api-toc-name"><code>getInt64</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></span></div><div class="vael-api-toc-desc">Read a signed 64-bit integer as a <code>bigint</code>.</div></a>
<a class="vael-api-toc-item" href="#getuint64"><div class="vael-api-toc-name"><code>getUint64</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></span></div><div class="vael-api-toc-desc">Read an unsigned 64-bit integer as a <code>bigint</code>.</div></a>
<a class="vael-api-toc-item" href="#getfloat32"><div class="vael-api-toc-name"><code>getFloat32</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></span></div><div class="vael-api-toc-desc">Read an <code>f32</code>.</div></a>
<a class="vael-api-toc-item" href="#getfloat64"><div class="vael-api-toc-name"><code>getFloat64</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></span></div><div class="vael-api-toc-desc">Read an <code>f64</code>.</div></a>
<a class="vael-api-toc-item" href="#setint8"><div class="vael-api-toc-name"><code>setInt8</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></span></div><div class="vael-api-toc-desc">Write a signed 8-bit integer.</div></a>
<a class="vael-api-toc-item" href="#setuint8"><div class="vael-api-toc-name"><code>setUint8</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></span></div><div class="vael-api-toc-desc">Write an unsigned 8-bit integer.</div></a>
<a class="vael-api-toc-item" href="#setint16"><div class="vael-api-toc-name"><code>setInt16</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></span></div><div class="vael-api-toc-desc">Write a signed 16-bit integer.</div></a>
<a class="vael-api-toc-item" href="#setuint16"><div class="vael-api-toc-name"><code>setUint16</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></span></div><div class="vael-api-toc-desc">Write an unsigned 16-bit integer.</div></a>
<a class="vael-api-toc-item" href="#setint32"><div class="vael-api-toc-name"><code>setInt32</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></span></div><div class="vael-api-toc-desc">Write a signed 32-bit integer.</div></a>
<a class="vael-api-toc-item" href="#setuint32"><div class="vael-api-toc-name"><code>setUint32</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></span></div><div class="vael-api-toc-desc">Write an unsigned 32-bit integer.</div></a>
<a class="vael-api-toc-item" href="#setint64"><div class="vael-api-toc-name"><code>setInt64</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></span></div><div class="vael-api-toc-desc">Write a signed 64-bit integer.</div></a>
<a class="vael-api-toc-item" href="#setuint64"><div class="vael-api-toc-name"><code>setUint64</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></span></div><div class="vael-api-toc-desc">Write an unsigned 64-bit integer.</div></a>
<a class="vael-api-toc-item" href="#setfloat32"><div class="vael-api-toc-name"><code>setFloat32</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></span></div><div class="vael-api-toc-desc">Write an <code>f32</code>.</div></a>
<a class="vael-api-toc-item" href="#setfloat64"><div class="vael-api-toc-name"><code>setFloat64</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></span></div><div class="vael-api-toc-desc">Write an <code>f64</code>.</div></a>
<a class="vael-api-toc-item" href="#tostring"><div class="vael-api-toc-name"><code>toString</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></span></div><div class="vael-api-toc-desc">Read a NUL-terminated UTF-8 C string, or <code>null</code> for <code>0n</code>.</div></a>
<a class="vael-api-toc-item" href="#toarraybuffer"><div class="vael-api-toc-name"><code>toArrayBuffer</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></span></div><div class="vael-api-toc-desc">Create an <code>ArrayBuffer</code> over a native range.</div></a>
<a class="vael-api-toc-item" href="#tobuffer"><div class="vael-api-toc-name"><code>toBuffer</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></span></div><div class="vael-api-toc-desc">Create a <code>Buffer</code> over a native range.</div></a>
<a class="vael-api-toc-item" href="#getrawpointer"><div class="vael-api-toc-name"><code>getRawPointer</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></span></div><div class="vael-api-toc-desc">Return the native data pointer of a <code>Buffer</code>, <code>ArrayBuffer</code>, or view.</div></a>
<a class="vael-api-toc-item" href="#getcurrenteventloop"><div class="vael-api-toc-name"><code>getCurrentEventLoop</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></span></div><div class="vael-api-toc-desc">Always throws <code>ERR_NOT_IMPLEMENTED</code>.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Classes (1)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#dynamiclibrary"><div class="vael-api-toc-name"><code>DynamicLibrary</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></span></div><div class="vael-api-toc-desc">An opened shared library or the current process symbol namespace.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Interfaces (3)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#ffisignature"><div class="vael-api-toc-name"><code>FfiSignature</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></span></div><div class="vael-api-toc-desc">A function signature. <code>return</code> defaults to <code>&quot;void&quot;</code> when omitted.</div></a>
<a class="vael-api-toc-item" href="#ffidefinitions"><div class="vael-api-toc-name"><code>FfiDefinitions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></span></div><div class="vael-api-toc-desc">A definition map accepted by <code>getFunctions</code>, <code>getSymbols</code>, and <code>dlopen</code>.</div></a>
<a class="vael-api-toc-item" href="#ffidlopenresult"><div class="vael-api-toc-name"><code>FfiDlopenResult</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></span></div><div class="vael-api-toc-desc">A <code>dlopen</code> result.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Type Aliases (1)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#ffitype"><div class="vael-api-toc-name"><code>FfiType</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></span></div><div class="vael-api-toc-desc">A C ABI type name accepted by <code>FfiSignature</code>.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Constants (2)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#suffix"><div class="vael-api-toc-name"><code>suffix</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></span></div><div class="vael-api-toc-desc">Shared-library suffix for the current platform: <code>&quot;dll&quot;</code>, <code>&quot;dylib&quot;</code>, or <code>&quot;so&quot;</code>.</div></a>
<a class="vael-api-toc-item" href="#types"><div class="vael-api-toc-name"><code>types</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></span></div><div class="vael-api-toc-desc">Frozen null-prototype map of the 20 canonical type names.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Default Export (1)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#default-export-1"><div class="vael-api-toc-name"><code>default export</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></span></div><div class="vael-api-toc-desc">The default export is the module namespace object.</div></a>
</div></div>
</div>

## Functions

### dlopen

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.17</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> dlopen(path: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>, definitions?: <a class="vael-type-link" href="#ffidefinitions">FfiDefinitions</a>): <a class="vael-type-link" href="#ffidlopenresult">FfiDlopenResult</a>;</code></pre>

Open a library and optionally resolve a function set.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>definitions</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#ffidefinitions">FfiDefinitions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#ffidlopenresult">FfiDlopenResult</a></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { dlopen } from "node:ffi";
const opened = dlopen(null);
opened[Symbol.dispose]();
```

### dlclose

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.17</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> dlclose(handle: <a class="vael-type-link" href="#dynamiclibrary">DynamicLibrary</a>): <span class="vael-tok-kw">void</span>;</code></pre>

Close a library handle.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>handle</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#dynamiclibrary">DynamicLibrary</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { dlclose, dlopen } from "node:ffi";
const opened = dlopen(null);
dlclose(opened.lib);
```

### dlsym

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.17</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> dlsym(handle: <a class="vael-type-link" href="#dynamiclibrary">DynamicLibrary</a>, <span class="vael-tok-kw">symbol</span>: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">bigint</span>;</code></pre>

Resolve a symbol from a library handle.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>handle</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#dynamiclibrary">DynamicLibrary</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>symbol</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">bigint</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { dlsym, dlopen } from "node:ffi";
const opened = dlopen(null);
const pointer = dlsym(opened.lib, "strlen");
```

### exportArrayBuffer

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.17</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> exportArrayBuffer(source: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a>, data: <span class="vael-tok-kw">bigint</span>, len: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Copy an `ArrayBuffer` into a native address.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>source</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>data</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">bigint</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>len</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { exportArrayBuffer } from "node:ffi";
exportArrayBuffer(new Uint8Array([1, 2, 3]).buffer, 1n, 3);
```

### exportArrayBufferView

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.17</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> exportArrayBufferView(source: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a>, data: <span class="vael-tok-kw">bigint</span>, len: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Copy an `ArrayBufferView` into a native address.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>source</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>data</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">bigint</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>len</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { exportArrayBufferView } from "node:ffi";
exportArrayBufferView(new Uint8Array([1, 2, 3]), 1n, 3);
```

### exportString

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.17</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> exportString(
  source: <span class="vael-tok-kw">string</span>,
  data: <span class="vael-tok-kw">bigint</span>,
  len: <span class="vael-tok-kw">number</span>,
  encoding?: <span class="vael-tok-kw">string</span>,
): <span class="vael-tok-kw">void</span>;</code></pre>

Encode a string with a trailing NUL and copy it into a native address.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>source</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>data</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">bigint</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>len</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>encoding</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { exportString } from "node:ffi";
exportString("vaeljs", 1n, 7);
```

### exportBuffer

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.17</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> exportBuffer(source: <a class="vael-type-link" href="/modules/node-buffer/#buffer">Buffer</a>, data: <span class="vael-tok-kw">bigint</span>, len: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Copy a `Buffer` into a native address.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>source</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="/modules/node-buffer/#buffer">Buffer</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>data</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">bigint</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>len</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { exportBuffer } from "node:ffi";
exportBuffer(Buffer.from([1, 2, 3]), 1n, 3);
```

### getInt8

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.17</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> getInt8(pointer: <span class="vael-tok-kw">bigint</span>, offset?: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">number</span>;</code></pre>

Read a signed 8-bit integer.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>pointer</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">bigint</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>offset</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { getInt8 } from "node:ffi";
const value = getInt8(1n);
```

### getUint8

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.17</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> getUint8(pointer: <span class="vael-tok-kw">bigint</span>, offset?: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">number</span>;</code></pre>

Read an unsigned 8-bit integer.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>pointer</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">bigint</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>offset</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { getUint8 } from "node:ffi";
const value = getUint8(1n);
```

### getInt16

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.17</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> getInt16(pointer: <span class="vael-tok-kw">bigint</span>, offset?: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">number</span>;</code></pre>

Read a signed 16-bit integer.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>pointer</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">bigint</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>offset</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { getInt16 } from "node:ffi";
const value = getInt16(1n);
```

### getUint16

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.17</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> getUint16(pointer: <span class="vael-tok-kw">bigint</span>, offset?: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">number</span>;</code></pre>

Read an unsigned 16-bit integer.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>pointer</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">bigint</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>offset</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { getUint16 } from "node:ffi";
const value = getUint16(1n);
```

### getInt32

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.17</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> getInt32(pointer: <span class="vael-tok-kw">bigint</span>, offset?: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">number</span>;</code></pre>

Read a signed 32-bit integer.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>pointer</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">bigint</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>offset</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { getInt32 } from "node:ffi";
const value = getInt32(1n);
```

### getUint32

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.17</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> getUint32(pointer: <span class="vael-tok-kw">bigint</span>, offset?: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">number</span>;</code></pre>

Read an unsigned 32-bit integer.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>pointer</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">bigint</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>offset</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { getUint32 } from "node:ffi";
const value = getUint32(1n);
```

### getInt64

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.17</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> getInt64(pointer: <span class="vael-tok-kw">bigint</span>, offset?: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">bigint</span>;</code></pre>

Read a signed 64-bit integer as a `bigint`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>pointer</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">bigint</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>offset</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">bigint</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { getInt64 } from "node:ffi";
const value = getInt64(1n);
```

### getUint64

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.17</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> getUint64(pointer: <span class="vael-tok-kw">bigint</span>, offset?: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">bigint</span>;</code></pre>

Read an unsigned 64-bit integer as a `bigint`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>pointer</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">bigint</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>offset</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">bigint</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { getUint64 } from "node:ffi";
const value = getUint64(1n);
```

### getFloat32

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.17</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> getFloat32(pointer: <span class="vael-tok-kw">bigint</span>, offset?: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">number</span>;</code></pre>

Read an `f32`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>pointer</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">bigint</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>offset</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { getFloat32 } from "node:ffi";
const value = getFloat32(1n);
```

### getFloat64

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.17</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> getFloat64(pointer: <span class="vael-tok-kw">bigint</span>, offset?: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">number</span>;</code></pre>

Read an `f64`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>pointer</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">bigint</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>offset</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { getFloat64 } from "node:ffi";
const value = getFloat64(1n);
```

### setInt8

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.17</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> setInt8(pointer: <span class="vael-tok-kw">bigint</span>, offset: <span class="vael-tok-kw">number</span>, value: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Write a signed 8-bit integer.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>pointer</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">bigint</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>offset</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { setInt8 } from "node:ffi";
setInt8(1n, 0, -7);
```

### setUint8

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.17</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> setUint8(pointer: <span class="vael-tok-kw">bigint</span>, offset: <span class="vael-tok-kw">number</span>, value: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Write an unsigned 8-bit integer.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>pointer</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">bigint</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>offset</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { setUint8 } from "node:ffi";
setUint8(1n, 0, 250);
```

### setInt16

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.17</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> setInt16(pointer: <span class="vael-tok-kw">bigint</span>, offset: <span class="vael-tok-kw">number</span>, value: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Write a signed 16-bit integer.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>pointer</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">bigint</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>offset</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { setInt16 } from "node:ffi";
setInt16(1n, 0, -1234);
```

### setUint16

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.17</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> setUint16(pointer: <span class="vael-tok-kw">bigint</span>, offset: <span class="vael-tok-kw">number</span>, value: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Write an unsigned 16-bit integer.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>pointer</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">bigint</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>offset</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { setUint16 } from "node:ffi";
setUint16(1n, 0, 65000);
```

### setInt32

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.17</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> setInt32(pointer: <span class="vael-tok-kw">bigint</span>, offset: <span class="vael-tok-kw">number</span>, value: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Write a signed 32-bit integer.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>pointer</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">bigint</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>offset</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { setInt32 } from "node:ffi";
setInt32(1n, 0, -123456);
```

### setUint32

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.17</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> setUint32(pointer: <span class="vael-tok-kw">bigint</span>, offset: <span class="vael-tok-kw">number</span>, value: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Write an unsigned 32-bit integer.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>pointer</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">bigint</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>offset</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { setUint32 } from "node:ffi";
setUint32(1n, 0, 4000000000);
```

### setInt64

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.17</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> setInt64(pointer: <span class="vael-tok-kw">bigint</span>, offset: <span class="vael-tok-kw">number</span>, value: <span class="vael-tok-kw">bigint</span> | <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Write a signed 64-bit integer.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>pointer</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">bigint</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>offset</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">bigint</span> | <span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { setInt64 } from "node:ffi";
setInt64(1n, 0, -9000000000n);
```

### setUint64

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.17</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> setUint64(pointer: <span class="vael-tok-kw">bigint</span>, offset: <span class="vael-tok-kw">number</span>, value: <span class="vael-tok-kw">bigint</span> | <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Write an unsigned 64-bit integer.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>pointer</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">bigint</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>offset</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">bigint</span> | <span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { setUint64 } from "node:ffi";
setUint64(1n, 0, 18446744073709551615n);
```

### setFloat32

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.17</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> setFloat32(pointer: <span class="vael-tok-kw">bigint</span>, offset: <span class="vael-tok-kw">number</span>, value: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Write an `f32`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>pointer</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">bigint</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>offset</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { setFloat32 } from "node:ffi";
setFloat32(1n, 0, 1.5);
```

### setFloat64

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.17</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> setFloat64(pointer: <span class="vael-tok-kw">bigint</span>, offset: <span class="vael-tok-kw">number</span>, value: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Write an `f64`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>pointer</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">bigint</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>offset</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { setFloat64 } from "node:ffi";
setFloat64(1n, 0, -2.25);
```

### toString

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.17</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> toString(pointer: <span class="vael-tok-kw">bigint</span>): <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;</code></pre>

Read a NUL-terminated UTF-8 C string, or `null` for `0n`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>pointer</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">bigint</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { toString } from "node:ffi";
const text = toString(1n);
```

### toArrayBuffer

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.17</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> toArrayBuffer(pointer: <span class="vael-tok-kw">bigint</span>, length: <span class="vael-tok-kw">number</span>, copy?: <span class="vael-tok-kw">boolean</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a>;</code></pre>

Create an `ArrayBuffer` over a native range.

`copy` defaults to `true`. With `copy: false`, the returned buffer aliases
native memory and the caller must keep that allocation alive; QuickJS uses
a no-op free callback and V8 uses a non-owning backing store.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>pointer</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">bigint</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>length</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>copy</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { toArrayBuffer } from "node:ffi";
const buffer = toArrayBuffer(1n, 4, true);
```

### toBuffer

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.17</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> toBuffer(pointer: <span class="vael-tok-kw">bigint</span>, length: <span class="vael-tok-kw">number</span>, copy?: <span class="vael-tok-kw">boolean</span>): <a class="vael-type-link" href="/modules/node-buffer/#buffer">Buffer</a>;</code></pre>

Create a `Buffer` over a native range.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>pointer</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">bigint</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>length</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>copy</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="/modules/node-buffer/#buffer">Buffer</a></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { toBuffer } from "node:ffi";
const buffer = toBuffer(1n, 4, true);
```

### getRawPointer

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.17</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> getRawPointer(
  source: <a class="vael-type-link" href="/modules/node-buffer/#buffer">Buffer</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/SharedArrayBuffer" target="_blank" rel="noopener">SharedArrayBuffer</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a>,
): <span class="vael-tok-kw">bigint</span>;</code></pre>

Return the native data pointer of a `Buffer`, `ArrayBuffer`, or view.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>source</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="/modules/node-buffer/#buffer">Buffer</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/SharedArrayBuffer" target="_blank" rel="noopener">SharedArrayBuffer</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">bigint</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { getRawPointer } from "node:ffi";
const pointer = getRawPointer(Buffer.from([1, 2, 3]));
```

### getCurrentEventLoop

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.17</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> getCurrentEventLoop(): <span class="vael-tok-kw">bigint</span>;</code></pre>

Always throws `ERR_NOT_IMPLEMENTED`.

VaelJS has no `uv_loop_t*`; returning a dummy pointer would be unsafe.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">bigint</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { getCurrentEventLoop } from "node:ffi";
getCurrentEventLoop(); // throws ERR_NOT_IMPLEMENTED
```

## Classes

### DynamicLibrary

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.17</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> DynamicLibrary {
  <span class="vael-tok-kw">constructor</span>(path: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>);
  <span class="vael-tok-kw">readonly</span> path: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;
  <span class="vael-tok-kw">readonly</span> symbols: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#readonlytype" target="_blank" rel="noopener">Readonly</a>&lt;<a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">bigint</span>&gt;&gt;;
  <span class="vael-tok-kw">readonly</span> functions: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#readonlytype" target="_blank" rel="noopener">Readonly</a>&lt;<a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, (...args: <span class="vael-tok-kw">unknown</span>[]) =&gt; <span class="vael-tok-kw">unknown</span>&gt;&gt;;
  close(): <span class="vael-tok-kw">void</span>;
  [Symbol.dispose](): <span class="vael-tok-kw">void</span>;
  getSymbol(name: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">bigint</span>;
  getSymbols(definitions?: <a class="vael-type-link" href="#ffidefinitions">FfiDefinitions</a>): <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#readonlytype" target="_blank" rel="noopener">Readonly</a>&lt;<a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">bigint</span>&gt;&gt;;
  getFunction(name: <span class="vael-tok-kw">string</span>, signature: <a class="vael-type-link" href="#ffisignature">FfiSignature</a>): (...args: <span class="vael-tok-kw">unknown</span>[]) =&gt; <span class="vael-tok-kw">unknown</span>;
  toFunction(pointer: <span class="vael-tok-kw">bigint</span>, signature: <a class="vael-type-link" href="#ffisignature">FfiSignature</a>): (...args: <span class="vael-tok-kw">unknown</span>[]) =&gt; <span class="vael-tok-kw">unknown</span>;
  getFunctions(definitions?: <a class="vael-type-link" href="#ffidefinitions">FfiDefinitions</a>): <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#readonlytype" target="_blank" rel="noopener">Readonly</a>&lt;<a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, (...args: <span class="vael-tok-kw">unknown</span>[]) =&gt; <span class="vael-tok-kw">unknown</span>&gt;&gt;;
  registerCallback(signature: <a class="vael-type-link" href="#ffisignature">FfiSignature</a>, fn: (...args: <span class="vael-tok-kw">unknown</span>[]) =&gt; <span class="vael-tok-kw">unknown</span>): <span class="vael-tok-kw">bigint</span>;
  unregisterCallback(pointer: <span class="vael-tok-kw">bigint</span>): <span class="vael-tok-kw">void</span>;
  refCallback(pointer: <span class="vael-tok-kw">bigint</span>): <span class="vael-tok-kw">void</span>;
  unrefCallback(pointer: <span class="vael-tok-kw">bigint</span>): <span class="vael-tok-kw">void</span>;
}</code></pre>

An opened shared library or the current process symbol namespace.

`path` is `null` for `new DynamicLibrary(null)`.

<div class="vael-api-sublabel">Example</div>

```ts
import { DynamicLibrary } from "node:ffi";
const lib = new DynamicLibrary(null);
lib.close();
```

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code><span class="vael-tok-kw">constructor</span>(path: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>);</code></pre>

Open a shared library, or the current process symbol namespace when
`path` is `null`.

Throws `ERR_INVALID_ARG_TYPE` for a non-string/non-null path,
`ERR_FFI_CALL_FAILED` when the loader refuses the image, and
`ERR_ACCESS_DENIED` when runtime policy denies native FFI.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { DynamicLibrary } from "node:ffi";
const lib = new DynamicLibrary(null);
lib.close();
```

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>path</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span></code></td><td>The path passed to the constructor (<code>null</code> for the process namespace).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></td></tr><tr><td><code>symbols</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#readonlytype" target="_blank" rel="noopener">Readonly</a>&lt;<a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">bigint</span>&gt;&gt;</code></td><td>Cached symbol pointers keyed by symbol name.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></td></tr><tr><td><code>functions</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#readonlytype" target="_blank" rel="noopener">Readonly</a>&lt;<a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, (...args: <span class="vael-tok-kw">unknown</span>[]) =&gt; <span class="vael-tok-kw">unknown</span>&gt;&gt;</code></td><td>Cached function wrappers created by this library.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### DynamicLibrary.close

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.17</span></div>
<pre class="vael-sig"><code>close(): <span class="vael-tok-kw">void</span>;</code></pre>

Close the library and invalidate this handle.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
const lib = new DynamicLibrary(null);
lib.close();
```

#### DynamicLibrary.[Symbol.dispose]

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.17</span></div>
<pre class="vael-sig"><code>[Symbol.dispose](): <span class="vael-tok-kw">void</span>;</code></pre>

`close()` for `using` declarations.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
using lib = new DynamicLibrary(null);
```

#### DynamicLibrary.getSymbol

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.17</span></div>
<pre class="vael-sig"><code>getSymbol(name: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">bigint</span>;</code></pre>

Resolve one symbol to a native function/object address.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">bigint</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
const lib = new DynamicLibrary(null);
const pointer = lib.getSymbol("strlen");
```

#### DynamicLibrary.getSymbols

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.17</span></div>
<pre class="vael-sig"><code>getSymbols(definitions?: <a class="vael-type-link" href="#ffidefinitions">FfiDefinitions</a>): <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#readonlytype" target="_blank" rel="noopener">Readonly</a>&lt;<a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">bigint</span>&gt;&gt;;</code></pre>

Resolve several symbols and optionally cache their signatures.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>definitions</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#ffidefinitions">FfiDefinitions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#readonlytype" target="_blank" rel="noopener">Readonly</a>&lt;<a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">bigint</span>&gt;&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
const lib = new DynamicLibrary(null);
const symbols = lib.getSymbols();
```

#### DynamicLibrary.getFunction

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.17</span></div>
<pre class="vael-sig"><code>getFunction(name: <span class="vael-tok-kw">string</span>, signature: <a class="vael-type-link" href="#ffisignature">FfiSignature</a>): (...args: <span class="vael-tok-kw">unknown</span>[]) =&gt; <span class="vael-tok-kw">unknown</span>;</code></pre>

Resolve and wrap one function, caching the wrapper by name.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>signature</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#ffisignature">FfiSignature</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">(...args: <span class="vael-tok-kw">unknown</span>[]) =&gt; <span class="vael-tok-kw">unknown</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
const lib = new DynamicLibrary(null);
const strlen = lib.getFunction("strlen", { arguments: ["string"], return: "int32" });
```

#### DynamicLibrary.toFunction

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.17</span></div>
<pre class="vael-sig"><code>toFunction(pointer: <span class="vael-tok-kw">bigint</span>, signature: <a class="vael-type-link" href="#ffisignature">FfiSignature</a>): (...args: <span class="vael-tok-kw">unknown</span>[]) =&gt; <span class="vael-tok-kw">unknown</span>;</code></pre>

Wrap an arbitrary function pointer.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>pointer</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">bigint</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>signature</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#ffisignature">FfiSignature</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">(...args: <span class="vael-tok-kw">unknown</span>[]) =&gt; <span class="vael-tok-kw">unknown</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
const lib = new DynamicLibrary(null);
const fn = lib.toFunction(lib.getSymbol("strlen"), {
  arguments: ["string"],
  return: "int32",
});
```

#### DynamicLibrary.getFunctions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.17</span></div>
<pre class="vael-sig"><code>getFunctions(definitions?: <a class="vael-type-link" href="#ffidefinitions">FfiDefinitions</a>): <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#readonlytype" target="_blank" rel="noopener">Readonly</a>&lt;<a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, (...args: <span class="vael-tok-kw">unknown</span>[]) =&gt; <span class="vael-tok-kw">unknown</span>&gt;&gt;;</code></pre>

Resolve and wrap several functions.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>definitions</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#ffidefinitions">FfiDefinitions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#readonlytype" target="_blank" rel="noopener">Readonly</a>&lt;<a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, (...args: <span class="vael-tok-kw">unknown</span>[]) =&gt; <span class="vael-tok-kw">unknown</span>&gt;&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
const lib = new DynamicLibrary(null);
const functions = lib.getFunctions();
```

#### DynamicLibrary.registerCallback

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.17</span></div>
<pre class="vael-sig"><code>registerCallback(signature: <a class="vael-type-link" href="#ffisignature">FfiSignature</a>, fn: (...args: <span class="vael-tok-kw">unknown</span>[]) =&gt; <span class="vael-tok-kw">unknown</span>): <span class="vael-tok-kw">bigint</span>;</code></pre>

Register a JavaScript function as a native libffi closure.

The callback runs on the thread that registered it. A foreign-thread
call returns zeroed storage and never enters the JavaScript engine.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>signature</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#ffisignature">FfiSignature</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>fn</code></td><td><code class="vael-type-inline">(...args: <span class="vael-tok-kw">unknown</span>[]) =&gt; <span class="vael-tok-kw">unknown</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">bigint</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
const lib = new DynamicLibrary(null);
const pointer = lib.registerCallback(
  { arguments: ["pointer", "pointer"], return: "int32" },
  () => 0,
);
```

#### DynamicLibrary.unregisterCallback

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.17</span></div>
<pre class="vael-sig"><code>unregisterCallback(pointer: <span class="vael-tok-kw">bigint</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Unregister a callback and invalidate its pointer.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>pointer</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">bigint</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
const lib = new DynamicLibrary(null);
const pointer = lib.registerCallback({ arguments: [], return: "void" }, () => {});
lib.unregisterCallback(pointer);
```

#### DynamicLibrary.refCallback

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.17</span></div>
<pre class="vael-sig"><code>refCallback(pointer: <span class="vael-tok-kw">bigint</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Keep the event loop alive while the callback is registered.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>pointer</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">bigint</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
const lib = new DynamicLibrary(null);
const pointer = lib.registerCallback({ arguments: [], return: "void" }, () => {});
lib.refCallback(pointer);
```

#### DynamicLibrary.unrefCallback

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.17</span></div>
<pre class="vael-sig"><code>unrefCallback(pointer: <span class="vael-tok-kw">bigint</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Allow the event loop to exit while the callback remains registered.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>pointer</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">bigint</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
const lib = new DynamicLibrary(null);
const pointer = lib.registerCallback({ arguments: [], return: "void" }, () => {});
lib.unrefCallback(pointer);
```

## Interfaces

### FfiSignature

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.17</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> FfiSignature {
  <span class="vael-tok-kw">readonly</span> arguments: <span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#ffitype">FfiType</a>[];
  <span class="vael-tok-kw">readonly</span> return?: <a class="vael-type-link" href="#ffitype">FfiType</a>;
}</code></pre>

A function signature. `return` defaults to `"void"` when omitted.

`void` is not a valid argument type; use an empty `arguments` array for a
no-argument function.

<div class="vael-api-sublabel">Example</div>

```ts
const signature = { arguments: ["int32", "int32"], return: "int32" } as const;
```

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>arguments</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#ffitype">FfiType</a>[]</code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></td></tr><tr><td><code>return</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#ffitype">FfiType</a></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></td></tr></tbody></table></div>

### FfiDefinitions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.17</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> FfiDefinitions {
  <span class="vael-tok-kw">readonly</span> [name: <span class="vael-tok-kw">string</span>]: <a class="vael-type-link" href="#ffisignature">FfiSignature</a>;
}</code></pre>

A definition map accepted by `getFunctions`, `getSymbols`, and `dlopen`.

<div class="vael-api-sublabel">Example</div>

```ts
const definitions = { strlen: { arguments: ["string"], return: "int32" } };
```

### FfiDlopenResult

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.17</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> FfiDlopenResult {
  <span class="vael-tok-kw">readonly</span> lib: <a class="vael-type-link" href="#dynamiclibrary">DynamicLibrary</a>;
  <span class="vael-tok-kw">readonly</span> functions: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#readonlytype" target="_blank" rel="noopener">Readonly</a>&lt;<a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, (...args: <span class="vael-tok-kw">unknown</span>[]) =&gt; <span class="vael-tok-kw">unknown</span>&gt;&gt;;
  [Symbol.dispose](): <span class="vael-tok-kw">void</span>;
}</code></pre>

A `dlopen` result.

<div class="vael-api-sublabel">Example</div>

```ts
import { dlopen } from "node:ffi";
const opened = dlopen(null);
opened[Symbol.dispose]();
```

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>lib</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#dynamiclibrary">DynamicLibrary</a></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></td></tr><tr><td><code>functions</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#readonlytype" target="_blank" rel="noopener">Readonly</a>&lt;<a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, (...args: <span class="vael-tok-kw">unknown</span>[]) =&gt; <span class="vael-tok-kw">unknown</span>&gt;&gt;</code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### FfiDlopenResult.[Symbol.dispose]

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.17</span></div>
<pre class="vael-sig"><code>[Symbol.dispose](): <span class="vael-tok-kw">void</span>;</code></pre>

Close the opened library.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
const opened = dlopen(null);
opened[Symbol.dispose]();
```

## Type Aliases

### FfiType

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.17</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> FfiType =
  | <span class="vael-tok-str">&quot;void&quot;</span>
  | <span class="vael-tok-str">&quot;pointer&quot;</span>
  | <span class="vael-tok-str">&quot;buffer&quot;</span>
  | <span class="vael-tok-str">&quot;arraybuffer&quot;</span>
  | <span class="vael-tok-str">&quot;function&quot;</span>
  | <span class="vael-tok-str">&quot;bool&quot;</span>
  | <span class="vael-tok-str">&quot;char&quot;</span>
  | <span class="vael-tok-str">&quot;string&quot;</span>
  | <span class="vael-tok-str">&quot;float&quot;</span>
  | <span class="vael-tok-str">&quot;double&quot;</span>
  | <span class="vael-tok-str">&quot;int8&quot;</span>
  | <span class="vael-tok-str">&quot;uint8&quot;</span>
  | <span class="vael-tok-str">&quot;int16&quot;</span>
  | <span class="vael-tok-str">&quot;uint16&quot;</span>
  | <span class="vael-tok-str">&quot;int32&quot;</span>
  | <span class="vael-tok-str">&quot;uint32&quot;</span>
  | <span class="vael-tok-str">&quot;int64&quot;</span>
  | <span class="vael-tok-str">&quot;uint64&quot;</span>
  | <span class="vael-tok-str">&quot;float32&quot;</span>
  | <span class="vael-tok-str">&quot;float64&quot;</span>;</code></pre>

A C ABI type name accepted by `FfiSignature`.

## Constants

### suffix

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.17</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> suffix: <span class="vael-tok-str">&quot;dll&quot;</span> | <span class="vael-tok-str">&quot;dylib&quot;</span> | <span class="vael-tok-str">&quot;so&quot;</span>;</code></pre>

Shared-library suffix for the current platform: `"dll"`, `"dylib"`, or `"so"`.

<div class="vael-api-sublabel">Example</div>

```ts
import { suffix } from "node:ffi";
console.log(suffix);
```

### types

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.17</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> types: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#readonlytype" target="_blank" rel="noopener">Readonly</a>&lt;{
  VOID: <span class="vael-tok-str">&quot;void&quot;</span>;
  POINTER: <span class="vael-tok-str">&quot;pointer&quot;</span>;
  BUFFER: <span class="vael-tok-str">&quot;buffer&quot;</span>;
  ARRAY_BUFFER: <span class="vael-tok-str">&quot;arraybuffer&quot;</span>;
  FUNCTION: <span class="vael-tok-str">&quot;function&quot;</span>;
  BOOL: <span class="vael-tok-str">&quot;bool&quot;</span>;
  CHAR: <span class="vael-tok-str">&quot;char&quot;</span>;
  STRING: <span class="vael-tok-str">&quot;string&quot;</span>;
  FLOAT: <span class="vael-tok-str">&quot;float&quot;</span>;
  DOUBLE: <span class="vael-tok-str">&quot;double&quot;</span>;
  INT_8: <span class="vael-tok-str">&quot;int8&quot;</span>;
  UINT_8: <span class="vael-tok-str">&quot;uint8&quot;</span>;
  INT_16: <span class="vael-tok-str">&quot;int16&quot;</span>;
  UINT_16: <span class="vael-tok-str">&quot;uint16&quot;</span>;
  INT_32: <span class="vael-tok-str">&quot;int32&quot;</span>;
  UINT_32: <span class="vael-tok-str">&quot;uint32&quot;</span>;
  INT_64: <span class="vael-tok-str">&quot;int64&quot;</span>;
  UINT_64: <span class="vael-tok-str">&quot;uint64&quot;</span>;
  FLOAT_32: <span class="vael-tok-str">&quot;float32&quot;</span>;
  FLOAT_64: <span class="vael-tok-str">&quot;float64&quot;</span>;
}&gt;;</code></pre>

Frozen null-prototype map of the 20 canonical type names.

<div class="vael-api-sublabel">Example</div>

```ts
import { types } from "node:ffi";
console.log(types.INT_32);
```

## Default Export

### default export

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">default</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.17</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">const</span> ffi: {
  DynamicLibrary: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#dynamiclibrary">DynamicLibrary</a>;
  dlopen: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#dlopen">dlopen</a>;
  dlclose: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#dlclose">dlclose</a>;
  dlsym: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#dlsym">dlsym</a>;
  exportArrayBuffer: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#exportarraybuffer">exportArrayBuffer</a>;
  exportArrayBufferView: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#exportarraybufferview">exportArrayBufferView</a>;
  exportString: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#exportstring">exportString</a>;
  exportBuffer: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#exportbuffer">exportBuffer</a>;
  getInt8: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#getint8">getInt8</a>;
  getUint8: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#getuint8">getUint8</a>;
  getInt16: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#getint16">getInt16</a>;
  getUint16: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#getuint16">getUint16</a>;
  getInt32: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#getint32">getInt32</a>;
  getUint32: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#getuint32">getUint32</a>;
  getInt64: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#getint64">getInt64</a>;
  getUint64: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#getuint64">getUint64</a>;
  getFloat32: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#getfloat32">getFloat32</a>;
  getFloat64: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#getfloat64">getFloat64</a>;
  getCurrentEventLoop: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#getcurrenteventloop">getCurrentEventLoop</a>;
  getRawPointer: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#getrawpointer">getRawPointer</a>;
  setInt8: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#setint8">setInt8</a>;
  setUint8: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#setuint8">setUint8</a>;
  setInt16: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#setint16">setInt16</a>;
  setUint16: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#setuint16">setUint16</a>;
  setInt32: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#setint32">setInt32</a>;
  setUint32: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#setuint32">setUint32</a>;
  setInt64: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#setint64">setInt64</a>;
  setUint64: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#setuint64">setUint64</a>;
  setFloat32: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#setfloat32">setFloat32</a>;
  setFloat64: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#setfloat64">setFloat64</a>;
  suffix: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#suffix">suffix</a>;
  toString: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#tostring">toString</a>;
  toArrayBuffer: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#toarraybuffer">toArrayBuffer</a>;
  toBuffer: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#tobuffer">toBuffer</a>;
  types: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#types">types</a>;
};
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">default</span> ffi;</code></pre>

The default export is the module namespace object.
