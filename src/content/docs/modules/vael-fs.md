---
title: "vael:fs"
description: "Bounded synchronous filesystem operations and atomic file writes."
---

Bounded synchronous filesystem operations and atomic file writes.

Available in both `vjs` (`vaeljs`) and `vjs-lite` (`vaeljs-lite`) runtimes.
All operations are synchronous, validate NUL-free UTF-8 paths, and report
machine-readable `VAEL_FS_*` error codes on `Error.code`.

<div class="vael-api-header-card">
  <div class="vael-api-header-row">
    <span class="vael-api-spec"><code>import ... from "vael:fs"</code></span>
    <div class="vael-api-pills"><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span> <span class="vael-pill vael-pill-v8">vjs (V8)</span> <span class="vael-pill vael-pill-lite">vjs-lite (QuickJS)</span></div>
  </div>
  <div class="vael-api-feature"><strong>Cargo feature:</strong> Always enabled in <code>vaeljs-core</code>; <code>vael-fs</code> (default) in <code>vaeljs-lite-core</code></div>

</div>

## Example

```ts
import { exists, mkdir, readTextFile, remove, writeTextFile } from "vael:fs";

mkdir("/tmp/vael-fs-example", { recursive: true });
writeTextFile("/tmp/vael-fs-example/hello.txt", "hello vael\n");
if (exists("/tmp/vael-fs-example/hello.txt")) {
  console.log(readTextFile("/tmp/vael-fs-example/hello.txt"));
}
remove("/tmp/vael-fs-example", { recursive: true });
```

<div class="vael-api-toc">
<div class="vael-api-toc-title">API Symbols</div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Functions (14)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#readfile"><div class="vael-api-toc-name"><code>readFile</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Synchronously read the entire file at <code>path</code> into a <code>Uint8Array</code>, following symbolic links.</div></a>
<a class="vael-api-toc-item" href="#readtextfile"><div class="vael-api-toc-name"><code>readTextFile</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Synchronously read the entire file at <code>path</code> as strict UTF-8 text, following symbolic links.</div></a>
<a class="vael-api-toc-item" href="#writefile"><div class="vael-api-toc-name"><code>writeFile</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Synchronously write <code>bytes</code> to <code>path</code> (non-atomic; creates and truncates by default).</div></a>
<a class="vael-api-toc-item" href="#writetextfile"><div class="vael-api-toc-name"><code>writeTextFile</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Synchronously write UTF-8 <code>text</code> to <code>path</code> (non-atomic; creates and truncates by default).</div></a>
<a class="vael-api-toc-item" href="#writefileatomic"><div class="vael-api-toc-name"><code>writeFileAtomic</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Synchronously and atomically write <code>bytes</code> to <code>path</code> via a unique sibling temporary file (<code>0o600</code> on Unix) and atomic rename/link commit.</div></a>
<a class="vael-api-toc-item" href="#exists"><div class="vael-api-toc-name"><code>exists</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Synchronously check whether <code>path</code> resolves to an existing entry, following symbolic links.</div></a>
<a class="vael-api-toc-item" href="#stat"><div class="vael-api-toc-name"><code>stat</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Synchronously return metadata for <code>path</code>, following symbolic links.</div></a>
<a class="vael-api-toc-item" href="#lstat"><div class="vael-api-toc-name"><code>lstat</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Synchronously return metadata for <code>path</code> without following symbolic links.</div></a>
<a class="vael-api-toc-item" href="#readdir"><div class="vael-api-toc-name"><code>readDir</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Synchronously list direct entries in directory <code>path</code>, sorted lexicographically by <code>name</code>.</div></a>
<a class="vael-api-toc-item" href="#mkdir"><div class="vael-api-toc-name"><code>mkdir</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Synchronously create a directory at <code>path</code>.</div></a>
<a class="vael-api-toc-item" href="#remove"><div class="vael-api-toc-name"><code>remove</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Synchronously remove a file, symbolic link, or directory at <code>path</code> without following symbolic links.</div></a>
<a class="vael-api-toc-item" href="#rename"><div class="vael-api-toc-name"><code>rename</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Synchronously rename or move a file or directory from <code>from</code> to <code>to</code>.</div></a>
<a class="vael-api-toc-item" href="#copyfile"><div class="vael-api-toc-name"><code>copyFile</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Synchronously copy a regular file from <code>from</code> to <code>to</code>.</div></a>
<a class="vael-api-toc-item" href="#realpath"><div class="vael-api-toc-name"><code>realpath</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Synchronously resolve the canonical, absolute filesystem path for <code>path</code>, following all symbolic links and normalizing <code>.</code> and <code>..</code> compo...</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Interfaces (8)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#readoptions"><div class="vael-api-toc-name"><code>ReadOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Options controlling <code>readFile</code> and <code>readTextFile</code>.</div></a>
<a class="vael-api-toc-item" href="#writeoptions"><div class="vael-api-toc-name"><code>WriteOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Options controlling <code>writeFile</code> and <code>writeTextFile</code>.</div></a>
<a class="vael-api-toc-item" href="#atomicwriteoptions"><div class="vael-api-toc-name"><code>AtomicWriteOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Options controlling <code>writeFileAtomic</code>.</div></a>
<a class="vael-api-toc-item" href="#mkdiroptions"><div class="vael-api-toc-name"><code>MkdirOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Options controlling <code>mkdir</code>.</div></a>
<a class="vael-api-toc-item" href="#removeoptions"><div class="vael-api-toc-name"><code>RemoveOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Options controlling <code>remove</code>.</div></a>
<a class="vael-api-toc-item" href="#copyoptions"><div class="vael-api-toc-name"><code>CopyOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Options controlling <code>copyFile</code>.</div></a>
<a class="vael-api-toc-item" href="#fileinfo"><div class="vael-api-toc-name"><code>FileInfo</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Snapshot metadata returned by <code>stat</code> and <code>lstat</code>.</div></a>
<a class="vael-api-toc-item" href="#direntry"><div class="vael-api-toc-name"><code>DirEntry</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Snapshot directory entry returned in sorted order by <code>readDir</code>.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Type Aliases (1)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#fserrorcode"><div class="vael-api-toc-name"><code>FsErrorCode</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Stable machine-readable <code>VAEL_FS_*</code> error codes exposed on <code>Error.code</code>.</div></a>
</div></div>
</div>

## Functions

### readFile

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> readFile(path: <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#readoptions">ReadOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>;</code></pre>

Synchronously read the entire file at `path` into a `Uint8Array`,
following symbolic links.

Rejects empty paths and paths containing NUL (`\0`) bytes with
`VAEL_FS_INVALID_PATH`, directories with `VAEL_FS_IS_A_DIRECTORY`, and files
exceeding `options.maxBytes` with `VAEL_FS_TOO_LARGE`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Filesystem path to read.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#readoptions">ReadOptions</a></code></td><td>Optional read bounds (<code>{ maxBytes }</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code> — File contents as a <code>Uint8Array</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on wrong argument types.</li><li><code>Error</code> — with <code>code: FsErrorCode</code> on filesystem or validation failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { readFile } from "vael:fs";

const bytes = readFile("README.md", { maxBytes: 1024 * 1024 });
console.log(bytes.byteLength);
```

### readTextFile

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> readTextFile(path: <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#readoptions">ReadOptions</a>): <span class="vael-tok-kw">string</span>;</code></pre>

Synchronously read the entire file at `path` as strict UTF-8 text,
following symbolic links.

Fails closed with `VAEL_FS_INVALID_UTF8` on non-UTF-8 byte sequences (no
lossy replacement). Also enforces `options.maxBytes` (`VAEL_FS_TOO_LARGE`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Filesystem path to read.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#readoptions">ReadOptions</a></code></td><td>Optional read bounds (<code>{ maxBytes }</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Decoded strict UTF-8 string.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on wrong argument types.</li><li><code>Error</code> — with <code>code: FsErrorCode</code> on filesystem, UTF-8, or validation failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { readTextFile } from "vael:fs";

const content = readTextFile("README.md", { maxBytes: 65_536 });
console.log(content.length);
```

### writeFile

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> writeFile(path: <span class="vael-tok-kw">string</span>, bytes: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>, options?: <a class="vael-type-link" href="#writeoptions">WriteOptions</a>): <span class="vael-tok-kw">void</span>;</code></pre>

Synchronously write `bytes` to `path` (non-atomic; creates and truncates by
default).

An I/O failure mid-write can leave a partial file; use `writeFileAtomic`
when all-or-nothing replacement is required.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Target filesystem path.</td></tr><tr><td><code>bytes</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></td><td>Bytes to write.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#writeoptions">WriteOptions</a></code></td><td>Optional <code>{ create, createNew, append }</code> flags.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on wrong argument types.</li><li><code>Error</code> — with <code>code: FsErrorCode</code> (<code>VAEL_FS_INVALID_ARGUMENT</code> if both <code>createNew</code> and <code>append</code> are <code>true</code>).</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { writeFile } from "vael:fs";

writeFile("/tmp/data.bin", new Uint8Array([1, 2, 3, 4]));
```

### writeTextFile

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> writeTextFile(path: <span class="vael-tok-kw">string</span>, text: <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#writeoptions">WriteOptions</a>): <span class="vael-tok-kw">void</span>;</code></pre>

Synchronously write UTF-8 `text` to `path` (non-atomic; creates and
truncates by default).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Target filesystem path.</td></tr><tr><td><code>text</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>UTF-8 string to write.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#writeoptions">WriteOptions</a></code></td><td>Optional <code>{ create, createNew, append }</code> flags.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on wrong argument types.</li><li><code>Error</code> — with <code>code: FsErrorCode</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { writeTextFile } from "vael:fs";

writeTextFile("/tmp/greeting.txt", "hello\n");
```

### writeFileAtomic

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> writeFileAtomic(
  path: <span class="vael-tok-kw">string</span>,
  bytes: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>,
  options?: <a class="vael-type-link" href="#atomicwriteoptions">AtomicWriteOptions</a>,
): <span class="vael-tok-kw">void</span>;</code></pre>

Synchronously and atomically write `bytes` to `path` via a unique sibling
temporary file (`0o600` on Unix) and atomic rename/link commit.

Defaults: `sync: true`, `overwrite: true`. Rejects trailing separators,
`.`, and trailing `/.` segments with `VAEL_FS_INVALID_PATH`. Temporary files
are cleaned up on failure without masking the original error.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Target filesystem path.</td></tr><tr><td><code>bytes</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></td><td>Bytes to write atomically.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#atomicwriteoptions">AtomicWriteOptions</a></code></td><td>Optional <code>{ sync, overwrite }</code> flags.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on wrong argument types.</li><li><code>Error</code> — with <code>code: FsErrorCode</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { writeFileAtomic } from "vael:fs";

writeFileAtomic("/tmp/state.bin", new Uint8Array([7, 8, 9]), { sync: true });
```

### exists

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> exists(path: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">boolean</span>;</code></pre>

Synchronously check whether `path` resolves to an existing entry, following
symbolic links.

Returns `false` only when the OS reports `NotFound`; permission errors and
invalid paths throw rather than returning `false`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Filesystem path to probe.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code> — <code>true</code> if <code>path</code> resolves to an existing entry.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on wrong argument types.</li><li><code>Error</code> — with <code>code: FsErrorCode</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { exists } from "vael:fs";

console.log(exists("README.md"));
```

### stat

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> stat(path: <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#fileinfo">FileInfo</a>;</code></pre>

Synchronously return metadata for `path`, following symbolic links.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Filesystem path to inspect.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#fileinfo">FileInfo</a></code> — Snapshot <code>FileInfo</code> metadata.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on wrong argument types.</li><li><code>Error</code> — with <code>code: FsErrorCode</code> (<code>VAEL_FS_NOT_FOUND</code> if missing or dangling symlink).</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { stat } from "vael:fs";

const info = stat("README.md");
console.log(info.isFile, info.size, info.modifiedMs);
```

### lstat

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> lstat(path: <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#fileinfo">FileInfo</a>;</code></pre>

Synchronously return metadata for `path` without following symbolic links.

Trailing separators on non-root paths are stripped so symlinks to
directories are inspected directly; trailing `/.` segments fail with
`VAEL_FS_INVALID_PATH`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Filesystem path to inspect.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#fileinfo">FileInfo</a></code> — Snapshot <code>FileInfo</code> metadata for the entry itself.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on wrong argument types.</li><li><code>Error</code> — with <code>code: FsErrorCode</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { lstat } from "vael:fs";

const info = lstat("README.md");
console.log(info.isSymlink, info.readonly);
```

### readDir

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> readDir(path: <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#direntry">DirEntry</a>[];</code></pre>

Synchronously list direct entries in directory `path`, sorted
lexicographically by `name`.

Excludes `.` and `..` and does not follow symbolic links. Fails closed with
`VAEL_FS_INVALID_UTF8` if any entry name is not valid UTF-8.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Directory path to list.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#direntry">DirEntry</a>[]</code> — Sorted array of <code>DirEntry</code> records.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on wrong argument types.</li><li><code>Error</code> — with <code>code: FsErrorCode</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { readDir } from "vael:fs";

for (const entry of readDir(".")) {
  console.log(entry.name, entry.isDirectory);
}
```

### mkdir

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> mkdir(path: <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#mkdiroptions">MkdirOptions</a>): <span class="vael-tok-kw">void</span>;</code></pre>

Synchronously create a directory at `path`.

Default `recursive: false` fails with `VAEL_FS_ALREADY_EXISTS` if present or
`VAEL_FS_NOT_FOUND` if parent is missing.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Directory path to create.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#mkdiroptions">MkdirOptions</a></code></td><td>Optional <code>{ recursive }</code> flag.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on wrong argument types.</li><li><code>Error</code> — with <code>code: FsErrorCode</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { mkdir } from "vael:fs";

mkdir("/tmp/vael-build/assets", { recursive: true });
```

### remove

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> remove(path: <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#removeoptions">RemoveOptions</a>): <span class="vael-tok-kw">void</span>;</code></pre>

Synchronously remove a file, symbolic link, or directory at `path` without
following symbolic links.

Default `recursive: false` fails with `VAEL_FS_DIRECTORY_NOT_EMPTY` on
non-empty directories. Trailing `/.` segments fail with `VAEL_FS_INVALID_PATH`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Filesystem entry path to remove.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#removeoptions">RemoveOptions</a></code></td><td>Optional <code>{ recursive }</code> flag.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on wrong argument types.</li><li><code>Error</code> — with <code>code: FsErrorCode</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { remove } from "vael:fs";

remove("/tmp/vael-build", { recursive: true });
```

### rename

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> rename(from: <span class="vael-tok-kw">string</span>, to: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Synchronously rename or move a file or directory from `from` to `to`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>from</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Source path.</td></tr><tr><td><code>to</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Destination path.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on wrong argument types.</li><li><code>Error</code> — with <code>code: FsErrorCode</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { rename } from "vael:fs";

rename("/tmp/draft.txt", "/tmp/published.txt");
```

### copyFile

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> copyFile(from: <span class="vael-tok-kw">string</span>, to: <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#copyoptions">CopyOptions</a>): <span class="vael-tok-kw">void</span>;</code></pre>

Synchronously copy a regular file from `from` to `to`.

Default `overwrite: false` creates `to` exclusively (`VAEL_FS_ALREADY_EXISTS`
if occupied) and cleans up partial targets on error. When `overwrite: true`
and `from`/`to` resolve to the same underlying file, returns without truncating.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>from</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Source regular file path.</td></tr><tr><td><code>to</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Destination file path.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#copyoptions">CopyOptions</a></code></td><td>Optional <code>{ overwrite }</code> flag.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on wrong argument types.</li><li><code>Error</code> — with <code>code: FsErrorCode</code> (<code>VAEL_FS_IS_A_DIRECTORY</code> if <code>from</code> is a directory).</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { copyFile } from "vael:fs";

copyFile("/tmp/source.bin", "/tmp/backup.bin", { overwrite: true });
```

### realpath

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> realpath(path: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span>;</code></pre>

Synchronously resolve the canonical, absolute filesystem path for `path`,
following all symbolic links and normalizing `.` and `..` components.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Filesystem path to canonicalize.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Canonical absolute path string.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on wrong argument types.</li><li><code>Error</code> — with <code>code: FsErrorCode</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { realpath } from "vael:fs";

console.log(realpath("./README.md"));
```

## Interfaces

### ReadOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> ReadOptions {
  maxBytes?: <span class="vael-tok-kw">number</span>;
}</code></pre>

Options controlling `readFile` and `readTextFile`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>maxBytes</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Maximum number of bytes allowed when reading a file (default: unlimited). Files larger than <code>maxBytes</code> fail with <code>VAEL_FS_TOO_LARGE</code> without unbounded allocation.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr></tbody></table></div>

### WriteOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> WriteOptions {
  create?: <span class="vael-tok-kw">boolean</span>;
  createNew?: <span class="vael-tok-kw">boolean</span>;
  append?: <span class="vael-tok-kw">boolean</span>;
}</code></pre>

Options controlling `writeFile` and `writeTextFile`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>create</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Create the file if it does not already exist (default: <code>true</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>createNew</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Require exclusive creation and fail with <code>VAEL_FS_ALREADY_EXISTS</code> if the file already exists (default: <code>false</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>append</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Append writes to the end of the file instead of truncating it (default: <code>false</code>). Combining <code>createNew: true</code> and <code>append: true</code> fails with <code>VAEL_FS_INVALID_ARGUMENT</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr></tbody></table></div>

### AtomicWriteOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> AtomicWriteOptions {
  sync?: <span class="vael-tok-kw">boolean</span>;
  overwrite?: <span class="vael-tok-kw">boolean</span>;
}</code></pre>

Options controlling `writeFileAtomic`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>sync</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Call <code>sync_all</code> on the temporary file (and best-effort on its parent directory on Unix) before replacing the target (default: <code>true</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>overwrite</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Replace an existing target entry if present (default: <code>true</code>). When <code>false</code>, any existing entry (including a symlink) fails with <code>VAEL_FS_ALREADY_EXISTS</code> without clobbering.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr></tbody></table></div>

### MkdirOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> MkdirOptions {
  recursive?: <span class="vael-tok-kw">boolean</span>;
}</code></pre>

Options controlling `mkdir`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>recursive</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Create missing parent directories and succeed if the directory already exists (default: <code>false</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr></tbody></table></div>

### RemoveOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> RemoveOptions {
  recursive?: <span class="vael-tok-kw">boolean</span>;
}</code></pre>

Options controlling `remove`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>recursive</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Recursively remove directory contents without following symbolic links (default: <code>false</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr></tbody></table></div>

### CopyOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> CopyOptions {
  overwrite?: <span class="vael-tok-kw">boolean</span>;
}</code></pre>

Options controlling `copyFile`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>overwrite</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Overwrite the destination file if it already exists (default: <code>false</code>). When <code>false</code>, existing targets fail with <code>VAEL_FS_ALREADY_EXISTS</code> without TOCTOU clobbering.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr></tbody></table></div>

### FileInfo

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> FileInfo {
  isFile: <span class="vael-tok-kw">boolean</span>;
  isDirectory: <span class="vael-tok-kw">boolean</span>;
  isSymlink: <span class="vael-tok-kw">boolean</span>;
  size: <span class="vael-tok-kw">number</span>;
  modifiedMs: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span>;
  <span class="vael-tok-kw">readonly</span>: <span class="vael-tok-kw">boolean</span>;
}</code></pre>

Snapshot metadata returned by `stat` and `lstat`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>isFile</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether the entry is a regular file.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>isDirectory</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether the entry is a directory.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>isSymlink</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether the entry is a symbolic link (always <code>false</code> for <code>stat</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>size</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Size of the entry in bytes.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>modifiedMs</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span></code></td><td>Last modification time in whole milliseconds since the Unix epoch, or <code>null</code> if unavailable from the filesystem or outside signed 64-bit range.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>readonly</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether the entry's permissions mark it as read-only.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr></tbody></table></div>

### DirEntry

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> DirEntry {
  name: <span class="vael-tok-kw">string</span>;
  isFile: <span class="vael-tok-kw">boolean</span>;
  isDirectory: <span class="vael-tok-kw">boolean</span>;
  isSymlink: <span class="vael-tok-kw">boolean</span>;
}</code></pre>

Snapshot directory entry returned in sorted order by `readDir`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>name</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Single path component name (valid UTF-8).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>isFile</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether the entry is a regular file (does not follow symlinks).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>isDirectory</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether the entry is a directory (does not follow symlinks).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>isSymlink</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether the entry is a symbolic link.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr></tbody></table></div>

## Type Aliases

### FsErrorCode

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> FsErrorCode =
  | <span class="vael-tok-str">&quot;VAEL_FS_NOT_FOUND&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_FS_ALREADY_EXISTS&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_FS_PERMISSION_DENIED&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_FS_IS_A_DIRECTORY&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_FS_NOT_A_DIRECTORY&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_FS_DIRECTORY_NOT_EMPTY&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_FS_INVALID_PATH&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_FS_INVALID_ARGUMENT&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_FS_INVALID_UTF8&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_FS_TOO_LARGE&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_FS_IO&quot;</span>;</code></pre>

Stable machine-readable `VAEL_FS_*` error codes exposed on `Error.code`.
