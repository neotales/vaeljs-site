---
title: "node:fs"
description: "Node-compatible synchronous, callback, and promise-based filesystem operations."
---

Node-compatible synchronous, callback, and promise-based filesystem operations.

Available in both `vjs` and native `vjs-lite` runtimes (including
`promises` and `node:fs/promises`; not available on `wasm32`). Enabled by
default unless `--no-node-compat` is passed.

<div class="vael-api-header-card">
  <div class="vael-api-header-row">
    <span class="vael-api-spec"><code>import ... from "node:fs"</code></span>
    <div class="vael-api-pills"><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span> <span class="vael-pill vael-pill-v8">vjs (V8)</span> <span class="vael-pill vael-pill-lite">vjs-lite (QuickJS)</span></div>
  </div>
  <div class="vael-api-feature"><strong>Cargo feature:</strong> <code>node-compat</code> (enabled by default; disable with <code>--no-node-compat</code>)</div>
  <div class="vael-api-note">Synchronous <code>*Sync</code> APIs, descriptor and file callbacks (<code>read</code>, <code>write</code>, <code>close</code>, <code>fstat</code>, <code>fsync</code>, <code>ftruncate</code>, <code>truncate</code>, <code>symlink</code>, <code>readlink</code>, <code>chmod</code>, <code>cp</code>), and <code>fs.promises</code> (<code>FsPromises</code>) work on <code>vjs</code> and native <code>vjs-lite</code> (<code>HostReactor</code>), including read-only VFS access to verified <code>npm:</code> packages; not available on <code>wasm32</code>.</div>
</div>

## Example

```ts
import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";

mkdirSync("/tmp/vael-fs-demo", { recursive: true });
writeFileSync("/tmp/vael-fs-demo/hello.txt", "hello vaeljs", "utf8");
console.log(readFileSync("/tmp/vael-fs-demo/hello.txt", "utf8"));
rmSync("/tmp/vael-fs-demo", { recursive: true, force: true });
```

<div class="vael-api-toc">
<div class="vael-api-toc-title">API Symbols</div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Functions (60)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#readfilesync"><div class="vael-api-toc-name"><code>readFileSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Synchronously read the entire contents of <code>path</code> as bytes.</div></a>
<a class="vael-api-toc-item" href="#writefilesync"><div class="vael-api-toc-name"><code>writeFileSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Synchronously write <code>data</code> to <code>path</code>, replacing the file if it already exists.</div></a>
<a class="vael-api-toc-item" href="#appendfilesync"><div class="vael-api-toc-name"><code>appendFileSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Synchronously append <code>data</code> to <code>path</code>, creating the file if it does not exist.</div></a>
<a class="vael-api-toc-item" href="#existssync"><div class="vael-api-toc-name"><code>existsSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Synchronously return <code>true</code> if <code>path</code> exists.</div></a>
<a class="vael-api-toc-item" href="#statsync"><div class="vael-api-toc-name"><code>statSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Synchronously return <code>Stats</code> for <code>path</code>, following symbolic links.</div></a>
<a class="vael-api-toc-item" href="#lstatsync"><div class="vael-api-toc-name"><code>lstatSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Synchronously return <code>Stats</code> for <code>path</code>, without following symbolic links.</div></a>
<a class="vael-api-toc-item" href="#readdirsync"><div class="vael-api-toc-name"><code>readdirSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Synchronously read directory entry names.</div></a>
<a class="vael-api-toc-item" href="#mkdirsync"><div class="vael-api-toc-name"><code>mkdirSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Synchronously create a directory at <code>path</code>.</div></a>
<a class="vael-api-toc-item" href="#rmsync"><div class="vael-api-toc-name"><code>rmSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Synchronously remove files and directories at <code>path</code>.</div></a>
<a class="vael-api-toc-item" href="#rmdirsync"><div class="vael-api-toc-name"><code>rmdirSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Synchronously remove a directory.</div></a>
<a class="vael-api-toc-item" href="#unlinksync"><div class="vael-api-toc-name"><code>unlinkSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Synchronously remove a file or symbolic link at <code>path</code>.</div></a>
<a class="vael-api-toc-item" href="#renamesync"><div class="vael-api-toc-name"><code>renameSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Synchronously rename <code>oldPath</code> to <code>newPath</code>.</div></a>
<a class="vael-api-toc-item" href="#copyfilesync"><div class="vael-api-toc-name"><code>copyFileSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Synchronously copy <code>src</code> to <code>dest</code>.</div></a>
<a class="vael-api-toc-item" href="#realpathsync"><div class="vael-api-toc-name"><code>realpathSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Synchronously compute the canonical pathname for <code>path</code>.</div></a>
<a class="vael-api-toc-item" href="#mkdtempsync"><div class="vael-api-toc-name"><code>mkdtempSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Synchronously create a unique temporary directory starting with <code>prefix</code>.</div></a>
<a class="vael-api-toc-item" href="#opensync"><div class="vael-api-toc-name"><code>openSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Synchronously open <code>path</code> and return a numeric file descriptor.</div></a>
<a class="vael-api-toc-item" href="#readsync"><div class="vael-api-toc-name"><code>readSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Synchronously read bytes from file descriptor <code>fd</code> into <code>buffer</code>.</div></a>
<a class="vael-api-toc-item" href="#writesync"><div class="vael-api-toc-name"><code>writeSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Synchronously write bytes from <code>buffer</code> to file descriptor <code>fd</code>.</div></a>
<a class="vael-api-toc-item" href="#closesync"><div class="vael-api-toc-name"><code>closeSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Synchronously close an open file descriptor <code>fd</code>.</div></a>
<a class="vael-api-toc-item" href="#fstatsync"><div class="vael-api-toc-name"><code>fstatSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Synchronously return <code>Stats</code> for open file descriptor <code>fd</code>.</div></a>
<a class="vael-api-toc-item" href="#fsyncsync"><div class="vael-api-toc-name"><code>fsyncSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Synchronously flush all modified file data and metadata for <code>fd</code> to storage.</div></a>
<a class="vael-api-toc-item" href="#ftruncatesync"><div class="vael-api-toc-name"><code>ftruncateSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Synchronously truncate (or extend) the file referenced by <code>fd</code> to <code>len</code> bytes.</div></a>
<a class="vael-api-toc-item" href="#truncatesync"><div class="vael-api-toc-name"><code>truncateSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Synchronously truncate (or extend) the file at <code>path</code> to <code>len</code> bytes.</div></a>
<a class="vael-api-toc-item" href="#accesssync"><div class="vael-api-toc-name"><code>accessSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Synchronously test user permissions for <code>path</code>, throwing if inaccessible.</div></a>
<a class="vael-api-toc-item" href="#symlinksync"><div class="vael-api-toc-name"><code>symlinkSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Synchronously create a symbolic link at <code>path</code> pointing to <code>target</code>.</div></a>
<a class="vael-api-toc-item" href="#readlinksync"><div class="vael-api-toc-name"><code>readlinkSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Synchronously read the target of the symbolic link at <code>path</code> as a string.</div></a>
<a class="vael-api-toc-item" href="#chmodsync"><div class="vael-api-toc-name"><code>chmodSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Synchronously change the permissions of <code>path</code>.</div></a>
<a class="vael-api-toc-item" href="#cpsync"><div class="vael-api-toc-name"><code>cpSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Synchronously copy files or directories from <code>src</code> to <code>dest</code>.</div></a>
<a class="vael-api-toc-item" href="#createreadstream"><div class="vael-api-toc-name"><code>createReadStream</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Open a readable stream for <code>path</code>.</div></a>
<a class="vael-api-toc-item" href="#createwritestream"><div class="vael-api-toc-name"><code>createWriteStream</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Open a writable stream for <code>path</code>.</div></a>
<a class="vael-api-toc-item" href="#watch"><div class="vael-api-toc-name"><code>watch</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Watch <code>filename</code> (file or directory) for changes.</div></a>
<a class="vael-api-toc-item" href="#utimessync"><div class="vael-api-toc-name"><code>utimesSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.12</span></span></div><div class="vael-api-toc-desc">Synchronously change access and modification times of <code>path</code>, following symbolic links.</div></a>
<a class="vael-api-toc-item" href="#readfile"><div class="vael-api-toc-name"><code>readFile</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.12</span></span></div><div class="vael-api-toc-desc">Asynchronously read a file and invoke <code>callback(err, data)</code>.</div></a>
<a class="vael-api-toc-item" href="#writefile"><div class="vael-api-toc-name"><code>writeFile</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.12</span></span></div><div class="vael-api-toc-desc">Asynchronously write a file and invoke <code>callback(err)</code>.</div></a>
<a class="vael-api-toc-item" href="#appendfile"><div class="vael-api-toc-name"><code>appendFile</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.12</span></span></div><div class="vael-api-toc-desc">Asynchronously append to a file and invoke <code>callback(err)</code>.</div></a>
<a class="vael-api-toc-item" href="#stat"><div class="vael-api-toc-name"><code>stat</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.12</span></span></div><div class="vael-api-toc-desc">Asynchronously stat <code>path</code> and invoke <code>callback(err, stats)</code>.</div></a>
<a class="vael-api-toc-item" href="#lstat"><div class="vael-api-toc-name"><code>lstat</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.12</span></span></div><div class="vael-api-toc-desc">Asynchronously lstat <code>path</code> and invoke <code>callback(err, stats)</code>.</div></a>
<a class="vael-api-toc-item" href="#mkdir"><div class="vael-api-toc-name"><code>mkdir</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.12</span></span></div><div class="vael-api-toc-desc">Asynchronously create a directory and invoke <code>callback(err)</code>.</div></a>
<a class="vael-api-toc-item" href="#open"><div class="vael-api-toc-name"><code>open</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></span></div><div class="vael-api-toc-desc">Open <code>path</code> and pass its numeric descriptor to the callback. The caller must close the descriptor. Mode affects only Unix file creation....</div></a>
<a class="vael-api-toc-item" href="#read"><div class="vael-api-toc-name"><code>read</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Read at most <code>length</code> bytes into <code>buffer</code>, starting at the given byte <code>offset</code>. An explicit non-negative file position leaves the descrip...</div></a>
<a class="vael-api-toc-item" href="#write"><div class="vael-api-toc-name"><code>write</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Write bytes from a view. The callback receives the count and the original view. A non-negative file position leaves the descriptor cursor...</div></a>
<a class="vael-api-toc-item" href="#close"><div class="vael-api-toc-name"><code>close</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Close an open descriptor. Do not reuse the descriptor after requesting close. Without a callback, an I/O error is thrown asynchronously.</div></a>
<a class="vael-api-toc-item" href="#fstat"><div class="vael-api-toc-name"><code>fstat</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Report metadata for an open descriptor.</div></a>
<a class="vael-api-toc-item" href="#fsync"><div class="vael-api-toc-name"><code>fsync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Flush a descriptor's pending writes to storage.</div></a>
<a class="vael-api-toc-item" href="#ftruncate"><div class="vael-api-toc-name"><code>ftruncate</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Resize an open writable file, defaulting to zero bytes.</div></a>
<a class="vael-api-toc-item" href="#truncate"><div class="vael-api-toc-name"><code>truncate</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Truncate a file to zero bytes.</div></a>
<a class="vael-api-toc-item" href="#symlink"><div class="vael-api-toc-name"><code>symlink</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Create a symbolic link at <code>path</code>.</div></a>
<a class="vael-api-toc-item" href="#readlink"><div class="vael-api-toc-name"><code>readlink</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Read a symbolic link target as a UTF-8 string.</div></a>
<a class="vael-api-toc-item" href="#chmod"><div class="vael-api-toc-name"><code>chmod</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Change file permissions using a number or octal string.</div></a>
<a class="vael-api-toc-item" href="#cp"><div class="vael-api-toc-name"><code>cp</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Copy a file, replacing an existing destination by default.</div></a>
<a class="vael-api-toc-item" href="#readdir"><div class="vael-api-toc-name"><code>readdir</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.12</span></span></div><div class="vael-api-toc-desc">Asynchronously read a directory and invoke <code>callback(err, names)</code>.</div></a>
<a class="vael-api-toc-item" href="#access"><div class="vael-api-toc-name"><code>access</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.12</span></span></div><div class="vael-api-toc-desc">Asynchronously test access and invoke <code>callback(err)</code>.</div></a>
<a class="vael-api-toc-item" href="#mkdtemp"><div class="vael-api-toc-name"><code>mkdtemp</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.12</span></span></div><div class="vael-api-toc-desc">Asynchronously create a unique temporary directory and invoke <code>callback(err, dir)</code>.</div></a>
<a class="vael-api-toc-item" href="#rm"><div class="vael-api-toc-name"><code>rm</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.12</span></span></div><div class="vael-api-toc-desc">Asynchronously remove a file or directory tree and invoke <code>callback(err)</code>.</div></a>
<a class="vael-api-toc-item" href="#unlink"><div class="vael-api-toc-name"><code>unlink</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.12</span></span></div><div class="vael-api-toc-desc">Asynchronously unlink a file or symlink and invoke <code>callback(err)</code>.</div></a>
<a class="vael-api-toc-item" href="#rename"><div class="vael-api-toc-name"><code>rename</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.12</span></span></div><div class="vael-api-toc-desc">Asynchronously rename a path and invoke <code>callback(err)</code>.</div></a>
<a class="vael-api-toc-item" href="#copyfile"><div class="vael-api-toc-name"><code>copyFile</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.12</span></span></div><div class="vael-api-toc-desc">Asynchronously copy a file and invoke <code>callback(err)</code>.</div></a>
<a class="vael-api-toc-item" href="#realpath"><div class="vael-api-toc-name"><code>realpath</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.12</span></span></div><div class="vael-api-toc-desc">Asynchronously resolve a canonical path and invoke <code>callback(err, resolved)</code>.</div></a>
<a class="vael-api-toc-item" href="#utimes"><div class="vael-api-toc-name"><code>utimes</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.12</span></span></div><div class="vael-api-toc-desc">Asynchronously change access and modification times and invoke <code>callback(err)</code>.</div></a>
<a class="vael-api-toc-item" href="#rmdir"><div class="vael-api-toc-name"><code>rmdir</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Asynchronously remove a directory.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Classes (1)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#dirent"><div class="vael-api-toc-name"><code>Dirent</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Directory entry returned by <code>readdirSync</code> / <code>readdir</code> with <code>withFileTypes: true</code>.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Interfaces (20)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#writefileoptions"><div class="vael-api-toc-name"><code>WriteFileOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></span></div><div class="vael-api-toc-desc">File write options. Mode applies only on Unix when a file is created and is filtered by the process umask.</div></a>
<a class="vael-api-toc-item" href="#mkdiroptions"><div class="vael-api-toc-name"><code>MkdirOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></span></div><div class="vael-api-toc-desc">Directory creation options. Mode applies to each newly created directory. Inherited options are ignored; own option reads can invoke gett...</div></a>
<a class="vael-api-toc-item" href="#stats"><div class="vael-api-toc-name"><code>Stats</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">File metadata returned by <code>statSync</code>, <code>lstatSync</code>, <code>stat</code>, and <code>lstat</code>.</div></a>
<a class="vael-api-toc-item" href="#fsconstants"><div class="vael-api-toc-name"><code>FsConstants</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Filesystem access and copy mode constants.</div></a>
<a class="vael-api-toc-item" href="#abortsignallike"><div class="vael-api-toc-name"><code>AbortSignalLike</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Minimal abort-signal contract accepted by <code>watch()</code>.</div></a>
<a class="vael-api-toc-item" href="#readsyncoptions"><div class="vael-api-toc-name"><code>ReadSyncOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Options accepted by <code>readSync()</code>.</div></a>
<a class="vael-api-toc-item" href="#cpoptions"><div class="vael-api-toc-name"><code>CpOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Options accepted by <code>cpSync()</code>, <code>cp()</code>, and <code>promises.cp()</code>.</div></a>
<a class="vael-api-toc-item" href="#readoptions"><div class="vael-api-toc-name"><code>ReadOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Byte range and file position for a callback-based descriptor read.</div></a>
<a class="vael-api-toc-item" href="#writeoptions"><div class="vael-api-toc-name"><code>WriteOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Write a byte range from an existing view. Inherited options are ignored.</div></a>
<a class="vael-api-toc-item" href="#promisifiedread"><div class="vael-api-toc-name"><code>PromisifiedRead</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Overloads returned by <code>promisify(read)</code>.</div></a>
<a class="vael-api-toc-item" href="#promisifiedwrite"><div class="vael-api-toc-name"><code>PromisifiedWrite</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Overloads returned by <code>promisify(write)</code>.</div></a>
<a class="vael-api-toc-item" href="#readstreamoptions"><div class="vael-api-toc-name"><code>ReadStreamOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Options accepted by <code>createReadStream()</code>.</div></a>
<a class="vael-api-toc-item" href="#writestreamoptions"><div class="vael-api-toc-name"><code>WriteStreamOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Options accepted by <code>createWriteStream()</code>.</div></a>
<a class="vael-api-toc-item" href="#readstream"><div class="vael-api-toc-name"><code>ReadStream</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Readable file stream returned by <code>createReadStream()</code>.</div></a>
<a class="vael-api-toc-item" href="#writestream"><div class="vael-api-toc-name"><code>WriteStream</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Writable file stream returned by <code>createWriteStream()</code>.</div></a>
<a class="vael-api-toc-item" href="#watchoptions"><div class="vael-api-toc-name"><code>WatchOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Options accepted by <code>watch()</code>.</div></a>
<a class="vael-api-toc-item" href="#fswatcher"><div class="vael-api-toc-name"><code>FSWatcher</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Watcher handle returned by <code>fs.watch()</code>.</div></a>
<a class="vael-api-toc-item" href="#filechangeinfo"><div class="vael-api-toc-name"><code>FileChangeInfo</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Change event object yielded by <code>fs.promises.watch()</code>.</div></a>
<a class="vael-api-toc-item" href="#filehandle"><div class="vael-api-toc-name"><code>FileHandle</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Promise-based open file descriptor wrapper returned by <code>promises.open()</code>.</div></a>
<a class="vael-api-toc-item" href="#fspromises"><div class="vael-api-toc-name"><code>FsPromises</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Promise-based filesystem API exposed as <code>fs.promises</code>.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Type Aliases (7)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#textencoding"><div class="vael-api-toc-name"><code>TextEncoding</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Supported text encodings for filesystem string operations.</div></a>
<a class="vael-api-toc-item" href="#pathinput"><div class="vael-api-toc-name"><code>PathInput</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Filesystem path string, UTF-8 <code>Uint8Array</code> / <code>Buffer</code>, or <code>file://</code> URL-like object.</div></a>
<a class="vael-api-toc-item" href="#pathlike"><div class="vael-api-toc-name"><code>PathLike</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.12</span></span></div><div class="vael-api-toc-desc">Alias of PathInput. Accepts a string, <code>Uint8Array</code> / <code>Buffer</code>, or <code>file://</code> URL.</div></a>
<a class="vael-api-toc-item" href="#timelike"><div class="vael-api-toc-name"><code>TimeLike</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.12</span></span></div><div class="vael-api-toc-desc">Timestamp accepted by <code>utimes</code> / <code>utimesSync</code>: a <code>Date</code>, a finite Unix-seconds number (fractional seconds allowed), or a numeric string.</div></a>
<a class="vael-api-toc-item" href="#fscallback"><div class="vael-api-toc-name"><code>FsCallback</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.12</span></span></div><div class="vael-api-toc-desc">Node-style callback invoked with an error or a result.</div></a>
<a class="vael-api-toc-item" href="#transfercallback"><div class="vael-api-toc-name"><code>TransferCallback</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Transfer completion; I/O failure reports an error, zero bytes, and the original input.</div></a>
<a class="vael-api-toc-item" href="#watchlistener"><div class="vael-api-toc-name"><code>WatchListener</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Listener callback invoked by <code>fs.watch()</code>.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Constants (2)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#constants-1"><div class="vael-api-toc-name"><code>constants</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Filesystem access and copy mode constants.</div></a>
<a class="vael-api-toc-item" href="#promises"><div class="vael-api-toc-name"><code>promises</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Promise-based filesystem API (<code>node:fs/promises</code>).</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Default Export (1)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#default-export-1"><div class="vael-api-toc-name"><code>default export</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Default export object providing all <code>node:fs</code> functions, <code>constants</code>, and <code>promises</code>.</div></a>
</div></div>
</div>

## Functions

### readFileSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> readFileSync(path: <a class="vael-type-link" href="#pathinput">PathInput</a>, options?: { encoding?: <span class="vael-tok-kw">null</span> | <span class="vael-tok-kw">undefined</span> } | <span class="vael-tok-kw">null</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> readFileSync(path: <a class="vael-type-link" href="#pathinput">PathInput</a>, options: <a class="vael-type-link" href="#textencoding">TextEncoding</a> | { encoding: <a class="vael-type-link" href="#textencoding">TextEncoding</a> }): <span class="vael-tok-kw">string</span>;</code></pre>

Synchronously read the entire contents of `path` as bytes.

Synchronously read the entire contents of `path` as an encoded string.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#pathinput">PathInput</a></code></td><td>Filesystem path or <code>file://</code> URL.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">{ encoding?: <span class="vael-tok-kw">null</span> | <span class="vael-tok-kw">undefined</span> } | <span class="vael-tok-kw">null</span> | <a class="vael-type-link" href="#textencoding">TextEncoding</a> | { encoding: <a class="vael-type-link" href="#textencoding">TextEncoding</a> }</code></td><td>Optional object with <code>encoding: null | undefined</code> (or <code>null</code>).<br><br>Encoding name or <code>{ encoding }</code> object.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><ul class="vael-api-throws"><li><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code> — <code>Buffer</code> (<code>Uint8Array</code> subclass) containing the file bytes.</li><li><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Decoded string contents of the file.</li></ul></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on invalid <code>path</code> or <code>options</code> types.<br><br>on invalid argument types or unknown encoding (<code>ERR_UNKNOWN_ENCODING</code>).</li><li><code>Error</code> — with <code>code</code> <code>&quot;ENOENT&quot;</code>, <code>&quot;EACCES&quot;</code>, <code>&quot;EISDIR&quot;</code>, <code>&quot;EINVAL&quot;</code>, <code>&quot;ERR_FS_FILE_TOO_LARGE&quot;</code>, or <code>&quot;EIO&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { readFileSync } from "node:fs";

const raw = readFileSync("/etc/hosts");
console.log(raw.byteLength);
```

```ts
import { readFileSync } from "node:fs";

const text = readFileSync("/etc/hosts", "utf8");
console.log(text.length);
```

### writeFileSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> writeFileSync(path: <a class="vael-type-link" href="#pathinput">PathInput</a>, data: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a>, options?: <a class="vael-type-link" href="#textencoding">TextEncoding</a> | <a class="vael-type-link" href="#writefileoptions">WriteFileOptions</a>): <span class="vael-tok-kw">void</span>;</code></pre>

Synchronously write `data` to `path`, replacing the file if it already exists.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#pathinput">PathInput</a></code></td><td>Destination filesystem path or <code>file://</code> URL.</td></tr><tr><td><code>data</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a></code></td><td>String or byte view to write.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#textencoding">TextEncoding</a> | <a class="vael-type-link" href="#writefileoptions">WriteFileOptions</a></code></td><td>Encoding for string <code>data</code> (default <code>&quot;utf8&quot;</code>) or options object.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on invalid argument types or unknown encoding (<code>ERR_UNKNOWN_ENCODING</code>).</li><li><code>Error</code> — with <code>code</code> <code>&quot;ENOENT&quot;</code>, <code>&quot;EACCES&quot;</code>, <code>&quot;EISDIR&quot;</code>, <code>&quot;EINVAL&quot;</code>, or <code>&quot;EIO&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { readFileSync, writeFileSync } from "node:fs";

writeFileSync("/tmp/vael-note.txt", "saved", "utf8");
console.log(readFileSync("/tmp/vael-note.txt", "utf8"));
```

### appendFileSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> appendFileSync(path: <a class="vael-type-link" href="#pathinput">PathInput</a>, data: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a>, options?: <a class="vael-type-link" href="#textencoding">TextEncoding</a> | <a class="vael-type-link" href="#writefileoptions">WriteFileOptions</a>): <span class="vael-tok-kw">void</span>;</code></pre>

Synchronously append `data` to `path`, creating the file if it does not exist.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#pathinput">PathInput</a></code></td><td>Destination filesystem path or <code>file://</code> URL.</td></tr><tr><td><code>data</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a></code></td><td>String or byte view to append.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#textencoding">TextEncoding</a> | <a class="vael-type-link" href="#writefileoptions">WriteFileOptions</a></code></td><td>Encoding for string <code>data</code> (default <code>&quot;utf8&quot;</code>) or options object.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on invalid argument types or unknown encoding (<code>ERR_UNKNOWN_ENCODING</code>).</li><li><code>Error</code> — with <code>code</code> <code>&quot;ENOENT&quot;</code>, <code>&quot;EACCES&quot;</code>, <code>&quot;EISDIR&quot;</code>, <code>&quot;EINVAL&quot;</code>, or <code>&quot;EIO&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { appendFileSync } from "node:fs";

appendFileSync("/tmp/vael-note.txt", "\nmore", "utf8");
```

### existsSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> existsSync(path: <a class="vael-type-link" href="#pathinput">PathInput</a>): <span class="vael-tok-kw">boolean</span>;</code></pre>

Synchronously return `true` if `path` exists.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#pathinput">PathInput</a></code></td><td>Filesystem path or <code>file://</code> URL.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code> — <code>true</code> if <code>path</code> exists, otherwise <code>false</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>path</code> has an invalid type.</li><li><code>Error</code> — with <code>code = &quot;EINVAL&quot;</code> if <code>path</code> is invalid (for example, contains a NUL byte).</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { existsSync } from "node:fs";

console.log(existsSync("/tmp"));
```

### statSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> statSync(path: <a class="vael-type-link" href="#pathinput">PathInput</a>): <a class="vael-type-link" href="#stats">Stats</a>;</code></pre>

Synchronously return `Stats` for `path`, following symbolic links.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#pathinput">PathInput</a></code></td><td>Filesystem path or <code>file://</code> URL.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#stats">Stats</a></code> — <code>Stats</code> metadata for the resolved entry.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>path</code> has an invalid type.</li><li><code>Error</code> — with <code>code</code> <code>&quot;ENOENT&quot;</code>, <code>&quot;EACCES&quot;</code>, <code>&quot;EINVAL&quot;</code>, or <code>&quot;EIO&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { statSync } from "node:fs";

const info = statSync("/tmp");
console.log(info.isDirectory(), info.size);
```

### lstatSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> lstatSync(path: <a class="vael-type-link" href="#pathinput">PathInput</a>): <a class="vael-type-link" href="#stats">Stats</a>;</code></pre>

Synchronously return `Stats` for `path`, without following symbolic links.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#pathinput">PathInput</a></code></td><td>Filesystem path or <code>file://</code> URL.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#stats">Stats</a></code> — <code>Stats</code> metadata for the entry itself (including symlinks).</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>path</code> has an invalid type.</li><li><code>Error</code> — with <code>code</code> <code>&quot;ENOENT&quot;</code>, <code>&quot;EACCES&quot;</code>, <code>&quot;EINVAL&quot;</code>, or <code>&quot;EIO&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { lstatSync } from "node:fs";

const info = lstatSync("/tmp");
console.log(info.isSymbolicLink());
```

### readdirSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> readdirSync(path: <a class="vael-type-link" href="#pathinput">PathInput</a>, options?: { withFileTypes?: <span class="vael-tok-kw">false</span>; recursive?: <span class="vael-tok-kw">boolean</span> }): <span class="vael-tok-kw">string</span>[];
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> readdirSync(path: <a class="vael-type-link" href="#pathinput">PathInput</a>, options: { withFileTypes: <span class="vael-tok-kw">true</span>; recursive?: <span class="vael-tok-kw">boolean</span> }): <a class="vael-type-link" href="#dirent">Dirent</a>[];</code></pre>

Synchronously read directory entry names.

Synchronously read directory entries as `Dirent` objects.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#pathinput">PathInput</a></code></td><td>Directory path or <code>file://</code> URL.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">{ withFileTypes?: <span class="vael-tok-kw">false</span>; recursive?: <span class="vael-tok-kw">boolean</span> } | { withFileTypes: <span class="vael-tok-kw">true</span>; recursive?: <span class="vael-tok-kw">boolean</span> }</code></td><td>Optional <code>{ withFileTypes?: false, recursive?: boolean }</code>. <code>recursive: true</code> returns relative paths using the platform separator and never follows directory symlinks. Available on <code>vjs</code> and native <code>vjs-lite</code>. Not available on <code>wasm32</code>.<br><br><code>{ withFileTypes: true, recursive?: boolean }</code>. With <code>recursive: true</code>, <code>Dirent.name</code> is the basename and <code>parentPath</code> / <code>path</code> is the containing directory. Available on <code>vjs</code> and native <code>vjs-lite</code>. Not available on <code>wasm32</code>.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><ul class="vael-api-throws"><li><code class="vael-type-inline"><span class="vael-tok-kw">string</span>[]</code> — Array of entry names, or relative paths when <code>recursive</code> is true.</li><li><code class="vael-type-inline"><a class="vael-type-link" href="#dirent">Dirent</a>[]</code> — Array of <code>Dirent</code> objects inside <code>path</code>.</li></ul></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>path</code> has an invalid type.</li><li><code>Error</code> — with <code>code</code> <code>&quot;ENOENT&quot;</code>, <code>&quot;ENOTDIR&quot;</code>, <code>&quot;EACCES&quot;</code>, <code>&quot;EINVAL&quot;</code>, or <code>&quot;EIO&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { readdirSync } from "node:fs";

const entries = readdirSync("/tmp");
console.log(entries.length);
```

```ts
import { readdirSync } from "node:fs";

const dirents = readdirSync("/tmp", { withFileTypes: true });
console.log(dirents.filter((d) => d.isFile()).length);
```

```ts
import { readdirSync } from "node:fs";

const dirents = readdirSync("/tmp", { recursive: true, withFileTypes: true });
const file = dirents.find((entry) => entry.isFile());
console.log(file && file.name, file && file.parentPath);
```

### mkdirSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> mkdirSync(path: <a class="vael-type-link" href="#pathinput">PathInput</a>, options?: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#mkdiroptions">MkdirOptions</a>): <span class="vael-tok-kw">void</span>;</code></pre>

Synchronously create a directory at `path`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#pathinput">PathInput</a></code></td><td>Directory path or <code>file://</code> URL.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#mkdiroptions">MkdirOptions</a></code></td><td>Set <code>recursive: true</code> to create missing parent directories and succeed if already present.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>path</code> has an invalid type.</li><li><code>Error</code> — with <code>code</code> <code>&quot;EEXIST&quot;</code>, <code>&quot;ENOENT&quot;</code>, <code>&quot;EACCES&quot;</code>, <code>&quot;EINVAL&quot;</code>, or <code>&quot;EIO&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { mkdirSync } from "node:fs";

mkdirSync("/tmp/vael-dir/nested", { recursive: true });
```

### rmSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> rmSync(path: <a class="vael-type-link" href="#pathinput">PathInput</a>, options?: { recursive?: <span class="vael-tok-kw">boolean</span>; force?: <span class="vael-tok-kw">boolean</span> }): <span class="vael-tok-kw">void</span>;</code></pre>

Synchronously remove files and directories at `path`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#pathinput">PathInput</a></code></td><td>Target path or <code>file://</code> URL.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">{ recursive?: <span class="vael-tok-kw">boolean</span>; force?: <span class="vael-tok-kw">boolean</span> }</code></td><td>Set <code>recursive: true</code> to remove directory trees and <code>force: true</code> to ignore missing paths (<code>ENOENT</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>path</code> has an invalid type.</li><li><code>Error</code> — with <code>code</code> <code>&quot;ENOENT&quot;</code> (unless <code>force: true</code>), <code>&quot;EISDIR&quot;</code>, <code>&quot;ENOTEMPTY&quot;</code>, <code>&quot;EACCES&quot;</code>, <code>&quot;EINVAL&quot;</code>, or <code>&quot;EIO&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { rmSync } from "node:fs";

rmSync("/tmp/vael-dir", { recursive: true, force: true });
```

### rmdirSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> rmdirSync(path: <a class="vael-type-link" href="#pathinput">PathInput</a>, options?: { recursive?: <span class="vael-tok-kw">boolean</span>; maxRetries?: <span class="vael-tok-kw">number</span>; retryDelay?: <span class="vael-tok-kw">number</span> }): <span class="vael-tok-kw">void</span>;</code></pre>

Synchronously remove a directory.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#pathinput">PathInput</a></code></td><td>Directory to remove.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">{ recursive?: <span class="vael-tok-kw">boolean</span>; maxRetries?: <span class="vael-tok-kw">number</span>; retryDelay?: <span class="vael-tok-kw">number</span> }</code></td><td><code>recursive</code> removes a tree. <code>maxRetries</code> applies only when <code>recursive</code> is true. Sync <code>retryDelay</code> is not a sleep: retries run immediately and do not busy-spin the isolate.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>Error</code> — with <code>code</code> <code>&quot;ENOENT&quot;</code>, <code>&quot;ENOTDIR&quot;</code>, or <code>&quot;ENOTEMPTY&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { mkdirSync, rmdirSync } from "node:fs";

mkdirSync("/tmp/vael-rmdir");
rmdirSync("/tmp/vael-rmdir");
```

### unlinkSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> unlinkSync(path: <a class="vael-type-link" href="#pathinput">PathInput</a>): <span class="vael-tok-kw">void</span>;</code></pre>

Synchronously remove a file or symbolic link at `path`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#pathinput">PathInput</a></code></td><td>File or symlink path or <code>file://</code> URL.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>path</code> has an invalid type.</li><li><code>Error</code> — with <code>code</code> <code>&quot;ENOENT&quot;</code>, <code>&quot;EISDIR&quot;</code>, <code>&quot;EACCES&quot;</code>, <code>&quot;EINVAL&quot;</code>, or <code>&quot;EIO&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { unlinkSync, writeFileSync } from "node:fs";

writeFileSync("/tmp/vael-tmp.txt", "temp");
unlinkSync("/tmp/vael-tmp.txt");
```

### renameSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> renameSync(oldPath: <a class="vael-type-link" href="#pathinput">PathInput</a>, newPath: <a class="vael-type-link" href="#pathinput">PathInput</a>): <span class="vael-tok-kw">void</span>;</code></pre>

Synchronously rename `oldPath` to `newPath`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>oldPath</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#pathinput">PathInput</a></code></td><td>Existing source path or <code>file://</code> URL.</td></tr><tr><td><code>newPath</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#pathinput">PathInput</a></code></td><td>Destination path or <code>file://</code> URL.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>oldPath</code> or <code>newPath</code> has an invalid type.</li><li><code>Error</code> — with <code>code</code> <code>&quot;ENOENT&quot;</code>, <code>&quot;EACCES&quot;</code>, <code>&quot;EINVAL&quot;</code>, or <code>&quot;EIO&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { renameSync, writeFileSync } from "node:fs";

writeFileSync("/tmp/vael-old.txt", "data");
renameSync("/tmp/vael-old.txt", "/tmp/vael-new.txt");
```

### copyFileSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> copyFileSync(src: <a class="vael-type-link" href="#pathinput">PathInput</a>, dest: <a class="vael-type-link" href="#pathinput">PathInput</a>, mode?: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Synchronously copy `src` to `dest`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>src</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#pathinput">PathInput</a></code></td><td>Source file path or <code>file://</code> URL.</td></tr><tr><td><code>dest</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#pathinput">PathInput</a></code></td><td>Destination file path or <code>file://</code> URL.</td></tr><tr><td><code>mode</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Optional bitmask (pass <code>constants.COPYFILE_EXCL</code> to fail with <code>EEXIST</code> if <code>dest</code> exists).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>src</code> or <code>dest</code> has an invalid type.</li><li><code>Error</code> — with <code>code</code> <code>&quot;ENOENT&quot;</code>, <code>&quot;EEXIST&quot;</code>, <code>&quot;EACCES&quot;</code>, <code>&quot;EINVAL&quot;</code>, or <code>&quot;EIO&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { constants, copyFileSync, writeFileSync } from "node:fs";

writeFileSync("/tmp/vael-s.txt", "copy");
copyFileSync("/tmp/vael-s.txt", "/tmp/vael-d.txt", constants.COPYFILE_EXCL);
```

### realpathSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> realpathSync(path: <a class="vael-type-link" href="#pathinput">PathInput</a>): <span class="vael-tok-kw">string</span>;</code></pre>

Synchronously compute the canonical pathname for `path`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#pathinput">PathInput</a></code></td><td>Path or <code>file://</code> URL to canonicalize.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Resolved canonical path string.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>path</code> has an invalid type.</li><li><code>Error</code> — with <code>code</code> <code>&quot;ENOENT&quot;</code>, <code>&quot;EACCES&quot;</code>, <code>&quot;EINVAL&quot;</code>, or <code>&quot;EIO&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { realpathSync } from "node:fs";

console.log(realpathSync("/tmp"));
```

### mkdtempSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> mkdtempSync(prefix: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span>;</code></pre>

Synchronously create a unique temporary directory starting with `prefix`.

Appends 6 random alphanumeric characters to `prefix` and creates the
directory (mode `0o700` on Unix). The parent directory must already exist.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>prefix</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Path prefix for the new temporary directory.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Path of the created temporary directory.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>prefix</code> is not a string.</li><li><code>Error</code> — with <code>code</code> <code>&quot;EINVAL&quot;</code> (empty/NUL prefix), <code>&quot;ENOENT&quot;</code>, <code>&quot;EACCES&quot;</code>, or <code>&quot;EIO&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { mkdtempSync, rmSync } from "node:fs";

const dir = mkdtempSync("/tmp/vael-");
console.log(dir);
rmSync(dir, { recursive: true, force: true });
```

### openSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> openSync(
  path: <a class="vael-type-link" href="#pathinput">PathInput</a>,
  flags?: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span>,
  mode?: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span>,
): <span class="vael-tok-kw">number</span>;</code></pre>

Synchronously open `path` and return a numeric file descriptor.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#pathinput">PathInput</a></code></td><td>Filesystem path or <code>file://</code> URL.</td></tr><tr><td><code>flags</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span></code></td><td>Open flags string or numeric bitmask (default <code>&quot;r&quot;</code>).</td></tr><tr><td><code>mode</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span></code></td><td>POSIX file permissions when creating a file (default <code>0o666</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code> — Numeric file descriptor.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { closeSync, openSync } from "node:fs";

const fd = openSync("/etc/hosts", "r");
closeSync(fd);
```

### readSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> readSync(
  fd: <span class="vael-tok-kw">number</span>,
  buffer: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a>,
  offset?: <span class="vael-tok-kw">number</span>,
  length?: <span class="vael-tok-kw">number</span>,
  position?: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span>,
): <span class="vael-tok-kw">number</span>;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> readSync(
  fd: <span class="vael-tok-kw">number</span>,
  buffer: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a>,
  options?: <a class="vael-type-link" href="#readsyncoptions">ReadSyncOptions</a>,
): <span class="vael-tok-kw">number</span>;</code></pre>

Synchronously read bytes from file descriptor `fd` into `buffer`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>readSync(fd, buffer, offset?, length?, position?)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>fd</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Open file descriptor returned by <code>openSync</code>.</td></tr><tr><td><code>buffer</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a></code></td><td>Destination <code>ArrayBufferView</code>.</td></tr><tr><td><code>offset</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Byte offset in <code>buffer</code> to start writing (default <code>0</code>).</td></tr><tr><td><code>length</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Number of bytes to read.</td></tr><tr><td><code>position</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span></code></td><td>File position to read from (<code>null</code> uses current offset).</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code> — Number of bytes read (<code>0</code> at EOF).</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>readSync(fd, buffer, options?)</code></div><p>Synchronously read bytes from file descriptor <code>fd</code> into <code>buffer</code> using <code>options</code>.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>fd</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Open file descriptor returned by <code>openSync</code>.</td></tr><tr><td><code>buffer</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a></code></td><td>Destination <code>ArrayBufferView</code>.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#readsyncoptions">ReadSyncOptions</a></code></td><td>Read offset, length, and position options.</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code> — Number of bytes read (<code>0</code> at EOF).</div></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { closeSync, openSync, readSync } from "node:fs";

const fd = openSync("/etc/hosts", "r");
const buf = new Uint8Array(64);
console.log(readSync(fd, buf, 0, buf.length, 0));
closeSync(fd);
```

```ts
import { closeSync, openSync, readSync } from "node:fs";

const fd = openSync("/etc/hosts", "r");
const buf = new Uint8Array(64);
console.log(readSync(fd, buf, { offset: 0, length: 32, position: 0 }));
closeSync(fd);
```

### writeSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> writeSync(
  fd: <span class="vael-tok-kw">number</span>,
  buffer: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a>,
  offset?: <span class="vael-tok-kw">number</span>,
  length?: <span class="vael-tok-kw">number</span>,
  position?: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span>,
): <span class="vael-tok-kw">number</span>;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> writeSync(
  fd: <span class="vael-tok-kw">number</span>,
  data: <span class="vael-tok-kw">string</span>,
  position?: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span>,
  encoding?: <a class="vael-type-link" href="#textencoding">TextEncoding</a>,
): <span class="vael-tok-kw">number</span>;</code></pre>

Synchronously write bytes from `buffer` to file descriptor `fd`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>writeSync(fd, buffer, offset?, length?, position?)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>fd</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Open file descriptor returned by <code>openSync</code>.</td></tr><tr><td><code>buffer</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a></code></td><td>Source <code>ArrayBufferView</code>.</td></tr><tr><td><code>offset</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Byte offset in <code>buffer</code> to start reading (default <code>0</code>).</td></tr><tr><td><code>length</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Number of bytes to write.</td></tr><tr><td><code>position</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span></code></td><td>File position to write at (<code>null</code> uses current offset).</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code> — Number of bytes written.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>writeSync(fd, data, position?, encoding?)</code></div><p>Synchronously write string <code>data</code> to file descriptor <code>fd</code>.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>fd</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Open file descriptor returned by <code>openSync</code>.</td></tr><tr><td><code>data</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>String to write.</td></tr><tr><td><code>position</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span></code></td><td>File position to write at (<code>null</code> uses current offset).</td></tr><tr><td><code>encoding</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#textencoding">TextEncoding</a></code></td><td>Character encoding for <code>data</code> (default <code>&quot;utf8&quot;</code>).</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code> — Number of bytes written.</div></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { closeSync, openSync, writeSync } from "node:fs";

const fd = openSync("/tmp/vael-fd.bin", "w");
console.log(writeSync(fd, new Uint8Array([1, 2, 3]), 0, 3, 0));
closeSync(fd);
```

```ts
import { closeSync, openSync, writeSync } from "node:fs";

const fd = openSync("/tmp/vael-fd.txt", "w");
console.log(writeSync(fd, "hello\n", null, "utf8"));
closeSync(fd);
```

### closeSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> closeSync(fd: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Synchronously close an open file descriptor `fd`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>fd</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Open file descriptor returned by <code>openSync</code>.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { closeSync, openSync } from "node:fs";

const fd = openSync("/etc/hosts", "r");
closeSync(fd);
```

### fstatSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> fstatSync(fd: <span class="vael-tok-kw">number</span>, options?: { <span class="vael-tok-kw">bigint</span>?: <span class="vael-tok-kw">false</span> } | <span class="vael-tok-kw">null</span>): <a class="vael-type-link" href="#stats">Stats</a>;</code></pre>

Synchronously return `Stats` for open file descriptor `fd`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>fd</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Open file descriptor returned by <code>openSync</code>.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">{ <span class="vael-tok-kw">bigint</span>?: <span class="vael-tok-kw">false</span> } | <span class="vael-tok-kw">null</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#stats">Stats</a></code> — <code>Stats</code> metadata for <code>fd</code>.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { closeSync, fstatSync, openSync } from "node:fs";

const fd = openSync("/etc/hosts", "r");
console.log(fstatSync(fd).size);
closeSync(fd);
```

### fsyncSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> fsyncSync(fd: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Synchronously flush all modified file data and metadata for `fd` to storage.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>fd</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Open file descriptor returned by <code>openSync</code>.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { closeSync, fsyncSync, openSync, writeSync } from "node:fs";

const fd = openSync("/tmp/vael-sync.txt", "w");
writeSync(fd, "durable");
fsyncSync(fd);
closeSync(fd);
```

### ftruncateSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> ftruncateSync(fd: <span class="vael-tok-kw">number</span>, len?: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Synchronously truncate (or extend) the file referenced by `fd` to `len` bytes.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>fd</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Open file descriptor returned by <code>openSync</code>.</td></tr><tr><td><code>len</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Target byte length (default <code>0</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { closeSync, ftruncateSync, openSync, writeSync } from "node:fs";

const fd = openSync("/tmp/vael-ftrunc.txt", "w+");
writeSync(fd, "abcdef");
ftruncateSync(fd, 3);
closeSync(fd);
```

### truncateSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> truncateSync(path: <a class="vael-type-link" href="#pathinput">PathInput</a>, len?: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Synchronously truncate (or extend) the file at `path` to `len` bytes.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#pathinput">PathInput</a></code></td><td>Filesystem path or <code>file://</code> URL.</td></tr><tr><td><code>len</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Target byte length (default <code>0</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { truncateSync, writeFileSync } from "node:fs";

writeFileSync("/tmp/vael-trunc.txt", "hello world");
truncateSync("/tmp/vael-trunc.txt", 5);
```

### accessSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> accessSync(path: <a class="vael-type-link" href="#pathinput">PathInput</a>, mode?: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Synchronously test user permissions for `path`, throwing if inaccessible.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#pathinput">PathInput</a></code></td><td>Filesystem path or <code>file://</code> URL.</td></tr><tr><td><code>mode</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Optional accessibility bitmask (<code>F_OK</code>, <code>R_OK</code>, <code>W_OK</code>, <code>X_OK</code>, default <code>F_OK</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { accessSync, constants } from "node:fs";

accessSync("/etc/hosts", constants.R_OK);
```

### symlinkSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> symlinkSync(
  target: <a class="vael-type-link" href="#pathinput">PathInput</a>,
  path: <a class="vael-type-link" href="#pathinput">PathInput</a>,
  <span class="vael-tok-kw">type</span>?: <span class="vael-tok-str">&quot;dir&quot;</span> | <span class="vael-tok-str">&quot;file&quot;</span> | <span class="vael-tok-str">&quot;junction&quot;</span>,
): <span class="vael-tok-kw">void</span>;</code></pre>

Synchronously create a symbolic link at `path` pointing to `target`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>target</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#pathinput">PathInput</a></code></td><td>Link target path.</td></tr><tr><td><code>path</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#pathinput">PathInput</a></code></td><td>Symbolic link path to create.</td></tr><tr><td><code>type</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;dir&quot;</span> | <span class="vael-tok-str">&quot;file&quot;</span> | <span class="vael-tok-str">&quot;junction&quot;</span></code></td><td>Optional Windows symlink hint (<code>&quot;dir&quot;</code>, <code>&quot;file&quot;</code>, or <code>&quot;junction&quot;</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { symlinkSync } from "node:fs";

symlinkSync("/etc/hosts", "/tmp/vael-hosts-link", "file");
```

### readlinkSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> readlinkSync(
  path: <a class="vael-type-link" href="#pathinput">PathInput</a>,
  options?: <a class="vael-type-link" href="#textencoding">TextEncoding</a> | { encoding?: <a class="vael-type-link" href="#textencoding">TextEncoding</a> } | <span class="vael-tok-kw">null</span>,
): <span class="vael-tok-kw">string</span>;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> readlinkSync(
  path: <a class="vael-type-link" href="#pathinput">PathInput</a>,
  options: <span class="vael-tok-str">&quot;buffer&quot;</span> | { encoding: <span class="vael-tok-str">&quot;buffer&quot;</span> },
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>;</code></pre>

Synchronously read the target of the symbolic link at `path` as a string.

Synchronously read the target of the symbolic link at `path` as raw bytes.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#pathinput">PathInput</a></code></td><td>Symbolic link path or <code>file://</code> URL.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#textencoding">TextEncoding</a> | { encoding?: <a class="vael-type-link" href="#textencoding">TextEncoding</a> } | <span class="vael-tok-kw">null</span> | <span class="vael-tok-str">&quot;buffer&quot;</span> | { encoding: <span class="vael-tok-str">&quot;buffer&quot;</span> }</code></td><td>Optional encoding (<code>&quot;utf8&quot;</code> default).<br><br><code>{ encoding: &quot;buffer&quot; }</code>.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><ul class="vael-api-throws"><li><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Symlink target string.</li><li><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code> — Symlink target as <code>Uint8Array</code>.</li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { readlinkSync } from "node:fs";

console.log(readlinkSync("/tmp/vael-hosts-link"));
```

```ts
import { readlinkSync } from "node:fs";

console.log(readlinkSync("/tmp/vael-hosts-link", "buffer").byteLength);
```

### chmodSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> chmodSync(path: <a class="vael-type-link" href="#pathinput">PathInput</a>, mode: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Synchronously change the permissions of `path`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#pathinput">PathInput</a></code></td><td>Filesystem path or <code>file://</code> URL.</td></tr><tr><td><code>mode</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span></code></td><td>Numeric or octal string file mode.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { chmodSync, writeFileSync } from "node:fs";

writeFileSync("/tmp/vael-cli.sh", "#!/bin/sh\n");
chmodSync("/tmp/vael-cli.sh", 0o755);
```

### cpSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> cpSync(src: <a class="vael-type-link" href="#pathinput">PathInput</a>, dest: <a class="vael-type-link" href="#pathinput">PathInput</a>, options?: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#omittype-keys" target="_blank" rel="noopener">Omit</a>&lt;<a class="vael-type-link" href="#cpoptions">CpOptions</a>, <span class="vael-tok-str">&quot;filter&quot;</span>&gt; &amp; {
  filter?: (source: <span class="vael-tok-kw">string</span>, destination: <span class="vael-tok-kw">string</span>) =&gt; <span class="vael-tok-kw">boolean</span>;
}): <span class="vael-tok-kw">void</span>;</code></pre>

Synchronously copy files or directories from `src` to `dest`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>src</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#pathinput">PathInput</a></code></td><td>Source file or directory path.</td></tr><tr><td><code>dest</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#pathinput">PathInput</a></code></td><td>Destination path.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#omittype-keys" target="_blank" rel="noopener">Omit</a>&lt;<a class="vael-type-link" href="#cpoptions">CpOptions</a>, <span class="vael-tok-str">&quot;filter&quot;</span>&gt; &amp; {
    filter?: (source: <span class="vael-tok-kw">string</span>, destination: <span class="vael-tok-kw">string</span>) =&gt; <span class="vael-tok-kw">boolean</span>;
  }</code></td><td>Optional copy behavior (<code>recursive</code>, <code>force</code>, <code>filter</code>, etc.).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { cpSync } from "node:fs";

cpSync("/tmp/vael-src-dir", "/tmp/vael-dst-dir", { recursive: true, force: true });
```

### createReadStream

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> createReadStream(
  path: <a class="vael-type-link" href="#pathinput">PathInput</a>,
  options?: <a class="vael-type-link" href="#textencoding">TextEncoding</a> | <a class="vael-type-link" href="#readstreamoptions">ReadStreamOptions</a>,
): <a class="vael-type-link" href="#readstream">ReadStream</a>;</code></pre>

Open a readable stream for `path`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#pathinput">PathInput</a></code></td><td>Filesystem path or <code>file://</code> URL.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#textencoding">TextEncoding</a> | <a class="vael-type-link" href="#readstreamoptions">ReadStreamOptions</a></code></td><td>Optional encoding or stream options.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#readstream">ReadStream</a></code> — <code>ReadStream</code> instance.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createReadStream } from "node:fs";

const stream = createReadStream("/etc/hosts", { encoding: "utf8" });
stream.on("data", (chunk: string) => console.log(chunk.length));
```

### createWriteStream

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> createWriteStream(
  path: <a class="vael-type-link" href="#pathinput">PathInput</a>,
  options?: <a class="vael-type-link" href="#textencoding">TextEncoding</a> | <a class="vael-type-link" href="#writestreamoptions">WriteStreamOptions</a>,
): <a class="vael-type-link" href="#writestream">WriteStream</a>;</code></pre>

Open a writable stream for `path`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#pathinput">PathInput</a></code></td><td>Filesystem path or <code>file://</code> URL.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#textencoding">TextEncoding</a> | <a class="vael-type-link" href="#writestreamoptions">WriteStreamOptions</a></code></td><td>Optional encoding or stream options.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#writestream">WriteStream</a></code> — <code>WriteStream</code> instance.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createWriteStream } from "node:fs";

const stream = createWriteStream("/tmp/vael-stream.txt");
stream.end("hello stream\n");
```

### watch

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> watch(
  filename: <a class="vael-type-link" href="#pathinput">PathInput</a>,
  options?: <a class="vael-type-link" href="#watchoptions">WatchOptions</a> | <a class="vael-type-link" href="#textencoding">TextEncoding</a>,
  listener?: <a class="vael-type-link" href="#watchlistener">WatchListener</a>,
): <a class="vael-type-link" href="#fswatcher">FSWatcher</a>;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> watch(filename: <a class="vael-type-link" href="#pathinput">PathInput</a>, listener: <a class="vael-type-link" href="#watchlistener">WatchListener</a>): <a class="vael-type-link" href="#fswatcher">FSWatcher</a>;</code></pre>

Watch `filename` (file or directory) for changes.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>watch(filename, options?, listener?)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>filename</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#pathinput">PathInput</a></code></td><td>Filesystem path or <code>file://</code> URL to watch.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#watchoptions">WatchOptions</a> | <a class="vael-type-link" href="#textencoding">TextEncoding</a></code></td><td>Optional watch settings or encoding string.</td></tr><tr><td><code>listener</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#watchlistener">WatchListener</a></code></td><td>Optional listener invoked on <code>&quot;change&quot;</code> events.</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#fswatcher">FSWatcher</a></code> — <code>FSWatcher</code> handle.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>watch(filename, listener)</code></div><p>Watch <code>filename</code> (file or directory) for changes with a trailing <code>listener</code>.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>filename</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#pathinput">PathInput</a></code></td><td>Filesystem path or <code>file://</code> URL to watch.</td></tr><tr><td><code>listener</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#watchlistener">WatchListener</a></code></td><td>Listener invoked on <code>&quot;change&quot;</code> events.</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#fswatcher">FSWatcher</a></code> — <code>FSWatcher</code> handle.</div></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { watch } from "node:fs";

const watcher = watch("/tmp", { recursive: false }, (ev, name) => {
  console.log(ev, name);
});
watcher.close();
```

```ts
import { watch } from "node:fs";

const watcher = watch("/tmp", (eventType, filename) => {
  console.log(eventType, filename);
});
watcher.close();
```

### utimesSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.12</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> utimesSync(path: <a class="vael-type-link" href="#pathinput">PathInput</a>, atime: <a class="vael-type-link" href="#timelike">TimeLike</a>, mtime: <a class="vael-type-link" href="#timelike">TimeLike</a>): <span class="vael-tok-kw">void</span>;</code></pre>

Synchronously change access and modification times of `path`, following symbolic links.

Regular files work on Linux, macOS, and Windows. Directory timestamps may throw
`"EACCES"` on Windows because `File::set_times` needs `FILE_WRITE_ATTRIBUTES`
and std cannot open a directory with `FILE_FLAG_BACKUP_SEMANTICS` without unsafe code.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#pathinput">PathInput</a></code></td><td>File path, <code>Uint8Array</code> / <code>Buffer</code>, or <code>file://</code> URL.</td></tr><tr><td><code>atime</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#timelike">TimeLike</a></code></td><td>Access time as a <code>Date</code>, finite Unix seconds (fractions allowed), or numeric string.</td></tr><tr><td><code>mtime</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#timelike">TimeLike</a></code></td><td>Modification time in the same forms as <code>atime</code>. Negative timestamps are pre-epoch.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code> — Nothing.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — with <code>code</code> <code>&quot;ERR_INVALID_ARG_TYPE&quot;</code> when <code>path</code> or a time has an invalid type.</li><li><code>RangeError</code> — with <code>code</code> <code>&quot;ERR_OUT_OF_RANGE&quot;</code> when a time is <code>NaN</code> or non-finite.</li><li><code>Error</code> — with <code>code</code> <code>&quot;ENOENT&quot;</code>, <code>&quot;EACCES&quot;</code>, <code>&quot;EINVAL&quot;</code>, or <code>&quot;EIO&quot;</code>. Available on <code>vjs</code> and native <code>vjs-lite</code>. Not available on <code>wasm32</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { statSync, utimesSync, writeFileSync } from "node:fs";

writeFileSync("/tmp/vael-stamp.txt", "x");
utimesSync("/tmp/vael-stamp.txt", 1_700_000_000, "1700000000");
console.log(statSync("/tmp/vael-stamp.txt").mtimeMs);
```

### readFile

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.12</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> readFile(path: <a class="vael-type-link" href="#pathinput">PathInput</a>, callback: <a class="vael-type-link" href="#fscallback">FsCallback</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;): <span class="vael-tok-kw">void</span>;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> readFile(path: <a class="vael-type-link" href="#pathinput">PathInput</a>, options: <a class="vael-type-link" href="#textencoding">TextEncoding</a> | { encoding?: <a class="vael-type-link" href="#textencoding">TextEncoding</a> | <span class="vael-tok-kw">null</span> }, callback: <a class="vael-type-link" href="#fscallback">FsCallback</a>&lt;<span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;): <span class="vael-tok-kw">void</span>;</code></pre>

Asynchronously read a file and invoke `callback(err, data)`.

Missing `callback` throws synchronously. I/O errors, including `"ENOENT"`, are passed to `callback`.
`util.promisify(readFile)` works. On `vjs` and native `vjs-lite` the call delegates to `fs.promises`.
A sync-only build schedules the sync counterpart on a microtask. Not available on `wasm32`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>readFile(path, callback)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#pathinput">PathInput</a></code></td><td>File path, <code>Uint8Array</code> / <code>Buffer</code>, or <code>file://</code> URL.</td></tr><tr><td><code>callback</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#fscallback">FsCallback</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;</code></td><td>Node-style callback.</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code> — Nothing. The result is delivered to <code>callback</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>readFile(path, options, callback)</code></div><p>Asynchronously read a file with options and invoke <code>callback(err, data)</code>.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#pathinput">PathInput</a></code></td><td>File path, <code>Uint8Array</code> / <code>Buffer</code>, or <code>file://</code> URL.</td></tr><tr><td><code>options</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#textencoding">TextEncoding</a> | { encoding?: <a class="vael-type-link" href="#textencoding">TextEncoding</a> | <span class="vael-tok-kw">null</span> }</code></td><td>Encoding or options object.</td></tr><tr><td><code>callback</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#fscallback">FsCallback</a>&lt;<span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;</code></td><td>Node-style callback.</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code> — Nothing. The result is delivered to <code>callback</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — with <code>code</code> <code>&quot;ERR_INVALID_ARG_TYPE&quot;</code> when <code>callback</code> is missing or not a function.<br><br>with <code>code</code> <code>&quot;ERR_INVALID_ARG_TYPE&quot;</code> when <code>callback</code> is not a function.</li><li><code>Error</code> — asynchronously via <code>callback</code> with <code>code</code> <code>&quot;ENOENT&quot;</code>, <code>&quot;EACCES&quot;</code>, <code>&quot;EISDIR&quot;</code>, <code>&quot;EINVAL&quot;</code>, or <code>&quot;EIO&quot;</code>. Available on <code>vjs</code> and native <code>vjs-lite</code>. Not available on <code>wasm32</code>.<br><br>asynchronously via <code>callback</code> with <code>code</code> <code>&quot;ENOENT&quot;</code>, <code>&quot;EACCES&quot;</code>, <code>&quot;EINVAL&quot;</code>, or <code>&quot;EIO&quot;</code>. Available on <code>vjs</code> and native <code>vjs-lite</code>. Not available on <code>wasm32</code>.</li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { readFile, writeFileSync } from "node:fs";

writeFileSync("/tmp/vael-cb.txt", "hi");
readFile("/tmp/vael-cb.txt", "utf8", (err, text) => {
  console.log(err, text);
});
```

```ts
import { readFile } from "node:fs";

readFile("/tmp/vael-cb.txt", { encoding: "utf8" }, (err, text) => {
  console.log(err, text);
});
```

### writeFile

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.12</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> writeFile(path: <a class="vael-type-link" href="#pathinput">PathInput</a>, data: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>, callback: <a class="vael-type-link" href="#fscallback">FsCallback</a>): <span class="vael-tok-kw">void</span>;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> writeFile(path: <a class="vael-type-link" href="#pathinput">PathInput</a>, data: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>, options: <a class="vael-type-link" href="#textencoding">TextEncoding</a> | <a class="vael-type-link" href="#writefileoptions">WriteFileOptions</a>, callback: <a class="vael-type-link" href="#fscallback">FsCallback</a>): <span class="vael-tok-kw">void</span>;</code></pre>

Asynchronously write a file and invoke `callback(err)`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>writeFile(path, data, callback)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#pathinput">PathInput</a></code></td><td>Destination path, <code>Uint8Array</code> / <code>Buffer</code>, or <code>file://</code> URL.</td></tr><tr><td><code>data</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></td><td>String or byte view to write.</td></tr><tr><td><code>callback</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#fscallback">FsCallback</a></code></td><td>Node-style callback. Called as <code>callback(null)</code> on success.</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code> — Nothing.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>writeFile(path, data, options, callback)</code></div><p>Asynchronously write a file with options and invoke <code>callback(err)</code>.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#pathinput">PathInput</a></code></td><td>Destination path, <code>Uint8Array</code> / <code>Buffer</code>, or <code>file://</code> URL.</td></tr><tr><td><code>data</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></td><td>String or byte view to write.</td></tr><tr><td><code>options</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#textencoding">TextEncoding</a> | <a class="vael-type-link" href="#writefileoptions">WriteFileOptions</a></code></td><td>Encoding or options object.</td></tr><tr><td><code>callback</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#fscallback">FsCallback</a></code></td><td>Node-style callback.</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code> — Nothing.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — with <code>code</code> <code>&quot;ERR_INVALID_ARG_TYPE&quot;</code> when <code>callback</code> is not a function.</li><li><code>Error</code> — asynchronously via <code>callback</code> with <code>code</code> <code>&quot;ENOENT&quot;</code>, <code>&quot;EACCES&quot;</code>, <code>&quot;EISDIR&quot;</code>, <code>&quot;EINVAL&quot;</code>, or <code>&quot;EIO&quot;</code>. Available on <code>vjs</code> and native <code>vjs-lite</code>. Not available on <code>wasm32</code>.<br><br>asynchronously via <code>callback</code> with <code>code</code> <code>&quot;ENOENT&quot;</code>, <code>&quot;EACCES&quot;</code>, <code>&quot;EINVAL&quot;</code>, or <code>&quot;EIO&quot;</code>. Available on <code>vjs</code> and native <code>vjs-lite</code>. Not available on <code>wasm32</code>.</li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { writeFile } from "node:fs";

writeFile("/tmp/vael-out.txt", "hello", (err) => {
  console.log(err);
});
```

```ts
import { writeFile } from "node:fs";

writeFile("/tmp/vael-out.txt", "hello", "utf8", (err) => {
  console.log(err);
});
```

### appendFile

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.12</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> appendFile(path: <a class="vael-type-link" href="#pathinput">PathInput</a>, data: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>, callback: <a class="vael-type-link" href="#fscallback">FsCallback</a>): <span class="vael-tok-kw">void</span>;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> appendFile(path: <a class="vael-type-link" href="#pathinput">PathInput</a>, data: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>, options: <a class="vael-type-link" href="#textencoding">TextEncoding</a> | <a class="vael-type-link" href="#writefileoptions">WriteFileOptions</a>, callback: <a class="vael-type-link" href="#fscallback">FsCallback</a>): <span class="vael-tok-kw">void</span>;</code></pre>

Asynchronously append to a file and invoke `callback(err)`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>appendFile(path, data, callback)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#pathinput">PathInput</a></code></td><td>Destination path, <code>Uint8Array</code> / <code>Buffer</code>, or <code>file://</code> URL.</td></tr><tr><td><code>data</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></td><td>String or byte view to append.</td></tr><tr><td><code>callback</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#fscallback">FsCallback</a></code></td><td>Node-style callback. Called as <code>callback(null)</code> on success.</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code> — Nothing.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>appendFile(path, data, options, callback)</code></div><p>Asynchronously append to a file with options and invoke <code>callback(err)</code>.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#pathinput">PathInput</a></code></td><td>Destination path, <code>Uint8Array</code> / <code>Buffer</code>, or <code>file://</code> URL.</td></tr><tr><td><code>data</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></td><td>String or byte view to append.</td></tr><tr><td><code>options</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#textencoding">TextEncoding</a> | <a class="vael-type-link" href="#writefileoptions">WriteFileOptions</a></code></td><td>Encoding or options object.</td></tr><tr><td><code>callback</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#fscallback">FsCallback</a></code></td><td>Node-style callback.</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code> — Nothing.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — with <code>code</code> <code>&quot;ERR_INVALID_ARG_TYPE&quot;</code> when <code>callback</code> is not a function.</li><li><code>Error</code> — asynchronously via <code>callback</code> with <code>code</code> <code>&quot;ENOENT&quot;</code>, <code>&quot;EACCES&quot;</code>, <code>&quot;EISDIR&quot;</code>, <code>&quot;EINVAL&quot;</code>, or <code>&quot;EIO&quot;</code>. Available on <code>vjs</code> and native <code>vjs-lite</code>. Not available on <code>wasm32</code>.<br><br>asynchronously via <code>callback</code> with <code>code</code> <code>&quot;ENOENT&quot;</code>, <code>&quot;EACCES&quot;</code>, <code>&quot;EINVAL&quot;</code>, or <code>&quot;EIO&quot;</code>. Available on <code>vjs</code> and native <code>vjs-lite</code>. Not available on <code>wasm32</code>.</li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { appendFile } from "node:fs";

appendFile("/tmp/vael-log.txt", "line\n", (err) => {
  console.log(err);
});
```

```ts
import { appendFile } from "node:fs";

appendFile("/tmp/vael-log.txt", "line\n", "utf8", (err) => {
  console.log(err);
});
```

### stat

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.12</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> stat(path: <a class="vael-type-link" href="#pathinput">PathInput</a>, callback: <a class="vael-type-link" href="#fscallback">FsCallback</a>&lt;<a class="vael-type-link" href="#stats">Stats</a>&gt;): <span class="vael-tok-kw">void</span>;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> stat(path: <a class="vael-type-link" href="#pathinput">PathInput</a>, options: object, callback: <a class="vael-type-link" href="#fscallback">FsCallback</a>&lt;<a class="vael-type-link" href="#stats">Stats</a>&gt;): <span class="vael-tok-kw">void</span>;</code></pre>

Asynchronously stat `path` and invoke `callback(err, stats)`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>stat(path, callback)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#pathinput">PathInput</a></code></td><td>Path, <code>Uint8Array</code> / <code>Buffer</code>, or <code>file://</code> URL.</td></tr><tr><td><code>callback</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#fscallback">FsCallback</a>&lt;<a class="vael-type-link" href="#stats">Stats</a>&gt;</code></td><td>Node-style callback.</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code> — Nothing. <code>Stats</code> is delivered to <code>callback</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>stat(path, options, callback)</code></div><p>Asynchronously stat <code>path</code> with unused options and invoke <code>callback(err, stats)</code>.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#pathinput">PathInput</a></code></td><td>Path, <code>Uint8Array</code> / <code>Buffer</code>, or <code>file://</code> URL.</td></tr><tr><td><code>options</code></td><td><code class="vael-type-inline">object</code></td><td>Reserved options object. <code>bigint</code> is not supported.</td></tr><tr><td><code>callback</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#fscallback">FsCallback</a>&lt;<a class="vael-type-link" href="#stats">Stats</a>&gt;</code></td><td>Node-style callback.</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code> — Nothing.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — with <code>code</code> <code>&quot;ERR_INVALID_ARG_TYPE&quot;</code> when <code>callback</code> is not a function.</li><li><code>Error</code> — asynchronously via <code>callback</code> with <code>code</code> <code>&quot;ENOENT&quot;</code>, <code>&quot;EACCES&quot;</code>, <code>&quot;EINVAL&quot;</code>, or <code>&quot;EIO&quot;</code>. Available on <code>vjs</code> and native <code>vjs-lite</code>. Not available on <code>wasm32</code>.</li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { stat } from "node:fs";

stat("/tmp", (err, info) => {
  console.log(err, info && info.isDirectory());
});
```

```ts
import { stat } from "node:fs";

stat("/tmp", {}, (err, info) => {
  console.log(err, info && info.size);
});
```

### lstat

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.12</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> lstat(path: <a class="vael-type-link" href="#pathinput">PathInput</a>, callback: <a class="vael-type-link" href="#fscallback">FsCallback</a>&lt;<a class="vael-type-link" href="#stats">Stats</a>&gt;): <span class="vael-tok-kw">void</span>;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> lstat(path: <a class="vael-type-link" href="#pathinput">PathInput</a>, options: object, callback: <a class="vael-type-link" href="#fscallback">FsCallback</a>&lt;<a class="vael-type-link" href="#stats">Stats</a>&gt;): <span class="vael-tok-kw">void</span>;</code></pre>

Asynchronously lstat `path` and invoke `callback(err, stats)`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>lstat(path, callback)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#pathinput">PathInput</a></code></td><td>Path, <code>Uint8Array</code> / <code>Buffer</code>, or <code>file://</code> URL.</td></tr><tr><td><code>callback</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#fscallback">FsCallback</a>&lt;<a class="vael-type-link" href="#stats">Stats</a>&gt;</code></td><td>Node-style callback.</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code> — Nothing. <code>Stats</code> is delivered to <code>callback</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>lstat(path, options, callback)</code></div><p>Asynchronously lstat <code>path</code> with unused options and invoke <code>callback(err, stats)</code>.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#pathinput">PathInput</a></code></td><td>Path, <code>Uint8Array</code> / <code>Buffer</code>, or <code>file://</code> URL.</td></tr><tr><td><code>options</code></td><td><code class="vael-type-inline">object</code></td><td>Reserved options object.</td></tr><tr><td><code>callback</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#fscallback">FsCallback</a>&lt;<a class="vael-type-link" href="#stats">Stats</a>&gt;</code></td><td>Node-style callback.</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code> — Nothing.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — with <code>code</code> <code>&quot;ERR_INVALID_ARG_TYPE&quot;</code> when <code>callback</code> is not a function.</li><li><code>Error</code> — asynchronously via <code>callback</code> with <code>code</code> <code>&quot;ENOENT&quot;</code>, <code>&quot;EACCES&quot;</code>, <code>&quot;EINVAL&quot;</code>, or <code>&quot;EIO&quot;</code>. Available on <code>vjs</code> and native <code>vjs-lite</code>. Not available on <code>wasm32</code>.</li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { lstat } from "node:fs";

lstat("/tmp", (err, info) => {
  console.log(err, info && info.isSymbolicLink());
});
```

```ts
import { lstat } from "node:fs";

lstat("/tmp", {}, (err, info) => {
  console.log(err, info && info.isDirectory());
});
```

### mkdir

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.12</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> mkdir(path: <a class="vael-type-link" href="#pathinput">PathInput</a>, callback: (err: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">void</span>;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> mkdir(path: <a class="vael-type-link" href="#pathinput">PathInput</a>, options: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#mkdiroptions">MkdirOptions</a>, callback: (err: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Asynchronously create a directory and invoke `callback(err)`.

Success calls `callback(null)` with `arguments.length === 1`. No created path is passed.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>mkdir(path, callback)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#pathinput">PathInput</a></code></td><td>Directory path, <code>Uint8Array</code> / <code>Buffer</code>, or <code>file://</code> URL.</td></tr><tr><td><code>callback</code></td><td><code class="vael-type-inline">(err: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>) =&gt; <span class="vael-tok-kw">void</span></code></td><td>Node-style callback. Invoked as <code>(err: Error | null) =&gt; void</code>.</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code> — Nothing.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>mkdir(path, options, callback)</code></div><p>Asynchronously create a directory with options and invoke <code>callback(err)</code>.<br><br>Success calls <code>callback(null)</code> with <code>arguments.length === 1</code>, including when <code>recursive</code> is true. Unlike Node, a created path is not passed, because <code>mkdirSync</code> returns <code>undefined</code>.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#pathinput">PathInput</a></code></td><td>Directory path, <code>Uint8Array</code> / <code>Buffer</code>, or <code>file://</code> URL.</td></tr><tr><td><code>options</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#mkdiroptions">MkdirOptions</a></code></td><td>Set <code>recursive: true</code> to create parents.</td></tr><tr><td><code>callback</code></td><td><code class="vael-type-inline">(err: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>) =&gt; <span class="vael-tok-kw">void</span></code></td><td>Node-style callback. Invoked as <code>(err: Error | null) =&gt; void</code>.</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code> — Nothing.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — with <code>code</code> <code>&quot;ERR_INVALID_ARG_TYPE&quot;</code> when <code>callback</code> is not a function, or when <code>path</code> has an invalid type. Path type errors throw synchronously.<br><br>with <code>code</code> <code>&quot;ERR_INVALID_ARG_VALUE&quot;</code> when a buffer path is not valid UTF-8 or contains a NUL byte. Throws synchronously.</li><li><code>Error</code> — asynchronously via <code>callback</code> with <code>code</code> <code>&quot;EEXIST&quot;</code>, <code>&quot;ENOENT&quot;</code>, <code>&quot;EACCES&quot;</code>, <code>&quot;EINVAL&quot;</code>, or <code>&quot;EIO&quot;</code>. Available on <code>vjs</code> and native <code>vjs-lite</code>. Not available on <code>wasm32</code>.</li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { mkdir } from "node:fs";

mkdir("/tmp/vael-cb-dir", (err) => {
  console.log(err);
});
```

```ts
import { mkdir } from "node:fs";

mkdir("/tmp/vael-cb-dir/nested", { recursive: true }, (err) => {
  console.log(err);
});
```

### open

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> open(path: <a class="vael-type-link" href="#pathinput">PathInput</a>, flags: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">undefined</span>, mode: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">undefined</span>, callback: (err: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, fd: <span class="vael-tok-kw">number</span>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">void</span>;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> open(path: <a class="vael-type-link" href="#pathinput">PathInput</a>, flags: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">undefined</span>, callback: (err: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, fd: <span class="vael-tok-kw">number</span>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">void</span>;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> open(path: <a class="vael-type-link" href="#pathinput">PathInput</a>, callback: (err: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, fd: <span class="vael-tok-kw">number</span>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Open `path` and pass its numeric descriptor to the callback. The caller
must close the descriptor. Mode affects only Unix file creation.
Invalid argument types and invalid modes throw synchronously without
invoking the callback; filesystem I/O errors are delivered to the callback.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>open(path, flags, mode, callback)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#pathinput">PathInput</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>flags</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">undefined</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>mode</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">undefined</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>callback</code></td><td><code class="vael-type-inline">(err: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, fd: <span class="vael-tok-kw">number</span>) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>open(path, flags, callback)</code></div><p>Open with the default creation mode and report the descriptor by callback. Invalid argument types throw synchronously without invoking the callback; I/O errors are delivered to the callback. The caller must close a returned descriptor.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#pathinput">PathInput</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>flags</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">undefined</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>callback</code></td><td><code class="vael-type-inline">(err: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, fd: <span class="vael-tok-kw">number</span>) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 3 — <code>open(path, callback)</code></div><p>Open for reading and report the descriptor by callback. Invalid argument types throw synchronously without invoking the callback; I/O errors are delivered to the callback. The caller must close a returned descriptor.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#pathinput">PathInput</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>callback</code></td><td><code class="vael-type-inline">(err: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, fd: <span class="vael-tok-kw">number</span>) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — for an invalid callback, path type, flags type, or mode type or octal string.<br><br>for an invalid callback, path type, or flags type.<br><br>for an invalid callback or path type.</li><li><code>RangeError</code> — if <code>mode</code> is not an unsigned 32-bit integer.</li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { closeSync, open } from "node:fs";
open("note.txt", "wx", 0o600, (error, fd) => {
  if (error) throw error;
  closeSync(fd);
});
```

```ts
import { closeSync, open } from "node:fs";
open("note.txt", "r", (error, fd) => {
  if (!error) closeSync(fd);
});
```

```ts
import { closeSync, open } from "node:fs";
open("note.txt", (error, fd) => {
  if (!error) closeSync(fd);
});
```

### read

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> read&lt;T <span class="vael-tok-kw">extends</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a>&gt;(fd: <span class="vael-tok-kw">number</span>, buffer: T, offset: <span class="vael-tok-kw">number</span>, length: <span class="vael-tok-kw">number</span>, position: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">bigint</span> | <span class="vael-tok-kw">null</span> | <span class="vael-tok-kw">undefined</span>, callback: <a class="vael-type-link" href="#transfercallback">TransferCallback</a>&lt;T&gt;): <span class="vael-tok-kw">void</span>;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> read&lt;T <span class="vael-tok-kw">extends</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a>&gt;(fd: <span class="vael-tok-kw">number</span>, buffer: T, callback: <a class="vael-type-link" href="#transfercallback">TransferCallback</a>&lt;T&gt;): <span class="vael-tok-kw">void</span>;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> read&lt;T <span class="vael-tok-kw">extends</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a>&gt;(fd: <span class="vael-tok-kw">number</span>, buffer: T, options: <a class="vael-type-link" href="#readoptions">ReadOptions</a> | <span class="vael-tok-kw">null</span> | <span class="vael-tok-kw">undefined</span>, callback: <a class="vael-type-link" href="#transfercallback">TransferCallback</a>&lt;T&gt;): <span class="vael-tok-kw">void</span>;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> read&lt;T <span class="vael-tok-kw">extends</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a>&gt;(fd: <span class="vael-tok-kw">number</span>, options: <a class="vael-type-link" href="#readoptions">ReadOptions</a> &amp; { buffer: T }, callback: <a class="vael-type-link" href="#transfercallback">TransferCallback</a>&lt;T&gt;): <span class="vael-tok-kw">void</span>;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> read(fd: <span class="vael-tok-kw">number</span>, options: (<a class="vael-type-link" href="#readoptions">ReadOptions</a> &amp; { buffer?: <span class="vael-tok-kw">undefined</span> }) | <span class="vael-tok-kw">null</span> | <span class="vael-tok-kw">undefined</span>, callback: <a class="vael-type-link" href="#transfercallback">TransferCallback</a>&lt;<a class="vael-type-link" href="/modules/node-buffer/#buffer">Buffer</a>&gt;): <span class="vael-tok-kw">void</span>;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> read(fd: <span class="vael-tok-kw">number</span>, callback: <a class="vael-type-link" href="#transfercallback">TransferCallback</a>&lt;<a class="vael-type-link" href="/modules/node-buffer/#buffer">Buffer</a>&gt;): <span class="vael-tok-kw">void</span>;</code></pre>

Read at most `length` bytes into `buffer`, starting at the given byte `offset`.
An explicit non-negative file position leaves the descriptor cursor unchanged.
The callback receives the original view and the byte count (zero at EOF).
Invalid arguments throw synchronously; I/O errors are reported asynchronously.
`util.promisify(read)` resolves to `{ bytesRead, buffer }`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>read(fd, buffer, offset, length, position, callback)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>fd</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>buffer</code></td><td><code class="vael-type-inline">T</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>offset</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>length</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>position</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">bigint</span> | <span class="vael-tok-kw">null</span> | <span class="vael-tok-kw">undefined</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>callback</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#transfercallback">TransferCallback</a>&lt;T&gt;</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>read(fd, buffer, callback)</code></div><p>Read into the supplied view from the current file cursor.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>fd</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>buffer</code></td><td><code class="vael-type-inline">T</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>callback</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#transfercallback">TransferCallback</a>&lt;T&gt;</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 3 — <code>read(fd, buffer, options, callback)</code></div><p>Read into the supplied view with optional byte range and file position.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>fd</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>buffer</code></td><td><code class="vael-type-inline">T</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#readoptions">ReadOptions</a> | <span class="vael-tok-kw">null</span> | <span class="vael-tok-kw">undefined</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>callback</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#transfercallback">TransferCallback</a>&lt;T&gt;</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 4 — <code>read(fd, options, callback)</code></div><p>Read into the view specified by the options. Inherited options are ignored.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>fd</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#readoptions">ReadOptions</a> &amp; { buffer: T }</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>callback</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#transfercallback">TransferCallback</a>&lt;T&gt;</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 5 — <code>read(fd, options, callback)</code></div><p>Read into a newly allocated 16 KiB <code>Buffer</code>.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>fd</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code></td><td><code class="vael-type-inline">(<a class="vael-type-link" href="#readoptions">ReadOptions</a> &amp; { buffer?: <span class="vael-tok-kw">undefined</span> }) | <span class="vael-tok-kw">null</span> | <span class="vael-tok-kw">undefined</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>callback</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#transfercallback">TransferCallback</a>&lt;<a class="vael-type-link" href="/modules/node-buffer/#buffer">Buffer</a>&gt;</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 6 — <code>read(fd, callback)</code></div><p>Read from the current cursor into a newly allocated 16 KiB <code>Buffer</code>.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>fd</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>callback</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#transfercallback">TransferCallback</a>&lt;<a class="vael-type-link" href="/modules/node-buffer/#buffer">Buffer</a>&gt;</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { close, openSync, read } from "node:fs";
const fd = openSync("note.txt", "r");
read(fd, new Uint8Array(16), 0, 16, null, (error, count) => {
  close(fd);
  if (error) throw error;
  console.log(count);
});
```

```ts
import { close, openSync, read } from "node:fs";
const fd = openSync("note.txt", "r");
read(fd, new Uint8Array(8), () => close(fd));
```

```ts
import { close, openSync, read } from "node:fs";
const fd = openSync("note.txt", "r");
read(fd, new Uint8Array(8), { position: 4n }, () => close(fd));
```

```ts
import { close, openSync, read } from "node:fs";
const fd = openSync("note.txt", "r");
read(fd, { buffer: new Uint8Array(8), length: 2 }, () => close(fd));
```

```ts
import { close, openSync, read } from "node:fs";
const fd = openSync("note.txt", "r");
read(fd, { length: 2, position: 0 }, () => close(fd));
```

```ts
import { close, openSync, read } from "node:fs";
const fd = openSync("note.txt", "r");
read(fd, () => close(fd));
```

### write

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> write&lt;T <span class="vael-tok-kw">extends</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a>&gt;(fd: <span class="vael-tok-kw">number</span>, buffer: T, offset: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">undefined</span>, length: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">undefined</span>, position: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span> | <span class="vael-tok-kw">undefined</span>, callback: <a class="vael-type-link" href="#transfercallback">TransferCallback</a>&lt;T&gt;): <span class="vael-tok-kw">void</span>;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> write&lt;T <span class="vael-tok-kw">extends</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a>&gt;(fd: <span class="vael-tok-kw">number</span>, buffer: T, offset: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">undefined</span>, length: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">undefined</span>, callback: <a class="vael-type-link" href="#transfercallback">TransferCallback</a>&lt;T&gt;): <span class="vael-tok-kw">void</span>;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> write&lt;T <span class="vael-tok-kw">extends</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a>&gt;(fd: <span class="vael-tok-kw">number</span>, buffer: T, offset: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">undefined</span>, callback: <a class="vael-type-link" href="#transfercallback">TransferCallback</a>&lt;T&gt;): <span class="vael-tok-kw">void</span>;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> write&lt;T <span class="vael-tok-kw">extends</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a>&gt;(fd: <span class="vael-tok-kw">number</span>, buffer: T, options: <a class="vael-type-link" href="#writeoptions">WriteOptions</a> | <span class="vael-tok-kw">null</span>, callback: <a class="vael-type-link" href="#transfercallback">TransferCallback</a>&lt;T&gt;): <span class="vael-tok-kw">void</span>;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> write&lt;T <span class="vael-tok-kw">extends</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a>&gt;(fd: <span class="vael-tok-kw">number</span>, buffer: T, callback: <a class="vael-type-link" href="#transfercallback">TransferCallback</a>&lt;T&gt;): <span class="vael-tok-kw">void</span>;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> write(fd: <span class="vael-tok-kw">number</span>, text: <span class="vael-tok-kw">string</span>, position: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span> | <span class="vael-tok-kw">undefined</span>, encoding: <a class="vael-type-link" href="#textencoding">TextEncoding</a> | <span class="vael-tok-kw">null</span> | <span class="vael-tok-kw">undefined</span>, callback: <a class="vael-type-link" href="#transfercallback">TransferCallback</a>&lt;<span class="vael-tok-kw">string</span>&gt;): <span class="vael-tok-kw">void</span>;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> write(fd: <span class="vael-tok-kw">number</span>, text: <span class="vael-tok-kw">string</span>, position: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span> | <span class="vael-tok-kw">undefined</span>, callback: <a class="vael-type-link" href="#transfercallback">TransferCallback</a>&lt;<span class="vael-tok-kw">string</span>&gt;): <span class="vael-tok-kw">void</span>;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> write(fd: <span class="vael-tok-kw">number</span>, text: <span class="vael-tok-kw">string</span>, callback: <a class="vael-type-link" href="#transfercallback">TransferCallback</a>&lt;<span class="vael-tok-kw">string</span>&gt;): <span class="vael-tok-kw">void</span>;</code></pre>

Write bytes from a view. The callback receives the count and the original view.
A non-negative file position leaves the descriptor cursor unchanged except
in append mode. `util.promisify(write)` resolves to `{ bytesWritten, buffer }`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>write(fd, buffer, offset, length, position, callback)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>fd</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>buffer</code></td><td><code class="vael-type-inline">T</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>offset</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">undefined</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>length</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">undefined</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>position</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span> | <span class="vael-tok-kw">undefined</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>callback</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#transfercallback">TransferCallback</a>&lt;T&gt;</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>write(fd, buffer, offset, length, callback)</code></div><p>Write from a byte range in a view at the current file cursor.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>fd</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>buffer</code></td><td><code class="vael-type-inline">T</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>offset</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">undefined</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>length</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">undefined</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>callback</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#transfercallback">TransferCallback</a>&lt;T&gt;</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 3 — <code>write(fd, buffer, offset, callback)</code></div><p>Write from a byte offset in a view to the current file cursor.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>fd</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>buffer</code></td><td><code class="vael-type-inline">T</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>offset</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">undefined</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>callback</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#transfercallback">TransferCallback</a>&lt;T&gt;</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 4 — <code>write(fd, buffer, options, callback)</code></div><p>Write from a view with optional byte range and file position.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>fd</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>buffer</code></td><td><code class="vael-type-inline">T</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#writeoptions">WriteOptions</a> | <span class="vael-tok-kw">null</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>callback</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#transfercallback">TransferCallback</a>&lt;T&gt;</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 5 — <code>write(fd, buffer, callback)</code></div><p>Write the entire view at the current file cursor.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>fd</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>buffer</code></td><td><code class="vael-type-inline">T</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>callback</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#transfercallback">TransferCallback</a>&lt;T&gt;</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 6 — <code>write(fd, text, position, encoding, callback)</code></div><p>Encode and write a string. The callback receives the count and the original string.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>fd</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>text</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>position</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span> | <span class="vael-tok-kw">undefined</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>encoding</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#textencoding">TextEncoding</a> | <span class="vael-tok-kw">null</span> | <span class="vael-tok-kw">undefined</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>callback</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#transfercallback">TransferCallback</a>&lt;<span class="vael-tok-kw">string</span>&gt;</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 7 — <code>write(fd, text, position, callback)</code></div><p>Write a UTF-8 string at the specified file position.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>fd</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>text</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>position</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span> | <span class="vael-tok-kw">undefined</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>callback</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#transfercallback">TransferCallback</a>&lt;<span class="vael-tok-kw">string</span>&gt;</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 8 — <code>write(fd, text, callback)</code></div><p>Write a UTF-8 string at the current file cursor.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>fd</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>text</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>callback</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#transfercallback">TransferCallback</a>&lt;<span class="vael-tok-kw">string</span>&gt;</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { close, openSync, write } from "node:fs";
const fd = openSync("note.txt", "r+");
write(fd, Uint8Array.of(65, 66), 0, 1, 0, () => close(fd));
```

```ts
import { close, openSync, write } from "node:fs";
const fd = openSync("note.txt", "r+");
write(fd, Uint8Array.of(65, 66), 1, 1, () => close(fd));
```

```ts
import { close, openSync, write } from "node:fs";
const fd = openSync("note.txt", "r+");
write(fd, Uint8Array.of(65, 66), 1, () => close(fd));
```

```ts
import { close, openSync, write } from "node:fs";
const fd = openSync("note.txt", "r+");
write(fd, Uint8Array.of(65), { position: 0 }, () => close(fd));
```

```ts
import { close, openSync, write } from "node:fs";
const fd = openSync("note.txt", "r+");
write(fd, Uint8Array.of(65), () => close(fd));
```

```ts
import { close, openSync, write } from "node:fs";
const fd = openSync("note.txt", "r+");
write(fd, "41", 0, "hex", () => close(fd));
```

```ts
import { close, openSync, write } from "node:fs";
const fd = openSync("note.txt", "r+");
write(fd, "A", 0, () => close(fd));
```

```ts
import { close, openSync, write } from "node:fs";
const fd = openSync("note.txt", "r+");
write(fd, "A", () => close(fd));
```

### close

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> close(fd: <span class="vael-tok-kw">number</span>, callback?: <a class="vael-type-link" href="#fscallback">FsCallback</a>): <span class="vael-tok-kw">void</span>;</code></pre>

Close an open descriptor. Do not reuse the descriptor after requesting close.
Without a callback, an I/O error is thrown asynchronously.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>fd</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>callback</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#fscallback">FsCallback</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { close, openSync } from "node:fs";
close(openSync("note.txt", "r"), (error) => { if (error) throw error; });
```

### fstat

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> fstat(fd: <span class="vael-tok-kw">number</span>, callback: <a class="vael-type-link" href="#fscallback">FsCallback</a>&lt;<a class="vael-type-link" href="#stats">Stats</a>&gt;): <span class="vael-tok-kw">void</span>;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> fstat(fd: <span class="vael-tok-kw">number</span>, options: { <span class="vael-tok-kw">bigint</span>?: <span class="vael-tok-kw">false</span> } | <span class="vael-tok-kw">null</span> | <span class="vael-tok-kw">undefined</span>, callback: <a class="vael-type-link" href="#fscallback">FsCallback</a>&lt;<a class="vael-type-link" href="#stats">Stats</a>&gt;): <span class="vael-tok-kw">void</span>;</code></pre>

Report metadata for an open descriptor.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>fstat(fd, callback)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>fd</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>callback</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#fscallback">FsCallback</a>&lt;<a class="vael-type-link" href="#stats">Stats</a>&gt;</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>fstat(fd, options, callback)</code></div><p>Report numeric metadata for an open descriptor. <code>bigint: true</code> is unsupported.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>fd</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code></td><td><code class="vael-type-inline">{ <span class="vael-tok-kw">bigint</span>?: <span class="vael-tok-kw">false</span> } | <span class="vael-tok-kw">null</span> | <span class="vael-tok-kw">undefined</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>callback</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#fscallback">FsCallback</a>&lt;<a class="vael-type-link" href="#stats">Stats</a>&gt;</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { close, fstat, openSync } from "node:fs";
const fd = openSync("note.txt", "r");
fstat(fd, (error, info) => { close(fd); if (!error) console.log(info?.size); });
```

```ts
import { close, fstat, openSync } from "node:fs";
const fd = openSync("note.txt", "r");
fstat(fd, {}, (error, info) => { close(fd); if (!error) console.log(info?.size); });
```

### fsync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> fsync(fd: <span class="vael-tok-kw">number</span>, callback: <a class="vael-type-link" href="#fscallback">FsCallback</a>): <span class="vael-tok-kw">void</span>;</code></pre>

Flush a descriptor's pending writes to storage.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>fd</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>callback</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#fscallback">FsCallback</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { close, fsync, openSync } from "node:fs";
const fd = openSync("note.txt", "r+");
fsync(fd, (error) => { close(fd); if (error) throw error; });
```

### ftruncate

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> ftruncate(fd: <span class="vael-tok-kw">number</span>, callback: <a class="vael-type-link" href="#fscallback">FsCallback</a>): <span class="vael-tok-kw">void</span>;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> ftruncate(fd: <span class="vael-tok-kw">number</span>, length: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">undefined</span>, callback: <a class="vael-type-link" href="#fscallback">FsCallback</a>): <span class="vael-tok-kw">void</span>;</code></pre>

Resize an open writable file, defaulting to zero bytes.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>ftruncate(fd, callback)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>fd</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>callback</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#fscallback">FsCallback</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>ftruncate(fd, length, callback)</code></div><p>Resize an open writable file. Negative lengths are treated as zero.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>fd</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>length</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">undefined</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>callback</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#fscallback">FsCallback</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { close, ftruncate, openSync } from "node:fs";
const fd = openSync("note.txt", "r+");
ftruncate(fd, (error) => { close(fd); if (error) throw error; });
```

```ts
import { close, ftruncate, openSync } from "node:fs";
const fd = openSync("note.txt", "r+");
ftruncate(fd, 12, (error) => { close(fd); if (error) throw error; });
```

### truncate

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> truncate(path: <a class="vael-type-link" href="#pathinput">PathInput</a>, callback: <a class="vael-type-link" href="#fscallback">FsCallback</a>): <span class="vael-tok-kw">void</span>;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> truncate(path: <a class="vael-type-link" href="#pathinput">PathInput</a>, length: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">undefined</span>, callback: <a class="vael-type-link" href="#fscallback">FsCallback</a>): <span class="vael-tok-kw">void</span>;</code></pre>

Truncate a file to zero bytes.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>truncate(path, callback)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#pathinput">PathInput</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>callback</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#fscallback">FsCallback</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>truncate(path, length, callback)</code></div><p>Resize a file. Negative lengths are treated as zero.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#pathinput">PathInput</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>length</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">undefined</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>callback</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#fscallback">FsCallback</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { truncate } from "node:fs";
truncate("note.txt", (error) => { if (error) throw error; });
```

```ts
import { truncate } from "node:fs";
truncate("note.txt", 12, (error) => { if (error) throw error; });
```

### symlink

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> symlink(target: <a class="vael-type-link" href="#pathinput">PathInput</a>, path: <a class="vael-type-link" href="#pathinput">PathInput</a>, callback: <a class="vael-type-link" href="#fscallback">FsCallback</a>): <span class="vael-tok-kw">void</span>;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> symlink(target: <a class="vael-type-link" href="#pathinput">PathInput</a>, path: <a class="vael-type-link" href="#pathinput">PathInput</a>, <span class="vael-tok-kw">type</span>: <span class="vael-tok-str">&quot;dir&quot;</span> | <span class="vael-tok-str">&quot;file&quot;</span> | <span class="vael-tok-str">&quot;junction&quot;</span> | <span class="vael-tok-kw">null</span> | <span class="vael-tok-kw">undefined</span>, callback: <a class="vael-type-link" href="#fscallback">FsCallback</a>): <span class="vael-tok-kw">void</span>;</code></pre>

Create a symbolic link at `path`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>symlink(target, path, callback)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>target</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#pathinput">PathInput</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>path</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#pathinput">PathInput</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>callback</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#fscallback">FsCallback</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>symlink(target, path, type, callback)</code></div><p>Create a symbolic link with a platform-specific link type.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>target</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#pathinput">PathInput</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>path</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#pathinput">PathInput</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>type</code></td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;dir&quot;</span> | <span class="vael-tok-str">&quot;file&quot;</span> | <span class="vael-tok-str">&quot;junction&quot;</span> | <span class="vael-tok-kw">null</span> | <span class="vael-tok-kw">undefined</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>callback</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#fscallback">FsCallback</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { symlink } from "node:fs";
symlink("note.txt", "note-link", (error) => { if (error) throw error; });
```

```ts
import { symlink } from "node:fs";
symlink("note.txt", "note-link", "file", (error) => { if (error) throw error; });
```

### readlink

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> readlink(path: <a class="vael-type-link" href="#pathinput">PathInput</a>, callback: <a class="vael-type-link" href="#fscallback">FsCallback</a>&lt;<span class="vael-tok-kw">string</span>&gt;): <span class="vael-tok-kw">void</span>;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> readlink(path: <a class="vael-type-link" href="#pathinput">PathInput</a>, options: <a class="vael-type-link" href="#textencoding">TextEncoding</a> | { encoding?: <a class="vael-type-link" href="#textencoding">TextEncoding</a> | <span class="vael-tok-kw">null</span> } | <span class="vael-tok-kw">null</span> | <span class="vael-tok-kw">undefined</span>, callback: <a class="vael-type-link" href="#fscallback">FsCallback</a>&lt;<span class="vael-tok-kw">string</span>&gt;): <span class="vael-tok-kw">void</span>;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> readlink(path: <a class="vael-type-link" href="#pathinput">PathInput</a>, options: <span class="vael-tok-str">&quot;buffer&quot;</span> | { encoding: <span class="vael-tok-str">&quot;buffer&quot;</span> }, callback: <a class="vael-type-link" href="#fscallback">FsCallback</a>&lt;<a class="vael-type-link" href="/modules/node-buffer/#buffer">Buffer</a>&gt;): <span class="vael-tok-kw">void</span>;</code></pre>

Read a symbolic link target as a UTF-8 string.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>readlink(path, callback)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#pathinput">PathInput</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>callback</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#fscallback">FsCallback</a>&lt;<span class="vael-tok-kw">string</span>&gt;</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>readlink(path, options, callback)</code></div><p>Read a symbolic link target as a string using the requested encoding.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#pathinput">PathInput</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#textencoding">TextEncoding</a> | { encoding?: <a class="vael-type-link" href="#textencoding">TextEncoding</a> | <span class="vael-tok-kw">null</span> } | <span class="vael-tok-kw">null</span> | <span class="vael-tok-kw">undefined</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>callback</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#fscallback">FsCallback</a>&lt;<span class="vael-tok-kw">string</span>&gt;</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 3 — <code>readlink(path, options, callback)</code></div><p>Read a symbolic link target into a <code>Buffer</code>.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#pathinput">PathInput</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code></td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;buffer&quot;</span> | { encoding: <span class="vael-tok-str">&quot;buffer&quot;</span> }</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>callback</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#fscallback">FsCallback</a>&lt;<a class="vael-type-link" href="/modules/node-buffer/#buffer">Buffer</a>&gt;</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { readlink } from "node:fs";
readlink("note-link", (error, target) => { if (!error) console.log(target); });
```

```ts
import { readlink } from "node:fs";
readlink("note-link", "utf8", (error, target) => { if (!error) console.log(target); });
```

```ts
import { readlink } from "node:fs";
readlink("note-link", "buffer", (error, target) => { if (!error) console.log(target?.length); });
```

### chmod

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> chmod(path: <a class="vael-type-link" href="#pathinput">PathInput</a>, mode: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">string</span>, callback: <a class="vael-type-link" href="#fscallback">FsCallback</a>): <span class="vael-tok-kw">void</span>;</code></pre>

Change file permissions using a number or octal string.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#pathinput">PathInput</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>mode</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>callback</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#fscallback">FsCallback</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { chmod } from "node:fs";
chmod("note.txt", 0o600, (error) => { if (error) throw error; });
```

### cp

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> cp(src: <a class="vael-type-link" href="#pathinput">PathInput</a>, dest: <a class="vael-type-link" href="#pathinput">PathInput</a>, callback: <a class="vael-type-link" href="#fscallback">FsCallback</a>): <span class="vael-tok-kw">void</span>;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> cp(src: <a class="vael-type-link" href="#pathinput">PathInput</a>, dest: <a class="vael-type-link" href="#pathinput">PathInput</a>, options: <a class="vael-type-link" href="#cpoptions">CpOptions</a> | <span class="vael-tok-kw">null</span> | <span class="vael-tok-kw">undefined</span>, callback: <a class="vael-type-link" href="#fscallback">FsCallback</a>): <span class="vael-tok-kw">void</span>;</code></pre>

Copy a file, replacing an existing destination by default.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>cp(src, dest, callback)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>src</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#pathinput">PathInput</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>dest</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#pathinput">PathInput</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>callback</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#fscallback">FsCallback</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>cp(src, dest, options, callback)</code></div><p>Copy with options, including recursive copying and an optional filter. On runtimes without native async filesystem support the filter must return a boolean.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>src</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#pathinput">PathInput</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>dest</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#pathinput">PathInput</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#cpoptions">CpOptions</a> | <span class="vael-tok-kw">null</span> | <span class="vael-tok-kw">undefined</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>callback</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#fscallback">FsCallback</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { cp } from "node:fs";
cp("note.txt", "copy.txt", (error) => { if (error) throw error; });
```

```ts
import { cp } from "node:fs";
cp("notes", "archive", { recursive: true, force: false },
  (error) => { if (error) throw error; });
```

### readdir

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.12</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> readdir(path: <a class="vael-type-link" href="#pathinput">PathInput</a>, callback: <a class="vael-type-link" href="#fscallback">FsCallback</a>&lt;<span class="vael-tok-kw">string</span>[]&gt;): <span class="vael-tok-kw">void</span>;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> readdir(path: <a class="vael-type-link" href="#pathinput">PathInput</a>, options: { recursive?: <span class="vael-tok-kw">boolean</span>; withFileTypes?: <span class="vael-tok-kw">boolean</span> }, callback: <a class="vael-type-link" href="#fscallback">FsCallback</a>&lt;<span class="vael-tok-kw">string</span>[] | <a class="vael-type-link" href="#dirent">Dirent</a>[]&gt;): <span class="vael-tok-kw">void</span>;</code></pre>

Asynchronously read a directory and invoke `callback(err, names)`.

`{ recursive: true }` returns relative paths using the platform separator and does not follow directory symlinks.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>readdir(path, callback)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#pathinput">PathInput</a></code></td><td>Directory path, <code>Uint8Array</code> / <code>Buffer</code>, or <code>file://</code> URL.</td></tr><tr><td><code>callback</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#fscallback">FsCallback</a>&lt;<span class="vael-tok-kw">string</span>[]&gt;</code></td><td>Node-style callback.</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code> — Nothing. Names or relative paths are delivered to <code>callback</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>readdir(path, options, callback)</code></div><p>Asynchronously read a directory with options and invoke <code>callback(err, entries)</code>.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#pathinput">PathInput</a></code></td><td>Directory path, <code>Uint8Array</code> / <code>Buffer</code>, or <code>file://</code> URL.</td></tr><tr><td><code>options</code></td><td><code class="vael-type-inline">{ recursive?: <span class="vael-tok-kw">boolean</span>; withFileTypes?: <span class="vael-tok-kw">boolean</span> }</code></td><td><code>{ recursive?: boolean, withFileTypes?: boolean }</code>.</td></tr><tr><td><code>callback</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#fscallback">FsCallback</a>&lt;<span class="vael-tok-kw">string</span>[] | <a class="vael-type-link" href="#dirent">Dirent</a>[]&gt;</code></td><td>Node-style callback.</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code> — Nothing.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — with <code>code</code> <code>&quot;ERR_INVALID_ARG_TYPE&quot;</code> when <code>callback</code> is not a function.</li><li><code>Error</code> — asynchronously via <code>callback</code> with <code>code</code> <code>&quot;ENOENT&quot;</code>, <code>&quot;ENOTDIR&quot;</code>, <code>&quot;EACCES&quot;</code>, <code>&quot;EINVAL&quot;</code>, or <code>&quot;EIO&quot;</code>. Available on <code>vjs</code> and native <code>vjs-lite</code>. Not available on <code>wasm32</code>.</li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { readdir } from "node:fs";

readdir("/tmp", (err, names) => {
  console.log(err, names && names.length);
});
```

```ts
import { readdir } from "node:fs";

readdir("/tmp", { recursive: true }, (err, names) => {
  console.log(err, names);
});
```

### access

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.12</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> access(path: <a class="vael-type-link" href="#pathinput">PathInput</a>, callback: <a class="vael-type-link" href="#fscallback">FsCallback</a>): <span class="vael-tok-kw">void</span>;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> access(path: <a class="vael-type-link" href="#pathinput">PathInput</a>, mode: <span class="vael-tok-kw">number</span>, callback: <a class="vael-type-link" href="#fscallback">FsCallback</a>): <span class="vael-tok-kw">void</span>;</code></pre>

Asynchronously test access and invoke `callback(err)`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>access(path, callback)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#pathinput">PathInput</a></code></td><td>Path, <code>Uint8Array</code> / <code>Buffer</code>, or <code>file://</code> URL.</td></tr><tr><td><code>callback</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#fscallback">FsCallback</a></code></td><td>Node-style callback. Called as <code>callback(null)</code> on success.</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code> — Nothing.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>access(path, mode, callback)</code></div><p>Asynchronously test access with a mode and invoke <code>callback(err)</code>.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#pathinput">PathInput</a></code></td><td>Path, <code>Uint8Array</code> / <code>Buffer</code>, or <code>file://</code> URL.</td></tr><tr><td><code>mode</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Access mode bitmask (<code>constants.F_OK</code>, <code>R_OK</code>, <code>W_OK</code>, <code>X_OK</code>).</td></tr><tr><td><code>callback</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#fscallback">FsCallback</a></code></td><td>Node-style callback.</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code> — Nothing.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — with <code>code</code> <code>&quot;ERR_INVALID_ARG_TYPE&quot;</code> when <code>callback</code> is not a function.</li><li><code>Error</code> — asynchronously via <code>callback</code> with <code>code</code> <code>&quot;ENOENT&quot;</code>, <code>&quot;EACCES&quot;</code>, <code>&quot;EINVAL&quot;</code>, or <code>&quot;EIO&quot;</code>. Available on <code>vjs</code> and native <code>vjs-lite</code>. Not available on <code>wasm32</code>.</li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { access } from "node:fs";

access("/tmp", (err) => {
  console.log(err);
});
```

```ts
import { access, constants } from "node:fs";

access("/tmp", constants.R_OK, (err) => {
  console.log(err);
});
```

### mkdtemp

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.12</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> mkdtemp(prefix: <span class="vael-tok-kw">string</span>, callback: <a class="vael-type-link" href="#fscallback">FsCallback</a>&lt;<span class="vael-tok-kw">string</span>&gt;): <span class="vael-tok-kw">void</span>;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> mkdtemp(prefix: <span class="vael-tok-kw">string</span>, options: object, callback: <a class="vael-type-link" href="#fscallback">FsCallback</a>&lt;<span class="vael-tok-kw">string</span>&gt;): <span class="vael-tok-kw">void</span>;</code></pre>

Asynchronously create a unique temporary directory and invoke `callback(err, dir)`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>mkdtemp(prefix, callback)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>prefix</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Path prefix ending where the random suffix should be appended.</td></tr><tr><td><code>callback</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#fscallback">FsCallback</a>&lt;<span class="vael-tok-kw">string</span>&gt;</code></td><td>Node-style callback.</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code> — Nothing. The created directory path is delivered to <code>callback</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>mkdtemp(prefix, options, callback)</code></div><p>Asynchronously create a unique temporary directory with unused options and invoke <code>callback(err, dir)</code>.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>prefix</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Path prefix.</td></tr><tr><td><code>options</code></td><td><code class="vael-type-inline">object</code></td><td>Reserved options object. Encoding other than utf8 is not applied.</td></tr><tr><td><code>callback</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#fscallback">FsCallback</a>&lt;<span class="vael-tok-kw">string</span>&gt;</code></td><td>Node-style callback.</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code> — Nothing.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — with <code>code</code> <code>&quot;ERR_INVALID_ARG_TYPE&quot;</code> when <code>callback</code> is not a function.</li><li><code>Error</code> — asynchronously via <code>callback</code> with <code>code</code> <code>&quot;ENOENT&quot;</code>, <code>&quot;EACCES&quot;</code>, <code>&quot;EINVAL&quot;</code>, or <code>&quot;EIO&quot;</code>. Available on <code>vjs</code> and native <code>vjs-lite</code>. Not available on <code>wasm32</code>.</li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { mkdtemp } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

mkdtemp(join(tmpdir(), "vael-"), (err, dir) => {
  console.log(err, dir);
});
```

```ts
import { mkdtemp } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

mkdtemp(join(tmpdir(), "vael-"), {}, (err, dir) => {
  console.log(err, dir);
});
```

### rm

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.12</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> rm(path: <a class="vael-type-link" href="#pathinput">PathInput</a>, callback: <a class="vael-type-link" href="#fscallback">FsCallback</a>): <span class="vael-tok-kw">void</span>;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> rm(path: <a class="vael-type-link" href="#pathinput">PathInput</a>, options: { recursive?: <span class="vael-tok-kw">boolean</span>; force?: <span class="vael-tok-kw">boolean</span> }, callback: <a class="vael-type-link" href="#fscallback">FsCallback</a>): <span class="vael-tok-kw">void</span>;</code></pre>

Asynchronously remove a file or directory tree and invoke `callback(err)`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>rm(path, callback)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#pathinput">PathInput</a></code></td><td>Target path, <code>Uint8Array</code> / <code>Buffer</code>, or <code>file://</code> URL.</td></tr><tr><td><code>callback</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#fscallback">FsCallback</a></code></td><td>Node-style callback. Called as <code>callback(null)</code> on success.</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code> — Nothing.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>rm(path, options, callback)</code></div><p>Asynchronously remove a path with options and invoke <code>callback(err)</code>.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#pathinput">PathInput</a></code></td><td>Target path, <code>Uint8Array</code> / <code>Buffer</code>, or <code>file://</code> URL.</td></tr><tr><td><code>options</code></td><td><code class="vael-type-inline">{ recursive?: <span class="vael-tok-kw">boolean</span>; force?: <span class="vael-tok-kw">boolean</span> }</code></td><td><code>recursive</code> removes trees. <code>force</code> ignores <code>&quot;ENOENT&quot;</code>.</td></tr><tr><td><code>callback</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#fscallback">FsCallback</a></code></td><td>Node-style callback.</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code> — Nothing.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — with <code>code</code> <code>&quot;ERR_INVALID_ARG_TYPE&quot;</code> when <code>callback</code> is not a function.</li><li><code>Error</code> — asynchronously via <code>callback</code> with <code>code</code> <code>&quot;ENOENT&quot;</code>, <code>&quot;EISDIR&quot;</code>, <code>&quot;ENOTEMPTY&quot;</code>, <code>&quot;EACCES&quot;</code>, <code>&quot;EINVAL&quot;</code>, or <code>&quot;EIO&quot;</code>. Available on <code>vjs</code> and native <code>vjs-lite</code>. Not available on <code>wasm32</code>.<br><br>asynchronously via <code>callback</code> with <code>code</code> <code>&quot;ENOENT&quot;</code>, <code>&quot;ENOTEMPTY&quot;</code>, <code>&quot;EACCES&quot;</code>, <code>&quot;EINVAL&quot;</code>, or <code>&quot;EIO&quot;</code>. Available on <code>vjs</code> and native <code>vjs-lite</code>. Not available on <code>wasm32</code>.</li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { rm } from "node:fs";

rm("/tmp/vael-cb-dir", (err) => {
  console.log(err);
});
```

```ts
import { rm } from "node:fs";

rm("/tmp/vael-cb-dir", { recursive: true, force: true }, (err) => {
  console.log(err);
});
```

### unlink

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.12</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> unlink(path: <a class="vael-type-link" href="#pathinput">PathInput</a>, callback: <a class="vael-type-link" href="#fscallback">FsCallback</a>): <span class="vael-tok-kw">void</span>;</code></pre>

Asynchronously unlink a file or symlink and invoke `callback(err)`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#pathinput">PathInput</a></code></td><td>File or symlink path, <code>Uint8Array</code> / <code>Buffer</code>, or <code>file://</code> URL.</td></tr><tr><td><code>callback</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#fscallback">FsCallback</a></code></td><td>Node-style callback. Called as <code>callback(null)</code> on success.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code> — Nothing.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — with <code>code</code> <code>&quot;ERR_INVALID_ARG_TYPE&quot;</code> when <code>callback</code> is not a function.</li><li><code>Error</code> — asynchronously via <code>callback</code> with <code>code</code> <code>&quot;ENOENT&quot;</code>, <code>&quot;EISDIR&quot;</code>, <code>&quot;EACCES&quot;</code>, <code>&quot;EINVAL&quot;</code>, or <code>&quot;EIO&quot;</code>. Available on <code>vjs</code> and native <code>vjs-lite</code>. Not available on <code>wasm32</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { unlink, writeFileSync } from "node:fs";

writeFileSync("/tmp/vael-unlink.txt", "x");
unlink("/tmp/vael-unlink.txt", (err) => {
  console.log(err);
});
```

### rename

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.12</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> rename(oldPath: <a class="vael-type-link" href="#pathinput">PathInput</a>, newPath: <a class="vael-type-link" href="#pathinput">PathInput</a>, callback: <a class="vael-type-link" href="#fscallback">FsCallback</a>): <span class="vael-tok-kw">void</span>;</code></pre>

Asynchronously rename a path and invoke `callback(err)`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>oldPath</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#pathinput">PathInput</a></code></td><td>Existing path, <code>Uint8Array</code> / <code>Buffer</code>, or <code>file://</code> URL.</td></tr><tr><td><code>newPath</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#pathinput">PathInput</a></code></td><td>Destination path, <code>Uint8Array</code> / <code>Buffer</code>, or <code>file://</code> URL.</td></tr><tr><td><code>callback</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#fscallback">FsCallback</a></code></td><td>Node-style callback. Called as <code>callback(null)</code> on success.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code> — Nothing.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — with <code>code</code> <code>&quot;ERR_INVALID_ARG_TYPE&quot;</code> when <code>callback</code> is not a function.</li><li><code>Error</code> — asynchronously via <code>callback</code> with <code>code</code> <code>&quot;ENOENT&quot;</code>, <code>&quot;EACCES&quot;</code>, <code>&quot;EINVAL&quot;</code>, or <code>&quot;EIO&quot;</code>. Available on <code>vjs</code> and native <code>vjs-lite</code>. Not available on <code>wasm32</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { rename, writeFileSync } from "node:fs";

writeFileSync("/tmp/vael-old.txt", "x");
rename("/tmp/vael-old.txt", "/tmp/vael-new.txt", (err) => {
  console.log(err);
});
```

### copyFile

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.12</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> copyFile(src: <a class="vael-type-link" href="#pathinput">PathInput</a>, dest: <a class="vael-type-link" href="#pathinput">PathInput</a>, callback: <a class="vael-type-link" href="#fscallback">FsCallback</a>): <span class="vael-tok-kw">void</span>;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> copyFile(src: <a class="vael-type-link" href="#pathinput">PathInput</a>, dest: <a class="vael-type-link" href="#pathinput">PathInput</a>, mode: <span class="vael-tok-kw">number</span>, callback: <a class="vael-type-link" href="#fscallback">FsCallback</a>): <span class="vael-tok-kw">void</span>;</code></pre>

Asynchronously copy a file and invoke `callback(err)`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>copyFile(src, dest, callback)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>src</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#pathinput">PathInput</a></code></td><td>Source path, <code>Uint8Array</code> / <code>Buffer</code>, or <code>file://</code> URL.</td></tr><tr><td><code>dest</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#pathinput">PathInput</a></code></td><td>Destination path, <code>Uint8Array</code> / <code>Buffer</code>, or <code>file://</code> URL.</td></tr><tr><td><code>callback</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#fscallback">FsCallback</a></code></td><td>Node-style callback. Called as <code>callback(null)</code> on success.</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code> — Nothing.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>copyFile(src, dest, mode, callback)</code></div><p>Asynchronously copy a file with a mode and invoke <code>callback(err)</code>.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>src</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#pathinput">PathInput</a></code></td><td>Source path, <code>Uint8Array</code> / <code>Buffer</code>, or <code>file://</code> URL.</td></tr><tr><td><code>dest</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#pathinput">PathInput</a></code></td><td>Destination path, <code>Uint8Array</code> / <code>Buffer</code>, or <code>file://</code> URL.</td></tr><tr><td><code>mode</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Optional bitmask. <code>constants.COPYFILE_EXCL</code> fails with <code>&quot;EEXIST&quot;</code> if <code>dest</code> exists.</td></tr><tr><td><code>callback</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#fscallback">FsCallback</a></code></td><td>Node-style callback.</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code> — Nothing.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — with <code>code</code> <code>&quot;ERR_INVALID_ARG_TYPE&quot;</code> when <code>callback</code> is not a function.</li><li><code>Error</code> — asynchronously via <code>callback</code> with <code>code</code> <code>&quot;ENOENT&quot;</code>, <code>&quot;EEXIST&quot;</code>, <code>&quot;EACCES&quot;</code>, <code>&quot;EINVAL&quot;</code>, or <code>&quot;EIO&quot;</code>. Available on <code>vjs</code> and native <code>vjs-lite</code>. Not available on <code>wasm32</code>.</li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { copyFile, writeFileSync } from "node:fs";

writeFileSync("/tmp/vael-src.txt", "x");
copyFile("/tmp/vael-src.txt", "/tmp/vael-dst.txt", (err) => {
  console.log(err);
});
```

```ts
import { constants, copyFile } from "node:fs";

copyFile("/tmp/vael-src.txt", "/tmp/vael-dst.txt", constants.COPYFILE_EXCL, (err) => {
  console.log(err);
});
```

### realpath

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.12</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> realpath(path: <a class="vael-type-link" href="#pathinput">PathInput</a>, callback: <a class="vael-type-link" href="#fscallback">FsCallback</a>&lt;<span class="vael-tok-kw">string</span>&gt;): <span class="vael-tok-kw">void</span>;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> realpath(path: <a class="vael-type-link" href="#pathinput">PathInput</a>, options: object, callback: <a class="vael-type-link" href="#fscallback">FsCallback</a>&lt;<span class="vael-tok-kw">string</span>&gt;): <span class="vael-tok-kw">void</span>;</code></pre>

Asynchronously resolve a canonical path and invoke `callback(err, resolved)`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>realpath(path, callback)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#pathinput">PathInput</a></code></td><td>Path, <code>Uint8Array</code> / <code>Buffer</code>, or <code>file://</code> URL.</td></tr><tr><td><code>callback</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#fscallback">FsCallback</a>&lt;<span class="vael-tok-kw">string</span>&gt;</code></td><td>Node-style callback.</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code> — Nothing. The canonical path is delivered to <code>callback</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>realpath(path, options, callback)</code></div><p>Asynchronously resolve a canonical path with unused options and invoke <code>callback(err, resolved)</code>.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#pathinput">PathInput</a></code></td><td>Path, <code>Uint8Array</code> / <code>Buffer</code>, or <code>file://</code> URL.</td></tr><tr><td><code>options</code></td><td><code class="vael-type-inline">object</code></td><td>Reserved options object.</td></tr><tr><td><code>callback</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#fscallback">FsCallback</a>&lt;<span class="vael-tok-kw">string</span>&gt;</code></td><td>Node-style callback.</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code> — Nothing.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — with <code>code</code> <code>&quot;ERR_INVALID_ARG_TYPE&quot;</code> when <code>callback</code> is not a function.</li><li><code>Error</code> — asynchronously via <code>callback</code> with <code>code</code> <code>&quot;ENOENT&quot;</code>, <code>&quot;EACCES&quot;</code>, <code>&quot;EINVAL&quot;</code>, or <code>&quot;EIO&quot;</code>. Available on <code>vjs</code> and native <code>vjs-lite</code>. Not available on <code>wasm32</code>.</li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { realpath } from "node:fs";

realpath("/tmp", (err, resolved) => {
  console.log(err, resolved);
});
```

```ts
import { realpath } from "node:fs";

realpath("/tmp", {}, (err, resolved) => {
  console.log(err, resolved);
});
```

### utimes

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.12</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> utimes(path: <a class="vael-type-link" href="#pathinput">PathInput</a>, atime: <a class="vael-type-link" href="#timelike">TimeLike</a>, mtime: <a class="vael-type-link" href="#timelike">TimeLike</a>, callback: <a class="vael-type-link" href="#fscallback">FsCallback</a>): <span class="vael-tok-kw">void</span>;</code></pre>

Asynchronously change access and modification times and invoke `callback(err)`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#pathinput">PathInput</a></code></td><td>File path, <code>Uint8Array</code> / <code>Buffer</code>, or <code>file://</code> URL.</td></tr><tr><td><code>atime</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#timelike">TimeLike</a></code></td><td>Access time as a <code>Date</code>, Unix seconds, or numeric string.</td></tr><tr><td><code>mtime</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#timelike">TimeLike</a></code></td><td>Modification time in the same forms as <code>atime</code>.</td></tr><tr><td><code>callback</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#fscallback">FsCallback</a></code></td><td>Node-style callback. Called as <code>callback(null)</code> on success.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code> — Nothing.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — with <code>code</code> <code>&quot;ERR_INVALID_ARG_TYPE&quot;</code> when <code>callback</code> is missing or a time has an invalid type.</li><li><code>RangeError</code> — with <code>code</code> <code>&quot;ERR_OUT_OF_RANGE&quot;</code> when a time is <code>NaN</code> or non-finite.</li><li><code>Error</code> — asynchronously via <code>callback</code> with <code>code</code> <code>&quot;ENOENT&quot;</code>, <code>&quot;EACCES&quot;</code>, <code>&quot;EINVAL&quot;</code>, or <code>&quot;EIO&quot;</code>. Directory timestamps may fail with <code>&quot;EACCES&quot;</code> on Windows. Available on <code>vjs</code> and native <code>vjs-lite</code>. Not available on <code>wasm32</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { utimes, writeFileSync } from "node:fs";

writeFileSync("/tmp/vael-utimes.txt", "x");
utimes("/tmp/vael-utimes.txt", new Date(), 1_700_000_000, (err) => {
  console.log(err);
});
```

### rmdir

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> rmdir(path: <a class="vael-type-link" href="#pathinput">PathInput</a>, callback: <a class="vael-type-link" href="#fscallback">FsCallback</a>): <span class="vael-tok-kw">void</span>;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> rmdir(path: <a class="vael-type-link" href="#pathinput">PathInput</a>, options: { recursive?: <span class="vael-tok-kw">boolean</span>; maxRetries?: <span class="vael-tok-kw">number</span>; retryDelay?: <span class="vael-tok-kw">number</span> }, callback: <a class="vael-type-link" href="#fscallback">FsCallback</a>): <span class="vael-tok-kw">void</span>;</code></pre>

Asynchronously remove a directory.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>rmdir(path, callback)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#pathinput">PathInput</a></code></td><td>Directory to remove.</td></tr><tr><td><code>callback</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#fscallback">FsCallback</a></code></td><td>Completion callback.</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>rmdir(path, options, callback)</code></div><p>Asynchronously remove a directory with options.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#pathinput">PathInput</a></code></td><td>Directory to remove.</td></tr><tr><td><code>options</code></td><td><code class="vael-type-inline">{ recursive?: <span class="vael-tok-kw">boolean</span>; maxRetries?: <span class="vael-tok-kw">number</span>; retryDelay?: <span class="vael-tok-kw">number</span> }</code></td><td>Recursive and retry options.</td></tr><tr><td><code>callback</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#fscallback">FsCallback</a></code></td><td>Completion callback.</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { mkdirSync, rmdir } from "node:fs";

mkdirSync("/tmp/vael-rmdir-cb");
rmdir("/tmp/vael-rmdir-cb", (err) => {
  if (err) console.error(err.code);
});
```

```ts
import { mkdirSync, rmdir } from "node:fs";

mkdirSync("/tmp/vael-rmdir-opt");
rmdir("/tmp/vael-rmdir-opt", { recursive: true }, (err) => {
  if (err) console.error(err.code);
});
```

## Classes

### Dirent

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> Dirent {
  <span class="vael-tok-kw">constructor</span>();
  <span class="vael-tok-kw">readonly</span> name: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> parentPath: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> path: <span class="vael-tok-kw">string</span>;
  isFile(): <span class="vael-tok-kw">boolean</span>;
  isDirectory(): <span class="vael-tok-kw">boolean</span>;
  isSymbolicLink(): <span class="vael-tok-kw">boolean</span>;
}</code></pre>

Directory entry returned by `readdirSync` / `readdir` with `withFileTypes: true`.

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code><span class="vael-tok-kw">constructor</span>();</code></pre>

Construct a directory entry. User code normally receives these from `readdir`.

<div class="vael-api-sublabel">Example</div>

```ts
import { Dirent, readdirSync } from "node:fs";

class Named extends Dirent {}
console.log(readdirSync("/tmp", { withFileTypes: true })[0] instanceof Dirent);
```

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>name</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Basename of this directory entry.<br><br>Always the entry basename, never a relative path. With <code>{ recursive: true, withFileTypes: true }</code>, the containing directory is Dirent.parentPath. String-mode <code>{ recursive: true }</code> returns relative paths instead of <code>Dirent</code> objects.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>parentPath</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Path to the parent directory containing this entry.<br><br>When <code>readdir</code> / <code>readdirSync</code> is called with <code>{ recursive: true, withFileTypes: true }</code>, this is the directory that contains the entry (not the entry's relative path). Available on <code>vjs</code> and native <code>vjs-lite</code>. Not available on <code>wasm32</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>path</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Legacy alias of Dirent.parentPath, matching Node 22.<br><br>Available on <code>vjs</code> and native <code>vjs-lite</code>. Not available on <code>wasm32</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.12</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### Dirent.isFile

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>isFile(): <span class="vael-tok-kw">boolean</span>;</code></pre>

Return `true` if the entry is a regular file.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code> — <code>true</code> for a regular file, otherwise <code>false</code>.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { readdirSync } from "node:fs";

const files = readdirSync("/tmp", { withFileTypes: true }).filter((d) => d.isFile());
console.log(files.length);
```

#### Dirent.isDirectory

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>isDirectory(): <span class="vael-tok-kw">boolean</span>;</code></pre>

Return `true` if the entry is a directory.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code> — <code>true</code> for a directory, otherwise <code>false</code>.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { readdirSync } from "node:fs";

const dirs = readdirSync("/tmp", { withFileTypes: true }).filter((d) => d.isDirectory());
console.log(dirs.length);
```

#### Dirent.isSymbolicLink

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>isSymbolicLink(): <span class="vael-tok-kw">boolean</span>;</code></pre>

Return `true` if the entry is a symbolic link.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code> — <code>true</code> for a symbolic link, otherwise <code>false</code>.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { readdirSync } from "node:fs";

const links = readdirSync("/tmp", { withFileTypes: true }).filter((d) => d.isSymbolicLink());
console.log(links.length);
```

## Interfaces

### WriteFileOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> WriteFileOptions {
  encoding?: <a class="vael-type-link" href="#textencoding">TextEncoding</a> | <span class="vael-tok-kw">null</span>;
  mode?: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">string</span>;
}</code></pre>

File write options. Mode applies only on Unix when a file is created and
is filtered by the process umask.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>encoding</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#textencoding">TextEncoding</a> | <span class="vael-tok-kw">null</span></code></td><td>Encoding for string data (default UTF-8).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></td></tr><tr><td><code>mode</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">string</span></code></td><td>Creation mode as a number or octal string (default <code>0o666</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></td></tr></tbody></table></div>

### MkdirOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> MkdirOptions {
  recursive?: <span class="vael-tok-kw">boolean</span>;
  mode?: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">string</span>;
}</code></pre>

Directory creation options. Mode applies to each newly created directory.
Inherited options are ignored; own option reads can invoke getters or proxy traps.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>recursive</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Also create missing parents (default <code>false</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></td></tr><tr><td><code>mode</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">string</span></code></td><td>Unix creation mode, filtered by the process umask (default <code>0o777</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></td></tr></tbody></table></div>

### Stats

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> Stats {
  <span class="vael-tok-kw">readonly</span> size: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> mode: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> uid: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> gid: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> dev: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> ino: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> nlink: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> rdev: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> blksize: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> blocks: <span class="vael-tok-kw">number</span>;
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

File metadata returned by `statSync`, `lstatSync`, `stat`, and `lstat`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>size</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Size of the file in bytes.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>mode</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>POSIX file type and permissions bitmask.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>uid</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Owning user ID on Unix; <code>0</code> on Windows.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.21</span></td></tr><tr><td><code>gid</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Owning group ID on Unix; <code>0</code> on Windows.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.21</span></td></tr><tr><td><code>dev</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Device identifier; <code>0</code> when unavailable.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.21</span></td></tr><tr><td><code>ino</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Inode number on Unix; <code>0</code> on Windows.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.21</span></td></tr><tr><td><code>nlink</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Hard-link count on Unix; <code>0</code> on Windows.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.21</span></td></tr><tr><td><code>rdev</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Device-special ID on Unix; <code>0</code> on Windows.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.21</span></td></tr><tr><td><code>blksize</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Preferred block size on Unix; <code>0</code> on Windows.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.21</span></td></tr><tr><td><code>blocks</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Allocated block count on Unix; <code>0</code> on Windows.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.21</span></td></tr><tr><td><code>atimeMs</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Last access timestamp in milliseconds since the Unix epoch.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>atime</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date" target="_blank" rel="noopener">Date</a></code></td><td>Last access timestamp as a <code>Date</code> instance.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>mtimeMs</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Last modification timestamp in milliseconds since the Unix epoch.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>mtime</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date" target="_blank" rel="noopener">Date</a></code></td><td>Last modification timestamp as a <code>Date</code> instance.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>ctimeMs</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Last status change timestamp in milliseconds since the Unix epoch.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>ctime</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date" target="_blank" rel="noopener">Date</a></code></td><td>Last status change timestamp as a <code>Date</code> instance.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>birthtimeMs</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>File creation (birthtime) timestamp in milliseconds since the Unix epoch.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>birthtime</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date" target="_blank" rel="noopener">Date</a></code></td><td>File creation (birthtime) timestamp as a <code>Date</code> instance.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### Stats.isFile

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>isFile(): <span class="vael-tok-kw">boolean</span>;</code></pre>

Return `true` if the entry is a regular file.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code> — <code>true</code> for a regular file, otherwise <code>false</code>.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { statSync } from "node:fs";

console.log(statSync("/etc/hosts").isFile());
```

#### Stats.isDirectory

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>isDirectory(): <span class="vael-tok-kw">boolean</span>;</code></pre>

Return `true` if the entry is a directory.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code> — <code>true</code> for a directory, otherwise <code>false</code>.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { statSync } from "node:fs";

console.log(statSync("/tmp").isDirectory()); // true
```

#### Stats.isSymbolicLink

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>isSymbolicLink(): <span class="vael-tok-kw">boolean</span>;</code></pre>

Return `true` if the entry is a symbolic link.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code> — <code>true</code> for a symbolic link, otherwise <code>false</code>.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { lstatSync } from "node:fs";

console.log(lstatSync("/tmp").isSymbolicLink());
```

#### Stats.isFIFO

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>isFIFO(): <span class="vael-tok-kw">boolean</span>;</code></pre>

Return `true` if the entry is a FIFO (named pipe).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code> — <code>true</code> for a FIFO, otherwise <code>false</code>.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { statSync } from "node:fs";

console.log(statSync("/tmp").isFIFO()); // false
```

#### Stats.isSocket

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>isSocket(): <span class="vael-tok-kw">boolean</span>;</code></pre>

Return `true` if the entry is a socket.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code> — <code>true</code> for a socket, otherwise <code>false</code>.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { statSync } from "node:fs";

console.log(statSync("/tmp").isSocket()); // false
```

#### Stats.isBlockDevice

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>isBlockDevice(): <span class="vael-tok-kw">boolean</span>;</code></pre>

Return `true` if the entry is a block device.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code> — <code>true</code> for a block device, otherwise <code>false</code>.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { statSync } from "node:fs";

console.log(statSync("/tmp").isBlockDevice()); // false
```

#### Stats.isCharacterDevice

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>isCharacterDevice(): <span class="vael-tok-kw">boolean</span>;</code></pre>

Return `true` if the entry is a character device.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code> — <code>true</code> for a character device, otherwise <code>false</code>.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { statSync } from "node:fs";

console.log(statSync("/dev/null").isCharacterDevice());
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
import type { AbortSignalLike } from "node:fs";

const ac = new AbortController();
const signal: AbortSignalLike = ac.signal;
signal.addEventListener("abort", () => console.log("aborted"), { once: true });
```

#### AbortSignalLike.removeEventListener

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>removeEventListener?(<span class="vael-tok-kw">type</span>: <span class="vael-tok-kw">string</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Unregister an `"abort"` listener.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>type</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Event type (<code>&quot;abort&quot;</code>).</td></tr><tr><td><code>listener</code></td><td><code class="vael-type-inline">(...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span></code></td><td>Callback to remove.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import type { AbortSignalLike } from "node:fs";

const ac = new AbortController();
const signal: AbortSignalLike = ac.signal;
const onAbort = () => console.log("aborted");
signal.addEventListener("abort", onAbort);
signal.removeEventListener?.("abort", onAbort);
```

### ReadSyncOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> ReadSyncOptions {
  offset?: <span class="vael-tok-kw">number</span>;
  length?: <span class="vael-tok-kw">number</span>;
  position?: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span>;
}</code></pre>

Options accepted by `readSync()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>offset</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Byte offset within <code>buffer</code> to start writing (default <code>0</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>length</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Maximum number of bytes to read (default <code>buffer.byteLength - offset</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>position</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span></code></td><td>File position to read from (<code>null</code> uses current file offset).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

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

Options accepted by `cpSync()`, `cp()`, and `promises.cp()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>dereference</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Dereference symbolic links during copy.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>errorOnExist</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Throw <code>ERR_FS_CP_EEXIST</code> when <code>force</code> is <code>false</code> and target exists.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>filter</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">(source: <span class="vael-tok-kw">string</span>, destination: <span class="vael-tok-kw">string</span>) =&gt; <span class="vael-tok-kw">boolean</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;</code></td><td>Filter predicate <code>(src, dest) =&gt; boolean | Promise&lt;boolean&gt;</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>force</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Overwrite existing files (default <code>true</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>recursive</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Copy directories recursively (default <code>false</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>preserveTimestamps</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Preserve file timestamps when <code>true</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>verbatimSymlinks</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Preserve symlink behavior without following links.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

### ReadOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> ReadOptions {
  offset?: <span class="vael-tok-kw">number</span>;
  length?: <span class="vael-tok-kw">number</span>;
  position?: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">bigint</span> | <span class="vael-tok-kw">null</span>;
}</code></pre>

Byte range and file position for a callback-based descriptor read.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>offset</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Byte offset within the view (default <code>0</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>length</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Maximum bytes to read (default <code>buffer.byteLength - offset</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>position</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">bigint</span> | <span class="vael-tok-kw">null</span></code></td><td><code>null</code>, <code>undefined</code>, or <code>-1</code> uses and advances the current file cursor.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr></tbody></table></div>

### WriteOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> WriteOptions {
  offset?: <span class="vael-tok-kw">number</span>;
  length?: <span class="vael-tok-kw">number</span>;
  position?: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span>;
}</code></pre>

Write a byte range from an existing view. Inherited options are ignored.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>offset</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Byte offset within the view (default <code>0</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>length</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Maximum bytes to write (default <code>buffer.byteLength - offset</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>position</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span></code></td><td><code>null</code>, <code>undefined</code>, or <code>-1</code> uses and advances the current file cursor.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr></tbody></table></div>

### PromisifiedRead

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> PromisifiedRead {
  &lt;T <span class="vael-tok-kw">extends</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a>&gt;(fd: <span class="vael-tok-kw">number</span>, buffer: T, offset: <span class="vael-tok-kw">number</span>, length: <span class="vael-tok-kw">number</span>, position: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">bigint</span> | <span class="vael-tok-kw">null</span> | <span class="vael-tok-kw">undefined</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;{ bytesRead: <span class="vael-tok-kw">number</span>; buffer: T }&gt;;
  &lt;T <span class="vael-tok-kw">extends</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a>&gt;(fd: <span class="vael-tok-kw">number</span>, buffer: T, options?: <a class="vael-type-link" href="#readoptions">ReadOptions</a> | <span class="vael-tok-kw">null</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;{ bytesRead: <span class="vael-tok-kw">number</span>; buffer: T }&gt;;
  &lt;T <span class="vael-tok-kw">extends</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a>&gt;(fd: <span class="vael-tok-kw">number</span>, options: <a class="vael-type-link" href="#readoptions">ReadOptions</a> &amp; { buffer: T }): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;{ bytesRead: <span class="vael-tok-kw">number</span>; buffer: T }&gt;;
  (fd: <span class="vael-tok-kw">number</span>, options?: (<a class="vael-type-link" href="#readoptions">ReadOptions</a> &amp; { buffer?: <span class="vael-tok-kw">undefined</span> }) | <span class="vael-tok-kw">null</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;{ bytesRead: <span class="vael-tok-kw">number</span>; buffer: <a class="vael-type-link" href="/modules/node-buffer/#buffer">Buffer</a> }&gt;;
}</code></pre>

Overloads returned by `promisify(read)`.

<div class="vael-api-sublabel">Call Signature</div>
<pre class="vael-sig"><code>&lt;T <span class="vael-tok-kw">extends</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a>&gt;(fd: <span class="vael-tok-kw">number</span>, buffer: T, offset: <span class="vael-tok-kw">number</span>, length: <span class="vael-tok-kw">number</span>, position: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">bigint</span> | <span class="vael-tok-kw">null</span> | <span class="vael-tok-kw">undefined</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;{ bytesRead: <span class="vael-tok-kw">number</span>; buffer: T }&gt;;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>fd</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>buffer</code></td><td><code class="vael-type-inline">T</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>offset</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>length</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>position</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">bigint</span> | <span class="vael-tok-kw">null</span> | <span class="vael-tok-kw">undefined</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;{ bytesRead: <span class="vael-tok-kw">number</span>; buffer: T }&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { close, openSync, read } from "node:fs";
import { promisify } from "node:util";
const fd = openSync("note.txt", "r");
try { await promisify(read)(fd, new Uint8Array(8), 0, 8, 0n); } finally { close(fd); }
```

<div class="vael-api-sublabel">Call Signature</div>
<pre class="vael-sig"><code>&lt;T <span class="vael-tok-kw">extends</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a>&gt;(fd: <span class="vael-tok-kw">number</span>, buffer: T, options?: <a class="vael-type-link" href="#readoptions">ReadOptions</a> | <span class="vael-tok-kw">null</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;{ bytesRead: <span class="vael-tok-kw">number</span>; buffer: T }&gt;;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>fd</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>buffer</code></td><td><code class="vael-type-inline">T</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#readoptions">ReadOptions</a> | <span class="vael-tok-kw">null</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;{ bytesRead: <span class="vael-tok-kw">number</span>; buffer: T }&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { close, openSync, read } from "node:fs";
import { promisify } from "node:util";
const fd = openSync("note.txt", "r");
try { await promisify(read)(fd, new Uint8Array(8), { position: 1 }); } finally { close(fd); }
```

<div class="vael-api-sublabel">Call Signature</div>
<pre class="vael-sig"><code>&lt;T <span class="vael-tok-kw">extends</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a>&gt;(fd: <span class="vael-tok-kw">number</span>, options: <a class="vael-type-link" href="#readoptions">ReadOptions</a> &amp; { buffer: T }): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;{ bytesRead: <span class="vael-tok-kw">number</span>; buffer: T }&gt;;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>fd</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#readoptions">ReadOptions</a> &amp; { buffer: T }</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;{ bytesRead: <span class="vael-tok-kw">number</span>; buffer: T }&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { close, openSync, read } from "node:fs";
import { promisify } from "node:util";
const fd = openSync("note.txt", "r");
try { await promisify(read)(fd, { buffer: new Uint8Array(8) }); } finally { close(fd); }
```

<div class="vael-api-sublabel">Call Signature</div>
<pre class="vael-sig"><code>(fd: <span class="vael-tok-kw">number</span>, options?: (<a class="vael-type-link" href="#readoptions">ReadOptions</a> &amp; { buffer?: <span class="vael-tok-kw">undefined</span> }) | <span class="vael-tok-kw">null</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;{ bytesRead: <span class="vael-tok-kw">number</span>; buffer: <a class="vael-type-link" href="/modules/node-buffer/#buffer">Buffer</a> }&gt;;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>fd</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">(<a class="vael-type-link" href="#readoptions">ReadOptions</a> &amp; { buffer?: <span class="vael-tok-kw">undefined</span> }) | <span class="vael-tok-kw">null</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;{ bytesRead: <span class="vael-tok-kw">number</span>; buffer: <a class="vael-type-link" href="/modules/node-buffer/#buffer">Buffer</a> }&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { close, openSync, read } from "node:fs";
import { promisify } from "node:util";
const fd = openSync("note.txt", "r");
try { await promisify(read)(fd); } finally { close(fd); }
```

### PromisifiedWrite

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> PromisifiedWrite {
  &lt;T <span class="vael-tok-kw">extends</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a>&gt;(fd: <span class="vael-tok-kw">number</span>, buffer: T, offset?: <span class="vael-tok-kw">number</span>, length?: <span class="vael-tok-kw">number</span>, position?: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;{ bytesWritten: <span class="vael-tok-kw">number</span>; buffer: T }&gt;;
  &lt;T <span class="vael-tok-kw">extends</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a>&gt;(fd: <span class="vael-tok-kw">number</span>, buffer: T, options: <a class="vael-type-link" href="#writeoptions">WriteOptions</a> | <span class="vael-tok-kw">null</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;{ bytesWritten: <span class="vael-tok-kw">number</span>; buffer: T }&gt;;
  (fd: <span class="vael-tok-kw">number</span>, text: <span class="vael-tok-kw">string</span>, position?: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span>, encoding?: <a class="vael-type-link" href="#textencoding">TextEncoding</a> | <span class="vael-tok-kw">null</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;{ bytesWritten: <span class="vael-tok-kw">number</span>; buffer: <span class="vael-tok-kw">string</span> }&gt;;
}</code></pre>

Overloads returned by `promisify(write)`.

<div class="vael-api-sublabel">Call Signature</div>
<pre class="vael-sig"><code>&lt;T <span class="vael-tok-kw">extends</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a>&gt;(fd: <span class="vael-tok-kw">number</span>, buffer: T, offset?: <span class="vael-tok-kw">number</span>, length?: <span class="vael-tok-kw">number</span>, position?: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;{ bytesWritten: <span class="vael-tok-kw">number</span>; buffer: T }&gt;;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>fd</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>buffer</code></td><td><code class="vael-type-inline">T</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>offset</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>length</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>position</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;{ bytesWritten: <span class="vael-tok-kw">number</span>; buffer: T }&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { close, openSync, write } from "node:fs";
import { promisify } from "node:util";
const fd = openSync("note.txt", "r+");
try { await promisify(write)(fd, Uint8Array.of(65), 0, 1, 0); } finally { close(fd); }
```

<div class="vael-api-sublabel">Call Signature</div>
<pre class="vael-sig"><code>&lt;T <span class="vael-tok-kw">extends</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a>&gt;(fd: <span class="vael-tok-kw">number</span>, buffer: T, options: <a class="vael-type-link" href="#writeoptions">WriteOptions</a> | <span class="vael-tok-kw">null</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;{ bytesWritten: <span class="vael-tok-kw">number</span>; buffer: T }&gt;;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>fd</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>buffer</code></td><td><code class="vael-type-inline">T</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#writeoptions">WriteOptions</a> | <span class="vael-tok-kw">null</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;{ bytesWritten: <span class="vael-tok-kw">number</span>; buffer: T }&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { close, openSync, write } from "node:fs";
import { promisify } from "node:util";
const fd = openSync("note.txt", "r+");
try { await promisify(write)(fd, Uint8Array.of(65), { position: 0 }); } finally { close(fd); }
```

<div class="vael-api-sublabel">Call Signature</div>
<pre class="vael-sig"><code>(fd: <span class="vael-tok-kw">number</span>, text: <span class="vael-tok-kw">string</span>, position?: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span>, encoding?: <a class="vael-type-link" href="#textencoding">TextEncoding</a> | <span class="vael-tok-kw">null</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;{ bytesWritten: <span class="vael-tok-kw">number</span>; buffer: <span class="vael-tok-kw">string</span> }&gt;;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>fd</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>text</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>position</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>encoding</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#textencoding">TextEncoding</a> | <span class="vael-tok-kw">null</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;{ bytesWritten: <span class="vael-tok-kw">number</span>; buffer: <span class="vael-tok-kw">string</span> }&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { close, openSync, write } from "node:fs";
import { promisify } from "node:util";
const fd = openSync("note.txt", "r+");
try { await promisify(write)(fd, "41", 0, "hex"); } finally { close(fd); }
```

### ReadStreamOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> ReadStreamOptions {
  flags?: <span class="vael-tok-kw">string</span>;
  encoding?: <a class="vael-type-link" href="#textencoding">TextEncoding</a> | <span class="vael-tok-kw">null</span>;
  fd?: <span class="vael-tok-kw">number</span>;
  mode?: <span class="vael-tok-kw">number</span>;
  autoClose?: <span class="vael-tok-kw">boolean</span>;
  emitClose?: <span class="vael-tok-kw">boolean</span>;
  start?: <span class="vael-tok-kw">number</span>;
  end?: <span class="vael-tok-kw">number</span>;
  highWaterMark?: <span class="vael-tok-kw">number</span>;
}</code></pre>

Options accepted by `createReadStream()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>flags</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Open flags string (default <code>&quot;r&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>encoding</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#textencoding">TextEncoding</a> | <span class="vael-tok-kw">null</span></code></td><td>Output string encoding (<code>null</code> for raw <code>Buffer</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>fd</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Existing open file descriptor to wrap instead of opening <code>path</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>mode</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>File mode if creating a file (default <code>0o666</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>autoClose</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Automatically close the file descriptor on end/error (default <code>true</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>emitClose</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Emit <code>&quot;close&quot;</code> after stream destruction (default <code>true</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>start</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Starting byte offset in the file (inclusive).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>end</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Ending byte offset in the file (inclusive).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>highWaterMark</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Internal read chunk size in bytes (default <code>65536</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

### WriteStreamOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> WriteStreamOptions {
  flags?: <span class="vael-tok-kw">string</span>;
  encoding?: <a class="vael-type-link" href="#textencoding">TextEncoding</a>;
  fd?: <span class="vael-tok-kw">number</span>;
  mode?: <span class="vael-tok-kw">number</span>;
  autoClose?: <span class="vael-tok-kw">boolean</span>;
  emitClose?: <span class="vael-tok-kw">boolean</span>;
  start?: <span class="vael-tok-kw">number</span>;
  highWaterMark?: <span class="vael-tok-kw">number</span>;
  flush?: <span class="vael-tok-kw">boolean</span>;
}</code></pre>

Options accepted by `createWriteStream()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>flags</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Open flags string (default <code>&quot;w&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>encoding</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#textencoding">TextEncoding</a></code></td><td>Default encoding for written strings (default <code>&quot;utf8&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>fd</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Existing open file descriptor to wrap instead of opening <code>path</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>mode</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>POSIX file mode when creating a file (default <code>0o666</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>autoClose</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Automatically close the file descriptor on finish/error (default <code>true</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>emitClose</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Emit <code>&quot;close&quot;</code> after stream destruction (default <code>true</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>start</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Starting byte offset in the file.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>highWaterMark</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Internal write buffer high-water mark in bytes.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>flush</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Flush file data to storage before closing.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

### ReadStream

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> ReadStream {
  <span class="vael-tok-kw">readonly</span> bytesRead: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> path: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>;
  <span class="vael-tok-kw">readonly</span> pending: <span class="vael-tok-kw">boolean</span>;
  on(eventName: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
  once(eventName: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
  off(eventName: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
  pause(): <span class="vael-tok-kw">this</span>;
  resume(): <span class="vael-tok-kw">this</span>;
  pipe&lt;T <span class="vael-tok-kw">extends</span> { write(chunk: <span class="vael-tok-kw">any</span>, ...args: <span class="vael-tok-kw">any</span>[]): <span class="vael-tok-kw">any</span>; end(...args: <span class="vael-tok-kw">any</span>[]): <span class="vael-tok-kw">any</span> }&gt;(
      destination: T,
      options?: { end?: <span class="vael-tok-kw">boolean</span> },
    ): T;
  close(callback?: (err?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">void</span>;
  destroy(error?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a>): <span class="vael-tok-kw">this</span>;
  [Symbol.asyncIterator](): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/AsyncIterator" target="_blank" rel="noopener">AsyncIterableIterator</a>&lt;<span class="vael-tok-kw">any</span>&gt;;
}</code></pre>

Readable file stream returned by `createReadStream()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>bytesRead</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Total bytes read from the file so far.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>path</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></td><td>Path passed to <code>createReadStream()</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>pending</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether the stream is currently waiting for the file to open.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### ReadStream.on

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>on(eventName: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;</code></pre>

Register a stream event listener.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>eventName</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>listener</code></td><td><code class="vael-type-inline">(...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createReadStream } from "node:fs";

const rs = createReadStream("/etc/hosts", "utf8");
rs.on("data", (chunk: string) => console.log(chunk.length));
```

#### ReadStream.once

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>once(eventName: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;</code></pre>

Register a one-time stream event listener.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>eventName</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>listener</code></td><td><code class="vael-type-inline">(...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createReadStream } from "node:fs";

const rs = createReadStream("/etc/hosts");
rs.once("end", () => console.log("done"));
```

#### ReadStream.off

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>off(eventName: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;</code></pre>

Remove a stream event listener.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>eventName</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>listener</code></td><td><code class="vael-type-inline">(...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createReadStream } from "node:fs";

const rs = createReadStream("/etc/hosts");
const onData = () => {};
rs.on("data", onData).off("data", onData);
```

#### ReadStream.pause

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>pause(): <span class="vael-tok-kw">this</span>;</code></pre>

Pause `"data"` events.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createReadStream } from "node:fs";

const rs = createReadStream("/etc/hosts");
rs.pause();
```

#### ReadStream.resume

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>resume(): <span class="vael-tok-kw">this</span>;</code></pre>

Resume `"data"` events.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createReadStream } from "node:fs";

const rs = createReadStream("/etc/hosts");
rs.pause().resume();
```

#### ReadStream.pipe

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>pipe&lt;T <span class="vael-tok-kw">extends</span> { write(chunk: <span class="vael-tok-kw">any</span>, ...args: <span class="vael-tok-kw">any</span>[]): <span class="vael-tok-kw">any</span>; end(...args: <span class="vael-tok-kw">any</span>[]): <span class="vael-tok-kw">any</span> }&gt;(
  destination: T,
  options?: { end?: <span class="vael-tok-kw">boolean</span> },
): T;</code></pre>

Pipe stream chunks into `destination`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>destination</code></td><td><code class="vael-type-inline">T</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">{ end?: <span class="vael-tok-kw">boolean</span> }</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">T</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createReadStream, createWriteStream } from "node:fs";

createReadStream("/etc/hosts").pipe(createWriteStream("/tmp/vael-hosts-copy.txt"));
```

#### ReadStream.close

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>close(callback?: (err?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Close and destroy the stream.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>callback</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">(err?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createReadStream } from "node:fs";

const rs = createReadStream("/etc/hosts");
rs.close(() => console.log("closed"));
```

#### ReadStream.destroy

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>destroy(error?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a>): <span class="vael-tok-kw">this</span>;</code></pre>

Destroy the stream.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>error</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createReadStream } from "node:fs";

const rs = createReadStream("/etc/hosts");
rs.destroy();
```

#### ReadStream.[Symbol.asyncIterator]

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>[Symbol.asyncIterator](): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/AsyncIterator" target="_blank" rel="noopener">AsyncIterableIterator</a>&lt;<span class="vael-tok-kw">any</span>&gt;;</code></pre>

Iterate asynchronously over file chunks.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/AsyncIterator" target="_blank" rel="noopener">AsyncIterableIterator</a>&lt;<span class="vael-tok-kw">any</span>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createReadStream } from "node:fs";

for await (const chunk of createReadStream("/etc/hosts", "utf8")) {
  console.log(String(chunk).length);
}
```

### WriteStream

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> WriteStream {
  <span class="vael-tok-kw">readonly</span> bytesWritten: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> path: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>;
  <span class="vael-tok-kw">readonly</span> pending: <span class="vael-tok-kw">boolean</span>;
  on(eventName: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
  once(eventName: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
  off(eventName: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
  write(chunk: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a>, callback?: (err?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">boolean</span>;
  write(chunk: <span class="vael-tok-kw">string</span>, encoding: <a class="vael-type-link" href="#textencoding">TextEncoding</a>, callback?: (err?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">boolean</span>;
  end(callback?: () =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
  end(chunk: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a>, callback?: () =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
  close(callback?: (err?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">void</span>;
  destroy(error?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a>): <span class="vael-tok-kw">this</span>;
}</code></pre>

Writable file stream returned by `createWriteStream()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>bytesWritten</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Total bytes written to the file so far.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>path</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></td><td>Path passed to <code>createWriteStream()</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>pending</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether the stream is currently waiting for the file to open.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### WriteStream.on

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>on(eventName: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;</code></pre>

Register a stream event listener.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>eventName</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>listener</code></td><td><code class="vael-type-inline">(...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createWriteStream } from "node:fs";

const ws = createWriteStream("/tmp/vael-ws.txt");
ws.on("finish", () => console.log("finished"));
ws.end("done\n");
```

#### WriteStream.once

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>once(eventName: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;</code></pre>

Register a one-time stream event listener.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>eventName</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>listener</code></td><td><code class="vael-type-inline">(...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createWriteStream } from "node:fs";

const ws = createWriteStream("/tmp/vael-ws.txt");
ws.once("close", () => console.log("closed"));
ws.end();
```

#### WriteStream.off

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>off(eventName: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;</code></pre>

Remove a stream event listener.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>eventName</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>listener</code></td><td><code class="vael-type-inline">(...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createWriteStream } from "node:fs";

const ws = createWriteStream("/tmp/vael-ws.txt");
const onClose = () => {};
ws.on("close", onClose).off("close", onClose);
ws.end();
```

#### WriteStream.write

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>write(chunk: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a>, callback?: (err?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">boolean</span>;
write(chunk: <span class="vael-tok-kw">string</span>, encoding: <a class="vael-type-link" href="#textencoding">TextEncoding</a>, callback?: (err?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">boolean</span>;</code></pre>

Write a string or byte chunk to the file.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>write(chunk, callback?)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>chunk</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>callback</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">(err?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>write(chunk, encoding, callback?)</code></div><p>Write a string chunk with explicit encoding to the file.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>chunk</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>encoding</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#textencoding">TextEncoding</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>callback</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">(err?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></div></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { createWriteStream } from "node:fs";

const ws = createWriteStream("/tmp/vael-ws.txt");
ws.write(new Uint8Array([104, 105]));
ws.end();
```

```ts
import { createWriteStream } from "node:fs";

const ws = createWriteStream("/tmp/vael-ws.txt");
ws.write("hello\n", "utf8", () => ws.end());
```

#### WriteStream.end

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>end(callback?: () =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
end(chunk: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a>, callback?: () =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;</code></pre>

Finish writing and close the file stream.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>end(callback?)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>callback</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">() =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>end(chunk, callback?)</code></div><p>Write a final chunk and close the file stream.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>chunk</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>callback</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">() =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { createWriteStream } from "node:fs";

const ws = createWriteStream("/tmp/vael-ws.txt");
ws.write("line\n");
ws.end(() => console.log(ws.bytesWritten));
```

```ts
import { createWriteStream } from "node:fs";

const ws = createWriteStream("/tmp/vael-ws.txt");
ws.end("final chunk\n", () => console.log("flushed"));
```

#### WriteStream.close

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>close(callback?: (err?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Close and destroy the stream.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>callback</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">(err?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createWriteStream } from "node:fs";

const ws = createWriteStream("/tmp/vael-ws.txt");
ws.close(() => console.log("closed"));
```

#### WriteStream.destroy

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>destroy(error?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a>): <span class="vael-tok-kw">this</span>;</code></pre>

Destroy the stream.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>error</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createWriteStream } from "node:fs";

const ws = createWriteStream("/tmp/vael-ws.txt");
ws.destroy();
```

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

### FSWatcher

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> FSWatcher {
  on(eventName: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
  once(eventName: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
  off(eventName: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
  close(): <span class="vael-tok-kw">void</span>;
  ref(): <span class="vael-tok-kw">this</span>;
  unref(): <span class="vael-tok-kw">this</span>;
}</code></pre>

Watcher handle returned by `fs.watch()`.

<div class="vael-api-sublabel">Methods</div>

#### FSWatcher.on

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>on(eventName: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;</code></pre>

Register a watcher event listener (`"change"`, `"error"`, `"close"`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>eventName</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>listener</code></td><td><code class="vael-type-inline">(...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { watch } from "node:fs";

const watcher = watch("/tmp");
watcher.on("change", (ev, name) => console.log(ev, name));
watcher.close();
```

#### FSWatcher.once

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>once(eventName: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;</code></pre>

Register a one-time watcher event listener.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>eventName</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>listener</code></td><td><code class="vael-type-inline">(...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { watch } from "node:fs";

const watcher = watch("/tmp");
watcher.once("close", () => console.log("watcher closed"));
watcher.close();
```

#### FSWatcher.off

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>off(eventName: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;</code></pre>

Remove a watcher event listener.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>eventName</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>listener</code></td><td><code class="vael-type-inline">(...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { watch } from "node:fs";

const watcher = watch("/tmp");
const onChange = () => {};
watcher.on("change", onChange).off("change", onChange);
watcher.close();
```

#### FSWatcher.close

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>close(): <span class="vael-tok-kw">void</span>;</code></pre>

Stop watching for filesystem changes.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { watch } from "node:fs";

const watcher = watch("/tmp");
watcher.close();
```

#### FSWatcher.ref

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>ref(): <span class="vael-tok-kw">this</span>;</code></pre>

Keep the event loop active while watching.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { watch } from "node:fs";

const watcher = watch("/tmp").unref().ref();
watcher.close();
```

#### FSWatcher.unref

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>unref(): <span class="vael-tok-kw">this</span>;</code></pre>

Allow the event loop to exit while watching.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { watch } from "node:fs";

const watcher = watch("/tmp").unref();
watcher.close();
```

### FileChangeInfo

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> FileChangeInfo {
  eventType: <span class="vael-tok-str">&quot;rename&quot;</span> | <span class="vael-tok-str">&quot;change&quot;</span>;
  filename: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;
}</code></pre>

Change event object yielded by `fs.promises.watch()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>eventType</code> </td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;rename&quot;</span> | <span class="vael-tok-str">&quot;change&quot;</span></code></td><td>Filesystem change event kind (<code>&quot;rename&quot;</code> or <code>&quot;change&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>filename</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span></code></td><td>Changed filename relative to the watched path, or <code>null</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

### FileHandle

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> FileHandle {
  <span class="vael-tok-kw">readonly</span> fd: <span class="vael-tok-kw">number</span>;
  read&lt;T <span class="vael-tok-kw">extends</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a>&gt;(
      buffer: T,
      offset?: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span>,
      length?: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span>,
      position?: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span>,
    ): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;{ bytesRead: <span class="vael-tok-kw">number</span>; buffer: T }&gt;;
  write&lt;T <span class="vael-tok-kw">extends</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a>&gt;(
      buffer: T,
      offset?: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span>,
      length?: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span>,
      position?: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span>,
    ): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;{ bytesWritten: <span class="vael-tok-kw">number</span>; buffer: T }&gt;;
  write(
      data: <span class="vael-tok-kw">string</span>,
      position?: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span>,
      encoding?: <a class="vael-type-link" href="#textencoding">TextEncoding</a>,
    ): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;{ bytesWritten: <span class="vael-tok-kw">number</span>; buffer: <span class="vael-tok-kw">string</span> }&gt;;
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

Promise-based open file descriptor wrapper returned by `promises.open()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>fd</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Underlying numeric file descriptor.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### FileHandle.read

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>read&lt;T <span class="vael-tok-kw">extends</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a>&gt;(
  buffer: T,
  offset?: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span>,
  length?: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span>,
  position?: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span>,
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;{ bytesRead: <span class="vael-tok-kw">number</span>; buffer: T }&gt;;</code></pre>

Read bytes from the file handle into `buffer`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>buffer</code></td><td><code class="vael-type-inline">T</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>offset</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>length</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>position</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;{ bytesRead: <span class="vael-tok-kw">number</span>; buffer: T }&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { promises } from "node:fs";

await using fh = await promises.open("/etc/hosts", "r");
const buf = new Uint8Array(64);
const { bytesRead } = await fh.read(buf, 0, buf.length, 0);
console.log(bytesRead);
```

#### FileHandle.write

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>write&lt;T <span class="vael-tok-kw">extends</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a>&gt;(
  buffer: T,
  offset?: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span>,
  length?: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span>,
  position?: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span>,
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;{ bytesWritten: <span class="vael-tok-kw">number</span>; buffer: T }&gt;;
write(
  data: <span class="vael-tok-kw">string</span>,
  position?: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span>,
  encoding?: <a class="vael-type-link" href="#textencoding">TextEncoding</a>,
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;{ bytesWritten: <span class="vael-tok-kw">number</span>; buffer: <span class="vael-tok-kw">string</span> }&gt;;</code></pre>

Write bytes from `buffer` to the file handle.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>write(buffer, offset?, length?, position?)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>buffer</code></td><td><code class="vael-type-inline">T</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>offset</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>length</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>position</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;{ bytesWritten: <span class="vael-tok-kw">number</span>; buffer: T }&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>write(data, position?, encoding?)</code></div><p>Write string <code>data</code> to the file handle.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>data</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>position</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>encoding</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#textencoding">TextEncoding</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;{ bytesWritten: <span class="vael-tok-kw">number</span>; buffer: <span class="vael-tok-kw">string</span> }&gt;</code></div></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { promises } from "node:fs";

await using fh = await promises.open("/tmp/vael-fh.bin", "w");
const { bytesWritten } = await fh.write(new Uint8Array([1, 2, 3]), 0, 3, 0);
console.log(bytesWritten); // 3
```

```ts
import { promises } from "node:fs";

await using fh = await promises.open("/tmp/vael-fh.txt", "w");
const { bytesWritten } = await fh.write("hello", 0, "utf8");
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
import { promises } from "node:fs";

await using fh = await promises.open("/etc/hosts", "r");
console.log((await fh.readFile()).byteLength);
```

```ts
import { promises } from "node:fs";

await using fh = await promises.open("/etc/hosts", "r");
console.log((await fh.readFile("utf8")).length);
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
import { promises } from "node:fs";

await using fh = await promises.open("/tmp/vael-fh-out.txt", "w");
await fh.writeFile("content", "utf8");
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
import { promises } from "node:fs";

await using fh = await promises.open("/tmp/vael-fh-log.txt", "a");
await fh.appendFile("entry\n", "utf8");
```

#### FileHandle.stat

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>stat(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#stats">Stats</a>&gt;;</code></pre>

Return `Stats` for the open file handle.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#stats">Stats</a>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { promises } from "node:fs";

await using fh = await promises.open("/etc/hosts", "r");
console.log((await fh.stat()).size);
```

#### FileHandle.sync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>sync(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Flush modified file data and metadata to disk.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { promises } from "node:fs";

await using fh = await promises.open("/tmp/vael-fh-sync.txt", "w");
await fh.writeFile("saved", "utf8");
await fh.sync();
```

#### FileHandle.datasync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>datasync(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Flush modified file data (without metadata) to disk.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { promises } from "node:fs";

await using fh = await promises.open("/tmp/vael-fh-dsync.txt", "w");
await fh.writeFile("saved", "utf8");
await fh.datasync();
```

#### FileHandle.truncate

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>truncate(len?: <span class="vael-tok-kw">number</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Truncate or extend the file to `len` bytes (default `0`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>len</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { promises } from "node:fs";

await using fh = await promises.open("/tmp/vael-fh-trunc.txt", "w+");
await fh.writeFile("abcdef", "utf8");
await fh.truncate(3);
```

#### FileHandle.chmod

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>chmod(mode: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Change file permissions on the open handle.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>mode</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { promises } from "node:fs";

await using fh = await promises.open("/tmp/vael-fh-mode.txt", "w");
await fh.chmod(0o640);
```

#### FileHandle.close

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>close(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Close the file handle.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { promises } from "node:fs";

const fh = await promises.open("/etc/hosts", "r");
await fh.close();
```

#### FileHandle.[Symbol.asyncDispose]

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>[Symbol.asyncDispose](): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Close the file handle automatically on `await using`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { promises } from "node:fs";

{
  await using fh = await promises.open("/etc/hosts", "r");
  console.log(fh.fd);
}
```

### FsPromises

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> FsPromises {
  readFile(path: <a class="vael-type-link" href="#pathinput">PathInput</a>, options?: { encoding?: <span class="vael-tok-kw">null</span> | <span class="vael-tok-kw">undefined</span> } | <span class="vael-tok-kw">null</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;;
  readFile(path: <a class="vael-type-link" href="#pathinput">PathInput</a>, options: <a class="vael-type-link" href="#textencoding">TextEncoding</a> | { encoding: <a class="vael-type-link" href="#textencoding">TextEncoding</a> }): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span>&gt;;
  writeFile(path: <a class="vael-type-link" href="#pathinput">PathInput</a>, data: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a>, options?: <a class="vael-type-link" href="#textencoding">TextEncoding</a> | <a class="vael-type-link" href="#writefileoptions">WriteFileOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
  appendFile(path: <a class="vael-type-link" href="#pathinput">PathInput</a>, data: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a>, options?: <a class="vael-type-link" href="#textencoding">TextEncoding</a> | <a class="vael-type-link" href="#writefileoptions">WriteFileOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
  stat(path: <a class="vael-type-link" href="#pathinput">PathInput</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#stats">Stats</a>&gt;;
  lstat(path: <a class="vael-type-link" href="#pathinput">PathInput</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#stats">Stats</a>&gt;;
  readdir(path: <a class="vael-type-link" href="#pathinput">PathInput</a>, options?: { withFileTypes?: <span class="vael-tok-kw">false</span>; recursive?: <span class="vael-tok-kw">boolean</span> }): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span>[]&gt;;
  readdir(path: <a class="vael-type-link" href="#pathinput">PathInput</a>, options: { withFileTypes: <span class="vael-tok-kw">true</span>; recursive?: <span class="vael-tok-kw">boolean</span> }): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#dirent">Dirent</a>[]&gt;;
  mkdir(path: <a class="vael-type-link" href="#pathinput">PathInput</a>, options?: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#mkdiroptions">MkdirOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
  rm(path: <a class="vael-type-link" href="#pathinput">PathInput</a>, options?: { recursive?: <span class="vael-tok-kw">boolean</span>; force?: <span class="vael-tok-kw">boolean</span> }): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
  unlink(path: <a class="vael-type-link" href="#pathinput">PathInput</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
  rename(oldPath: <a class="vael-type-link" href="#pathinput">PathInput</a>, newPath: <a class="vael-type-link" href="#pathinput">PathInput</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
  copyFile(src: <a class="vael-type-link" href="#pathinput">PathInput</a>, dest: <a class="vael-type-link" href="#pathinput">PathInput</a>, mode?: <span class="vael-tok-kw">number</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
  realpath(path: <a class="vael-type-link" href="#pathinput">PathInput</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span>&gt;;
  mkdtemp(prefix: <span class="vael-tok-kw">string</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span>&gt;;
  open(path: <a class="vael-type-link" href="#pathinput">PathInput</a>, flags?: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span>, mode?: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#filehandle">FileHandle</a>&gt;;
  access(path: <a class="vael-type-link" href="#pathinput">PathInput</a>, mode?: <span class="vael-tok-kw">number</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
  symlink(target: <a class="vael-type-link" href="#pathinput">PathInput</a>, path: <a class="vael-type-link" href="#pathinput">PathInput</a>, <span class="vael-tok-kw">type</span>?: <span class="vael-tok-str">&quot;dir&quot;</span> | <span class="vael-tok-str">&quot;file&quot;</span> | <span class="vael-tok-str">&quot;junction&quot;</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
  readlink(path: <a class="vael-type-link" href="#pathinput">PathInput</a>, options?: <a class="vael-type-link" href="#textencoding">TextEncoding</a> | { encoding?: <a class="vael-type-link" href="#textencoding">TextEncoding</a> } | <span class="vael-tok-kw">null</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span>&gt;;
  readlink(path: <a class="vael-type-link" href="#pathinput">PathInput</a>, options: <span class="vael-tok-str">&quot;buffer&quot;</span> | { encoding: <span class="vael-tok-str">&quot;buffer&quot;</span> }): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;;
  chmod(path: <a class="vael-type-link" href="#pathinput">PathInput</a>, mode: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
  cp(src: <a class="vael-type-link" href="#pathinput">PathInput</a>, dest: <a class="vael-type-link" href="#pathinput">PathInput</a>, options?: <a class="vael-type-link" href="#cpoptions">CpOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
  truncate(path: <a class="vael-type-link" href="#pathinput">PathInput</a>, len?: <span class="vael-tok-kw">number</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
  watch(filename: <a class="vael-type-link" href="#pathinput">PathInput</a>, options?: <a class="vael-type-link" href="#watchoptions">WatchOptions</a> | <a class="vael-type-link" href="#textencoding">TextEncoding</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/AsyncIterator" target="_blank" rel="noopener">AsyncIterableIterator</a>&lt;<a class="vael-type-link" href="#filechangeinfo">FileChangeInfo</a>&gt;;
  <span class="vael-tok-kw">readonly</span> constants: <a class="vael-type-link" href="#fsconstants">FsConstants</a>;
  utimes(path: <a class="vael-type-link" href="#pathinput">PathInput</a>, atime: <a class="vael-type-link" href="#timelike">TimeLike</a>, mtime: <a class="vael-type-link" href="#timelike">TimeLike</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
}</code></pre>

Promise-based filesystem API exposed as `fs.promises`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>constants</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#fsconstants">FsConstants</a></code></td><td>Filesystem access and copy mode constants.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### FsPromises.readFile

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>readFile(path: <a class="vael-type-link" href="#pathinput">PathInput</a>, options?: { encoding?: <span class="vael-tok-kw">null</span> | <span class="vael-tok-kw">undefined</span> } | <span class="vael-tok-kw">null</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;;
readFile(path: <a class="vael-type-link" href="#pathinput">PathInput</a>, options: <a class="vael-type-link" href="#textencoding">TextEncoding</a> | { encoding: <a class="vael-type-link" href="#textencoding">TextEncoding</a> }): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span>&gt;;</code></pre>

Asynchronously read the entire contents of `path` as bytes.

Asynchronously read the entire contents of `path` as an encoded string.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#pathinput">PathInput</a></code></td><td>Filesystem path or <code>file://</code> URL.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">{ encoding?: <span class="vael-tok-kw">null</span> | <span class="vael-tok-kw">undefined</span> } | <span class="vael-tok-kw">null</span> | <a class="vael-type-link" href="#textencoding">TextEncoding</a> | { encoding: <a class="vael-type-link" href="#textencoding">TextEncoding</a> }</code></td><td>Optional object with <code>encoding: null | undefined</code> (or <code>null</code>).<br><br>Encoding name or <code>{ encoding }</code> object.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><ul class="vael-api-throws"><li><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;</code> — Promise resolving to a <code>Buffer</code> (<code>Uint8Array</code> subclass) with the file bytes.</li><li><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span>&gt;</code> — Promise resolving to the decoded string contents.</li></ul></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on invalid <code>path</code> or <code>options</code> types.<br><br>on invalid argument types or unknown encoding (<code>ERR_UNKNOWN_ENCODING</code>).</li><li><code>Error</code> — with <code>code</code> <code>&quot;ENOENT&quot;</code>, <code>&quot;EACCES&quot;</code>, <code>&quot;EISDIR&quot;</code>, <code>&quot;EINVAL&quot;</code>, <code>&quot;ERR_FS_FILE_TOO_LARGE&quot;</code>, or <code>&quot;EIO&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { promises } from "node:fs";

const bytes = await promises.readFile("/etc/hosts");
console.log(bytes.byteLength);
```

```ts
import { promises } from "node:fs";

const text = await promises.readFile("/etc/hosts", "utf8");
console.log(text.length);
```

#### FsPromises.writeFile

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>writeFile(path: <a class="vael-type-link" href="#pathinput">PathInput</a>, data: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a>, options?: <a class="vael-type-link" href="#textencoding">TextEncoding</a> | <a class="vael-type-link" href="#writefileoptions">WriteFileOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Asynchronously write `data` to `path`, replacing the file if it already exists.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#pathinput">PathInput</a></code></td><td>Destination filesystem path or <code>file://</code> URL.</td></tr><tr><td><code>data</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a></code></td><td>String or byte view to write.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#textencoding">TextEncoding</a> | <a class="vael-type-link" href="#writefileoptions">WriteFileOptions</a></code></td><td>Encoding for string <code>data</code> (default <code>&quot;utf8&quot;</code>) or options object.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code> — Promise resolving when the write completes.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on invalid argument types or unknown encoding (<code>ERR_UNKNOWN_ENCODING</code>).</li><li><code>Error</code> — with <code>code</code> <code>&quot;ENOENT&quot;</code>, <code>&quot;EACCES&quot;</code>, <code>&quot;EISDIR&quot;</code>, <code>&quot;EINVAL&quot;</code>, or <code>&quot;EIO&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { promises } from "node:fs";

await promises.writeFile("/tmp/vael-out.txt", "hello", "utf8");
```

#### FsPromises.appendFile

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>appendFile(path: <a class="vael-type-link" href="#pathinput">PathInput</a>, data: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a>, options?: <a class="vael-type-link" href="#textencoding">TextEncoding</a> | <a class="vael-type-link" href="#writefileoptions">WriteFileOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Asynchronously append `data` to `path`, creating the file if it does not exist.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#pathinput">PathInput</a></code></td><td>Destination filesystem path or <code>file://</code> URL.</td></tr><tr><td><code>data</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a></code></td><td>String or byte view to append.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#textencoding">TextEncoding</a> | <a class="vael-type-link" href="#writefileoptions">WriteFileOptions</a></code></td><td>Encoding for string <code>data</code> (default <code>&quot;utf8&quot;</code>) or options object.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code> — Promise resolving when the append completes.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on invalid argument types or unknown encoding (<code>ERR_UNKNOWN_ENCODING</code>).</li><li><code>Error</code> — with <code>code</code> <code>&quot;ENOENT&quot;</code>, <code>&quot;EACCES&quot;</code>, <code>&quot;EISDIR&quot;</code>, <code>&quot;EINVAL&quot;</code>, or <code>&quot;EIO&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { promises } from "node:fs";

await promises.appendFile("/tmp/vael-log.txt", "line\n", "utf8");
```

#### FsPromises.stat

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>stat(path: <a class="vael-type-link" href="#pathinput">PathInput</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#stats">Stats</a>&gt;;</code></pre>

Asynchronously return `Stats` for `path`, following symbolic links.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#pathinput">PathInput</a></code></td><td>Filesystem path or <code>file://</code> URL.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#stats">Stats</a>&gt;</code> — Promise resolving to <code>Stats</code> for the resolved target.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>path</code> has an invalid type.</li><li><code>Error</code> — with <code>code</code> <code>&quot;ENOENT&quot;</code>, <code>&quot;EACCES&quot;</code>, <code>&quot;EINVAL&quot;</code>, or <code>&quot;EIO&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { promises } from "node:fs";

const s = await promises.stat("/tmp");
console.log(s.isDirectory());
```

#### FsPromises.lstat

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>lstat(path: <a class="vael-type-link" href="#pathinput">PathInput</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#stats">Stats</a>&gt;;</code></pre>

Asynchronously return `Stats` for `path`, without following symbolic links.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#pathinput">PathInput</a></code></td><td>Filesystem path or <code>file://</code> URL.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#stats">Stats</a>&gt;</code> — Promise resolving to <code>Stats</code> for the entry itself.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>path</code> has an invalid type.</li><li><code>Error</code> — with <code>code</code> <code>&quot;ENOENT&quot;</code>, <code>&quot;EACCES&quot;</code>, <code>&quot;EINVAL&quot;</code>, or <code>&quot;EIO&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { promises } from "node:fs";

const s = await promises.lstat("/tmp");
console.log(s.isSymbolicLink());
```

#### FsPromises.readdir

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>readdir(path: <a class="vael-type-link" href="#pathinput">PathInput</a>, options?: { withFileTypes?: <span class="vael-tok-kw">false</span>; recursive?: <span class="vael-tok-kw">boolean</span> }): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span>[]&gt;;
readdir(path: <a class="vael-type-link" href="#pathinput">PathInput</a>, options: { withFileTypes: <span class="vael-tok-kw">true</span>; recursive?: <span class="vael-tok-kw">boolean</span> }): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#dirent">Dirent</a>[]&gt;;</code></pre>

Asynchronously read directory entry names.

Asynchronously read directory entries as `Dirent` objects.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#pathinput">PathInput</a></code></td><td>Directory path or <code>file://</code> URL.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">{ withFileTypes?: <span class="vael-tok-kw">false</span>; recursive?: <span class="vael-tok-kw">boolean</span> } | { withFileTypes: <span class="vael-tok-kw">true</span>; recursive?: <span class="vael-tok-kw">boolean</span> }</code></td><td>Optional <code>{ withFileTypes?: false }</code>.<br><br><code>{ withFileTypes: true }</code>.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><ul class="vael-api-throws"><li><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span>[]&gt;</code> — Promise resolving to an array of entry name strings.</li><li><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#dirent">Dirent</a>[]&gt;</code> — Promise resolving to an array of <code>Dirent</code> entries.</li></ul></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>path</code> has an invalid type.</li><li><code>Error</code> — with <code>code</code> <code>&quot;ENOENT&quot;</code>, <code>&quot;ENOTDIR&quot;</code>, <code>&quot;EACCES&quot;</code>, <code>&quot;EINVAL&quot;</code>, or <code>&quot;EIO&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { promises } from "node:fs";

const names = await promises.readdir("/tmp");
console.log(names.length);
```

```ts
import { promises } from "node:fs";

const entries = await promises.readdir("/tmp", { withFileTypes: true });
console.log(entries.map((e) => e.name));
```

#### FsPromises.mkdir

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>mkdir(path: <a class="vael-type-link" href="#pathinput">PathInput</a>, options?: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#mkdiroptions">MkdirOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Asynchronously create a directory at `path`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#pathinput">PathInput</a></code></td><td>Directory path or <code>file://</code> URL.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#mkdiroptions">MkdirOptions</a></code></td><td>Set <code>recursive: true</code> to create missing parent directories and ignore existing directories.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code> — Promise resolving when the directory exists.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>path</code> has an invalid type.</li><li><code>Error</code> — with <code>code</code> <code>&quot;EEXIST&quot;</code>, <code>&quot;ENOENT&quot;</code>, <code>&quot;EACCES&quot;</code>, <code>&quot;EINVAL&quot;</code>, or <code>&quot;EIO&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { promises } from "node:fs";

await promises.mkdir("/tmp/vael-dir/sub", { recursive: true });
```

#### FsPromises.rm

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>rm(path: <a class="vael-type-link" href="#pathinput">PathInput</a>, options?: { recursive?: <span class="vael-tok-kw">boolean</span>; force?: <span class="vael-tok-kw">boolean</span> }): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Asynchronously remove files and directories at `path`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#pathinput">PathInput</a></code></td><td>Target path or <code>file://</code> URL.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">{ recursive?: <span class="vael-tok-kw">boolean</span>; force?: <span class="vael-tok-kw">boolean</span> }</code></td><td>Set <code>recursive: true</code> to delete directories and <code>force: true</code> to ignore missing paths (<code>ENOENT</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code> — Promise resolving when removal completes.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>path</code> has an invalid type.</li><li><code>Error</code> — with <code>code</code> <code>&quot;ENOENT&quot;</code> (unless <code>force: true</code>), <code>&quot;EISDIR&quot;</code>, <code>&quot;ENOTEMPTY&quot;</code>, <code>&quot;EACCES&quot;</code>, <code>&quot;EINVAL&quot;</code>, or <code>&quot;EIO&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { promises } from "node:fs";

await promises.rm("/tmp/vael-dir", { recursive: true, force: true });
```

#### FsPromises.unlink

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>unlink(path: <a class="vael-type-link" href="#pathinput">PathInput</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Asynchronously remove a file or symbolic link at `path`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#pathinput">PathInput</a></code></td><td>File or symlink path or <code>file://</code> URL.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code> — Promise resolving when the entry is removed.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>path</code> has an invalid type.</li><li><code>Error</code> — with <code>code</code> <code>&quot;ENOENT&quot;</code>, <code>&quot;EISDIR&quot;</code>, <code>&quot;EACCES&quot;</code>, <code>&quot;EINVAL&quot;</code>, or <code>&quot;EIO&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { promises } from "node:fs";

await promises.writeFile("/tmp/vael-del.txt", "bye");
await promises.unlink("/tmp/vael-del.txt");
```

#### FsPromises.rename

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>rename(oldPath: <a class="vael-type-link" href="#pathinput">PathInput</a>, newPath: <a class="vael-type-link" href="#pathinput">PathInput</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Asynchronously rename `oldPath` to `newPath`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>oldPath</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#pathinput">PathInput</a></code></td><td>Existing source path or <code>file://</code> URL.</td></tr><tr><td><code>newPath</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#pathinput">PathInput</a></code></td><td>Destination path or <code>file://</code> URL.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code> — Promise resolving when the rename completes.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>oldPath</code> or <code>newPath</code> has an invalid type.</li><li><code>Error</code> — with <code>code</code> <code>&quot;ENOENT&quot;</code>, <code>&quot;EACCES&quot;</code>, <code>&quot;EINVAL&quot;</code>, or <code>&quot;EIO&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { promises } from "node:fs";

await promises.writeFile("/tmp/vael-a.txt", "data");
await promises.rename("/tmp/vael-a.txt", "/tmp/vael-b.txt");
```

#### FsPromises.copyFile

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>copyFile(src: <a class="vael-type-link" href="#pathinput">PathInput</a>, dest: <a class="vael-type-link" href="#pathinput">PathInput</a>, mode?: <span class="vael-tok-kw">number</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Asynchronously copy `src` to `dest`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>src</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#pathinput">PathInput</a></code></td><td>Source file path or <code>file://</code> URL.</td></tr><tr><td><code>dest</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#pathinput">PathInput</a></code></td><td>Destination file path or <code>file://</code> URL.</td></tr><tr><td><code>mode</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Optional bitmask (pass <code>constants.COPYFILE_EXCL</code> to fail with <code>EEXIST</code> if <code>dest</code> exists).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code> — Promise resolving when the copy completes.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>src</code> or <code>dest</code> has an invalid type.</li><li><code>Error</code> — with <code>code</code> <code>&quot;ENOENT&quot;</code>, <code>&quot;EEXIST&quot;</code>, <code>&quot;EACCES&quot;</code>, <code>&quot;EINVAL&quot;</code>, or <code>&quot;EIO&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { constants, promises } from "node:fs";

await promises.writeFile("/tmp/vael-src.txt", "copy");
await promises.copyFile("/tmp/vael-src.txt", "/tmp/vael-dst.txt", constants.COPYFILE_EXCL);
```

#### FsPromises.realpath

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>realpath(path: <a class="vael-type-link" href="#pathinput">PathInput</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span>&gt;;</code></pre>

Asynchronously compute the canonical pathname for `path`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#pathinput">PathInput</a></code></td><td>Path or <code>file://</code> URL to resolve.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span>&gt;</code> — Promise resolving to the canonicalized path string.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>path</code> has an invalid type.</li><li><code>Error</code> — with <code>code</code> <code>&quot;ENOENT&quot;</code>, <code>&quot;EACCES&quot;</code>, <code>&quot;EINVAL&quot;</code>, or <code>&quot;EIO&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { promises } from "node:fs";

console.log(await promises.realpath("/tmp"));
```

#### FsPromises.mkdtemp

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>mkdtemp(prefix: <span class="vael-tok-kw">string</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span>&gt;;</code></pre>

Asynchronously create a unique temporary directory starting with `prefix`.

Appends 6 random alphanumeric characters to `prefix` and creates the
directory (mode `0o700` on Unix). The parent directory must already exist.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>prefix</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Path prefix for the new temporary directory.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span>&gt;</code> — Promise resolving to the path of the created directory.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>prefix</code> is not a string.</li><li><code>Error</code> — with <code>code</code> <code>&quot;EINVAL&quot;</code> (empty/NUL prefix), <code>&quot;ENOENT&quot;</code>, <code>&quot;EACCES&quot;</code>, or <code>&quot;EIO&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { promises } from "node:fs";

const dir = await promises.mkdtemp("/tmp/vael-");
console.log(dir);
await promises.rm(dir, { recursive: true, force: true });
```

#### FsPromises.open

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>open(path: <a class="vael-type-link" href="#pathinput">PathInput</a>, flags?: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span>, mode?: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#filehandle">FileHandle</a>&gt;;</code></pre>

Asynchronously open `path` and return a `FileHandle`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#pathinput">PathInput</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>flags</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>mode</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#filehandle">FileHandle</a>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { promises } from "node:fs";

await using fh = await promises.open("/etc/hosts", "r");
console.log(fh.fd);
```

#### FsPromises.access

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>access(path: <a class="vael-type-link" href="#pathinput">PathInput</a>, mode?: <span class="vael-tok-kw">number</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Asynchronously test user permissions for `path`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#pathinput">PathInput</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>mode</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { constants, promises } from "node:fs";

await promises.access("/etc/hosts", constants.R_OK);
```

#### FsPromises.symlink

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>symlink(target: <a class="vael-type-link" href="#pathinput">PathInput</a>, path: <a class="vael-type-link" href="#pathinput">PathInput</a>, <span class="vael-tok-kw">type</span>?: <span class="vael-tok-str">&quot;dir&quot;</span> | <span class="vael-tok-str">&quot;file&quot;</span> | <span class="vael-tok-str">&quot;junction&quot;</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Asynchronously create a symbolic link at `path` pointing to `target`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>target</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#pathinput">PathInput</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>path</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#pathinput">PathInput</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>type</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;dir&quot;</span> | <span class="vael-tok-str">&quot;file&quot;</span> | <span class="vael-tok-str">&quot;junction&quot;</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { promises } from "node:fs";

await promises.symlink("/etc/hosts", "/tmp/vael-hosts-sym", "file");
```

#### FsPromises.readlink

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>readlink(path: <a class="vael-type-link" href="#pathinput">PathInput</a>, options?: <a class="vael-type-link" href="#textencoding">TextEncoding</a> | { encoding?: <a class="vael-type-link" href="#textencoding">TextEncoding</a> } | <span class="vael-tok-kw">null</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span>&gt;;
readlink(path: <a class="vael-type-link" href="#pathinput">PathInput</a>, options: <span class="vael-tok-str">&quot;buffer&quot;</span> | { encoding: <span class="vael-tok-str">&quot;buffer&quot;</span> }): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;;</code></pre>

Asynchronously read the target of the symbolic link at `path`.

Asynchronously read the target of the symbolic link at `path` as bytes.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#pathinput">PathInput</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#textencoding">TextEncoding</a> | { encoding?: <a class="vael-type-link" href="#textencoding">TextEncoding</a> } | <span class="vael-tok-kw">null</span> | <span class="vael-tok-str">&quot;buffer&quot;</span> | { encoding: <span class="vael-tok-str">&quot;buffer&quot;</span> }</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><ul class="vael-api-throws"><li><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span>&gt;</code></li><li><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;</code></li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { promises } from "node:fs";

console.log(await promises.readlink("/tmp/vael-hosts-sym"));
```

```ts
import { promises } from "node:fs";

const raw = await promises.readlink("/tmp/vael-hosts-sym", "buffer");
console.log(raw.byteLength);
```

#### FsPromises.chmod

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>chmod(path: <a class="vael-type-link" href="#pathinput">PathInput</a>, mode: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Asynchronously change the permissions of `path`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#pathinput">PathInput</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>mode</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { promises } from "node:fs";

await promises.writeFile("/tmp/vael-run.sh", "#!/bin/sh\n");
await promises.chmod("/tmp/vael-run.sh", 0o755);
```

#### FsPromises.cp

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>cp(src: <a class="vael-type-link" href="#pathinput">PathInput</a>, dest: <a class="vael-type-link" href="#pathinput">PathInput</a>, options?: <a class="vael-type-link" href="#cpoptions">CpOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Asynchronously copy files or directories from `src` to `dest`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>src</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#pathinput">PathInput</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>dest</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#pathinput">PathInput</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#cpoptions">CpOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { promises } from "node:fs";

await promises.cp("/tmp/vael-src", "/tmp/vael-dst", { recursive: true });
```

#### FsPromises.truncate

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>truncate(path: <a class="vael-type-link" href="#pathinput">PathInput</a>, len?: <span class="vael-tok-kw">number</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Asynchronously truncate (or extend) the file at `path` to `len` bytes.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#pathinput">PathInput</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>len</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { promises } from "node:fs";

await promises.writeFile("/tmp/vael-trim.txt", "hello world");
await promises.truncate("/tmp/vael-trim.txt", 5);
```

#### FsPromises.watch

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>watch(filename: <a class="vael-type-link" href="#pathinput">PathInput</a>, options?: <a class="vael-type-link" href="#watchoptions">WatchOptions</a> | <a class="vael-type-link" href="#textencoding">TextEncoding</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/AsyncIterator" target="_blank" rel="noopener">AsyncIterableIterator</a>&lt;<a class="vael-type-link" href="#filechangeinfo">FileChangeInfo</a>&gt;;</code></pre>

Asynchronously watch `filename` for filesystem changes.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>filename</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#pathinput">PathInput</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#watchoptions">WatchOptions</a> | <a class="vael-type-link" href="#textencoding">TextEncoding</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/AsyncIterator" target="_blank" rel="noopener">AsyncIterableIterator</a>&lt;<a class="vael-type-link" href="#filechangeinfo">FileChangeInfo</a>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { promises } from "node:fs";

const ac = new AbortController();
for await (const ev of promises.watch("/tmp", { signal: ac.signal })) {
  console.log(ev.eventType, ev.filename);
  ac.abort();
}
```

#### FsPromises.utimes

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.12</span></div>
<pre class="vael-sig"><code>utimes(path: <a class="vael-type-link" href="#pathinput">PathInput</a>, atime: <a class="vael-type-link" href="#timelike">TimeLike</a>, mtime: <a class="vael-type-link" href="#timelike">TimeLike</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Change the access and modification times of `path`, following symbolic links.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#pathinput">PathInput</a></code></td><td>File path, <code>Uint8Array</code> / <code>Buffer</code>, or <code>file://</code> URL.</td></tr><tr><td><code>atime</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#timelike">TimeLike</a></code></td><td>Access time as a <code>Date</code>, Unix seconds, or numeric string.</td></tr><tr><td><code>mtime</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#timelike">TimeLike</a></code></td><td>Modification time as a <code>Date</code>, Unix seconds, or numeric string.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code> — Promise resolving when the timestamps are updated.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — with <code>code</code> <code>&quot;ERR_INVALID_ARG_TYPE&quot;</code> for an invalid path or time type.</li><li><code>RangeError</code> — with <code>code</code> <code>&quot;ERR_OUT_OF_RANGE&quot;</code> for <code>NaN</code> or non-finite times.</li><li><code>Error</code> — with <code>code</code> <code>&quot;ENOENT&quot;</code>, <code>&quot;EACCES&quot;</code>, <code>&quot;EINVAL&quot;</code>, or <code>&quot;EIO&quot;</code>. Directory timestamps may throw <code>&quot;EACCES&quot;</code> on Windows. Available on <code>vjs</code> and native <code>vjs-lite</code>. Not available on <code>wasm32</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { promises } from "node:fs";

await promises.writeFile("/tmp/vael-utimes.txt", "t");
await promises.utimes("/tmp/vael-utimes.txt", new Date(), new Date());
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

`Buffer` from `node:buffer` is a `Uint8Array` subclass and is accepted.
`SharedArrayBuffer` views and non-`Uint8Array` typed-array views throw
`TypeError` with `code` `"ERR_INVALID_ARG_TYPE"`. A `Uint8Array` / `Buffer`
that is not valid UTF-8, or that contains a NUL byte, throws `TypeError`
with `code` `"ERR_INVALID_ARG_VALUE"`. Empty paths and string paths
containing a NUL byte throw `Error` with `code` `"EINVAL"`.

Available on `vjs` and native `vjs-lite`. Not available on `wasm32`.

### PathLike

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.12</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> PathLike = <a class="vael-type-link" href="#pathinput">PathInput</a>;</code></pre>

Alias of PathInput. Accepts a string, `Uint8Array` / `Buffer`, or `file://` URL.

Available on `vjs` and native `vjs-lite`. Not available on `wasm32`.

### TimeLike

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.12</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> TimeLike = <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date" target="_blank" rel="noopener">Date</a> | <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">string</span>;</code></pre>

Timestamp accepted by `utimes` / `utimesSync`: a `Date`, a finite Unix-seconds
number (fractional seconds allowed), or a numeric string.

Available on `vjs` and native `vjs-lite`. Not available on `wasm32`.

### FsCallback

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.12</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> FsCallback&lt;T = <span class="vael-tok-kw">undefined</span>&gt; = (err: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, result?: T) =&gt; <span class="vael-tok-kw">void</span>;</code></pre>

Node-style callback invoked with an error or a result.

### TransferCallback

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> TransferCallback&lt;T&gt; = (error: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, bytes: <span class="vael-tok-kw">number</span>, buffer: T) =&gt; <span class="vael-tok-kw">void</span>;</code></pre>

Transfer completion; I/O failure reports an error, zero bytes, and the original input.

### WatchListener

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> WatchListener = (eventType: <span class="vael-tok-str">&quot;rename&quot;</span> | <span class="vael-tok-str">&quot;change&quot;</span>, filename: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>) =&gt; <span class="vael-tok-kw">void</span>;</code></pre>

Listener callback invoked by `fs.watch()`.

## Constants

### constants

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> constants: <a class="vael-type-link" href="#fsconstants">FsConstants</a>;</code></pre>

Filesystem access and copy mode constants.

### promises

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> promises: <a class="vael-type-link" href="#fspromises">FsPromises</a>;</code></pre>

Promise-based filesystem API (`node:fs/promises`).

## Default Export

### default export

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">default</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">const</span> _default: {
  <span class="vael-tok-cmt">/** Synchronously read file contents. @since 0.0.0-alpha.0 */</span>
  readFileSync: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#readfilesync">readFileSync</a>;
  <span class="vael-tok-cmt">/** Synchronously write file contents. @since 0.0.0-alpha.0 */</span>
  writeFileSync: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#writefilesync">writeFileSync</a>;
  <span class="vael-tok-cmt">/** Synchronously append file contents. @since 0.0.0-alpha.0 */</span>
  appendFileSync: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#appendfilesync">appendFileSync</a>;
  <span class="vael-tok-cmt">/** Synchronously test whether a path exists. @since 0.0.0-alpha.0 */</span>
  existsSync: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#existssync">existsSync</a>;
  <span class="vael-tok-cmt">/** Synchronously stat a path, following symlinks. @since 0.0.0-alpha.0 */</span>
  statSync: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#statsync">statSync</a>;
  <span class="vael-tok-cmt">/** Synchronously stat a path without following symlinks. @since 0.0.0-alpha.0 */</span>
  lstatSync: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#lstatsync">lstatSync</a>;
  <span class="vael-tok-cmt">/** Synchronously read directory entries. @since 0.0.0-alpha.0 */</span>
  readdirSync: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#readdirsync">readdirSync</a>;
  <span class="vael-tok-cmt">/** Synchronously create a directory. @since 0.0.0-alpha.0 */</span>
  mkdirSync: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#mkdirsync">mkdirSync</a>;
  <span class="vael-tok-cmt">/** Synchronously remove files or directories. @since 0.0.0-alpha.0 */</span>
  rmSync: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#rmsync">rmSync</a>;
  <span class="vael-tok-cmt">/** Synchronously remove a file or symlink. @since 0.0.0-alpha.0 */</span>
  unlinkSync: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#unlinksync">unlinkSync</a>;
  <span class="vael-tok-cmt">/** Synchronously rename a file or directory. @since 0.0.0-alpha.0 */</span>
  renameSync: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#renamesync">renameSync</a>;
  <span class="vael-tok-cmt">/** Synchronously copy a file. @since 0.0.0-alpha.0 */</span>
  copyFileSync: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#copyfilesync">copyFileSync</a>;
  <span class="vael-tok-cmt">/** Synchronously canonicalize a path. @since 0.0.0-alpha.0 */</span>
  realpathSync: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#realpathsync">realpathSync</a>;
  <span class="vael-tok-cmt">/** Synchronously create a unique temporary directory. @since 0.0.0-alpha.0 */</span>
  mkdtempSync: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#mkdtempsync">mkdtempSync</a>;
  <span class="vael-tok-cmt">/** Synchronously open a file descriptor. @since 0.0.0-alpha.2 */</span>
  openSync: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#opensync">openSync</a>;
  <span class="vael-tok-cmt">/** Open a file descriptor and report it by callback. @since 0.0.0-alpha.16 */</span>
  open: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#open">open</a>;
  <span class="vael-tok-cmt">/** Synchronously read from a file descriptor. @since 0.0.0-alpha.2 */</span>
  readSync: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#readsync">readSync</a>;
  <span class="vael-tok-cmt">/** Callback-based descriptor read. */</span>
  read: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#read">read</a>;
  <span class="vael-tok-cmt">/** Synchronously write to a file descriptor. @since 0.0.0-alpha.2 */</span>
  writeSync: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#writesync">writeSync</a>;
  <span class="vael-tok-cmt">/** Callback-based descriptor write. */</span>
  write: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#write">write</a>;
  <span class="vael-tok-cmt">/** Synchronously close a file descriptor. @since 0.0.0-alpha.2 */</span>
  closeSync: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#closesync">closeSync</a>;
  <span class="vael-tok-cmt">/** Asynchronously close a descriptor. */</span>
  close: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#close">close</a>;
  <span class="vael-tok-cmt">/** Synchronously stat an open file descriptor. @since 0.0.0-alpha.2 */</span>
  fstatSync: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#fstatsync">fstatSync</a>;
  <span class="vael-tok-cmt">/** Asynchronously stat a descriptor. */</span>
  fstat: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#fstat">fstat</a>;
  <span class="vael-tok-cmt">/** Synchronously flush a file descriptor to disk. @since 0.0.0-alpha.2 */</span>
  fsyncSync: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#fsyncsync">fsyncSync</a>;
  <span class="vael-tok-cmt">/** Asynchronously flush a descriptor. */</span>
  fsync: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#fsync">fsync</a>;
  <span class="vael-tok-cmt">/** Synchronously truncate an open file descriptor. @since 0.0.0-alpha.2 */</span>
  ftruncateSync: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#ftruncatesync">ftruncateSync</a>;
  <span class="vael-tok-cmt">/** Asynchronously resize a descriptor's file. */</span>
  ftruncate: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#ftruncate">ftruncate</a>;
  <span class="vael-tok-cmt">/** Synchronously truncate a file path. @since 0.0.0-alpha.2 */</span>
  truncateSync: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#truncatesync">truncateSync</a>;
  <span class="vael-tok-cmt">/** Asynchronously resize a file. */</span>
  truncate: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#truncate">truncate</a>;
  <span class="vael-tok-cmt">/** Synchronously test file accessibility. @since 0.0.0-alpha.2 */</span>
  accessSync: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#accesssync">accessSync</a>;
  <span class="vael-tok-cmt">/** Synchronously create a symbolic link. @since 0.0.0-alpha.2 */</span>
  symlinkSync: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#symlinksync">symlinkSync</a>;
  <span class="vael-tok-cmt">/** Asynchronously create a symbolic link. */</span>
  symlink: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#symlink">symlink</a>;
  <span class="vael-tok-cmt">/** Synchronously read a symbolic link target. @since 0.0.0-alpha.2 */</span>
  readlinkSync: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#readlinksync">readlinkSync</a>;
  <span class="vael-tok-cmt">/** Asynchronously read a symbolic link target. */</span>
  readlink: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#readlink">readlink</a>;
  <span class="vael-tok-cmt">/** Synchronously change file permissions. @since 0.0.0-alpha.2 */</span>
  chmodSync: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#chmodsync">chmodSync</a>;
  <span class="vael-tok-cmt">/** Asynchronously change file permissions. */</span>
  chmod: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#chmod">chmod</a>;
  <span class="vael-tok-cmt">/** Synchronously copy files or directories. @since 0.0.0-alpha.2 */</span>
  cpSync: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#cpsync">cpSync</a>;
  <span class="vael-tok-cmt">/** Asynchronously copy a file or tree. */</span>
  cp: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#cp">cp</a>;
  <span class="vael-tok-cmt">/** Open a readable file stream. @since 0.0.0-alpha.2 */</span>
  createReadStream: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#createreadstream">createReadStream</a>;
  <span class="vael-tok-cmt">/** Open a writable file stream. @since 0.0.0-alpha.2 */</span>
  createWriteStream: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#createwritestream">createWriteStream</a>;
  <span class="vael-tok-cmt">/** Watch a file or directory for changes. @since 0.0.0-alpha.2 */</span>
  watch: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#watch">watch</a>;
  <span class="vael-tok-cmt">/** Synchronously change file timestamps. @since 0.0.0-alpha.12 */</span>
  utimesSync: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#utimessync">utimesSync</a>;
  <span class="vael-tok-cmt">/** Callback form of `readFile`. @since 0.0.0-alpha.12 */</span>
  readFile: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#readfile">readFile</a>;
  <span class="vael-tok-cmt">/** Callback form of `writeFile`. @since 0.0.0-alpha.12 */</span>
  writeFile: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#writefile">writeFile</a>;
  <span class="vael-tok-cmt">/** Callback form of `appendFile`. @since 0.0.0-alpha.12 */</span>
  appendFile: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#appendfile">appendFile</a>;
  <span class="vael-tok-cmt">/** Callback form of `stat`. @since 0.0.0-alpha.12 */</span>
  stat: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#stat">stat</a>;
  <span class="vael-tok-cmt">/** Callback form of `lstat`. @since 0.0.0-alpha.12 */</span>
  lstat: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#lstat">lstat</a>;
  <span class="vael-tok-cmt">/** Callback form of `mkdir`. @since 0.0.0-alpha.12 */</span>
  mkdir: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#mkdir">mkdir</a>;
  <span class="vael-tok-cmt">/** Callback form of `readdir`. @since 0.0.0-alpha.12 */</span>
  readdir: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#readdir">readdir</a>;
  <span class="vael-tok-cmt">/** Callback form of `access`. @since 0.0.0-alpha.12 */</span>
  access: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#access">access</a>;
  <span class="vael-tok-cmt">/** Callback form of `mkdtemp`. @since 0.0.0-alpha.12 */</span>
  mkdtemp: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#mkdtemp">mkdtemp</a>;
  <span class="vael-tok-cmt">/** Callback form of `rm`. @since 0.0.0-alpha.12 */</span>
  rm: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#rm">rm</a>;
  <span class="vael-tok-cmt">/** Callback form of `unlink`. @since 0.0.0-alpha.12 */</span>
  unlink: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#unlink">unlink</a>;
  <span class="vael-tok-cmt">/** Callback form of `rename`. @since 0.0.0-alpha.12 */</span>
  rename: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#rename">rename</a>;
  <span class="vael-tok-cmt">/** Callback form of `copyFile`. @since 0.0.0-alpha.12 */</span>
  copyFile: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#copyfile">copyFile</a>;
  <span class="vael-tok-cmt">/** Callback form of `realpath`. @since 0.0.0-alpha.12 */</span>
  realpath: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#realpath">realpath</a>;
  <span class="vael-tok-cmt">/** Callback form of `utimes`. @since 0.0.0-alpha.12 */</span>
  utimes: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#utimes">utimes</a>;
  <span class="vael-tok-cmt">/** Filesystem access and copy mode constants. @since 0.0.0-alpha.0 */</span>
  <span class="vael-tok-kw">readonly</span> constants: <a class="vael-type-link" href="#fsconstants">FsConstants</a>;
  <span class="vael-tok-cmt">/** Promise-based filesystem API (`node:fs/promises`). @since 0.0.0-alpha.0 */</span>
  <span class="vael-tok-kw">readonly</span> promises: <a class="vael-type-link" href="#fspromises">FsPromises</a>;
};
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">default</span> _default;</code></pre>

Default export object providing all `node:fs` functions, `constants`, and `promises`.
