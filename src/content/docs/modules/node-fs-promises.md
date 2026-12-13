---
title: "node:fs/promises"
description: "Node-compatible promise-based filesystem operations."
---

Node-compatible promise-based filesystem operations.

Available in both `vjs` and native `vjs-lite` runtimes (not available on
`wasm32`). Enabled by default unless `--no-node-compat` is passed.

<div class="vael-api-header-card">
  <div class="vael-api-header-row">
    <span class="vael-api-spec"><code>import ... from "node:fs/promises"</code></span>
    <div class="vael-api-pills"><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span> <span class="vael-pill vael-pill-v8">vjs (V8)</span> <span class="vael-pill vael-pill-lite">vjs-lite (QuickJS)</span></div>
  </div>
  <div class="vael-api-feature"><strong>Cargo feature:</strong> <code>node-compat</code> (enabled by default in <code>vjs</code> and native <code>vjs-lite</code>; not available on <code>wasm32</code>; disable with <code>--no-node-compat</code>)</div>

</div>

## Example

```ts
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";

await mkdir("/tmp/vael-promises-demo", { recursive: true });
await writeFile("/tmp/vael-promises-demo/note.txt", "async fs", "utf8");
console.log(await readFile("/tmp/vael-promises-demo/note.txt", "utf8"));
await rm("/tmp/vael-promises-demo", { recursive: true, force: true });
```

<div class="vael-api-toc">
<div class="vael-api-toc-title">API Symbols</div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Functions (23)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#readfile"><div class="vael-api-toc-name"><code>readFile</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Asynchronously read the entire contents of <code>path</code> as bytes.</div></a>
<a class="vael-api-toc-item" href="#writefile"><div class="vael-api-toc-name"><code>writeFile</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Asynchronously write <code>data</code> to <code>path</code>, replacing the file if it already exists.</div></a>
<a class="vael-api-toc-item" href="#appendfile"><div class="vael-api-toc-name"><code>appendFile</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Asynchronously append <code>data</code> to <code>path</code>, creating the file if it does not exist.</div></a>
<a class="vael-api-toc-item" href="#stat"><div class="vael-api-toc-name"><code>stat</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Asynchronously return <code>Stats</code> for <code>path</code>, following symbolic links.</div></a>
<a class="vael-api-toc-item" href="#lstat"><div class="vael-api-toc-name"><code>lstat</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Asynchronously return <code>Stats</code> for <code>path</code>, without following symbolic links.</div></a>
<a class="vael-api-toc-item" href="#readdir"><div class="vael-api-toc-name"><code>readdir</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Asynchronously read directory entry names.</div></a>
<a class="vael-api-toc-item" href="#mkdir"><div class="vael-api-toc-name"><code>mkdir</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Asynchronously create a directory at <code>path</code>.</div></a>
<a class="vael-api-toc-item" href="#rm"><div class="vael-api-toc-name"><code>rm</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Asynchronously remove files and directories at <code>path</code>.</div></a>
<a class="vael-api-toc-item" href="#rmdir"><div class="vael-api-toc-name"><code>rmdir</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Remove a directory.</div></a>
<a class="vael-api-toc-item" href="#unlink"><div class="vael-api-toc-name"><code>unlink</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Asynchronously remove a file or symbolic link at <code>path</code>.</div></a>
<a class="vael-api-toc-item" href="#rename"><div class="vael-api-toc-name"><code>rename</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Asynchronously rename <code>oldPath</code> to <code>newPath</code>.</div></a>
<a class="vael-api-toc-item" href="#copyfile"><div class="vael-api-toc-name"><code>copyFile</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Asynchronously copy <code>src</code> to <code>dest</code>.</div></a>
<a class="vael-api-toc-item" href="#realpath"><div class="vael-api-toc-name"><code>realpath</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Asynchronously compute the canonical pathname for <code>path</code>.</div></a>
<a class="vael-api-toc-item" href="#mkdtemp"><div class="vael-api-toc-name"><code>mkdtemp</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Asynchronously create a unique temporary directory starting with <code>prefix</code>.</div></a>
<a class="vael-api-toc-item" href="#open"><div class="vael-api-toc-name"><code>open</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Asynchronously open <code>path</code> and return a <code>FileHandle</code>.</div></a>
<a class="vael-api-toc-item" href="#access"><div class="vael-api-toc-name"><code>access</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Asynchronously test user permissions for <code>path</code>.</div></a>
<a class="vael-api-toc-item" href="#symlink"><div class="vael-api-toc-name"><code>symlink</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Asynchronously create a symbolic link at <code>path</code> pointing to <code>target</code>.</div></a>
<a class="vael-api-toc-item" href="#readlink"><div class="vael-api-toc-name"><code>readlink</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Asynchronously read the target of the symbolic link at <code>path</code> as a string.</div></a>
<a class="vael-api-toc-item" href="#chmod"><div class="vael-api-toc-name"><code>chmod</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Asynchronously change the permissions of <code>path</code>.</div></a>
<a class="vael-api-toc-item" href="#cp"><div class="vael-api-toc-name"><code>cp</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Asynchronously copy files or directories from <code>src</code> to <code>dest</code>.</div></a>
<a class="vael-api-toc-item" href="#truncate"><div class="vael-api-toc-name"><code>truncate</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Asynchronously truncate (or extend) the file at <code>path</code> to <code>len</code> bytes.</div></a>
<a class="vael-api-toc-item" href="#watch"><div class="vael-api-toc-name"><code>watch</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Return an async iterator yielding filesystem change events for <code>filename</code>.</div></a>
<a class="vael-api-toc-item" href="#utimes"><div class="vael-api-toc-name"><code>utimes</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.12</span></span></div><div class="vael-api-toc-desc">Filesystem access and copy mode constants.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Interfaces (10)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#stats"><div class="vael-api-toc-name"><code>Stats</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">File metadata returned by <code>stat</code> and <code>lstat</code>.</div></a>
<a class="vael-api-toc-item" href="#dirent"><div class="vael-api-toc-name"><code>Dirent</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Directory entry returned by <code>readdir</code> with <code>withFileTypes: true</code>.</div></a>
<a class="vael-api-toc-item" href="#fsconstants"><div class="vael-api-toc-name"><code>FsConstants</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Filesystem access and copy mode constants.</div></a>
<a class="vael-api-toc-item" href="#abortsignallike"><div class="vael-api-toc-name"><code>AbortSignalLike</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Minimal abort-signal contract accepted by <code>watch()</code>.</div></a>
<a class="vael-api-toc-item" href="#cpoptions"><div class="vael-api-toc-name"><code>CpOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Options accepted by <code>cp()</code>.</div></a>
<a class="vael-api-toc-item" href="#watchoptions"><div class="vael-api-toc-name"><code>WatchOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Options accepted by <code>watch()</code>.</div></a>
<a class="vael-api-toc-item" href="#filechangeinfo"><div class="vael-api-toc-name"><code>FileChangeInfo</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Change event object yielded by <code>fs/promises.watch()</code>.</div></a>
<a class="vael-api-toc-item" href="#filereadresult"><div class="vael-api-toc-name"><code>FileReadResult</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Result returned by <code>FileHandle.read()</code>.</div></a>
<a class="vael-api-toc-item" href="#filewriteresult"><div class="vael-api-toc-name"><code>FileWriteResult</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Result returned by <code>FileHandle.write()</code>.</div></a>
<a class="vael-api-toc-item" href="#filehandle"><div class="vael-api-toc-name"><code>FileHandle</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Promise-based open file descriptor wrapper returned by <code>open()</code>.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Type Aliases (4)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#textencoding"><div class="vael-api-toc-name"><code>TextEncoding</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Supported text encodings for filesystem string operations.</div></a>
<a class="vael-api-toc-item" href="#pathinput"><div class="vael-api-toc-name"><code>PathInput</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Filesystem path string, UTF-8 <code>Uint8Array</code> / <code>Buffer</code>, or <code>file://</code> URL-like object.</div></a>
<a class="vael-api-toc-item" href="#pathlike"><div class="vael-api-toc-name"><code>PathLike</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.12</span></span></div><div class="vael-api-toc-desc">Alias of PathInput.</div></a>
<a class="vael-api-toc-item" href="#timelike"><div class="vael-api-toc-name"><code>TimeLike</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.12</span></span></div><div class="vael-api-toc-desc">Timestamp accepted by <code>utimes</code>: a <code>Date</code>, finite Unix seconds, or a numeric string.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Constants (1)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#constants-1"><div class="vael-api-toc-name"><code>constants</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc"></div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Default Export (1)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#default-export-1"><div class="vael-api-toc-name"><code>default export</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Default export object providing all <code>node:fs/promises</code> functions and <code>constants</code>.</div></a>
</div></div>
</div>

## Functions

### readFile

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> readFile(path: <a class="vael-type-link" href="#pathinput">PathInput</a>, options?: { encoding?: <span class="vael-tok-kw">null</span> | <span class="vael-tok-kw">undefined</span> } | <span class="vael-tok-kw">null</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> readFile(path: <a class="vael-type-link" href="#pathinput">PathInput</a>, options: <a class="vael-type-link" href="#textencoding">TextEncoding</a> | { encoding: <a class="vael-type-link" href="#textencoding">TextEncoding</a> }): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span>&gt;;</code></pre>

Asynchronously read the entire contents of `path` as bytes.

Asynchronously read the entire contents of `path` as an encoded string.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#pathinput">PathInput</a></code></td><td>Filesystem path or <code>file://</code> URL.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">{ encoding?: <span class="vael-tok-kw">null</span> | <span class="vael-tok-kw">undefined</span> } | <span class="vael-tok-kw">null</span> | <a class="vael-type-link" href="#textencoding">TextEncoding</a> | { encoding: <a class="vael-type-link" href="#textencoding">TextEncoding</a> }</code></td><td>Optional object with <code>encoding: null | undefined</code> (or <code>null</code>).<br><br>Encoding name or <code>{ encoding }</code> object.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><ul class="vael-api-throws"><li><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;</code> — Promise resolving to a <code>Buffer</code> (<code>Uint8Array</code> subclass) containing the file bytes.</li><li><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span>&gt;</code> — Promise resolving to the decoded string contents.</li></ul></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on invalid <code>path</code> or <code>options</code> types.<br><br>on invalid argument types or unknown encoding (<code>ERR_UNKNOWN_ENCODING</code>).</li><li><code>Error</code> — with <code>code</code> <code>&quot;ENOENT&quot;</code>, <code>&quot;EACCES&quot;</code>, <code>&quot;EISDIR&quot;</code>, <code>&quot;EINVAL&quot;</code>, <code>&quot;ERR_FS_FILE_TOO_LARGE&quot;</code>, or <code>&quot;EIO&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { readFile } from "node:fs/promises";

const bytes = await readFile("/etc/hosts");
console.log(bytes.byteLength);
```

```ts
import { readFile } from "node:fs/promises";

const text = await readFile("/etc/hosts", { encoding: "utf8" });
console.log(text.length);
```

### writeFile

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> writeFile(path: <a class="vael-type-link" href="#pathinput">PathInput</a>, data: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a>, options?: <a class="vael-type-link" href="#textencoding">TextEncoding</a> | import(<span class="vael-tok-str">&quot;node:fs&quot;</span>).WriteFileOptions): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Asynchronously write `data` to `path`, replacing the file if it already exists.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#pathinput">PathInput</a></code></td><td>Destination filesystem path or <code>file://</code> URL.</td></tr><tr><td><code>data</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a></code></td><td>String or byte view to write.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#textencoding">TextEncoding</a> | import(<span class="vael-tok-str">&quot;node:fs&quot;</span>).WriteFileOptions</code></td><td>Encoding for string <code>data</code> (default <code>&quot;utf8&quot;</code>) or options object.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code> — Promise resolving when the write completes.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on invalid argument types or unknown encoding (<code>ERR_UNKNOWN_ENCODING</code>).</li><li><code>Error</code> — with <code>code</code> <code>&quot;ENOENT&quot;</code>, <code>&quot;EACCES&quot;</code>, <code>&quot;EISDIR&quot;</code>, <code>&quot;EINVAL&quot;</code>, or <code>&quot;EIO&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { readFile, writeFile } from "node:fs/promises";

await writeFile("/tmp/vael-async.txt", "hello", "utf8");
console.log(await readFile("/tmp/vael-async.txt", "utf8"));
```

### appendFile

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> appendFile(path: <a class="vael-type-link" href="#pathinput">PathInput</a>, data: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a>, options?: <a class="vael-type-link" href="#textencoding">TextEncoding</a> | import(<span class="vael-tok-str">&quot;node:fs&quot;</span>).WriteFileOptions): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Asynchronously append `data` to `path`, creating the file if it does not exist.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#pathinput">PathInput</a></code></td><td>Destination filesystem path or <code>file://</code> URL.</td></tr><tr><td><code>data</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a></code></td><td>String or byte view to append.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#textencoding">TextEncoding</a> | import(<span class="vael-tok-str">&quot;node:fs&quot;</span>).WriteFileOptions</code></td><td>Encoding for string <code>data</code> (default <code>&quot;utf8&quot;</code>) or options object.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code> — Promise resolving when the append completes.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on invalid argument types or unknown encoding (<code>ERR_UNKNOWN_ENCODING</code>).</li><li><code>Error</code> — with <code>code</code> <code>&quot;ENOENT&quot;</code>, <code>&quot;EACCES&quot;</code>, <code>&quot;EISDIR&quot;</code>, <code>&quot;EINVAL&quot;</code>, or <code>&quot;EIO&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { appendFile } from "node:fs/promises";

await appendFile("/tmp/vael-log.txt", "entry\n", "utf8");
```

### stat

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> stat(path: <a class="vael-type-link" href="#pathinput">PathInput</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#stats">Stats</a>&gt;;</code></pre>

Asynchronously return `Stats` for `path`, following symbolic links.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#pathinput">PathInput</a></code></td><td>Filesystem path or <code>file://</code> URL.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#stats">Stats</a>&gt;</code> — Promise resolving to <code>Stats</code> for the resolved entry.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>path</code> has an invalid type.</li><li><code>Error</code> — with <code>code</code> <code>&quot;ENOENT&quot;</code>, <code>&quot;EACCES&quot;</code>, <code>&quot;EINVAL&quot;</code>, or <code>&quot;EIO&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { stat } from "node:fs/promises";

const info = await stat("/tmp");
console.log(info.isDirectory());
```

### lstat

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> lstat(path: <a class="vael-type-link" href="#pathinput">PathInput</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#stats">Stats</a>&gt;;</code></pre>

Asynchronously return `Stats` for `path`, without following symbolic links.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#pathinput">PathInput</a></code></td><td>Filesystem path or <code>file://</code> URL.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#stats">Stats</a>&gt;</code> — Promise resolving to <code>Stats</code> for the entry itself (including symlinks).</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>path</code> has an invalid type.</li><li><code>Error</code> — with <code>code</code> <code>&quot;ENOENT&quot;</code>, <code>&quot;EACCES&quot;</code>, <code>&quot;EINVAL&quot;</code>, or <code>&quot;EIO&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { lstat } from "node:fs/promises";

const info = await lstat("/tmp");
console.log(info.isSymbolicLink());
```

### readdir

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> readdir(path: <a class="vael-type-link" href="#pathinput">PathInput</a>, options?: { withFileTypes?: <span class="vael-tok-kw">false</span>; recursive?: <span class="vael-tok-kw">boolean</span> }): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span>[]&gt;;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> readdir(path: <a class="vael-type-link" href="#pathinput">PathInput</a>, options: { withFileTypes: <span class="vael-tok-kw">true</span>; recursive?: <span class="vael-tok-kw">boolean</span> }): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#dirent">Dirent</a>[]&gt;;</code></pre>

Asynchronously read directory entry names.

Asynchronously read directory entries as `Dirent` objects.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#pathinput">PathInput</a></code></td><td>Directory path or <code>file://</code> URL.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">{ withFileTypes?: <span class="vael-tok-kw">false</span>; recursive?: <span class="vael-tok-kw">boolean</span> } | { withFileTypes: <span class="vael-tok-kw">true</span>; recursive?: <span class="vael-tok-kw">boolean</span> }</code></td><td>Optional <code>{ withFileTypes?: false }</code>.<br><br><code>{ withFileTypes: true }</code>.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><ul class="vael-api-throws"><li><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span>[]&gt;</code> — Promise resolving to an array of entry names inside <code>path</code>.</li><li><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#dirent">Dirent</a>[]&gt;</code> — Promise resolving to an array of <code>Dirent</code> objects inside <code>path</code>.</li></ul></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>path</code> has an invalid type.</li><li><code>Error</code> — with <code>code</code> <code>&quot;ENOENT&quot;</code>, <code>&quot;ENOTDIR&quot;</code>, <code>&quot;EACCES&quot;</code>, <code>&quot;EINVAL&quot;</code>, or <code>&quot;EIO&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { readdir } from "node:fs/promises";

const names = await readdir("/tmp");
console.log(names.length);
```

```ts
import { readdir } from "node:fs/promises";

const entries = await readdir("/tmp", { withFileTypes: true });
console.log(entries.map((e) => e.name));
```

### mkdir

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> mkdir(path: <a class="vael-type-link" href="#pathinput">PathInput</a>, options?: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">string</span> | import(<span class="vael-tok-str">&quot;node:fs&quot;</span>).MkdirOptions): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Asynchronously create a directory at `path`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#pathinput">PathInput</a></code></td><td>Directory path or <code>file://</code> URL.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">string</span> | import(<span class="vael-tok-str">&quot;node:fs&quot;</span>).MkdirOptions</code></td><td>Set <code>recursive: true</code> to create missing parent directories and succeed if already present.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code> — Promise resolving when the directory exists.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>path</code> has an invalid type.</li><li><code>Error</code> — with <code>code</code> <code>&quot;EEXIST&quot;</code>, <code>&quot;ENOENT&quot;</code>, <code>&quot;EACCES&quot;</code>, <code>&quot;EINVAL&quot;</code>, or <code>&quot;EIO&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { mkdir } from "node:fs/promises";

await mkdir("/tmp/vael-app/logs", { recursive: true });
```

### rm

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> rm(path: <a class="vael-type-link" href="#pathinput">PathInput</a>, options?: { recursive?: <span class="vael-tok-kw">boolean</span>; force?: <span class="vael-tok-kw">boolean</span> }): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Asynchronously remove files and directories at `path`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#pathinput">PathInput</a></code></td><td>Target path or <code>file://</code> URL.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">{ recursive?: <span class="vael-tok-kw">boolean</span>; force?: <span class="vael-tok-kw">boolean</span> }</code></td><td>Set <code>recursive: true</code> to remove directory trees and <code>force: true</code> to ignore missing paths (<code>ENOENT</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code> — Promise resolving when removal completes.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>path</code> has an invalid type.</li><li><code>Error</code> — with <code>code</code> <code>&quot;ENOENT&quot;</code> (unless <code>force: true</code>), <code>&quot;EISDIR&quot;</code>, <code>&quot;ENOTEMPTY&quot;</code>, <code>&quot;EACCES&quot;</code>, <code>&quot;EINVAL&quot;</code>, or <code>&quot;EIO&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { rm } from "node:fs/promises";

await rm("/tmp/vael-app", { recursive: true, force: true });
```

### rmdir

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> rmdir(path: <a class="vael-type-link" href="#pathinput">PathInput</a>, options?: { recursive?: <span class="vael-tok-kw">boolean</span>; maxRetries?: <span class="vael-tok-kw">number</span>; retryDelay?: <span class="vael-tok-kw">number</span> }): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Remove a directory.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#pathinput">PathInput</a></code></td><td>Directory to remove.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">{ recursive?: <span class="vael-tok-kw">boolean</span>; maxRetries?: <span class="vael-tok-kw">number</span>; retryDelay?: <span class="vael-tok-kw">number</span> }</code></td><td>Recursive and retry options. <code>retryDelay</code> waits on a timer between attempts when <code>node:timers</code> is available, and does not busy-spin the isolate.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code> — Promise that settles when the directory is removed.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { mkdirSync } from "node:fs";
import { rmdir } from "node:fs/promises";

mkdirSync("/tmp/vael-rmdir-p");
await rmdir("/tmp/vael-rmdir-p");
```

### unlink

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> unlink(path: <a class="vael-type-link" href="#pathinput">PathInput</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Asynchronously remove a file or symbolic link at `path`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#pathinput">PathInput</a></code></td><td>File or symlink path or <code>file://</code> URL.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code> — Promise resolving when the entry is removed.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>path</code> has an invalid type.</li><li><code>Error</code> — with <code>code</code> <code>&quot;ENOENT&quot;</code>, <code>&quot;EISDIR&quot;</code>, <code>&quot;EACCES&quot;</code>, <code>&quot;EINVAL&quot;</code>, or <code>&quot;EIO&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { unlink, writeFile } from "node:fs/promises";

await writeFile("/tmp/vael-temp.txt", "tmp");
await unlink("/tmp/vael-temp.txt");
```

### rename

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> rename(oldPath: <a class="vael-type-link" href="#pathinput">PathInput</a>, newPath: <a class="vael-type-link" href="#pathinput">PathInput</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Asynchronously rename `oldPath` to `newPath`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>oldPath</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#pathinput">PathInput</a></code></td><td>Existing source path or <code>file://</code> URL.</td></tr><tr><td><code>newPath</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#pathinput">PathInput</a></code></td><td>Destination path or <code>file://</code> URL.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code> — Promise resolving when the rename completes.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>oldPath</code> or <code>newPath</code> has an invalid type.</li><li><code>Error</code> — with <code>code</code> <code>&quot;ENOENT&quot;</code>, <code>&quot;EACCES&quot;</code>, <code>&quot;EINVAL&quot;</code>, or <code>&quot;EIO&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { rename, writeFile } from "node:fs/promises";

await writeFile("/tmp/vael-old.txt", "data");
await rename("/tmp/vael-old.txt", "/tmp/vael-new.txt");
```

### copyFile

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> copyFile(src: <a class="vael-type-link" href="#pathinput">PathInput</a>, dest: <a class="vael-type-link" href="#pathinput">PathInput</a>, mode?: <span class="vael-tok-kw">number</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Asynchronously copy `src` to `dest`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>src</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#pathinput">PathInput</a></code></td><td>Source file path or <code>file://</code> URL.</td></tr><tr><td><code>dest</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#pathinput">PathInput</a></code></td><td>Destination file path or <code>file://</code> URL.</td></tr><tr><td><code>mode</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Optional bitmask (pass <code>constants.COPYFILE_EXCL</code> to fail with <code>EEXIST</code> if <code>dest</code> exists).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code> — Promise resolving when the copy completes.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>src</code> or <code>dest</code> has an invalid type.</li><li><code>Error</code> — with <code>code</code> <code>&quot;ENOENT&quot;</code>, <code>&quot;EEXIST&quot;</code>, <code>&quot;EACCES&quot;</code>, <code>&quot;EINVAL&quot;</code>, or <code>&quot;EIO&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { constants, copyFile, writeFile } from "node:fs/promises";

await writeFile("/tmp/vael-src.txt", "copy");
await copyFile("/tmp/vael-src.txt", "/tmp/vael-dst.txt", constants.COPYFILE_EXCL);
```

### realpath

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> realpath(path: <a class="vael-type-link" href="#pathinput">PathInput</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span>&gt;;</code></pre>

Asynchronously compute the canonical pathname for `path`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#pathinput">PathInput</a></code></td><td>Path or <code>file://</code> URL to canonicalize.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span>&gt;</code> — Promise resolving to the canonicalized path string.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>path</code> has an invalid type.</li><li><code>Error</code> — with <code>code</code> <code>&quot;ENOENT&quot;</code>, <code>&quot;EACCES&quot;</code>, <code>&quot;EINVAL&quot;</code>, or <code>&quot;EIO&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { realpath } from "node:fs/promises";

console.log(await realpath("/tmp"));
```

### mkdtemp

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> mkdtemp(prefix: <span class="vael-tok-kw">string</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span>&gt;;</code></pre>

Asynchronously create a unique temporary directory starting with `prefix`.

Appends 6 random alphanumeric characters to `prefix` and creates the
directory (mode `0o700` on Unix). The parent directory must already exist.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>prefix</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Path prefix for the new temporary directory.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span>&gt;</code> — Promise resolving to the path of the created temporary directory.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>prefix</code> is not a string.</li><li><code>Error</code> — with <code>code</code> <code>&quot;EINVAL&quot;</code> (empty/NUL prefix), <code>&quot;ENOENT&quot;</code>, <code>&quot;EACCES&quot;</code>, or <code>&quot;EIO&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { mkdtemp, rm } from "node:fs/promises";

const dir = await mkdtemp("/tmp/vael-");
console.log(dir);
await rm(dir, { recursive: true, force: true });
```

### open

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> open(
  path: <a class="vael-type-link" href="#pathinput">PathInput</a>,
  flags?: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span>,
  mode?: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span>,
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#filehandle">FileHandle</a>&gt;;</code></pre>

Asynchronously open `path` and return a `FileHandle`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#pathinput">PathInput</a></code></td><td>Filesystem path or <code>file://</code> URL.</td></tr><tr><td><code>flags</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span></code></td><td>Open flags string or numeric bitmask (default <code>&quot;r&quot;</code>).</td></tr><tr><td><code>mode</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span></code></td><td>POSIX file permissions when creating a file (default <code>0o666</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#filehandle">FileHandle</a>&gt;</code> — Promise resolving to an open <code>FileHandle</code>.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { open } from "node:fs/promises";

await using fh = await open("/etc/hosts", "r");
console.log((await fh.stat()).size);
```

### access

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> access(path: <a class="vael-type-link" href="#pathinput">PathInput</a>, mode?: <span class="vael-tok-kw">number</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Asynchronously test user permissions for `path`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#pathinput">PathInput</a></code></td><td>Filesystem path or <code>file://</code> URL.</td></tr><tr><td><code>mode</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Optional accessibility bitmask (<code>F_OK</code>, <code>R_OK</code>, <code>W_OK</code>, <code>X_OK</code>, default <code>F_OK</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code> — Promise resolving if accessible, or rejecting on failure.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { access, constants } from "node:fs/promises";

await access("/etc/hosts", constants.R_OK);
```

### symlink

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> symlink(
  target: <a class="vael-type-link" href="#pathinput">PathInput</a>,
  path: <a class="vael-type-link" href="#pathinput">PathInput</a>,
  <span class="vael-tok-kw">type</span>?: <span class="vael-tok-str">&quot;dir&quot;</span> | <span class="vael-tok-str">&quot;file&quot;</span> | <span class="vael-tok-str">&quot;junction&quot;</span>,
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Asynchronously create a symbolic link at `path` pointing to `target`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>target</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#pathinput">PathInput</a></code></td><td>Link target path.</td></tr><tr><td><code>path</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#pathinput">PathInput</a></code></td><td>Symbolic link path to create.</td></tr><tr><td><code>type</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;dir&quot;</span> | <span class="vael-tok-str">&quot;file&quot;</span> | <span class="vael-tok-str">&quot;junction&quot;</span></code></td><td>Optional Windows symlink hint (<code>&quot;dir&quot;</code>, <code>&quot;file&quot;</code>, or <code>&quot;junction&quot;</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code> — Promise resolving when the symlink is created.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { symlink } from "node:fs/promises";

await symlink("/etc/hosts", "/tmp/vael-hosts-link", "file");
```

### readlink

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> readlink(
  path: <a class="vael-type-link" href="#pathinput">PathInput</a>,
  options?: <a class="vael-type-link" href="#textencoding">TextEncoding</a> | { encoding?: <a class="vael-type-link" href="#textencoding">TextEncoding</a> } | <span class="vael-tok-kw">null</span>,
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span>&gt;;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> readlink(
  path: <a class="vael-type-link" href="#pathinput">PathInput</a>,
  options: <span class="vael-tok-str">&quot;buffer&quot;</span> | { encoding: <span class="vael-tok-str">&quot;buffer&quot;</span> },
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;;</code></pre>

Asynchronously read the target of the symbolic link at `path` as a string.

Asynchronously read the target of the symbolic link at `path` as raw bytes.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#pathinput">PathInput</a></code></td><td>Symbolic link path or <code>file://</code> URL.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#textencoding">TextEncoding</a> | { encoding?: <a class="vael-type-link" href="#textencoding">TextEncoding</a> } | <span class="vael-tok-kw">null</span> | <span class="vael-tok-str">&quot;buffer&quot;</span> | { encoding: <span class="vael-tok-str">&quot;buffer&quot;</span> }</code></td><td>Optional encoding (<code>&quot;utf8&quot;</code> default).<br><br><code>{ encoding: &quot;buffer&quot; }</code>.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><ul class="vael-api-throws"><li><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span>&gt;</code> — Promise resolving to the symlink target string.</li><li><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;</code> — Promise resolving to the symlink target as <code>Uint8Array</code>.</li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { readlink } from "node:fs/promises";

const target = await readlink("/tmp/vael-hosts-link");
console.log(target);
```

```ts
import { readlink } from "node:fs/promises";

const raw = await readlink("/tmp/vael-hosts-link", "buffer");
console.log(raw.byteLength);
```

### chmod

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> chmod(path: <a class="vael-type-link" href="#pathinput">PathInput</a>, mode: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Asynchronously change the permissions of `path`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#pathinput">PathInput</a></code></td><td>Filesystem path or <code>file://</code> URL.</td></tr><tr><td><code>mode</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span></code></td><td>Numeric or octal string file mode.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code> — Promise resolving when permissions are updated.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { chmod, writeFile } from "node:fs/promises";

await writeFile("/tmp/vael-script.sh", "#!/bin/sh\n");
await chmod("/tmp/vael-script.sh", 0o755);
```

### cp

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> cp(src: <a class="vael-type-link" href="#pathinput">PathInput</a>, dest: <a class="vael-type-link" href="#pathinput">PathInput</a>, options?: <a class="vael-type-link" href="#cpoptions">CpOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Asynchronously copy files or directories from `src` to `dest`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>src</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#pathinput">PathInput</a></code></td><td>Source file or directory path.</td></tr><tr><td><code>dest</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#pathinput">PathInput</a></code></td><td>Destination path.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#cpoptions">CpOptions</a></code></td><td>Optional copy behavior (<code>recursive</code>, <code>force</code>, <code>filter</code>, etc.).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code> — Promise resolving when the copy completes.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { cp } from "node:fs/promises";

await cp("/tmp/vael-src-dir", "/tmp/vael-dst-dir", { recursive: true, force: true });
```

### truncate

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> truncate(path: <a class="vael-type-link" href="#pathinput">PathInput</a>, len?: <span class="vael-tok-kw">number</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Asynchronously truncate (or extend) the file at `path` to `len` bytes.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#pathinput">PathInput</a></code></td><td>Filesystem path or <code>file://</code> URL.</td></tr><tr><td><code>len</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Target byte length (default <code>0</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code> — Promise resolving when truncation completes.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { truncate, writeFile } from "node:fs/promises";

await writeFile("/tmp/vael-trunc.txt", "hello world");
await truncate("/tmp/vael-trunc.txt", 5);
```

### watch

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> watch(
  filename: <a class="vael-type-link" href="#pathinput">PathInput</a>,
  options?: <a class="vael-type-link" href="#watchoptions">WatchOptions</a> | <a class="vael-type-link" href="#textencoding">TextEncoding</a>,
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/AsyncIterator" target="_blank" rel="noopener">AsyncIterableIterator</a>&lt;<a class="vael-type-link" href="#filechangeinfo">FileChangeInfo</a>&gt;;</code></pre>

Return an async iterator yielding filesystem change events for `filename`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>filename</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#pathinput">PathInput</a></code></td><td>File or directory path to watch.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#watchoptions">WatchOptions</a> | <a class="vael-type-link" href="#textencoding">TextEncoding</a></code></td><td>Optional watch settings or encoding string.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/AsyncIterator" target="_blank" rel="noopener">AsyncIterableIterator</a>&lt;<a class="vael-type-link" href="#filechangeinfo">FileChangeInfo</a>&gt;</code> — Async iterator of <code>FileChangeInfo</code> events.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { watch } from "node:fs/promises";

const ac = new AbortController();
for await (const ev of watch("/tmp", { signal: ac.signal })) {
  console.log(ev.eventType, ev.filename);
  ac.abort();
}
```

### utimes

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.12</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> utimes(path: <a class="vael-type-link" href="#pathinput">PathInput</a>, atime: <a class="vael-type-link" href="#timelike">TimeLike</a>, mtime: <a class="vael-type-link" href="#timelike">TimeLike</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Filesystem access and copy mode constants.

Change the access and modification times of `path`, following symbolic links.

Regular files work on Linux, macOS, and Windows. Directory timestamps may throw
`"EACCES"` on Windows. Available on `vjs` and native `vjs-lite`. Not available on `wasm32`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#pathinput">PathInput</a></code></td><td>File path, <code>Uint8Array</code> / <code>Buffer</code>, or <code>file://</code> URL.</td></tr><tr><td><code>atime</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#timelike">TimeLike</a></code></td><td>Access time as a <code>Date</code>, finite Unix seconds, or numeric string.</td></tr><tr><td><code>mtime</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#timelike">TimeLike</a></code></td><td>Modification time in the same forms as <code>atime</code>.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code> — Promise resolving when the timestamps are updated.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — with <code>code</code> <code>&quot;ERR_INVALID_ARG_TYPE&quot;</code> for an invalid path or time type.</li><li><code>RangeError</code> — with <code>code</code> <code>&quot;ERR_OUT_OF_RANGE&quot;</code> for <code>NaN</code> or non-finite times.</li><li><code>Error</code> — with <code>code</code> <code>&quot;ENOENT&quot;</code>, <code>&quot;EACCES&quot;</code>, <code>&quot;EINVAL&quot;</code>, or <code>&quot;EIO&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { stat, utimes, writeFile } from "node:fs/promises";

await writeFile("/tmp/vael-utimes.txt", "t");
await utimes("/tmp/vael-utimes.txt", new Date(), "1700000000");
console.log((await stat("/tmp/vael-utimes.txt")).mtimeMs);
```

## Interfaces

### Stats

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> Stats {
  <span class="vael-tok-kw">readonly</span> size: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> mode: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> atimeMs: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> atime: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date" target="_blank" rel="noopener">Date</a>;
  <span class="vael-tok-kw">readonly</span> mtimeMs: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> mtime: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date" target="_blank" rel="noopener">Date</a>;
  <span class="vael-tok-kw">readonly</span> ctimeMs: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> ctime: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date" target="_blank" rel="noopener">Date</a>;
  <span class="vael-tok-kw">readonly</span> birthtimeMs: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> birthtime: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date" target="_blank" rel="noopener">Date</a>;
  isFile(): <span class="vael-tok-kw">boolean</span>;
  isDirectory(): <span class="vael-tok-kw">boolean</span>;
  isSymbolicLink(): <span class="vael-tok-kw">boolean</span>;
  isFIFO(): <span class="vael-tok-kw">boolean</span>;
  isSocket(): <span class="vael-tok-kw">boolean</span>;
  isBlockDevice(): <span class="vael-tok-kw">boolean</span>;
  isCharacterDevice(): <span class="vael-tok-kw">boolean</span>;
}</code></pre>

File metadata returned by `stat` and `lstat`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>size</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Size of the file in bytes.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>mode</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>POSIX file type and permissions bitmask.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>atimeMs</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Last access timestamp in milliseconds since the Unix epoch.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>atime</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date" target="_blank" rel="noopener">Date</a></code></td><td>Last access timestamp as a <code>Date</code> instance.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>mtimeMs</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Last modification timestamp in milliseconds since the Unix epoch.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>mtime</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date" target="_blank" rel="noopener">Date</a></code></td><td>Last modification timestamp as a <code>Date</code> instance.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>ctimeMs</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Last status change timestamp in milliseconds since the Unix epoch.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>ctime</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date" target="_blank" rel="noopener">Date</a></code></td><td>Last status change timestamp as a <code>Date</code> instance.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>birthtimeMs</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>File creation (birthtime) timestamp in milliseconds since the Unix epoch.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>birthtime</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date" target="_blank" rel="noopener">Date</a></code></td><td>File creation (birthtime) timestamp as a <code>Date</code> instance.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### Stats.isFile

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>isFile(): <span class="vael-tok-kw">boolean</span>;</code></pre>

Return `true` if the entry is a regular file.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code> — <code>true</code> for a regular file, otherwise <code>false</code>.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { stat } from "node:fs/promises";

const s = await stat("/etc/hosts");
console.log(s.isFile());
```

#### Stats.isDirectory

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>isDirectory(): <span class="vael-tok-kw">boolean</span>;</code></pre>

Return `true` if the entry is a directory.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code> — <code>true</code> for a directory, otherwise <code>false</code>.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { stat } from "node:fs/promises";

const s = await stat("/tmp");
console.log(s.isDirectory()); // true
```

#### Stats.isSymbolicLink

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>isSymbolicLink(): <span class="vael-tok-kw">boolean</span>;</code></pre>

Return `true` if the entry is a symbolic link.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code> — <code>true</code> for a symbolic link, otherwise <code>false</code>.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { lstat } from "node:fs/promises";

const s = await lstat("/tmp");
console.log(s.isSymbolicLink());
```

#### Stats.isFIFO

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>isFIFO(): <span class="vael-tok-kw">boolean</span>;</code></pre>

Return `true` if the entry is a FIFO (named pipe).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code> — <code>true</code> for a FIFO, otherwise <code>false</code>.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { stat } from "node:fs/promises";

const s = await stat("/tmp");
console.log(s.isFIFO()); // false
```

#### Stats.isSocket

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>isSocket(): <span class="vael-tok-kw">boolean</span>;</code></pre>

Return `true` if the entry is a socket.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code> — <code>true</code> for a socket, otherwise <code>false</code>.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { stat } from "node:fs/promises";

const s = await stat("/tmp");
console.log(s.isSocket()); // false
```

#### Stats.isBlockDevice

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>isBlockDevice(): <span class="vael-tok-kw">boolean</span>;</code></pre>

Return `true` if the entry is a block device.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code> — <code>true</code> for a block device, otherwise <code>false</code>.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { stat } from "node:fs/promises";

const s = await stat("/tmp");
console.log(s.isBlockDevice()); // false
```

#### Stats.isCharacterDevice

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>isCharacterDevice(): <span class="vael-tok-kw">boolean</span>;</code></pre>

Return `true` if the entry is a character device.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code> — <code>true</code> for a character device, otherwise <code>false</code>.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { stat } from "node:fs/promises";

const s = await stat("/dev/null");
console.log(s.isCharacterDevice());
```

### Dirent

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> Dirent {
  <span class="vael-tok-kw">readonly</span> name: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> parentPath: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> path: <span class="vael-tok-kw">string</span>;
  isFile(): <span class="vael-tok-kw">boolean</span>;
  isDirectory(): <span class="vael-tok-kw">boolean</span>;
  isSymbolicLink(): <span class="vael-tok-kw">boolean</span>;
}</code></pre>

Directory entry returned by `readdir` with `withFileTypes: true`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>name</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Basename of this directory entry.<br><br>Always the entry basename, never a relative path. With <code>{ recursive: true, withFileTypes: true }</code>, the containing directory is Dirent.parentPath. String-mode <code>{ recursive: true }</code> returns relative paths instead of <code>Dirent</code> objects.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>parentPath</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Path to the parent directory containing this entry.<br><br>With <code>{ recursive: true, withFileTypes: true }</code>, this is the directory that contains the entry. Available on <code>vjs</code> and native <code>vjs-lite</code>. Not available on <code>wasm32</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>path</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Legacy alias of Dirent.parentPath, matching Node 22.<br><br>Available on <code>vjs</code> and native <code>vjs-lite</code>. Not available on <code>wasm32</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.12</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### Dirent.isFile

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>isFile(): <span class="vael-tok-kw">boolean</span>;</code></pre>

Return `true` if the entry is a regular file.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code> — <code>true</code> for a regular file, otherwise <code>false</code>.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { readdir } from "node:fs/promises";

const entries = await readdir("/tmp", { withFileTypes: true });
console.log(entries.filter((e) => e.isFile()).map((e) => e.name));
```

#### Dirent.isDirectory

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>isDirectory(): <span class="vael-tok-kw">boolean</span>;</code></pre>

Return `true` if the entry is a directory.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code> — <code>true</code> for a directory, otherwise <code>false</code>.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { readdir } from "node:fs/promises";

const entries = await readdir("/tmp", { withFileTypes: true });
console.log(entries.filter((e) => e.isDirectory()).map((e) => e.name));
```

#### Dirent.isSymbolicLink

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>isSymbolicLink(): <span class="vael-tok-kw">boolean</span>;</code></pre>

Return `true` if the entry is a symbolic link.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code> — <code>true</code> for a symbolic link, otherwise <code>false</code>.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { readdir } from "node:fs/promises";

const entries = await readdir("/tmp", { withFileTypes: true });
console.log(entries.some((e) => e.isSymbolicLink()));
```

### FsConstants

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> FsConstants {
  <span class="vael-tok-kw">readonly</span> F_OK: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> R_OK: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> W_OK: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> X_OK: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> COPYFILE_EXCL: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> COPYFILE_FICLONE: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> COPYFILE_FICLONE_FORCE: <span class="vael-tok-kw">number</span>;
}</code></pre>

Filesystem access and copy mode constants.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>F_OK</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Flag testing existence of the path (<code>0</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>R_OK</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Flag testing read permission (<code>4</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>W_OK</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Flag testing write permission (<code>2</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>X_OK</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Flag testing execute permission (<code>1</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>COPYFILE_EXCL</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Copy flag failing if the destination file already exists (<code>1</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>COPYFILE_FICLONE</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Copy flag requesting copy-on-write reflink if supported (<code>2</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>COPYFILE_FICLONE_FORCE</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Copy flag requiring copy-on-write reflink (<code>4</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr></tbody></table></div>

### AbortSignalLike

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> AbortSignalLike {
  <span class="vael-tok-kw">readonly</span> aborted: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">readonly</span> reason?: <span class="vael-tok-kw">unknown</span>;
  addEventListener(<span class="vael-tok-kw">type</span>: <span class="vael-tok-kw">string</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>, options?: { once?: <span class="vael-tok-kw">boolean</span> }): <span class="vael-tok-kw">void</span>;
  removeEventListener?(<span class="vael-tok-kw">type</span>: <span class="vael-tok-kw">string</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">void</span>;
}</code></pre>

Minimal abort-signal contract accepted by `watch()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>aborted</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether the signal has already been aborted.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>reason</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td>Optional abort reason value.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### AbortSignalLike.addEventListener

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>addEventListener(<span class="vael-tok-kw">type</span>: <span class="vael-tok-kw">string</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>, options?: { once?: <span class="vael-tok-kw">boolean</span> }): <span class="vael-tok-kw">void</span>;</code></pre>

Register an `"abort"` listener.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>type</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Event type (<code>&quot;abort&quot;</code>).</td></tr><tr><td><code>listener</code></td><td><code class="vael-type-inline">(...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span></code></td><td>Callback invoked on abort.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">{ once?: <span class="vael-tok-kw">boolean</span> }</code></td><td>Optional listener options.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import type { AbortSignalLike } from "node:fs/promises";

const ac = new AbortController();
const signal: AbortSignalLike = ac.signal;
signal.addEventListener("abort", () => console.log("watch stopped"), { once: true });
```

#### AbortSignalLike.removeEventListener

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>removeEventListener?(<span class="vael-tok-kw">type</span>: <span class="vael-tok-kw">string</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Unregister an `"abort"` listener.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>type</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Event type (<code>&quot;abort&quot;</code>).</td></tr><tr><td><code>listener</code></td><td><code class="vael-type-inline">(...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span></code></td><td>Callback to remove.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import type { AbortSignalLike } from "node:fs/promises";

const ac = new AbortController();
const signal: AbortSignalLike = ac.signal;
const onAbort = () => console.log("aborted");
signal.addEventListener("abort", onAbort);
signal.removeEventListener?.("abort", onAbort);
```

### CpOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> CpOptions {
  dereference?: <span class="vael-tok-kw">boolean</span>;
  errorOnExist?: <span class="vael-tok-kw">boolean</span>;
  filter?: (source: <span class="vael-tok-kw">string</span>, destination: <span class="vael-tok-kw">string</span>) =&gt; <span class="vael-tok-kw">boolean</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;;
  force?: <span class="vael-tok-kw">boolean</span>;
  recursive?: <span class="vael-tok-kw">boolean</span>;
  preserveTimestamps?: <span class="vael-tok-kw">boolean</span>;
  verbatimSymlinks?: <span class="vael-tok-kw">boolean</span>;
}</code></pre>

Options accepted by `cp()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>dereference</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Dereference symbolic links during copy.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>errorOnExist</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Throw <code>ERR_FS_CP_EEXIST</code> when <code>force</code> is <code>false</code> and target exists.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>filter</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">(source: <span class="vael-tok-kw">string</span>, destination: <span class="vael-tok-kw">string</span>) =&gt; <span class="vael-tok-kw">boolean</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;</code></td><td>Filter predicate <code>(src, dest) =&gt; boolean | Promise&lt;boolean&gt;</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>force</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Overwrite existing files (default <code>true</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>recursive</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Copy directories recursively (default <code>false</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>preserveTimestamps</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Preserve file timestamps when <code>true</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>verbatimSymlinks</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Preserve symlink behavior without following links.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

### WatchOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> WatchOptions {
  persistent?: <span class="vael-tok-kw">boolean</span>;
  recursive?: <span class="vael-tok-kw">boolean</span>;
  encoding?: <a class="vael-type-link" href="#textencoding">TextEncoding</a> | <span class="vael-tok-str">&quot;buffer&quot;</span>;
  signal?: <a class="vael-type-link" href="#abortsignallike">AbortSignalLike</a>;
}</code></pre>

Options accepted by `watch()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>persistent</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Keep the event loop active while watching (default <code>true</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>recursive</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Watch subdirectories recursively when <code>true</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>encoding</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#textencoding">TextEncoding</a> | <span class="vael-tok-str">&quot;buffer&quot;</span></code></td><td>Character encoding for emitted <code>filename</code> strings.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>signal</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#abortsignallike">AbortSignalLike</a></code></td><td>Optional abort signal stopping the watcher.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

### FileChangeInfo

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> FileChangeInfo {
  eventType: <span class="vael-tok-str">&quot;rename&quot;</span> | <span class="vael-tok-str">&quot;change&quot;</span>;
  filename: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;
}</code></pre>

Change event object yielded by `fs/promises.watch()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>eventType</code> </td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;rename&quot;</span> | <span class="vael-tok-str">&quot;change&quot;</span></code></td><td>Filesystem change event kind (<code>&quot;rename&quot;</code> or <code>&quot;change&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>filename</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span></code></td><td>Changed filename relative to the watched path, or <code>null</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

### FileReadResult

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> FileReadResult&lt;T <span class="vael-tok-kw">extends</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a> = <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a>&gt; {
  bytesRead: <span class="vael-tok-kw">number</span>;
  buffer: T;
}</code></pre>

Result returned by `FileHandle.read()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>bytesRead</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Number of bytes read into <code>buffer</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>buffer</code> </td><td><code class="vael-type-inline">T</code></td><td>Target buffer populated by the read.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

### FileWriteResult

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> FileWriteResult&lt;T = <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a> | <span class="vael-tok-kw">string</span>&gt; {
  bytesWritten: <span class="vael-tok-kw">number</span>;
  buffer: T;
}</code></pre>

Result returned by `FileHandle.write()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>bytesWritten</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Number of bytes written.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>buffer</code> </td><td><code class="vael-type-inline">T</code></td><td>Source buffer or string passed to <code>write()</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

### FileHandle

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> FileHandle {
  <span class="vael-tok-kw">readonly</span> fd: <span class="vael-tok-kw">number</span>;
  read&lt;T <span class="vael-tok-kw">extends</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a>&gt;(
      buffer: T,
      offset?: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span>,
      length?: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span>,
      position?: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span>,
    ): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#filereadresult">FileReadResult</a>&lt;T&gt;&gt;;
  write&lt;T <span class="vael-tok-kw">extends</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a>&gt;(
      buffer: T,
      offset?: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span>,
      length?: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span>,
      position?: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span>,
    ): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#filewriteresult">FileWriteResult</a>&lt;T&gt;&gt;;
  write(data: <span class="vael-tok-kw">string</span>, position?: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span>, encoding?: <a class="vael-type-link" href="#textencoding">TextEncoding</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#filewriteresult">FileWriteResult</a>&lt;<span class="vael-tok-kw">string</span>&gt;&gt;;
  readFile(options?: { encoding?: <span class="vael-tok-kw">null</span> | <span class="vael-tok-kw">undefined</span> } | <span class="vael-tok-kw">null</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;;
  readFile(options: <a class="vael-type-link" href="#textencoding">TextEncoding</a> | { encoding: <a class="vael-type-link" href="#textencoding">TextEncoding</a> }): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span>&gt;;
  writeFile(
      data: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a>,
      options?: <a class="vael-type-link" href="#textencoding">TextEncoding</a> | { encoding?: <a class="vael-type-link" href="#textencoding">TextEncoding</a> | <span class="vael-tok-kw">null</span> },
    ): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
  appendFile(
      data: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a>,
      options?: <a class="vael-type-link" href="#textencoding">TextEncoding</a> | { encoding?: <a class="vael-type-link" href="#textencoding">TextEncoding</a> | <span class="vael-tok-kw">null</span> },
    ): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
  stat(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#stats">Stats</a>&gt;;
  sync(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
  datasync(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
  truncate(len?: <span class="vael-tok-kw">number</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
  chmod(mode: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
  close(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
  [Symbol.asyncDispose](): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
}</code></pre>

Promise-based open file descriptor wrapper returned by `open()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>fd</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Underlying numeric file descriptor.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### FileHandle.read

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>read&lt;T <span class="vael-tok-kw">extends</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a>&gt;(
  buffer: T,
  offset?: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span>,
  length?: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span>,
  position?: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span>,
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#filereadresult">FileReadResult</a>&lt;T&gt;&gt;;</code></pre>

Read bytes from the file handle into `buffer`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>buffer</code></td><td><code class="vael-type-inline">T</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>offset</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>length</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>position</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#filereadresult">FileReadResult</a>&lt;T&gt;&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { open } from "node:fs/promises";

await using handle = await open("/etc/hosts", "r");
const buf = new Uint8Array(64);
const { bytesRead } = await handle.read(buf, 0, buf.length, 0);
console.log(bytesRead);
```

#### FileHandle.write

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>write&lt;T <span class="vael-tok-kw">extends</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a>&gt;(
  buffer: T,
  offset?: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span>,
  length?: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span>,
  position?: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span>,
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#filewriteresult">FileWriteResult</a>&lt;T&gt;&gt;;
write(data: <span class="vael-tok-kw">string</span>, position?: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span>, encoding?: <a class="vael-type-link" href="#textencoding">TextEncoding</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#filewriteresult">FileWriteResult</a>&lt;<span class="vael-tok-kw">string</span>&gt;&gt;;</code></pre>

Write bytes from `buffer` to the file handle.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>write(buffer, offset?, length?, position?)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>buffer</code></td><td><code class="vael-type-inline">T</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>offset</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>length</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>position</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#filewriteresult">FileWriteResult</a>&lt;T&gt;&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>write(data, position?, encoding?)</code></div><p>Write string <code>data</code> to the file handle.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>data</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>position</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>encoding</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#textencoding">TextEncoding</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#filewriteresult">FileWriteResult</a>&lt;<span class="vael-tok-kw">string</span>&gt;&gt;</code></div></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { open } from "node:fs/promises";

await using handle = await open("/tmp/vael-fh.bin", "w");
const { bytesWritten } = await handle.write(new Uint8Array([1, 2, 3]), 0, 3, 0);
console.log(bytesWritten); // 3
```

```ts
import { open } from "node:fs/promises";

await using handle = await open("/tmp/vael-fh.txt", "w");
const { bytesWritten } = await handle.write("hello", 0, "utf8");
console.log(bytesWritten); // 5
```

#### FileHandle.readFile

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>readFile(options?: { encoding?: <span class="vael-tok-kw">null</span> | <span class="vael-tok-kw">undefined</span> } | <span class="vael-tok-kw">null</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;;
readFile(options: <a class="vael-type-link" href="#textencoding">TextEncoding</a> | { encoding: <a class="vael-type-link" href="#textencoding">TextEncoding</a> }): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span>&gt;;</code></pre>

Read remaining contents of the handle as bytes.

Read remaining contents of the handle as a decoded string.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">{ encoding?: <span class="vael-tok-kw">null</span> | <span class="vael-tok-kw">undefined</span> } | <span class="vael-tok-kw">null</span> | <a class="vael-type-link" href="#textencoding">TextEncoding</a> | { encoding: <a class="vael-type-link" href="#textencoding">TextEncoding</a> }</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><ul class="vael-api-throws"><li><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;</code></li><li><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span>&gt;</code></li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { open } from "node:fs/promises";

await using handle = await open("/etc/hosts", "r");
const raw = await handle.readFile();
console.log(raw.byteLength);
```

```ts
import { open } from "node:fs/promises";

await using handle = await open("/etc/hosts", "r");
const text = await handle.readFile("utf8");
console.log(text.length);
```

#### FileHandle.writeFile

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>writeFile(
  data: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a>,
  options?: <a class="vael-type-link" href="#textencoding">TextEncoding</a> | { encoding?: <a class="vael-type-link" href="#textencoding">TextEncoding</a> | <span class="vael-tok-kw">null</span> },
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Write `data` to the file handle.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>data</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#textencoding">TextEncoding</a> | { encoding?: <a class="vael-type-link" href="#textencoding">TextEncoding</a> | <span class="vael-tok-kw">null</span> }</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { open } from "node:fs/promises";

await using handle = await open("/tmp/vael-fh-write.txt", "w");
await handle.writeFile("payload", "utf8");
```

#### FileHandle.appendFile

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>appendFile(
  data: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a>,
  options?: <a class="vael-type-link" href="#textencoding">TextEncoding</a> | { encoding?: <a class="vael-type-link" href="#textencoding">TextEncoding</a> | <span class="vael-tok-kw">null</span> },
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Append `data` to the file handle.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>data</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#textencoding">TextEncoding</a> | { encoding?: <a class="vael-type-link" href="#textencoding">TextEncoding</a> | <span class="vael-tok-kw">null</span> }</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { open } from "node:fs/promises";

await using handle = await open("/tmp/vael-fh-append.txt", "a");
await handle.appendFile("line\n", "utf8");
```

#### FileHandle.stat

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>stat(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#stats">Stats</a>&gt;;</code></pre>

Return `Stats` for the open file handle.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#stats">Stats</a>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { open } from "node:fs/promises";

await using handle = await open("/etc/hosts", "r");
console.log((await handle.stat()).size);
```

#### FileHandle.sync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>sync(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Flush modified file data and metadata to disk.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { open } from "node:fs/promises";

await using handle = await open("/tmp/vael-sync.txt", "w");
await handle.writeFile("important", "utf8");
await handle.sync();
```

#### FileHandle.datasync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>datasync(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Flush modified file data (without metadata) to disk.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { open } from "node:fs/promises";

await using handle = await open("/tmp/vael-datasync.txt", "w");
await handle.writeFile("data", "utf8");
await handle.datasync();
```

#### FileHandle.truncate

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>truncate(len?: <span class="vael-tok-kw">number</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Truncate or extend the file to `len` bytes (default `0`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>len</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { open } from "node:fs/promises";

await using handle = await open("/tmp/vael-trunc.txt", "w+");
await handle.writeFile("abcdef", "utf8");
await handle.truncate(3);
```

#### FileHandle.chmod

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>chmod(mode: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Change file permissions on the open handle.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>mode</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { open } from "node:fs/promises";

await using handle = await open("/tmp/vael-chmod.txt", "w");
await handle.chmod(0o600);
```

#### FileHandle.close

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>close(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Close the file handle.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { open } from "node:fs/promises";

const handle = await open("/etc/hosts", "r");
await handle.close();
```

#### FileHandle.[Symbol.asyncDispose]

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>[Symbol.asyncDispose](): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Close the file handle automatically on `await using`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { open } from "node:fs/promises";

{
  await using handle = await open("/etc/hosts", "r");
  console.log(handle.fd);
}
```

## Type Aliases

### TextEncoding

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> TextEncoding = <span class="vael-tok-str">&quot;utf8&quot;</span> | <span class="vael-tok-str">&quot;utf-8&quot;</span> | <span class="vael-tok-str">&quot;hex&quot;</span> | <span class="vael-tok-str">&quot;base64&quot;</span> | <span class="vael-tok-str">&quot;base64url&quot;</span> | <span class="vael-tok-str">&quot;latin1&quot;</span> | <span class="vael-tok-str">&quot;ascii&quot;</span>;</code></pre>

Supported text encodings for filesystem string operations.

### PathInput

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> PathInput = <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | { <span class="vael-tok-kw">readonly</span> href: <span class="vael-tok-kw">string</span>; <span class="vael-tok-kw">readonly</span> protocol: <span class="vael-tok-kw">string</span> };</code></pre>

Filesystem path string, UTF-8 `Uint8Array` / `Buffer`, or `file://` URL-like object.

`SharedArrayBuffer` views and non-`Uint8Array` views throw `TypeError` with
`code` `"ERR_INVALID_ARG_TYPE"`. A `Uint8Array` / `Buffer` that is not valid
UTF-8, or that contains a NUL byte, throws `TypeError` with `code`
`"ERR_INVALID_ARG_VALUE"`. Empty paths and string paths containing a NUL
byte throw `Error` with `code` `"EINVAL"`. Available on `vjs` and native
`vjs-lite`. Not available on `wasm32`.

### PathLike

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.12</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> PathLike = <a class="vael-type-link" href="#pathinput">PathInput</a>;</code></pre>

Alias of PathInput.

Available on `vjs` and native `vjs-lite`. Not available on `wasm32`.

### TimeLike

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.12</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> TimeLike = <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date" target="_blank" rel="noopener">Date</a> | <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">string</span>;</code></pre>

Timestamp accepted by `utimes`: a `Date`, finite Unix seconds, or a numeric string.

Available on `vjs` and native `vjs-lite`. Not available on `wasm32`.

## Constants

### constants

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> constants: <a class="vael-type-link" href="#fsconstants">FsConstants</a>;</code></pre>

## Default Export

### default export

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">default</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">const</span> _default: {
  <span class="vael-tok-cmt">/** Asynchronously read file contents. @since 0.0.0-alpha.0 */</span>
  readFile: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#readfile">readFile</a>;
  <span class="vael-tok-cmt">/** Asynchronously write file contents. @since 0.0.0-alpha.0 */</span>
  writeFile: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#writefile">writeFile</a>;
  <span class="vael-tok-cmt">/** Asynchronously append file contents. @since 0.0.0-alpha.0 */</span>
  appendFile: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#appendfile">appendFile</a>;
  <span class="vael-tok-cmt">/** Asynchronously stat a path, following symlinks. @since 0.0.0-alpha.0 */</span>
  stat: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#stat">stat</a>;
  <span class="vael-tok-cmt">/** Asynchronously stat a path without following symlinks. @since 0.0.0-alpha.0 */</span>
  lstat: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#lstat">lstat</a>;
  <span class="vael-tok-cmt">/** Asynchronously read directory entries. @since 0.0.0-alpha.0 */</span>
  readdir: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#readdir">readdir</a>;
  <span class="vael-tok-cmt">/** Asynchronously create a directory. @since 0.0.0-alpha.0 */</span>
  mkdir: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#mkdir">mkdir</a>;
  <span class="vael-tok-cmt">/** Asynchronously remove files or directories. @since 0.0.0-alpha.0 */</span>
  rm: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#rm">rm</a>;
  <span class="vael-tok-cmt">/** Asynchronously remove a file or symlink. @since 0.0.0-alpha.0 */</span>
  unlink: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#unlink">unlink</a>;
  <span class="vael-tok-cmt">/** Asynchronously rename a file or directory. @since 0.0.0-alpha.0 */</span>
  rename: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#rename">rename</a>;
  <span class="vael-tok-cmt">/** Asynchronously copy a file. @since 0.0.0-alpha.0 */</span>
  copyFile: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#copyfile">copyFile</a>;
  <span class="vael-tok-cmt">/** Asynchronously canonicalize a path. @since 0.0.0-alpha.0 */</span>
  realpath: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#realpath">realpath</a>;
  <span class="vael-tok-cmt">/** Asynchronously create a unique temporary directory. @since 0.0.0-alpha.0 */</span>
  mkdtemp: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#mkdtemp">mkdtemp</a>;
  <span class="vael-tok-cmt">/** Asynchronously open a file handle. @since 0.0.0-alpha.2 */</span>
  open: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#open">open</a>;
  <span class="vael-tok-cmt">/** Asynchronously check file accessibility. @since 0.0.0-alpha.2 */</span>
  access: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#access">access</a>;
  <span class="vael-tok-cmt">/** Asynchronously create a symbolic link. @since 0.0.0-alpha.2 */</span>
  symlink: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#symlink">symlink</a>;
  <span class="vael-tok-cmt">/** Asynchronously read a symbolic link target. @since 0.0.0-alpha.2 */</span>
  readlink: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#readlink">readlink</a>;
  <span class="vael-tok-cmt">/** Asynchronously change file permissions. @since 0.0.0-alpha.2 */</span>
  chmod: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#chmod">chmod</a>;
  <span class="vael-tok-cmt">/** Asynchronously copy files or directories. @since 0.0.0-alpha.2 */</span>
  cp: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#cp">cp</a>;
  <span class="vael-tok-cmt">/** Asynchronously truncate a file. @since 0.0.0-alpha.2 */</span>
  truncate: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#truncate">truncate</a>;
  <span class="vael-tok-cmt">/** Asynchronously watch for file changes. @since 0.0.0-alpha.2 */</span>
  watch: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#watch">watch</a>;
  <span class="vael-tok-cmt">/** Change file access and modification times. @since 0.0.0-alpha.12 */</span>
  utimes: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#utimes">utimes</a>;
  <span class="vael-tok-cmt">/** Filesystem access and copy mode constants. @since 0.0.0-alpha.0 */</span>
  <span class="vael-tok-kw">readonly</span> constants: <a class="vael-type-link" href="#fsconstants">FsConstants</a>;
};
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">default</span> _default;</code></pre>

Default export object providing all `node:fs/promises` functions and `constants`.
