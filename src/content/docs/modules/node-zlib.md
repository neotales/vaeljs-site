---
title: "node:zlib"
description: "Node-compatible synchronous, callback, and streaming zlib compression (`node:zlib`)."
---

Node-compatible synchronous, callback, and streaming zlib compression (`node:zlib`).

Synchronous APIs, including `brotliCompressSync` and `brotliDecompressSync`,
are available in `vjs` and `vjs-lite`, including `wasm32`. Callback and
streaming APIs are native-only (not available on `wasm32`). Enabled by
default unless `--no-node-compat` is passed.

<div class="vael-api-header-card">
  <div class="vael-api-header-row">
    <span class="vael-api-spec"><code>import ... from "node:zlib"</code></span>
    <div class="vael-api-pills"><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span> <span class="vael-pill vael-pill-v8">vjs (V8)</span> <span class="vael-pill vael-pill-lite">vjs-lite (QuickJS)</span></div>
  </div>
  <div class="vael-api-feature"><strong>Cargo feature:</strong> <code>node-compat</code> (enabled by default; disable with <code>--no-node-compat</code>)</div>
  <div class="vael-api-note">Synchronous <code>*Sync</code> helpers, <code>crc32</code>, callback-async, and streaming zlib APIs run on both <code>vjs</code> and native <code>vjs-lite</code> (<code>HostReactor</code>); not available on <code>wasm32</code>.</div>
</div>

## Example

```ts
import { gzipSync, gunzipSync } from "node:zlib";

const compressed = gzipSync("hello vaeljs");
console.log(gunzipSync(compressed).toString());
```

<div class="vael-api-toc">
<div class="vael-api-toc-title">API Symbols</div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Functions (34)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#gzipsync"><div class="vael-api-toc-name"><code>gzipSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Synchronously compress <code>buf</code> with gzip.</div></a>
<a class="vael-api-toc-item" href="#gunzipsync"><div class="vael-api-toc-name"><code>gunzipSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Synchronously decompress gzip data in <code>buf</code>.</div></a>
<a class="vael-api-toc-item" href="#deflatesync"><div class="vael-api-toc-name"><code>deflateSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Synchronously compress <code>buf</code> with zlib deflate.</div></a>
<a class="vael-api-toc-item" href="#inflatesync"><div class="vael-api-toc-name"><code>inflateSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Synchronously decompress zlib deflate data in <code>buf</code>.</div></a>
<a class="vael-api-toc-item" href="#deflaterawsync"><div class="vael-api-toc-name"><code>deflateRawSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Synchronously compress <code>buf</code> with raw deflate (no zlib/gzip header).</div></a>
<a class="vael-api-toc-item" href="#inflaterawsync"><div class="vael-api-toc-name"><code>inflateRawSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Synchronously decompress raw deflate data in <code>buf</code>.</div></a>
<a class="vael-api-toc-item" href="#unzipsync"><div class="vael-api-toc-name"><code>unzipSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Synchronously decompress gzip- or deflate-compressed data (auto-detecting header).</div></a>
<a class="vael-api-toc-item" href="#crc32"><div class="vael-api-toc-name"><code>crc32</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Compute an unsigned 32-bit CRC-32 checksum over <code>data</code>.</div></a>
<a class="vael-api-toc-item" href="#gzip"><div class="vael-api-toc-name"><code>gzip</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Asynchronously compress <code>buf</code> with gzip and invoke <code>callback</code>.</div></a>
<a class="vael-api-toc-item" href="#gunzip"><div class="vael-api-toc-name"><code>gunzip</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Asynchronously decompress gzip data in <code>buf</code> and invoke <code>callback</code>.</div></a>
<a class="vael-api-toc-item" href="#deflate"><div class="vael-api-toc-name"><code>deflate</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Asynchronously compress <code>buf</code> with zlib deflate and invoke <code>callback</code>.</div></a>
<a class="vael-api-toc-item" href="#inflate"><div class="vael-api-toc-name"><code>inflate</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Asynchronously decompress zlib deflate data in <code>buf</code> and invoke <code>callback</code>.</div></a>
<a class="vael-api-toc-item" href="#deflateraw"><div class="vael-api-toc-name"><code>deflateRaw</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Asynchronously compress <code>buf</code> with raw deflate and invoke <code>callback</code>.</div></a>
<a class="vael-api-toc-item" href="#inflateraw"><div class="vael-api-toc-name"><code>inflateRaw</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Asynchronously decompress raw deflate data in <code>buf</code> and invoke <code>callback</code>.</div></a>
<a class="vael-api-toc-item" href="#unzip"><div class="vael-api-toc-name"><code>unzip</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Asynchronously decompress gzip- or deflate-compressed data and invoke <code>callback</code>.</div></a>
<a class="vael-api-toc-item" href="#creategzip"><div class="vael-api-toc-name"><code>createGzip</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Create an incremental gzip compression transform.</div></a>
<a class="vael-api-toc-item" href="#creategunzip"><div class="vael-api-toc-name"><code>createGunzip</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Create an incremental gzip decompression transform.</div></a>
<a class="vael-api-toc-item" href="#createdeflate"><div class="vael-api-toc-name"><code>createDeflate</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Create a streaming zlib deflate compression transform stream.</div></a>
<a class="vael-api-toc-item" href="#createinflate"><div class="vael-api-toc-name"><code>createInflate</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Create a streaming zlib inflate decompression transform stream.</div></a>
<a class="vael-api-toc-item" href="#createdeflateraw"><div class="vael-api-toc-name"><code>createDeflateRaw</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Create a streaming raw deflate compression transform stream.</div></a>
<a class="vael-api-toc-item" href="#createinflateraw"><div class="vael-api-toc-name"><code>createInflateRaw</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Create a streaming raw inflate decompression transform stream.</div></a>
<a class="vael-api-toc-item" href="#createunzip"><div class="vael-api-toc-name"><code>createUnzip</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Create a streaming auto-detecting gzip/deflate decompression transform stream.</div></a>
<a class="vael-api-toc-item" href="#brotlicompresssync"><div class="vael-api-toc-name"><code>brotliCompressSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.12</span></span></div><div class="vael-api-toc-desc">Synchronously compress <code>buf</code> with Brotli.</div></a>
<a class="vael-api-toc-item" href="#brotlidecompresssync"><div class="vael-api-toc-name"><code>brotliDecompressSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.12</span></span></div><div class="vael-api-toc-desc">Synchronously decompress Brotli data in <code>buf</code>.</div></a>
<a class="vael-api-toc-item" href="#brotlicompress"><div class="vael-api-toc-name"><code>brotliCompress</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.12</span></span></div><div class="vael-api-toc-desc">Asynchronously compress <code>buf</code> with Brotli and invoke <code>callback</code>.</div></a>
<a class="vael-api-toc-item" href="#brotlidecompress"><div class="vael-api-toc-name"><code>brotliDecompress</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.12</span></span></div><div class="vael-api-toc-desc">Asynchronously decompress Brotli data and invoke <code>callback</code>.</div></a>
<a class="vael-api-toc-item" href="#createbrotlicompress"><div class="vael-api-toc-name"><code>createBrotliCompress</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.12</span></span></div><div class="vael-api-toc-desc">Create an incremental Brotli compression transform.</div></a>
<a class="vael-api-toc-item" href="#createbrotlidecompress"><div class="vael-api-toc-name"><code>createBrotliDecompress</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.12</span></span></div><div class="vael-api-toc-desc">Create an incremental Brotli decompression transform.</div></a>
<a class="vael-api-toc-item" href="#zstdcompresssync"><div class="vael-api-toc-name"><code>zstdCompressSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Synchronously compress <code>buf</code> with Zstandard.</div></a>
<a class="vael-api-toc-item" href="#zstddecompresssync"><div class="vael-api-toc-name"><code>zstdDecompressSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Synchronously decompress Zstandard <code>buf</code>.</div></a>
<a class="vael-api-toc-item" href="#zstdcompress"><div class="vael-api-toc-name"><code>zstdCompress</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Asynchronously compress <code>buf</code> with Zstandard.</div></a>
<a class="vael-api-toc-item" href="#zstddecompress"><div class="vael-api-toc-name"><code>zstdDecompress</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Asynchronously decompress Zstandard <code>buf</code>.</div></a>
<a class="vael-api-toc-item" href="#createzstdcompress"><div class="vael-api-toc-name"><code>createZstdCompress</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Create a Zstandard compress transform.</div></a>
<a class="vael-api-toc-item" href="#createzstddecompress"><div class="vael-api-toc-name"><code>createZstdDecompress</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Create a Zstandard decompress transform.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Interfaces (7)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#zliboptions"><div class="vael-api-toc-name"><code>ZlibOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Compression and decompression options accepted by <code>node:zlib</code> functions.</div></a>
<a class="vael-api-toc-item" href="#zlibstream"><div class="vael-api-toc-name"><code>ZlibStream</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Incremental transform returned by <code>createGzip</code>, <code>createGunzip</code>, <code>createBrotliCompress</code>, and siblings.</div></a>
<a class="vael-api-toc-item" href="#zliblegacyhandle"><div class="vael-api-toc-name"><code>ZlibLegacyHandle</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></span></div><div class="vael-api-toc-desc">Low-level synchronous handle exposed by legacy zlib streams.</div></a>
<a class="vael-api-toc-item" href="#zliblegacystream"><div class="vael-api-toc-name"><code>ZlibLegacyStream</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></span></div><div class="vael-api-toc-desc">Incremental transform returned by the legacy <code>zlib.Deflate</code>, <code>zlib.Inflate</code>, and sibling constructors.</div></a>
<a class="vael-api-toc-item" href="#zliblegacyconstructor"><div class="vael-api-toc-name"><code>ZlibLegacyConstructor</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></span></div><div class="vael-api-toc-desc">Legacy zlib constructor that is both callable and newable.</div></a>
<a class="vael-api-toc-item" href="#zlibconstants"><div class="vael-api-toc-name"><code>ZlibConstants</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Numeric constants exposed on <code>zlib.constants</code>.</div></a>
<a class="vael-api-toc-item" href="#brotlioptions"><div class="vael-api-toc-name"><code>BrotliOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.12</span></span></div><div class="vael-api-toc-desc">Options for Brotli compress and decompress helpers.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Type Aliases (2)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#inputtype"><div class="vael-api-toc-name"><code>InputType</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Binary or UTF-8 string input accepted by <code>node:zlib</code> functions.</div></a>
<a class="vael-api-toc-item" href="#compresscallback"><div class="vael-api-toc-name"><code>CompressCallback</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Callback signature for asynchronous <code>node:zlib</code> functions.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Constants (14)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#constants-1"><div class="vael-api-toc-name"><code>constants</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Zlib numeric constants.</div></a>
<a class="vael-api-toc-item" href="#deflate-1"><div class="vael-api-toc-name"><code>Deflate</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></span></div><div class="vael-api-toc-desc">Legacy deflate constructor (callable and newable).</div></a>
<a class="vael-api-toc-item" href="#inflate-1"><div class="vael-api-toc-name"><code>Inflate</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></span></div><div class="vael-api-toc-desc">Legacy inflate constructor (callable and newable).</div></a>
<a class="vael-api-toc-item" href="#gzip-1"><div class="vael-api-toc-name"><code>Gzip</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></span></div><div class="vael-api-toc-desc">Legacy gzip constructor (callable and newable).</div></a>
<a class="vael-api-toc-item" href="#gunzip-1"><div class="vael-api-toc-name"><code>Gunzip</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></span></div><div class="vael-api-toc-desc">Legacy gunzip constructor (callable and newable).</div></a>
<a class="vael-api-toc-item" href="#deflateraw-1"><div class="vael-api-toc-name"><code>DeflateRaw</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></span></div><div class="vael-api-toc-desc">Legacy raw-deflate constructor (callable and newable).</div></a>
<a class="vael-api-toc-item" href="#inflateraw-1"><div class="vael-api-toc-name"><code>InflateRaw</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></span></div><div class="vael-api-toc-desc">Legacy raw-inflate constructor (callable and newable).</div></a>
<a class="vael-api-toc-item" href="#unzip-1"><div class="vael-api-toc-name"><code>Unzip</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></span></div><div class="vael-api-toc-desc">Legacy unzip constructor (callable and newable).</div></a>
<a class="vael-api-toc-item" href="#brotlicompress-1"><div class="vael-api-toc-name"><code>BrotliCompress</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></span></div><div class="vael-api-toc-desc">Legacy Brotli-compress constructor (callable and newable).</div></a>
<a class="vael-api-toc-item" href="#brotlidecompress-1"><div class="vael-api-toc-name"><code>BrotliDecompress</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></span></div><div class="vael-api-toc-desc">Legacy Brotli-decompress constructor (callable and newable).</div></a>
<a class="vael-api-toc-item" href="#zstdcompress-1"><div class="vael-api-toc-name"><code>ZstdCompress</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></span></div><div class="vael-api-toc-desc">Legacy Zstd-compress constructor (callable and newable).</div></a>
<a class="vael-api-toc-item" href="#zstddecompress-1"><div class="vael-api-toc-name"><code>ZstdDecompress</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></span></div><div class="vael-api-toc-desc">Legacy Zstd-decompress constructor (callable and newable).</div></a>
<a class="vael-api-toc-item" href="#z_min_chunk"><div class="vael-api-toc-name"><code>Z_MIN_CHUNK</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></span></div><div class="vael-api-toc-desc">Minimum chunk size accepted by legacy zlib streams (<code>64</code>).</div></a>
<a class="vael-api-toc-item" href="#codes"><div class="vael-api-toc-name"><code>codes</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Bidirectional zlib status code map (<code>Z_OK</code> -&gt; <code>0</code>, <code>&quot;0&quot;</code> -&gt; <code>&quot;Z_OK&quot;</code>, etc.).</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Default Export (1)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#default-export-1"><div class="vael-api-toc-name"><code>default export</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Default export object providing all <code>node:zlib</code> functions, stream factories, and constants.</div></a>
</div></div>
</div>

## Functions

### gzipSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> gzipSync(buf: <a class="vael-type-link" href="#inputtype">InputType</a>, options?: <a class="vael-type-link" href="#zliboptions">ZlibOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>;</code></pre>

Synchronously compress `buf` with gzip.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>buf</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#inputtype">InputType</a></code></td><td>Input data.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#zliboptions">ZlibOptions</a></code></td><td>Optional compression parameters.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code> — Gzip-compressed <code>Buffer</code> (<code>Uint8Array</code> subclass).</div></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { gzipSync } from "node:zlib";

const compressed = gzipSync("hello vaeljs");
console.log(compressed.byteLength);
```

```ts
import { constants, gzipSync } from "node:zlib";

const compressed = gzipSync("payload", { level: constants.Z_BEST_COMPRESSION });
console.log(compressed.byteLength);
```

### gunzipSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> gunzipSync(buf: <a class="vael-type-link" href="#inputtype">InputType</a>, options?: <a class="vael-type-link" href="#zliboptions">ZlibOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>;</code></pre>

Synchronously decompress gzip data in `buf`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>buf</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#inputtype">InputType</a></code></td><td>Gzip-compressed input data.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#zliboptions">ZlibOptions</a></code></td><td>Optional decompression parameters.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code> — Decompressed <code>Buffer</code> (<code>Uint8Array</code> subclass).</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { gunzipSync, gzipSync } from "node:zlib";

const raw = gunzipSync(gzipSync("hello"));
console.log(new TextDecoder().decode(raw)); // "hello"
```

### deflateSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> deflateSync(buf: <a class="vael-type-link" href="#inputtype">InputType</a>, options?: <a class="vael-type-link" href="#zliboptions">ZlibOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>;</code></pre>

Synchronously compress `buf` with zlib deflate.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>buf</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#inputtype">InputType</a></code></td><td>Input data.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#zliboptions">ZlibOptions</a></code></td><td>Optional compression parameters.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code> — Deflate-compressed <code>Buffer</code> (<code>Uint8Array</code> subclass).</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { deflateSync } from "node:zlib";

const deflated = deflateSync("hello vaeljs");
console.log(deflated.byteLength);
```

### inflateSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> inflateSync(buf: <a class="vael-type-link" href="#inputtype">InputType</a>, options?: <a class="vael-type-link" href="#zliboptions">ZlibOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>;</code></pre>

Synchronously decompress zlib deflate data in `buf`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>buf</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#inputtype">InputType</a></code></td><td>Deflate-compressed input data.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#zliboptions">ZlibOptions</a></code></td><td>Optional decompression parameters.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code> — Decompressed <code>Buffer</code> (<code>Uint8Array</code> subclass).</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { deflateSync, inflateSync } from "node:zlib";

const raw = inflateSync(deflateSync("hello"));
console.log(new TextDecoder().decode(raw)); // "hello"
```

### deflateRawSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> deflateRawSync(buf: <a class="vael-type-link" href="#inputtype">InputType</a>, options?: <a class="vael-type-link" href="#zliboptions">ZlibOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>;</code></pre>

Synchronously compress `buf` with raw deflate (no zlib/gzip header).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>buf</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#inputtype">InputType</a></code></td><td>Input data.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#zliboptions">ZlibOptions</a></code></td><td>Optional compression parameters.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code> — Raw-deflate compressed <code>Buffer</code> (<code>Uint8Array</code> subclass).</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { deflateRawSync } from "node:zlib";

const rawDeflated = deflateRawSync("hello raw");
console.log(rawDeflated.byteLength);
```

### inflateRawSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> inflateRawSync(buf: <a class="vael-type-link" href="#inputtype">InputType</a>, options?: <a class="vael-type-link" href="#zliboptions">ZlibOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>;</code></pre>

Synchronously decompress raw deflate data in `buf`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>buf</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#inputtype">InputType</a></code></td><td>Raw-deflate compressed input data.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#zliboptions">ZlibOptions</a></code></td><td>Optional decompression parameters.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code> — Decompressed <code>Buffer</code> (<code>Uint8Array</code> subclass).</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { deflateRawSync, inflateRawSync } from "node:zlib";

const raw = inflateRawSync(deflateRawSync("hello raw"));
console.log(new TextDecoder().decode(raw)); // "hello raw"
```

### unzipSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> unzipSync(buf: <a class="vael-type-link" href="#inputtype">InputType</a>, options?: <a class="vael-type-link" href="#zliboptions">ZlibOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>;</code></pre>

Synchronously decompress gzip- or deflate-compressed data (auto-detecting header).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>buf</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#inputtype">InputType</a></code></td><td>Compressed input data.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#zliboptions">ZlibOptions</a></code></td><td>Optional decompression parameters.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code> — Decompressed <code>Buffer</code> (<code>Uint8Array</code> subclass).</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { gzipSync, unzipSync } from "node:zlib";

const raw = unzipSync(gzipSync("auto-detected"));
console.log(new TextDecoder().decode(raw));
```

### crc32

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> crc32(data: <a class="vael-type-link" href="#inputtype">InputType</a>, value?: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">number</span>;</code></pre>

Compute an unsigned 32-bit CRC-32 checksum over `data`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>data</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#inputtype">InputType</a></code></td><td>Input bytes or UTF-8 string.</td></tr><tr><td><code>value</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Optional initial CRC-32 seed (for incremental updates).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code> — Unsigned 32-bit CRC-32 integer.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { crc32 } from "node:zlib";

const first = crc32("hello ");
const full = crc32("world", first);
console.log(full === crc32("hello world")); // true
```

### gzip

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> gzip(buf: <a class="vael-type-link" href="#inputtype">InputType</a>, callback: <a class="vael-type-link" href="#compresscallback">CompressCallback</a>): <span class="vael-tok-kw">void</span>;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> gzip(buf: <a class="vael-type-link" href="#inputtype">InputType</a>, options: <a class="vael-type-link" href="#zliboptions">ZlibOptions</a>, callback: <a class="vael-type-link" href="#compresscallback">CompressCallback</a>): <span class="vael-tok-kw">void</span>;</code></pre>

Asynchronously compress `buf` with gzip and invoke `callback`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>gzip(buf, callback)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>buf</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#inputtype">InputType</a></code></td><td>Input data.</td></tr><tr><td><code>callback</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#compresscallback">CompressCallback</a></code></td><td>Callback receiving <code>(err, result)</code>.</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>gzip(buf, options, callback)</code></div><p>Asynchronously compress <code>buf</code> with gzip using <code>options</code> and invoke <code>callback</code>.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>buf</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#inputtype">InputType</a></code></td><td>Input data.</td></tr><tr><td><code>options</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#zliboptions">ZlibOptions</a></code></td><td>Compression options.</td></tr><tr><td><code>callback</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#compresscallback">CompressCallback</a></code></td><td>Callback receiving <code>(err, result)</code>.</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { gzip } from "node:zlib";

gzip("hello", (err, result) => {
  if (!err) console.log(result.byteLength);
});
```

```ts
import { constants, gzip } from "node:zlib";

gzip("hello", { level: constants.Z_BEST_SPEED }, (err, result) => {
  if (!err) console.log(result.byteLength);
});
```

### gunzip

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> gunzip(buf: <a class="vael-type-link" href="#inputtype">InputType</a>, callback: <a class="vael-type-link" href="#compresscallback">CompressCallback</a>): <span class="vael-tok-kw">void</span>;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> gunzip(buf: <a class="vael-type-link" href="#inputtype">InputType</a>, options: <a class="vael-type-link" href="#zliboptions">ZlibOptions</a>, callback: <a class="vael-type-link" href="#compresscallback">CompressCallback</a>): <span class="vael-tok-kw">void</span>;</code></pre>

Asynchronously decompress gzip data in `buf` and invoke `callback`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>gunzip(buf, callback)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>buf</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#inputtype">InputType</a></code></td><td>Gzip-compressed input data.</td></tr><tr><td><code>callback</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#compresscallback">CompressCallback</a></code></td><td>Callback receiving <code>(err, result)</code>.</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>gunzip(buf, options, callback)</code></div><p>Asynchronously decompress gzip data in <code>buf</code> using <code>options</code> and invoke <code>callback</code>.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>buf</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#inputtype">InputType</a></code></td><td>Gzip-compressed input data.</td></tr><tr><td><code>options</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#zliboptions">ZlibOptions</a></code></td><td>Decompression options.</td></tr><tr><td><code>callback</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#compresscallback">CompressCallback</a></code></td><td>Callback receiving <code>(err, result)</code>.</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { gunzip, gzipSync } from "node:zlib";

gunzip(gzipSync("hello"), (err, result) => {
  if (!err) console.log(new TextDecoder().decode(result));
});
```

```ts
import { gunzip, gzipSync } from "node:zlib";

gunzip(gzipSync("hello"), { maxOutputLength: 1024 }, (err, result) => {
  if (!err) console.log(result.byteLength);
});
```

### deflate

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> deflate(buf: <a class="vael-type-link" href="#inputtype">InputType</a>, callback: <a class="vael-type-link" href="#compresscallback">CompressCallback</a>): <span class="vael-tok-kw">void</span>;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> deflate(buf: <a class="vael-type-link" href="#inputtype">InputType</a>, options: <a class="vael-type-link" href="#zliboptions">ZlibOptions</a>, callback: <a class="vael-type-link" href="#compresscallback">CompressCallback</a>): <span class="vael-tok-kw">void</span>;</code></pre>

Asynchronously compress `buf` with zlib deflate and invoke `callback`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>deflate(buf, callback)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>buf</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#inputtype">InputType</a></code></td><td>Input data.</td></tr><tr><td><code>callback</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#compresscallback">CompressCallback</a></code></td><td>Callback receiving <code>(err, result)</code>.</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>deflate(buf, options, callback)</code></div><p>Asynchronously compress <code>buf</code> with zlib deflate using <code>options</code> and invoke <code>callback</code>.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>buf</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#inputtype">InputType</a></code></td><td>Input data.</td></tr><tr><td><code>options</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#zliboptions">ZlibOptions</a></code></td><td>Compression options.</td></tr><tr><td><code>callback</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#compresscallback">CompressCallback</a></code></td><td>Callback receiving <code>(err, result)</code>.</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { deflate } from "node:zlib";

deflate("hello", (err, result) => {
  if (!err) console.log(result.byteLength);
});
```

```ts
import { constants, deflate } from "node:zlib";

deflate("hello", { level: constants.Z_BEST_COMPRESSION }, (err, result) => {
  if (!err) console.log(result.byteLength);
});
```

### inflate

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> inflate(buf: <a class="vael-type-link" href="#inputtype">InputType</a>, callback: <a class="vael-type-link" href="#compresscallback">CompressCallback</a>): <span class="vael-tok-kw">void</span>;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> inflate(buf: <a class="vael-type-link" href="#inputtype">InputType</a>, options: <a class="vael-type-link" href="#zliboptions">ZlibOptions</a>, callback: <a class="vael-type-link" href="#compresscallback">CompressCallback</a>): <span class="vael-tok-kw">void</span>;</code></pre>

Asynchronously decompress zlib deflate data in `buf` and invoke `callback`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>inflate(buf, callback)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>buf</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#inputtype">InputType</a></code></td><td>Deflate-compressed input data.</td></tr><tr><td><code>callback</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#compresscallback">CompressCallback</a></code></td><td>Callback receiving <code>(err, result)</code>.</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>inflate(buf, options, callback)</code></div><p>Asynchronously decompress zlib deflate data in <code>buf</code> using <code>options</code> and invoke <code>callback</code>.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>buf</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#inputtype">InputType</a></code></td><td>Deflate-compressed input data.</td></tr><tr><td><code>options</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#zliboptions">ZlibOptions</a></code></td><td>Decompression options.</td></tr><tr><td><code>callback</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#compresscallback">CompressCallback</a></code></td><td>Callback receiving <code>(err, result)</code>.</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { deflateSync, inflate } from "node:zlib";

inflate(deflateSync("hello"), (err, result) => {
  if (!err) console.log(new TextDecoder().decode(result));
});
```

```ts
import { deflateSync, inflate } from "node:zlib";

inflate(deflateSync("hello"), { maxOutputLength: 1024 }, (err, result) => {
  if (!err) console.log(result.byteLength);
});
```

### deflateRaw

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> deflateRaw(buf: <a class="vael-type-link" href="#inputtype">InputType</a>, callback: <a class="vael-type-link" href="#compresscallback">CompressCallback</a>): <span class="vael-tok-kw">void</span>;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> deflateRaw(
  buf: <a class="vael-type-link" href="#inputtype">InputType</a>,
  options: <a class="vael-type-link" href="#zliboptions">ZlibOptions</a>,
  callback: <a class="vael-type-link" href="#compresscallback">CompressCallback</a>,
): <span class="vael-tok-kw">void</span>;</code></pre>

Asynchronously compress `buf` with raw deflate and invoke `callback`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>deflateRaw(buf, callback)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>buf</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#inputtype">InputType</a></code></td><td>Input data.</td></tr><tr><td><code>callback</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#compresscallback">CompressCallback</a></code></td><td>Callback receiving <code>(err, result)</code>.</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>deflateRaw(buf, options, callback)</code></div><p>Asynchronously compress <code>buf</code> with raw deflate using <code>options</code> and invoke <code>callback</code>.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>buf</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#inputtype">InputType</a></code></td><td>Input data.</td></tr><tr><td><code>options</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#zliboptions">ZlibOptions</a></code></td><td>Compression options.</td></tr><tr><td><code>callback</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#compresscallback">CompressCallback</a></code></td><td>Callback receiving <code>(err, result)</code>.</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { deflateRaw } from "node:zlib";

deflateRaw("hello", (err, result) => {
  if (!err) console.log(result.byteLength);
});
```

```ts
import { constants, deflateRaw } from "node:zlib";

deflateRaw("hello", { level: constants.Z_BEST_SPEED }, (err, result) => {
  if (!err) console.log(result.byteLength);
});
```

### inflateRaw

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> inflateRaw(buf: <a class="vael-type-link" href="#inputtype">InputType</a>, callback: <a class="vael-type-link" href="#compresscallback">CompressCallback</a>): <span class="vael-tok-kw">void</span>;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> inflateRaw(
  buf: <a class="vael-type-link" href="#inputtype">InputType</a>,
  options: <a class="vael-type-link" href="#zliboptions">ZlibOptions</a>,
  callback: <a class="vael-type-link" href="#compresscallback">CompressCallback</a>,
): <span class="vael-tok-kw">void</span>;</code></pre>

Asynchronously decompress raw deflate data in `buf` and invoke `callback`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>inflateRaw(buf, callback)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>buf</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#inputtype">InputType</a></code></td><td>Raw-deflate compressed input data.</td></tr><tr><td><code>callback</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#compresscallback">CompressCallback</a></code></td><td>Callback receiving <code>(err, result)</code>.</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>inflateRaw(buf, options, callback)</code></div><p>Asynchronously decompress raw deflate data in <code>buf</code> using <code>options</code> and invoke <code>callback</code>.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>buf</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#inputtype">InputType</a></code></td><td>Raw-deflate compressed input data.</td></tr><tr><td><code>options</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#zliboptions">ZlibOptions</a></code></td><td>Decompression options.</td></tr><tr><td><code>callback</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#compresscallback">CompressCallback</a></code></td><td>Callback receiving <code>(err, result)</code>.</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { deflateRawSync, inflateRaw } from "node:zlib";

inflateRaw(deflateRawSync("hello"), (err, result) => {
  if (!err) console.log(new TextDecoder().decode(result));
});
```

```ts
import { deflateRawSync, inflateRaw } from "node:zlib";

inflateRaw(deflateRawSync("hello"), { maxOutputLength: 1024 }, (err, result) => {
  if (!err) console.log(result.byteLength);
});
```

### unzip

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> unzip(buf: <a class="vael-type-link" href="#inputtype">InputType</a>, callback: <a class="vael-type-link" href="#compresscallback">CompressCallback</a>): <span class="vael-tok-kw">void</span>;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> unzip(buf: <a class="vael-type-link" href="#inputtype">InputType</a>, options: <a class="vael-type-link" href="#zliboptions">ZlibOptions</a>, callback: <a class="vael-type-link" href="#compresscallback">CompressCallback</a>): <span class="vael-tok-kw">void</span>;</code></pre>

Asynchronously decompress gzip- or deflate-compressed data and invoke `callback`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>unzip(buf, callback)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>buf</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#inputtype">InputType</a></code></td><td>Compressed input data.</td></tr><tr><td><code>callback</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#compresscallback">CompressCallback</a></code></td><td>Callback receiving <code>(err, result)</code>.</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>unzip(buf, options, callback)</code></div><p>Asynchronously decompress gzip- or deflate-compressed data using <code>options</code> and invoke <code>callback</code>.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>buf</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#inputtype">InputType</a></code></td><td>Compressed input data.</td></tr><tr><td><code>options</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#zliboptions">ZlibOptions</a></code></td><td>Decompression options.</td></tr><tr><td><code>callback</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#compresscallback">CompressCallback</a></code></td><td>Callback receiving <code>(err, result)</code>.</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { gzipSync, unzip } from "node:zlib";

unzip(gzipSync("hello"), (err, result) => {
  if (!err) console.log(new TextDecoder().decode(result));
});
```

```ts
import { deflateSync, unzip } from "node:zlib";

unzip(deflateSync("hello"), { maxOutputLength: 1024 }, (err, result) => {
  if (!err) console.log(result.byteLength);
});
```

### createGzip

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> createGzip(options?: <a class="vael-type-link" href="#zliboptions">ZlibOptions</a>): <a class="vael-type-link" href="#zlibstream">ZlibStream</a>;</code></pre>

Create an incremental gzip compression transform.

Writes emit compressed bytes before `end()`, including the gzip header on the first chunk.
Cumulative input is capped at 64 MiB. At most 256 streams may be open per isolate.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#zliboptions">ZlibOptions</a></code></td><td>Optional compression options (<code>level</code>, <code>maxOutputLength</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#zlibstream">ZlibStream</a></code> — Incremental gzip <code>ZlibStream</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>RangeError</code> — with <code>code</code> <code>&quot;ERR_OUT_OF_RANGE&quot;</code> when <code>level</code> is outside <code>-1</code> or <code>0..=9</code>.</li><li><code>Error</code> — with <code>code</code> <code>&quot;EINVAL&quot;</code> when 256 streams are already open. Available on <code>vjs</code> and native <code>vjs-lite</code>. Not available on <code>wasm32</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createGzip } from "node:zlib";

const gzip = createGzip();
gzip.on("data", (chunk) => console.log(chunk.byteLength));
gzip.end("streaming payload");
```

### createGunzip

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> createGunzip(options?: <a class="vael-type-link" href="#zliboptions">ZlibOptions</a>): <a class="vael-type-link" href="#zlibstream">ZlibStream</a>;</code></pre>

Create an incremental gzip decompression transform.

Compressed chunks emit plaintext before `end()`. Gzip headers are rejected above 64 KiB.
Output defaults to 64 MiB and fails closed above a 1000x expansion after 1 MiB.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#zliboptions">ZlibOptions</a></code></td><td>Optional decompression options (<code>maxOutputLength</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#zlibstream">ZlibStream</a></code> — Incremental gunzip <code>ZlibStream</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>RangeError</code> — with <code>code</code> <code>&quot;ERR_OUT_OF_RANGE&quot;</code> when <code>maxOutputLength</code> is not a non-negative integer.<br><br>with <code>code</code> <code>&quot;ERR_OUT_OF_RANGE&quot;</code> when output or the compression ratio exceeds the cap. Available on <code>vjs</code> and native <code>vjs-lite</code>. Not available on <code>wasm32</code>.</li><li><code>Error</code> — with <code>code</code> <code>&quot;EINVAL&quot;</code> for a corrupt gzip stream or when 256 streams are open.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createGunzip, gzipSync } from "node:zlib";

const gunzip = createGunzip();
gunzip.on("data", (chunk) => console.log(new TextDecoder().decode(chunk)));
gunzip.end(gzipSync("hello"));
```

### createDeflate

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> createDeflate(options?: <a class="vael-type-link" href="#zliboptions">ZlibOptions</a>): <a class="vael-type-link" href="#zlibstream">ZlibStream</a>;</code></pre>

Create a streaming zlib deflate compression transform stream.

Writes emit compressed bytes before `end()`. Cumulative input is capped at 64 MiB.
At most 256 streams may be open per isolate.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#zliboptions">ZlibOptions</a></code></td><td>Optional compression options (<code>level</code>, <code>maxOutputLength</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#zlibstream">ZlibStream</a></code> — Incremental deflate <code>ZlibStream</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>RangeError</code> — with <code>code</code> <code>&quot;ERR_OUT_OF_RANGE&quot;</code> when <code>level</code> is outside <code>-1</code> or <code>0..=9</code>.</li><li><code>Error</code> — with <code>code</code> <code>&quot;EINVAL&quot;</code> when 256 streams are already open. Available on <code>vjs</code> and native <code>vjs-lite</code>. Not available on <code>wasm32</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createDeflate } from "node:zlib";

const deflate = createDeflate();
deflate.on("data", (chunk) => console.log(chunk.byteLength));
deflate.end("streaming payload");
```

### createInflate

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> createInflate(options?: <a class="vael-type-link" href="#zliboptions">ZlibOptions</a>): <a class="vael-type-link" href="#zlibstream">ZlibStream</a>;</code></pre>

Create a streaming zlib inflate decompression transform stream.

Compressed chunks emit plaintext before `end()`. Output defaults to 64 MiB and
fails closed above a 1000x expansion after 1 MiB.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#zliboptions">ZlibOptions</a></code></td><td>Optional decompression options (<code>maxOutputLength</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#zlibstream">ZlibStream</a></code> — Incremental inflate <code>ZlibStream</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>RangeError</code> — with <code>code</code> <code>&quot;ERR_OUT_OF_RANGE&quot;</code> when <code>maxOutputLength</code> is not a non-negative integer.<br><br>with <code>code</code> <code>&quot;ERR_OUT_OF_RANGE&quot;</code> when output or the compression ratio exceeds the cap. Available on <code>vjs</code> and native <code>vjs-lite</code>. Not available on <code>wasm32</code>.</li><li><code>Error</code> — with <code>code</code> <code>&quot;EINVAL&quot;</code> for a corrupt deflate stream or when 256 streams are open.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createInflate, deflateSync } from "node:zlib";

const inflate = createInflate();
inflate.on("data", (chunk) => console.log(new TextDecoder().decode(chunk)));
inflate.end(deflateSync("hello"));
```

### createDeflateRaw

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> createDeflateRaw(options?: <a class="vael-type-link" href="#zliboptions">ZlibOptions</a>): <a class="vael-type-link" href="#zlibstream">ZlibStream</a>;</code></pre>

Create a streaming raw deflate compression transform stream.

Writes emit compressed bytes before `end()`. Cumulative input is capped at 64 MiB.
At most 256 streams may be open per isolate.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#zliboptions">ZlibOptions</a></code></td><td>Optional compression options (<code>level</code>, <code>maxOutputLength</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#zlibstream">ZlibStream</a></code> — Incremental raw deflate <code>ZlibStream</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>RangeError</code> — with <code>code</code> <code>&quot;ERR_OUT_OF_RANGE&quot;</code> when <code>level</code> is outside <code>-1</code> or <code>0..=9</code>.</li><li><code>Error</code> — with <code>code</code> <code>&quot;EINVAL&quot;</code> when 256 streams are already open. Available on <code>vjs</code> and native <code>vjs-lite</code>. Not available on <code>wasm32</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createDeflateRaw } from "node:zlib";

const deflateRaw = createDeflateRaw();
deflateRaw.on("data", (chunk) => console.log(chunk.byteLength));
deflateRaw.end("raw stream");
```

### createInflateRaw

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> createInflateRaw(options?: <a class="vael-type-link" href="#zliboptions">ZlibOptions</a>): <a class="vael-type-link" href="#zlibstream">ZlibStream</a>;</code></pre>

Create a streaming raw inflate decompression transform stream.

Compressed chunks emit plaintext before `end()`. Output defaults to 64 MiB and
fails closed above a 1000x expansion after 1 MiB.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#zliboptions">ZlibOptions</a></code></td><td>Optional decompression options (<code>maxOutputLength</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#zlibstream">ZlibStream</a></code> — Incremental raw inflate <code>ZlibStream</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>RangeError</code> — with <code>code</code> <code>&quot;ERR_OUT_OF_RANGE&quot;</code> when <code>maxOutputLength</code> is not a non-negative integer.<br><br>with <code>code</code> <code>&quot;ERR_OUT_OF_RANGE&quot;</code> when output or the compression ratio exceeds the cap. Available on <code>vjs</code> and native <code>vjs-lite</code>. Not available on <code>wasm32</code>.</li><li><code>Error</code> — with <code>code</code> <code>&quot;EINVAL&quot;</code> for a corrupt raw deflate stream or when 256 streams are open.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createInflateRaw, deflateRawSync } from "node:zlib";

const inflateRaw = createInflateRaw();
inflateRaw.on("data", (chunk) => console.log(new TextDecoder().decode(chunk)));
inflateRaw.end(deflateRawSync("raw stream"));
```

### createUnzip

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> createUnzip(options?: <a class="vael-type-link" href="#zliboptions">ZlibOptions</a>): <a class="vael-type-link" href="#zlibstream">ZlibStream</a>;</code></pre>

Create a streaming auto-detecting gzip/deflate decompression transform stream.

Gzip and zlib headers may arrive split across chunks, including a 1-byte first
chunk. Output defaults to 64 MiB and fails closed above a 1000x expansion after 1 MiB.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#zliboptions">ZlibOptions</a></code></td><td>Optional decompression options (<code>maxOutputLength</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#zlibstream">ZlibStream</a></code> — Incremental unzip <code>ZlibStream</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>RangeError</code> — with <code>code</code> <code>&quot;ERR_OUT_OF_RANGE&quot;</code> when <code>maxOutputLength</code> is not a non-negative integer.<br><br>with <code>code</code> <code>&quot;ERR_OUT_OF_RANGE&quot;</code> when output or the compression ratio exceeds the cap. Available on <code>vjs</code> and native <code>vjs-lite</code>. Not available on <code>wasm32</code>.</li><li><code>Error</code> — with <code>code</code> <code>&quot;EINVAL&quot;</code> for a corrupt gzip or deflate stream, or when 256 streams are open.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createUnzip, gzipSync } from "node:zlib";

const unzip = createUnzip();
unzip.on("data", (chunk) => console.log(new TextDecoder().decode(chunk)));
unzip.end(gzipSync("hello"));
```

### brotliCompressSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.12</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> brotliCompressSync(buf: <a class="vael-type-link" href="#inputtype">InputType</a>, options?: <a class="vael-type-link" href="#brotlioptions">BrotliOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>;</code></pre>

Synchronously compress `buf` with Brotli.

Quality defaults to `11` (default, best ratio) and lgwin to `22`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>buf</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#inputtype">InputType</a></code></td><td>Input data.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#brotlioptions">BrotliOptions</a></code></td><td>Optional Brotli parameters. <code>params[BROTLI_PARAM_QUALITY]</code> is <code>0..=11</code>.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code> — Brotli-compressed <code>Buffer</code> (<code>Uint8Array</code> subclass).</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — with <code>code</code> <code>&quot;ERR_INVALID_ARG_TYPE&quot;</code> when <code>options</code> or <code>params</code> is not an object.</li><li><code>RangeError</code> — with <code>code</code> <code>&quot;ERR_OUT_OF_RANGE&quot;</code> when quality is outside <code>0..=11</code> or lgwin is outside <code>10..=24</code>.<br><br>with <code>code</code> <code>&quot;ERR_OUT_OF_RANGE&quot;</code> when <code>buf</code> exceeds 64 MiB. Available on <code>vjs</code> and <code>vjs-lite</code>, including <code>wasm32</code>. Callback and streaming APIs are native-only (not available on <code>wasm32</code>).</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { brotliCompressSync, brotliDecompressSync, constants } from "node:zlib";

const compressed = brotliCompressSync("hello brotli", {
  params: { [constants.BROTLI_PARAM_QUALITY]: 4 },
});
console.log(new TextDecoder().decode(brotliDecompressSync(compressed)));
```

### brotliDecompressSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.12</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> brotliDecompressSync(buf: <a class="vael-type-link" href="#inputtype">InputType</a>, options?: <a class="vael-type-link" href="#brotlioptions">BrotliOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>;</code></pre>

Synchronously decompress Brotli data in `buf`.

Output defaults to 64 MiB, hard-capped at 128 MiB, and fails closed above a 1000x expansion after 1 MiB.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>buf</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#inputtype">InputType</a></code></td><td>Brotli-compressed input.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#brotlioptions">BrotliOptions</a></code></td><td>Optional <code>maxOutputLength</code>.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code> — Decompressed <code>Buffer</code> (<code>Uint8Array</code> subclass).</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — with <code>code</code> <code>&quot;ERR_INVALID_ARG_TYPE&quot;</code> when <code>options</code> is not an object.</li><li><code>RangeError</code> — with <code>code</code> <code>&quot;ERR_OUT_OF_RANGE&quot;</code> when <code>maxOutputLength</code> is not a non-negative integer.<br><br>with <code>code</code> <code>&quot;ERR_OUT_OF_RANGE&quot;</code> when input, output, or the expansion ratio exceeds the cap. Available on <code>vjs</code> and <code>vjs-lite</code>, including <code>wasm32</code>. Callback and streaming APIs are native-only (not available on <code>wasm32</code>).</li><li><code>Error</code> — with <code>code</code> <code>&quot;EINVAL&quot;</code> when <code>buf</code> is truncated or not Brotli.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { brotliCompressSync, brotliDecompressSync } from "node:zlib";

const raw = brotliDecompressSync(brotliCompressSync("hello"), { maxOutputLength: 1024 });
console.log(new TextDecoder().decode(raw));
```

### brotliCompress

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.12</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> brotliCompress(buf: <a class="vael-type-link" href="#inputtype">InputType</a>, callback: <a class="vael-type-link" href="#compresscallback">CompressCallback</a>): <span class="vael-tok-kw">void</span>;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> brotliCompress(buf: <a class="vael-type-link" href="#inputtype">InputType</a>, options: <a class="vael-type-link" href="#brotlioptions">BrotliOptions</a>, callback: <a class="vael-type-link" href="#compresscallback">CompressCallback</a>): <span class="vael-tok-kw">void</span>;</code></pre>

Asynchronously compress `buf` with Brotli and invoke `callback`.

A throwing callback is invoked once. `util.promisify(brotliCompress)` works.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>brotliCompress(buf, callback)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>buf</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#inputtype">InputType</a></code></td><td>Input data.</td></tr><tr><td><code>callback</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#compresscallback">CompressCallback</a></code></td><td>Callback receiving <code>(err, result)</code>.</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code> — Nothing. The result is delivered to <code>callback</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>brotliCompress(buf, options, callback)</code></div><p>Asynchronously compress <code>buf</code> with Brotli options and invoke <code>callback</code>.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>buf</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#inputtype">InputType</a></code></td><td>Input data.</td></tr><tr><td><code>options</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#brotlioptions">BrotliOptions</a></code></td><td>Brotli parameters.</td></tr><tr><td><code>callback</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#compresscallback">CompressCallback</a></code></td><td>Callback receiving <code>(err, result)</code>.</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code> — Nothing. The result is delivered to <code>callback</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — with <code>code</code> <code>&quot;ERR_INVALID_ARG_TYPE&quot;</code> when <code>callback</code> is not a function.</li><li><code>Error</code> — asynchronously via <code>callback</code> with <code>code</code> <code>&quot;EINVAL&quot;</code> or <code>&quot;ERR_OUT_OF_RANGE&quot;</code>. Available on <code>vjs</code> and native <code>vjs-lite</code>. Not available on <code>wasm32</code>.<br><br>asynchronously via <code>callback</code> with <code>code</code> <code>&quot;ERR_OUT_OF_RANGE&quot;</code>. Available on <code>vjs</code> and native <code>vjs-lite</code>. Not available on <code>wasm32</code>.</li><li><code>RangeError</code> — with <code>code</code> <code>&quot;ERR_OUT_OF_RANGE&quot;</code> when quality or lgwin is out of range.</li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { brotliCompress } from "node:zlib";

brotliCompress("hello", (err, result) => {
  if (!err) console.log(result.byteLength);
});
```

```ts
import { brotliCompress, constants } from "node:zlib";

brotliCompress("hello", { params: { [constants.BROTLI_PARAM_QUALITY]: 4 } }, (err, result) => {
  if (!err) console.log(result.byteLength);
});
```

### brotliDecompress

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.12</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> brotliDecompress(buf: <a class="vael-type-link" href="#inputtype">InputType</a>, callback: <a class="vael-type-link" href="#compresscallback">CompressCallback</a>): <span class="vael-tok-kw">void</span>;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> brotliDecompress(buf: <a class="vael-type-link" href="#inputtype">InputType</a>, options: <a class="vael-type-link" href="#brotlioptions">BrotliOptions</a>, callback: <a class="vael-type-link" href="#compresscallback">CompressCallback</a>): <span class="vael-tok-kw">void</span>;</code></pre>

Asynchronously decompress Brotli data and invoke `callback`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>brotliDecompress(buf, callback)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>buf</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#inputtype">InputType</a></code></td><td>Brotli-compressed input.</td></tr><tr><td><code>callback</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#compresscallback">CompressCallback</a></code></td><td>Callback receiving <code>(err, result)</code>.</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code> — Nothing. The result is delivered to <code>callback</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>brotliDecompress(buf, options, callback)</code></div><p>Asynchronously decompress Brotli data using <code>options</code> and invoke <code>callback</code>.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>buf</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#inputtype">InputType</a></code></td><td>Brotli-compressed input.</td></tr><tr><td><code>options</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#brotlioptions">BrotliOptions</a></code></td><td>Decompression options, including <code>maxOutputLength</code>.</td></tr><tr><td><code>callback</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#compresscallback">CompressCallback</a></code></td><td>Callback receiving <code>(err, result)</code>.</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code> — Nothing. The result is delivered to <code>callback</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — with <code>code</code> <code>&quot;ERR_INVALID_ARG_TYPE&quot;</code> when <code>callback</code> is not a function.</li><li><code>Error</code> — asynchronously via <code>callback</code> with <code>code</code> <code>&quot;EINVAL&quot;</code> for malformed Brotli. Available on <code>vjs</code> and native <code>vjs-lite</code>. Not available on <code>wasm32</code>.<br><br>asynchronously via <code>callback</code> with <code>code</code> <code>&quot;ERR_OUT_OF_RANGE&quot;</code> when output exceeds the cap. Available on <code>vjs</code> and native <code>vjs-lite</code>. Not available on <code>wasm32</code>.</li><li><code>RangeError</code> — with <code>code</code> <code>&quot;ERR_OUT_OF_RANGE&quot;</code> when <code>maxOutputLength</code> is not a non-negative integer.</li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { brotliCompressSync, brotliDecompress } from "node:zlib";

brotliDecompress(brotliCompressSync("hello"), (err, result) => {
  if (!err) console.log(new TextDecoder().decode(result));
});
```

```ts
import { brotliCompressSync, brotliDecompress } from "node:zlib";

brotliDecompress(brotliCompressSync("hello"), { maxOutputLength: 64 }, (err, result) => {
  if (!err) console.log(result.byteLength);
});
```

### createBrotliCompress

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.12</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> createBrotliCompress(options?: <a class="vael-type-link" href="#brotlioptions">BrotliOptions</a>): <a class="vael-type-link" href="#zlibstream">ZlibStream</a>;</code></pre>

Create an incremental Brotli compression transform.

Large writes emit compressed bytes before `end()`. At most 256 streams may be open per isolate.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#brotlioptions">BrotliOptions</a></code></td><td>Optional Brotli parameters.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#zlibstream">ZlibStream</a></code> — Incremental Brotli compress <code>ZlibStream</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>RangeError</code> — with <code>code</code> <code>&quot;ERR_OUT_OF_RANGE&quot;</code> when quality or lgwin is out of range.</li><li><code>Error</code> — with <code>code</code> <code>&quot;EINVAL&quot;</code> when 256 streams are already open. Available on <code>vjs</code> and native <code>vjs-lite</code>. Not available on <code>wasm32</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createBrotliCompress } from "node:zlib";

const brotli = createBrotliCompress();
brotli.on("data", (chunk) => console.log(chunk.byteLength));
brotli.end("streaming brotli");
```

### createBrotliDecompress

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.12</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> createBrotliDecompress(options?: <a class="vael-type-link" href="#brotlioptions">BrotliOptions</a>): <a class="vael-type-link" href="#zlibstream">ZlibStream</a>;</code></pre>

Create an incremental Brotli decompression transform.

Compressed chunks emit plaintext before `end()`. Output defaults to 64 MiB with a 1000x ratio guard.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#brotlioptions">BrotliOptions</a></code></td><td>Optional <code>maxOutputLength</code>.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#zlibstream">ZlibStream</a></code> — Incremental Brotli decompress <code>ZlibStream</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>RangeError</code> — with <code>code</code> <code>&quot;ERR_OUT_OF_RANGE&quot;</code> when <code>maxOutputLength</code> is not a non-negative integer.<br><br>with <code>code</code> <code>&quot;ERR_OUT_OF_RANGE&quot;</code> when output or the expansion ratio exceeds the cap. Available on <code>vjs</code> and native <code>vjs-lite</code>. Not available on <code>wasm32</code>.</li><li><code>Error</code> — with <code>code</code> <code>&quot;EINVAL&quot;</code> for a corrupt Brotli stream.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { brotliCompressSync, createBrotliDecompress } from "node:zlib";

const brotli = createBrotliDecompress();
brotli.on("data", (chunk) => console.log(new TextDecoder().decode(chunk)));
brotli.end(brotliCompressSync("hello"));
```

### zstdCompressSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> zstdCompressSync(buf: <a class="vael-type-link" href="#inputtype">InputType</a>, options?: <a class="vael-type-link" href="#zliboptions">ZlibOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>;</code></pre>

Synchronously compress `buf` with Zstandard.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>buf</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#inputtype">InputType</a></code></td><td>Bytes or UTF-8 string to compress.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#zliboptions">ZlibOptions</a></code></td><td>Optional level and <code>info</code>.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code> — Compressed bytes.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { zstdCompressSync, zstdDecompressSync } from "node:zlib";
const packed = zstdCompressSync("vaeljs");
console.log(new TextDecoder().decode(zstdDecompressSync(packed)));
```

### zstdDecompressSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> zstdDecompressSync(buf: <a class="vael-type-link" href="#inputtype">InputType</a>, options?: <a class="vael-type-link" href="#zliboptions">ZlibOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>;</code></pre>

Synchronously decompress Zstandard `buf`.

`params[ZSTD_d_windowLogMax]` is rejected with `ERR_OUT_OF_RANGE` when
`2^log` exceeds `maxOutputLength` or the log exceeds 27. A frame whose
log exceeds that cap fails closed before the decoder allocates it.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>buf</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#inputtype">InputType</a></code></td><td>Compressed bytes.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#zliboptions">ZlibOptions</a></code></td><td>Optional lgwin log and output cap.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code> — Decompressed bytes.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { constants, zstdCompressSync, zstdDecompressSync } from "node:zlib";
const plain = zstdDecompressSync(zstdCompressSync("vaeljs"), { params: { [constants.ZSTD_d_windowLogMax]: 23 } });
console.log(plain.byteLength);
```

### zstdCompress

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> zstdCompress(buf: <a class="vael-type-link" href="#inputtype">InputType</a>, callback: <a class="vael-type-link" href="#compresscallback">CompressCallback</a>): <span class="vael-tok-kw">void</span>;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> zstdCompress(buf: <a class="vael-type-link" href="#inputtype">InputType</a>, options: <a class="vael-type-link" href="#zliboptions">ZlibOptions</a>, callback: <a class="vael-type-link" href="#compresscallback">CompressCallback</a>): <span class="vael-tok-kw">void</span>;</code></pre>

Asynchronously compress `buf` with Zstandard.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>zstdCompress(buf, callback)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>buf</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#inputtype">InputType</a></code></td><td>Bytes or UTF-8 string to compress.</td></tr><tr><td><code>callback</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#compresscallback">CompressCallback</a></code></td><td>Completion callback.</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>zstdCompress(buf, options, callback)</code></div><p>Asynchronously compress <code>buf</code> with Zstandard and options.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>buf</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#inputtype">InputType</a></code></td><td>Bytes or UTF-8 string to compress.</td></tr><tr><td><code>options</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#zliboptions">ZlibOptions</a></code></td><td>Optional compression level.</td></tr><tr><td><code>callback</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#compresscallback">CompressCallback</a></code></td><td>Completion callback.</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { zstdCompress } from "node:zlib";
zstdCompress("vaeljs", (err, out) => { if (!err) console.log(out.byteLength); });
```

```ts
import { constants, zstdCompress } from "node:zlib";
zstdCompress("vaeljs", { params: { [constants.ZSTD_c_compressionLevel]: 3 } }, (err, out) => { if (!err) console.log(out.byteLength); });
```

### zstdDecompress

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> zstdDecompress(buf: <a class="vael-type-link" href="#inputtype">InputType</a>, callback: <a class="vael-type-link" href="#compresscallback">CompressCallback</a>): <span class="vael-tok-kw">void</span>;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> zstdDecompress(buf: <a class="vael-type-link" href="#inputtype">InputType</a>, options: <a class="vael-type-link" href="#zliboptions">ZlibOptions</a>, callback: <a class="vael-type-link" href="#compresscallback">CompressCallback</a>): <span class="vael-tok-kw">void</span>;</code></pre>

Asynchronously decompress Zstandard `buf`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>zstdDecompress(buf, callback)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>buf</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#inputtype">InputType</a></code></td><td>Compressed bytes.</td></tr><tr><td><code>callback</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#compresscallback">CompressCallback</a></code></td><td>Completion callback.</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>zstdDecompress(buf, options, callback)</code></div><p>Asynchronously decompress Zstandard <code>buf</code> with options.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>buf</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#inputtype">InputType</a></code></td><td>Compressed bytes.</td></tr><tr><td><code>options</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#zliboptions">ZlibOptions</a></code></td><td>Optional lgwin log and output cap.</td></tr><tr><td><code>callback</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#compresscallback">CompressCallback</a></code></td><td>Completion callback.</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { zstdCompressSync, zstdDecompress } from "node:zlib";
zstdDecompress(zstdCompressSync("vaeljs"), (err, out) => { if (!err) console.log(new TextDecoder().decode(out)); });
```

```ts
import { constants, zstdCompressSync, zstdDecompress } from "node:zlib";
zstdDecompress(zstdCompressSync("vaeljs"), { params: { [constants.ZSTD_d_windowLogMax]: 23 } }, (err, out) => { if (!err) console.log(out.byteLength); });
```

### createZstdCompress

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> createZstdCompress(options?: <a class="vael-type-link" href="#zliboptions">ZlibOptions</a>): <a class="vael-type-link" href="#zlibstream">ZlibStream</a>;</code></pre>

Create a Zstandard compress transform.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#zliboptions">ZlibOptions</a></code></td><td>Optional compression level.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#zlibstream">ZlibStream</a></code> — Incremental Zstd compress stream.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createZstdCompress } from "node:zlib";
const stream = createZstdCompress();
stream.end("vaeljs");
```

### createZstdDecompress

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> createZstdDecompress(options?: <a class="vael-type-link" href="#zliboptions">ZlibOptions</a>): <a class="vael-type-link" href="#zlibstream">ZlibStream</a>;</code></pre>

Create a Zstandard decompress transform.

`windowLogMax` is capped by `maxOutputLength` before any compressed byte
is written. A payload that expands past that cap errors. An explicit log
whose byte size exceeds the cap is rejected with `ERR_OUT_OF_RANGE`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#zliboptions">ZlibOptions</a></code></td><td>Optional <code>params[ZSTD_d_windowLogMax]</code> and <code>maxOutputLength</code>.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#zlibstream">ZlibStream</a></code> — Incremental Zstd decompress stream.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { constants, createZstdDecompress, zstdCompressSync } from "node:zlib";
const stream = createZstdDecompress({ params: { [constants.ZSTD_d_windowLogMax]: 23 } });
stream.end(zstdCompressSync("vaeljs"));
```

## Interfaces

### ZlibOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> ZlibOptions {
  flush?: <span class="vael-tok-kw">number</span>;
  finishFlush?: <span class="vael-tok-kw">number</span>;
  chunkSize?: <span class="vael-tok-kw">number</span>;
  windowBits?: <span class="vael-tok-kw">number</span>;
  level?: <span class="vael-tok-kw">number</span>;
  memLevel?: <span class="vael-tok-kw">number</span>;
  strategy?: <span class="vael-tok-kw">number</span>;
  dictionary?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a>;
  info?: <span class="vael-tok-kw">boolean</span>;
  maxOutputLength?: <span class="vael-tok-kw">number</span>;
  params?: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">number</span>, <span class="vael-tok-kw">number</span>&gt;;
}</code></pre>

Compression and decompression options accepted by `node:zlib` functions.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>flush</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Flush mode constant (<code>Z_NO_FLUSH</code>, <code>Z_SYNC_FLUSH</code>, etc.).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>finishFlush</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Final flush mode constant (<code>Z_FINISH</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>chunkSize</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Internal stream chunk size in bytes.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>windowBits</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Base-2 logarithm of the LZ77 history buffer size (<code>8..=15</code> or negative for raw).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>level</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Compression level (<code>-1</code> or <code>0..=9</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>memLevel</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Memory usage level (<code>1..=9</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>strategy</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Compression strategy constant.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>dictionary</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a></code></td><td>Preset compression dictionary bytes.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>info</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Return <code>{ buffer, engine }</code> metadata when <code>true</code> on sync calls.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>maxOutputLength</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Maximum decompressed output bytes allowed (protects against zip bombs).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>params</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">number</span>, <span class="vael-tok-kw">number</span>&gt;</code></td><td>Codec parameter map keyed by <code>constants.ZSTD_*</code> or Brotli parameter ids.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

### ZlibStream

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> ZlibStream {
  <span class="vael-tok-kw">readonly</span> bytesWritten: <span class="vael-tok-kw">number</span>;
  on(eventName: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
  once(eventName: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
  off(eventName: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
  pipe&lt;T <span class="vael-tok-kw">extends</span> { write(chunk: <span class="vael-tok-kw">any</span>, ...args: <span class="vael-tok-kw">any</span>[]): <span class="vael-tok-kw">any</span>; end(...args: <span class="vael-tok-kw">any</span>[]): <span class="vael-tok-kw">any</span> }&gt;(
      destination: T,
      options?: { end?: <span class="vael-tok-kw">boolean</span> },
    ): T;
  write(chunk: <a class="vael-type-link" href="#inputtype">InputType</a>, callback?: (error?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">boolean</span>;
  write(chunk: <span class="vael-tok-kw">string</span>, encoding: <span class="vael-tok-kw">string</span>, callback?: (error?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">boolean</span>;
  end(callback?: () =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
  end(chunk: <a class="vael-type-link" href="#inputtype">InputType</a>, callback?: () =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
  flush(
      kind?: <span class="vael-tok-kw">number</span> | ((error?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>) =&gt; <span class="vael-tok-kw">void</span>),
      callback?: (error?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>) =&gt; <span class="vael-tok-kw">void</span>,
    ): <span class="vael-tok-kw">void</span>;
  close(callback?: () =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">void</span>;
  destroy(error?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a>): <span class="vael-tok-kw">this</span>;
}</code></pre>

Incremental transform returned by `createGzip`, `createGunzip`, `createBrotliCompress`, and siblings.

Each `write()` feeds the live Rust codec and may emit `'data'` before `end()`.
Cumulative input and output default to 64 MiB (hard output max 128 MiB). Output
that expands more than 1000x after 1 MiB fails closed. At most 256 streams may
be open per isolate. Available on `vjs` and native `vjs-lite`. Not available on `wasm32`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>bytesWritten</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Number of bytes written to the underlying zlib engine.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### ZlibStream.on

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>on(eventName: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;</code></pre>

Register a stream event listener.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>eventName</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>listener</code></td><td><code class="vael-type-inline">(...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createGzip } from "node:zlib";

const gzip = createGzip();
gzip.on("data", (chunk) => console.log(chunk.length));
gzip.end("hello");
```

#### ZlibStream.once

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>once(eventName: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;</code></pre>

Register a one-time stream event listener.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>eventName</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>listener</code></td><td><code class="vael-type-inline">(...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createGzip } from "node:zlib";

const gzip = createGzip();
gzip.once("end", () => console.log("done"));
gzip.end("hello");
```

#### ZlibStream.off

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>off(eventName: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;</code></pre>

Remove a stream event listener.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>eventName</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>listener</code></td><td><code class="vael-type-inline">(...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createGzip } from "node:zlib";

const gzip = createGzip();
const onData = () => {};
gzip.on("data", onData);
gzip.off("data", onData);
```

#### ZlibStream.pipe

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>pipe&lt;T <span class="vael-tok-kw">extends</span> { write(chunk: <span class="vael-tok-kw">any</span>, ...args: <span class="vael-tok-kw">any</span>[]): <span class="vael-tok-kw">any</span>; end(...args: <span class="vael-tok-kw">any</span>[]): <span class="vael-tok-kw">any</span> }&gt;(
  destination: T,
  options?: { end?: <span class="vael-tok-kw">boolean</span> },
): T;</code></pre>

Pipe compressed/decompressed output into `destination`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>destination</code></td><td><code class="vael-type-inline">T</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">{ end?: <span class="vael-tok-kw">boolean</span> }</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">T</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { PassThrough } from "node:stream";
import { createGzip } from "node:zlib";

const gzip = createGzip();
gzip.pipe(new PassThrough());
gzip.end("hello");
```

#### ZlibStream.write

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>write(chunk: <a class="vael-type-link" href="#inputtype">InputType</a>, callback?: (error?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">boolean</span>;
write(chunk: <span class="vael-tok-kw">string</span>, encoding: <span class="vael-tok-kw">string</span>, callback?: (error?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">boolean</span>;</code></pre>

Write input chunk to the compression stream.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>write(chunk, callback?)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>chunk</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#inputtype">InputType</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>callback</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">(error?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>write(chunk, encoding, callback?)</code></div><p>Write input chunk with encoding to the compression stream.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>chunk</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>encoding</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>callback</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">(error?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></div></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { createGzip } from "node:zlib";

const gzip = createGzip();
gzip.write(new Uint8Array([1, 2, 3]));
gzip.end();
```

```ts
import { createGzip } from "node:zlib";

const gzip = createGzip();
gzip.write("hello", "utf8", () => console.log("chunk written"));
gzip.end();
```

#### ZlibStream.end

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>end(callback?: () =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
end(chunk: <a class="vael-type-link" href="#inputtype">InputType</a>, callback?: () =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;</code></pre>

Finish writing to the stream.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>end(callback?)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>callback</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">() =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>end(chunk, callback?)</code></div><p>Write final chunk and finish the stream.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>chunk</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#inputtype">InputType</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>callback</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">() =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { createGzip } from "node:zlib";

const gzip = createGzip();
gzip.end(() => console.log("flushed"));
```

```ts
import { createGzip } from "node:zlib";

const gzip = createGzip();
gzip.end("final payload", () => console.log("done"));
```

#### ZlibStream.flush

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>flush(
  kind?: <span class="vael-tok-kw">number</span> | ((error?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>) =&gt; <span class="vael-tok-kw">void</span>),
  callback?: (error?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>) =&gt; <span class="vael-tok-kw">void</span>,
): <span class="vael-tok-kw">void</span>;</code></pre>

Flush pending codec output.

`kind` defaults to `constants.Z_SYNC_FLUSH` for zlib streams and
`constants.BROTLI_OPERATION_FLUSH` for Brotli streams when omitted or when
the first argument is `callback`. Accepted kinds are `Z_NO_FLUSH`,
`Z_PARTIAL_FLUSH`, `Z_SYNC_FLUSH`, `Z_FULL_FLUSH`, `Z_FINISH`, `Z_BLOCK`,
and the Brotli operation constants. Every accepted kind performs the same
sync flush of bytes already buffered in the codec; distinct zlib flush
modes are not implemented.

Flushed bytes are pushed as `'data'` before `callback` runs. `callback` is
invoked asynchronously with no arguments on success, and is not re-invoked
if it throws. A destroyed, ended, or failed stream passes an error to
`callback` when one was given, otherwise emits `'error'`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>kind</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span> | ((error?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>) =&gt; <span class="vael-tok-kw">void</span>)</code></td><td>Flush constant, or the callback when <code>kind</code> is omitted.</td></tr><tr><td><code>callback</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">(error?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>) =&gt; <span class="vael-tok-kw">void</span></code></td><td>Invoked asynchronously after the flush. Receives an error when the stream is closed or the flush fails.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — with <code>code</code> <code>&quot;ERR_INVALID_ARG_TYPE&quot;</code> when <code>kind</code> is not a number or <code>callback</code> is not a function.</li><li><code>RangeError</code> — with <code>code</code> <code>&quot;ERR_OUT_OF_RANGE&quot;</code> when <code>kind</code> is not an accepted flush constant. Available on <code>vjs</code> and native <code>vjs-lite</code>. Not available on <code>wasm32</code>.</li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { constants, createGzip } from "node:zlib";

const gzip = createGzip();
gzip.write("chunk");
gzip.flush(constants.Z_SYNC_FLUSH, () => console.log("synced"));
```

```ts
import { createBrotliCompress } from "node:zlib";

const brotli = createBrotliCompress();
brotli.write("chunk");
brotli.flush(() => console.log("flushed"));
```

#### ZlibStream.close

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>close(callback?: () =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Close and release the underlying zlib state.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>callback</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">() =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createGzip } from "node:zlib";

const gzip = createGzip();
gzip.close(() => console.log("closed"));
```

#### ZlibStream.destroy

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>destroy(error?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a>): <span class="vael-tok-kw">this</span>;</code></pre>

Destroy the stream.

Releases the underlying codec handle. Legacy streams release the same
handle through `close()` or `_handle.close()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>error</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createGzip } from "node:zlib";

const gzip = createGzip();
gzip.destroy();
```

### ZlibLegacyHandle

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> ZlibLegacyHandle {
  writeSync(
      flushFlag: <span class="vael-tok-kw">number</span>,
      chunk: <a class="vael-type-link" href="#inputtype">InputType</a>,
      inOff: <span class="vael-tok-kw">number</span>,
      inLen: <span class="vael-tok-kw">number</span>,
      out: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>,
      outOff: <span class="vael-tok-kw">number</span>,
      outLen: <span class="vael-tok-kw">number</span>,
    ): [<span class="vael-tok-kw">number</span>, <span class="vael-tok-kw">number</span>];
  close(): <span class="vael-tok-kw">void</span>;
}</code></pre>

Low-level synchronous handle exposed by legacy zlib streams.

This is the `pngjs` `sync-inflate` escape hatch, not part of the
`create*` factory surface. Close it with `close()` when finished.

<div class="vael-api-sublabel">Methods</div>

#### ZlibLegacyHandle.writeSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>writeSync(
  flushFlag: <span class="vael-tok-kw">number</span>,
  chunk: <a class="vael-type-link" href="#inputtype">InputType</a>,
  inOff: <span class="vael-tok-kw">number</span>,
  inLen: <span class="vael-tok-kw">number</span>,
  out: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>,
  outOff: <span class="vael-tok-kw">number</span>,
  outLen: <span class="vael-tok-kw">number</span>,
): [<span class="vael-tok-kw">number</span>, <span class="vael-tok-kw">number</span>];</code></pre>

Write a bounded input slice synchronously, copying decoded output into
`out`.

Codec failures — including the legacy 16 MiB decoded-output ceiling or a
smaller caller `maxOutputLength` — are reported by emitting `"error"` on
the owning stream and returning `[0, outLen]`; they are not thrown. An
unhandled `"error"` (no listener) surfaces as a throw from `emit`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>flushFlag</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>chunk</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#inputtype">InputType</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>inOff</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>inLen</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>out</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>outOff</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>outLen</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">[<span class="vael-tok-kw">number</span>, <span class="vael-tok-kw">number</span>]</code> — A <code>[status, remaining]</code> pair. <code>remaining</code> is unused room in <code>out</code>; it is <code>0</code> when the internal output buffer filled the slice.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>chunk</code> is not a supported byte source.</li><li><code>RangeError</code> — when the bytes copied into <code>out</code> starting at <code>outOff</code> exceed <code>out.length</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Inflate, deflateSync, constants } from "node:zlib";

const inflate = new Inflate({ chunkSize: 64 });
const compressed = deflateSync("hello");
const [, remaining] = inflate._handle.writeSync(
  constants.Z_FINISH, compressed, 0, compressed.length,
  inflate._buffer, 0, inflate._chunkSize,
);
console.log(remaining);
inflate._handle.close();
```

#### ZlibLegacyHandle.close

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>close(): <span class="vael-tok-kw">void</span>;</code></pre>

Release the underlying codec handle. Safe to call more than once.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Inflate } from "node:zlib";

const inflate = new Inflate();
inflate._handle.close();
```

### ZlibLegacyStream

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> ZlibLegacyStream <span class="vael-tok-kw">extends</span> <a class="vael-type-link" href="#zlibstream">ZlibStream</a> {
  _processChunk(
      chunk: <a class="vael-type-link" href="#inputtype">InputType</a>,
      flushFlag?: <span class="vael-tok-kw">number</span> | ((error: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, result?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>) =&gt; <span class="vael-tok-kw">void</span>),
      callback?: (error: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, result?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>) =&gt; <span class="vael-tok-kw">void</span>,
    ): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">undefined</span>;
  _handle: <a class="vael-type-link" href="#zliblegacyhandle">ZlibLegacyHandle</a>;
}</code></pre>

Incremental transform returned by the legacy `zlib.Deflate`,
`zlib.Inflate`, and sibling constructors.

Adds the `_processChunk` and `_handle` escape hatches used by packages
such as `pngjs` on top of the normal ZlibStream write/end/flush/
destroy lifecycle. Legacy decompressors bound output to 16 MiB.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>_handle</code> </td><td><code class="vael-type-inline"><a class="vael-type-link" href="#zliblegacyhandle">ZlibLegacyHandle</a></code></td><td>Low-level handle used by <code>pngjs</code>'s synchronous inflate path.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### ZlibLegacyStream._processChunk

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>_processChunk(
  chunk: <a class="vael-type-link" href="#inputtype">InputType</a>,
  flushFlag?: <span class="vael-tok-kw">number</span> | ((error: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, result?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>) =&gt; <span class="vael-tok-kw">void</span>),
  callback?: (error: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, result?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>) =&gt; <span class="vael-tok-kw">void</span>,
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">undefined</span>;</code></pre>

Internal synchronous one-shot entry point used by legacy callers such as
`pngjs`'s sync inflate.

With a callback, the result is delivered asynchronously exactly once and
the method returns `undefined`. Without one, the compressed or
decompressed bytes are returned synchronously.

Legacy decompression uses the constructor's `maxOutputLength` when it is
smaller than 16 MiB, and otherwise caps decoded output at 16 MiB. A
declared limit above 16 MiB is rejected when the stream is constructed.
There is no separate legacy input bound on this one-shot path; 16 MiB is
the decoded-output ceiling, not an input limit.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>chunk</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#inputtype">InputType</a></code></td><td>Input bytes.</td></tr><tr><td><code>flushFlag</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span> | ((error: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, result?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>) =&gt; <span class="vael-tok-kw">void</span>)</code></td><td>Optional flush constant; omitted when the second argument is the callback.</td></tr><tr><td><code>callback</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">(error: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, result?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>) =&gt; <span class="vael-tok-kw">void</span></code></td><td>Optional asynchronous completion callback.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">undefined</span></code> — Synchronous result bytes, or <code>undefined</code> when <code>callback</code> is given.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>RangeError</code> — with <code>code</code> <code>&quot;ERR_OUT_OF_RANGE&quot;</code> in the synchronous form when decoded output exceeds the 16 MiB ceiling or caller limit. The callback form delivers the same error as its first argument.</li><li><code>TypeError</code> — when the input is not a supported byte source.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Inflate, deflateSync, constants } from "node:zlib";

const inflate = new Inflate();
const out = inflate._processChunk(deflateSync("hello"), constants.Z_FINISH);
console.log(out.length);
inflate.destroy();
```

### ZlibLegacyConstructor

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> ZlibLegacyConstructor {
  <span class="vael-tok-kw">new</span> (options?: <a class="vael-type-link" href="#zliboptions">ZlibOptions</a>): <a class="vael-type-link" href="#zliblegacystream">ZlibLegacyStream</a>;
  (options?: <a class="vael-type-link" href="#zliboptions">ZlibOptions</a>): <a class="vael-type-link" href="#zliblegacystream">ZlibLegacyStream</a>;
  <span class="vael-tok-kw">readonly</span> prototype: <a class="vael-type-link" href="#zliblegacystream">ZlibLegacyStream</a>;
}</code></pre>

Legacy zlib constructor that is both callable and newable.

Supports `new zlib.Inflate(options)`, `zlib.Inflate(options)`, and the
`zlib.Inflate.call(this, options)` pattern used by `pngjs`.

Every instance owns a codec handle. Destroy it with `destroy()`/`close()`,
or with `_handle.close()` when using only the synchronous path, so the
256-handle isolate limit is not exhausted.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>RangeError</code> — with <code>code</code> <code>&quot;ERR_OUT_OF_RANGE&quot;</code> when a decompression <code>maxOutputLength</code> exceeds 16 MiB or is invalid.</li><li><code>TypeError</code> — when options have an invalid shape.</li></ul></div>

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code><span class="vael-tok-kw">new</span> (options?: <a class="vael-type-link" href="#zliboptions">ZlibOptions</a>): <a class="vael-type-link" href="#zliblegacystream">ZlibLegacyStream</a>;</code></pre>

Construct with `new`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#zliboptions">ZlibOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Inflate } from "node:zlib";

const inflate = new Inflate({ chunkSize: 64 });
inflate.end();
inflate.destroy();
```

<div class="vael-api-sublabel">Call Signature</div>
<pre class="vael-sig"><code>(options?: <a class="vael-type-link" href="#zliboptions">ZlibOptions</a>): <a class="vael-type-link" href="#zliblegacystream">ZlibLegacyStream</a>;</code></pre>

Construct without `new`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#zliboptions">ZlibOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#zliblegacystream">ZlibLegacyStream</a></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Inflate } from "node:zlib";

const inflate = Inflate({ chunkSize: 64 });
inflate.end();
inflate.destroy();
```

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>prototype</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#zliblegacystream">ZlibLegacyStream</a></code></td><td>Shared prototype.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr></tbody></table></div>

### ZlibConstants

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> ZlibConstants {
  <span class="vael-tok-kw">readonly</span> Z_NO_FLUSH: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> Z_PARTIAL_FLUSH: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> Z_SYNC_FLUSH: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> Z_FULL_FLUSH: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> Z_FINISH: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> Z_BLOCK: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> Z_OK: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> Z_STREAM_END: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> Z_NEED_DICT: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> Z_ERRNO: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> Z_STREAM_ERROR: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> Z_DATA_ERROR: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> Z_MEM_ERROR: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> Z_BUF_ERROR: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> Z_VERSION_ERROR: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> Z_NO_COMPRESSION: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> Z_BEST_SPEED: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> Z_BEST_COMPRESSION: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> Z_DEFAULT_COMPRESSION: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> Z_FILTERED: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> Z_HUFFMAN_ONLY: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> Z_RLE: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> Z_FIXED: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> Z_DEFAULT_STRATEGY: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> Z_DEFAULT_WINDOWBITS: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> Z_MIN_WINDOWBITS: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> Z_MAX_WINDOWBITS: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> Z_DEFAULT_CHUNK: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> Z_MIN_CHUNK: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> Z_MAX_CHUNK: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> Z_DEFAULT_MEMLEVEL: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> Z_MIN_MEMLEVEL: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> Z_MAX_MEMLEVEL: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> Z_DEFAULT_LEVEL: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> ZSTD_CLEVEL_DEFAULT: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> ZSTD_c_compressionLevel: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> ZSTD_c_windowLog: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> ZSTD_c_hashLog: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> ZSTD_c_chainLog: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> ZSTD_c_searchLog: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> ZSTD_c_minMatch: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> ZSTD_c_targetLength: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> ZSTD_c_strategy: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> ZSTD_c_enableLongDistanceMatching: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> ZSTD_c_ldmHashLog: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> ZSTD_c_ldmMinMatch: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> ZSTD_c_ldmBucketSizeLog: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> ZSTD_c_ldmHashRateLog: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> ZSTD_c_contentSizeFlag: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> ZSTD_c_checksumFlag: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> ZSTD_c_dictIDFlag: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> ZSTD_c_nbWorkers: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> ZSTD_c_jobSize: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> ZSTD_c_overlapLog: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> ZSTD_d_windowLogMax: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> ZSTD_fast: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> ZSTD_dfast: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> ZSTD_greedy: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> ZSTD_lazy: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> ZSTD_lazy2: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> ZSTD_btlazy2: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> ZSTD_btopt: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> ZSTD_btultra: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> ZSTD_btultra2: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> ZSTD_error_no_error: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> ZSTD_error_GENERIC: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> ZSTD_error_prefix_unknown: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> ZSTD_error_version_unsupported: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> ZSTD_error_frameParameter_unsupported: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> ZSTD_error_frameParameter_windowTooLarge: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> ZSTD_error_corruption_detected: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> ZSTD_error_checksum_wrong: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> ZSTD_error_dictionary_corrupted: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> ZSTD_error_dictionary_wrong: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> ZSTD_error_dictionaryCreation_failed: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> ZSTD_error_parameter_unsupported: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> ZSTD_error_parameter_outOfBound: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> ZSTD_error_tableLog_tooLarge: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> ZSTD_error_maxSymbolValue_tooLarge: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> ZSTD_error_maxSymbolValue_tooSmall: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> ZSTD_error_stage_wrong: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> ZSTD_error_init_missing: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> ZSTD_error_memory_allocation: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> ZSTD_error_workSpace_tooSmall: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> ZSTD_error_dstSize_tooSmall: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> ZSTD_error_srcSize_wrong: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> ZSTD_error_noForwardProgress_destFull: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> ZSTD_error_noForwardProgress_inputEmpty: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> Z_MIN_LEVEL: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> Z_MAX_LEVEL: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> BROTLI_OPERATION_PROCESS: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> BROTLI_OPERATION_FLUSH: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> BROTLI_OPERATION_FINISH: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> BROTLI_OPERATION_EMIT_METADATA: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> BROTLI_PARAM_MODE: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> BROTLI_MODE_GENERIC: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> BROTLI_MODE_TEXT: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> BROTLI_MODE_FONT: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> BROTLI_PARAM_QUALITY: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> BROTLI_MIN_QUALITY: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> BROTLI_MAX_QUALITY: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> BROTLI_DEFAULT_QUALITY: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> BROTLI_PARAM_LGWIN: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> BROTLI_MIN_WINDOW_BITS: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> BROTLI_MAX_WINDOW_BITS: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> BROTLI_DEFAULT_WINDOW: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> BROTLI_PARAM_SIZE_HINT: <span class="vael-tok-kw">number</span>;
}</code></pre>

Numeric constants exposed on `zlib.constants`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>Z_NO_FLUSH</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>No flush (<code>0</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>Z_PARTIAL_FLUSH</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Partial flush (<code>1</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>Z_SYNC_FLUSH</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Sync flush (<code>2</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>Z_FULL_FLUSH</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Full flush (<code>3</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>Z_FINISH</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Finish flush (<code>4</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>Z_BLOCK</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Block flush (<code>5</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>Z_OK</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Success status (<code>0</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>Z_STREAM_END</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Stream end status (<code>1</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>Z_NEED_DICT</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Preset dictionary needed (<code>2</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>Z_ERRNO</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>System error status (<code>-1</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>Z_STREAM_ERROR</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Stream error status (<code>-2</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>Z_DATA_ERROR</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Data error status (<code>-3</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>Z_MEM_ERROR</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Memory error status (<code>-4</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>Z_BUF_ERROR</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Buffer error status (<code>-5</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>Z_VERSION_ERROR</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Version mismatch status (<code>-6</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>Z_NO_COMPRESSION</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Compression level <code>0</code> (no compression).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>Z_BEST_SPEED</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Compression level <code>1</code> (fastest).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>Z_BEST_COMPRESSION</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Compression level <code>9</code> (best ratio).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>Z_DEFAULT_COMPRESSION</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Default compression level (<code>-1</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>Z_FILTERED</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Filtered strategy (<code>1</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>Z_HUFFMAN_ONLY</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Huffman-only strategy (<code>2</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>Z_RLE</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Run-length encoding strategy (<code>3</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>Z_FIXED</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Fixed Huffman strategy (<code>4</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>Z_DEFAULT_STRATEGY</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Default compression strategy (<code>0</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>Z_DEFAULT_WINDOWBITS</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Default <code>windowBits</code> (<code>15</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>Z_MIN_WINDOWBITS</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Minimum <code>windowBits</code> (<code>8</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>Z_MAX_WINDOWBITS</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Maximum <code>windowBits</code> (<code>15</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>Z_DEFAULT_CHUNK</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Default chunk size (<code>16384</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>Z_MIN_CHUNK</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Minimum chunk size (<code>64</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>Z_MAX_CHUNK</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Maximum chunk size (<code>Infinity</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>Z_DEFAULT_MEMLEVEL</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Default memory level (<code>8</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>Z_MIN_MEMLEVEL</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Minimum memory level (<code>1</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>Z_MAX_MEMLEVEL</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Maximum memory level (<code>9</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>Z_DEFAULT_LEVEL</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Default compression level (<code>-1</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>ZSTD_CLEVEL_DEFAULT</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Default Zstd compression level (<code>3</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>ZSTD_c_compressionLevel</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Zstd compression-level parameter id (<code>100</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>ZSTD_c_windowLog</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Zstd lgwin-log parameter id (<code>101</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>ZSTD_c_hashLog</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Zstd hash-log parameter id (<code>102</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>ZSTD_c_chainLog</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Zstd chain-log parameter id (<code>103</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>ZSTD_c_searchLog</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Zstd search-log parameter id (<code>104</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>ZSTD_c_minMatch</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Zstd minimum-match parameter id (<code>105</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>ZSTD_c_targetLength</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Zstd target-length parameter id (<code>106</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>ZSTD_c_strategy</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Zstd strategy parameter id (<code>107</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>ZSTD_c_enableLongDistanceMatching</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Zstd long-distance matching parameter id (<code>160</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>ZSTD_c_ldmHashLog</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Zstd LDM hash-log parameter id (<code>161</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>ZSTD_c_ldmMinMatch</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Zstd LDM minimum-match parameter id (<code>162</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>ZSTD_c_ldmBucketSizeLog</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Zstd LDM bucket-size parameter id (<code>163</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>ZSTD_c_ldmHashRateLog</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Zstd LDM hash-rate parameter id (<code>164</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>ZSTD_c_contentSizeFlag</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Zstd content-size flag parameter id (<code>200</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>ZSTD_c_checksumFlag</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Zstd checksum flag parameter id (<code>201</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>ZSTD_c_dictIDFlag</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Zstd dictionary-id flag parameter id (<code>202</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>ZSTD_c_nbWorkers</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Zstd worker-count parameter id (<code>400</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>ZSTD_c_jobSize</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Zstd job-size parameter id (<code>401</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>ZSTD_c_overlapLog</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Zstd overlap-log parameter id (<code>402</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>ZSTD_d_windowLogMax</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Zstd maximum lgwin-log parameter id (<code>100</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>ZSTD_fast</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Zstd fast strategy (<code>1</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>ZSTD_dfast</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Zstd double-fast strategy (<code>2</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>ZSTD_greedy</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Zstd greedy strategy (<code>3</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>ZSTD_lazy</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Zstd lazy strategy (<code>4</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>ZSTD_lazy2</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Zstd lazy2 strategy (<code>5</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>ZSTD_btlazy2</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Zstd btlazy2 strategy (<code>6</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>ZSTD_btopt</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Zstd btopt strategy (<code>7</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>ZSTD_btultra</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Zstd btultra strategy (<code>8</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>ZSTD_btultra2</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Zstd btultra2 strategy (<code>9</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>ZSTD_error_no_error</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Zstd success code (<code>0</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>ZSTD_error_GENERIC</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Zstd generic error (<code>1</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>ZSTD_error_prefix_unknown</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Zstd unknown-prefix error (<code>10</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>ZSTD_error_version_unsupported</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Zstd unsupported-version error (<code>12</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>ZSTD_error_frameParameter_unsupported</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Zstd unsupported frame parameter (<code>14</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>ZSTD_error_frameParameter_windowTooLarge</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Zstd lgwin-too-large error (<code>16</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>ZSTD_error_corruption_detected</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Zstd corruption error (<code>20</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>ZSTD_error_checksum_wrong</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Zstd checksum error (<code>22</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>ZSTD_error_dictionary_corrupted</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Zstd corrupted dictionary (<code>30</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>ZSTD_error_dictionary_wrong</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Zstd wrong dictionary (<code>32</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>ZSTD_error_dictionaryCreation_failed</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Zstd dictionary creation failure (<code>34</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>ZSTD_error_parameter_unsupported</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Zstd unsupported parameter (<code>40</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>ZSTD_error_parameter_outOfBound</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Zstd parameter out of bounds (<code>42</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>ZSTD_error_tableLog_tooLarge</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Zstd table log too large (<code>44</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>ZSTD_error_maxSymbolValue_tooLarge</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Zstd max symbol too large (<code>46</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>ZSTD_error_maxSymbolValue_tooSmall</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Zstd max symbol too small (<code>48</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>ZSTD_error_stage_wrong</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Zstd wrong stage (<code>60</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>ZSTD_error_init_missing</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Zstd missing init (<code>62</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>ZSTD_error_memory_allocation</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Zstd allocation failure (<code>64</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>ZSTD_error_workSpace_tooSmall</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Zstd workspace too small (<code>66</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>ZSTD_error_dstSize_tooSmall</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Zstd destination too small (<code>70</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>ZSTD_error_srcSize_wrong</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Zstd source size wrong (<code>72</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>ZSTD_error_noForwardProgress_destFull</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Zstd destination full (<code>80</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>ZSTD_error_noForwardProgress_inputEmpty</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Zstd input empty (<code>82</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>Z_MIN_LEVEL</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Minimum compression level (<code>-1</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>Z_MAX_LEVEL</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Maximum compression level (<code>9</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>BROTLI_OPERATION_PROCESS</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Brotli process operation (<code>0</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.12</span></td></tr><tr><td><code>BROTLI_OPERATION_FLUSH</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Brotli flush operation (<code>1</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.12</span></td></tr><tr><td><code>BROTLI_OPERATION_FINISH</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Brotli finish operation (<code>2</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.12</span></td></tr><tr><td><code>BROTLI_OPERATION_EMIT_METADATA</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Brotli emit-metadata operation (<code>3</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.12</span></td></tr><tr><td><code>BROTLI_PARAM_MODE</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Brotli mode parameter id (<code>0</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.12</span></td></tr><tr><td><code>BROTLI_MODE_GENERIC</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Generic Brotli mode (<code>0</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.12</span></td></tr><tr><td><code>BROTLI_MODE_TEXT</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Text Brotli mode (<code>1</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.12</span></td></tr><tr><td><code>BROTLI_MODE_FONT</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Font Brotli mode (<code>2</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.12</span></td></tr><tr><td><code>BROTLI_PARAM_QUALITY</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Brotli quality parameter id (<code>1</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.12</span></td></tr><tr><td><code>BROTLI_MIN_QUALITY</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Minimum Brotli quality (<code>0</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.12</span></td></tr><tr><td><code>BROTLI_MAX_QUALITY</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Maximum Brotli quality (<code>11</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.12</span></td></tr><tr><td><code>BROTLI_DEFAULT_QUALITY</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Default Brotli quality (<code>11</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.12</span></td></tr><tr><td><code>BROTLI_PARAM_LGWIN</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Brotli lgwin parameter id (<code>2</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.12</span></td></tr><tr><td><code>BROTLI_MIN_WINDOW_BITS</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Minimum Brotli lgwin (<code>10</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.12</span></td></tr><tr><td><code>BROTLI_MAX_WINDOW_BITS</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Maximum Brotli lgwin (<code>24</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.12</span></td></tr><tr><td><code>BROTLI_DEFAULT_WINDOW</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Default Brotli lgwin (<code>22</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.12</span></td></tr><tr><td><code>BROTLI_PARAM_SIZE_HINT</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Brotli size-hint parameter id (<code>5</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.12</span></td></tr></tbody></table></div>

### BrotliOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.12</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> BrotliOptions {
  params?: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">number</span>, <span class="vael-tok-kw">number</span>&gt;;
  info?: <span class="vael-tok-kw">boolean</span>;
  maxOutputLength?: <span class="vael-tok-kw">number</span>;
}</code></pre>

Options for Brotli compress and decompress helpers.

`params` is read with own-property checks. Only `BROTLI_PARAM_QUALITY` (`0..=11`)
and `BROTLI_PARAM_LGWIN` (`10..=24`) are applied. Other Brotli parameters are ignored.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>params</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">number</span>, <span class="vael-tok-kw">number</span>&gt;</code></td><td>Brotli parameter map. Use <code>constants.BROTLI_PARAM_QUALITY</code> and <code>constants.BROTLI_PARAM_LGWIN</code> as keys.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.12</span></td></tr><tr><td><code>info</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Return <code>{ buffer, engine }</code> metadata when <code>true</code> on sync calls.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.12</span></td></tr><tr><td><code>maxOutputLength</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Maximum decompressed output bytes (default 64 MiB, hard max 128 MiB).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.12</span></td></tr></tbody></table></div>

## Type Aliases

### InputType

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> InputType = <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a>;</code></pre>

Binary or UTF-8 string input accepted by `node:zlib` functions.

### CompressCallback

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> CompressCallback = (error: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, result: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>) =&gt; <span class="vael-tok-kw">void</span>;</code></pre>

Callback signature for asynchronous `node:zlib` functions.

## Constants

### constants

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> constants: <a class="vael-type-link" href="#zlibconstants">ZlibConstants</a>;</code></pre>

Zlib numeric constants.

### Deflate

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> Deflate: <a class="vael-type-link" href="#zliblegacyconstructor">ZlibLegacyConstructor</a>;</code></pre>

Legacy deflate constructor (callable and newable).

### Inflate

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> Inflate: <a class="vael-type-link" href="#zliblegacyconstructor">ZlibLegacyConstructor</a>;</code></pre>

Legacy inflate constructor (callable and newable).

### Gzip

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> Gzip: <a class="vael-type-link" href="#zliblegacyconstructor">ZlibLegacyConstructor</a>;</code></pre>

Legacy gzip constructor (callable and newable).

### Gunzip

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> Gunzip: <a class="vael-type-link" href="#zliblegacyconstructor">ZlibLegacyConstructor</a>;</code></pre>

Legacy gunzip constructor (callable and newable).

### DeflateRaw

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> DeflateRaw: <a class="vael-type-link" href="#zliblegacyconstructor">ZlibLegacyConstructor</a>;</code></pre>

Legacy raw-deflate constructor (callable and newable).

### InflateRaw

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> InflateRaw: <a class="vael-type-link" href="#zliblegacyconstructor">ZlibLegacyConstructor</a>;</code></pre>

Legacy raw-inflate constructor (callable and newable).

### Unzip

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> Unzip: <a class="vael-type-link" href="#zliblegacyconstructor">ZlibLegacyConstructor</a>;</code></pre>

Legacy unzip constructor (callable and newable).

### BrotliCompress

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> BrotliCompress: <a class="vael-type-link" href="#zliblegacyconstructor">ZlibLegacyConstructor</a>;</code></pre>

Legacy Brotli-compress constructor (callable and newable).

### BrotliDecompress

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> BrotliDecompress: <a class="vael-type-link" href="#zliblegacyconstructor">ZlibLegacyConstructor</a>;</code></pre>

Legacy Brotli-decompress constructor (callable and newable).

### ZstdCompress

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> ZstdCompress: <a class="vael-type-link" href="#zliblegacyconstructor">ZlibLegacyConstructor</a>;</code></pre>

Legacy Zstd-compress constructor (callable and newable).

### ZstdDecompress

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> ZstdDecompress: <a class="vael-type-link" href="#zliblegacyconstructor">ZlibLegacyConstructor</a>;</code></pre>

Legacy Zstd-decompress constructor (callable and newable).

### Z_MIN_CHUNK

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> Z_MIN_CHUNK: <span class="vael-tok-kw">number</span>;</code></pre>

Minimum chunk size accepted by legacy zlib streams (`64`).

### codes

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> codes: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#readonlytype" target="_blank" rel="noopener">Readonly</a>&lt;<a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">string</span>&gt;&gt;;</code></pre>

Bidirectional zlib status code map (`Z_OK` -> `0`, `"0"` -> `"Z_OK"`, etc.).

## Default Export

### default export

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">default</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">const</span> _default: {
  <span class="vael-tok-cmt">/** Synchronously gzip-compress data. @since 0.0.0-alpha.2 */</span>
  gzipSync: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#gzipsync">gzipSync</a>;
  <span class="vael-tok-cmt">/** Synchronously gzip-decompress data. @since 0.0.0-alpha.2 */</span>
  gunzipSync: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#gunzipsync">gunzipSync</a>;
  <span class="vael-tok-cmt">/** Synchronously deflate-compress data. @since 0.0.0-alpha.2 */</span>
  deflateSync: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#deflatesync">deflateSync</a>;
  <span class="vael-tok-cmt">/** Synchronously deflate-decompress data. @since 0.0.0-alpha.2 */</span>
  inflateSync: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#inflatesync">inflateSync</a>;
  <span class="vael-tok-cmt">/** Synchronously raw-deflate-compress data. @since 0.0.0-alpha.2 */</span>
  deflateRawSync: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#deflaterawsync">deflateRawSync</a>;
  <span class="vael-tok-cmt">/** Synchronously raw-deflate-decompress data. @since 0.0.0-alpha.2 */</span>
  inflateRawSync: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#inflaterawsync">inflateRawSync</a>;
  <span class="vael-tok-cmt">/** Synchronously auto-decompress gzip or deflate data. @since 0.0.0-alpha.2 */</span>
  unzipSync: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#unzipsync">unzipSync</a>;
  <span class="vael-tok-cmt">/** Compute CRC-32 checksum. @since 0.0.0-alpha.2 */</span>
  crc32: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#crc32">crc32</a>;
  <span class="vael-tok-cmt">/** Asynchronously gzip-compress data. @since 0.0.0-alpha.2 */</span>
  gzip: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#gzip">gzip</a>;
  <span class="vael-tok-cmt">/** Asynchronously gzip-decompress data. @since 0.0.0-alpha.2 */</span>
  gunzip: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#gunzip">gunzip</a>;
  <span class="vael-tok-cmt">/** Asynchronously deflate-compress data. @since 0.0.0-alpha.2 */</span>
  deflate: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#deflate">deflate</a>;
  <span class="vael-tok-cmt">/** Asynchronously deflate-decompress data. @since 0.0.0-alpha.2 */</span>
  inflate: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#inflate">inflate</a>;
  <span class="vael-tok-cmt">/** Asynchronously raw-deflate-compress data. @since 0.0.0-alpha.2 */</span>
  deflateRaw: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#deflateraw">deflateRaw</a>;
  <span class="vael-tok-cmt">/** Asynchronously raw-deflate-decompress data. @since 0.0.0-alpha.2 */</span>
  inflateRaw: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#inflateraw">inflateRaw</a>;
  <span class="vael-tok-cmt">/** Asynchronously auto-decompress gzip or deflate data. @since 0.0.0-alpha.2 */</span>
  unzip: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#unzip">unzip</a>;
  <span class="vael-tok-cmt">/** Create a gzip transform stream. @since 0.0.0-alpha.2 */</span>
  createGzip: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#creategzip">createGzip</a>;
  <span class="vael-tok-cmt">/** Create a gunzip transform stream. @since 0.0.0-alpha.2 */</span>
  createGunzip: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#creategunzip">createGunzip</a>;
  <span class="vael-tok-cmt">/** Create a deflate transform stream. @since 0.0.0-alpha.2 */</span>
  createDeflate: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#createdeflate">createDeflate</a>;
  <span class="vael-tok-cmt">/** Create an inflate transform stream. @since 0.0.0-alpha.2 */</span>
  createInflate: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#createinflate">createInflate</a>;
  <span class="vael-tok-cmt">/** Create a raw deflate transform stream. @since 0.0.0-alpha.2 */</span>
  createDeflateRaw: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#createdeflateraw">createDeflateRaw</a>;
  <span class="vael-tok-cmt">/** Create a raw inflate transform stream. @since 0.0.0-alpha.2 */</span>
  createInflateRaw: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#createinflateraw">createInflateRaw</a>;
  <span class="vael-tok-cmt">/** Create an unzip transform stream. @since 0.0.0-alpha.2 */</span>
  createUnzip: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#createunzip">createUnzip</a>;
  <span class="vael-tok-cmt">/** Synchronously Brotli-compress data. @since 0.0.0-alpha.12 */</span>
  brotliCompressSync: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#brotlicompresssync">brotliCompressSync</a>;
  <span class="vael-tok-cmt">/** Synchronously Brotli-decompress data. @since 0.0.0-alpha.12 */</span>
  brotliDecompressSync: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#brotlidecompresssync">brotliDecompressSync</a>;
  <span class="vael-tok-cmt">/** Asynchronously Brotli-compress data. @since 0.0.0-alpha.12 */</span>
  brotliCompress: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#brotlicompress">brotliCompress</a>;
  <span class="vael-tok-cmt">/** Asynchronously Brotli-decompress data. @since 0.0.0-alpha.12 */</span>
  brotliDecompress: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#brotlidecompress">brotliDecompress</a>;
  <span class="vael-tok-cmt">/** Create a Brotli compress transform. @since 0.0.0-alpha.12 */</span>
  createBrotliCompress: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#createbrotlicompress">createBrotliCompress</a>;
  <span class="vael-tok-cmt">/** Create a Brotli decompress transform. @since 0.0.0-alpha.12 */</span>
  createBrotliDecompress: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#createbrotlidecompress">createBrotliDecompress</a>;
  <span class="vael-tok-cmt">/** Zlib numeric constants. @since 0.0.0-alpha.2 */</span>
  <span class="vael-tok-kw">readonly</span> constants: <a class="vael-type-link" href="#zlibconstants">ZlibConstants</a>;
  <span class="vael-tok-cmt">/** Bidirectional zlib status code map. @since 0.0.0-alpha.2 */</span>
  <span class="vael-tok-kw">readonly</span> codes: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#readonlytype" target="_blank" rel="noopener">Readonly</a>&lt;<a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">string</span>&gt;&gt;;
  <span class="vael-tok-cmt">/** Synchronously Zstd-compress data. */</span>
  zstdCompressSync: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#zstdcompresssync">zstdCompressSync</a>;
  <span class="vael-tok-cmt">/** Synchronously Zstd-decompress data. */</span>
  zstdDecompressSync: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#zstddecompresssync">zstdDecompressSync</a>;
  <span class="vael-tok-cmt">/** Asynchronously Zstd-compress data. */</span>
  zstdCompress: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#zstdcompress">zstdCompress</a>;
  <span class="vael-tok-cmt">/** Asynchronously Zstd-decompress data. */</span>
  zstdDecompress: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#zstddecompress">zstdDecompress</a>;
  <span class="vael-tok-cmt">/** Create a Zstd compress transform. */</span>
  createZstdCompress: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#createzstdcompress">createZstdCompress</a>;
  <span class="vael-tok-cmt">/** Create a Zstd decompress transform. */</span>
  createZstdDecompress: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#createzstddecompress">createZstdDecompress</a>;
  <span class="vael-tok-cmt">/** Legacy deflate constructor. @since 0.0.0-alpha.14 */</span>
  Deflate: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#deflate-1">Deflate</a>;
  <span class="vael-tok-cmt">/** Legacy inflate constructor. @since 0.0.0-alpha.14 */</span>
  Inflate: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#inflate-1">Inflate</a>;
  <span class="vael-tok-cmt">/** Legacy gzip constructor. @since 0.0.0-alpha.14 */</span>
  Gzip: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#gzip-1">Gzip</a>;
  <span class="vael-tok-cmt">/** Legacy gunzip constructor. @since 0.0.0-alpha.14 */</span>
  Gunzip: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#gunzip-1">Gunzip</a>;
  <span class="vael-tok-cmt">/** Legacy raw-deflate constructor. @since 0.0.0-alpha.14 */</span>
  DeflateRaw: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#deflateraw-1">DeflateRaw</a>;
  <span class="vael-tok-cmt">/** Legacy raw-inflate constructor. @since 0.0.0-alpha.14 */</span>
  InflateRaw: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#inflateraw-1">InflateRaw</a>;
  <span class="vael-tok-cmt">/** Legacy unzip constructor. @since 0.0.0-alpha.14 */</span>
  Unzip: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#unzip-1">Unzip</a>;
  <span class="vael-tok-cmt">/** Legacy Brotli-compress constructor. @since 0.0.0-alpha.14 */</span>
  BrotliCompress: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#brotlicompress-1">BrotliCompress</a>;
  <span class="vael-tok-cmt">/** Legacy Brotli-decompress constructor. @since 0.0.0-alpha.14 */</span>
  BrotliDecompress: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#brotlidecompress-1">BrotliDecompress</a>;
  <span class="vael-tok-cmt">/** Legacy Zstd-compress constructor. @since 0.0.0-alpha.14 */</span>
  ZstdCompress: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#zstdcompress-1">ZstdCompress</a>;
  <span class="vael-tok-cmt">/** Legacy Zstd-decompress constructor. @since 0.0.0-alpha.14 */</span>
  ZstdDecompress: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#zstddecompress-1">ZstdDecompress</a>;
  <span class="vael-tok-cmt">/** Minimum legacy zlib chunk size (`64`). @since 0.0.0-alpha.14 */</span>
  <span class="vael-tok-kw">readonly</span> Z_MIN_CHUNK: <span class="vael-tok-kw">number</span>;
};
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">default</span> _default;</code></pre>

Default export object providing all `node:zlib` functions, stream factories, and constants.
