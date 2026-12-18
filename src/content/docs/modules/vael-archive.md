---
title: "vael:archive"
description: "Hardened archive creation, listing, reading, and extraction (`tar`, `tar.gz`, `tar.zst`, `tar.xz`, `tar.bz2`, `zip`)."
---

Hardened archive creation, listing, reading, and extraction (`tar`, `tar.gz`,
`tar.zst`, `tar.xz`, `tar.bz2`, `zip`).

Available in both `vjs` (`vaeljs`) and native `vjs-lite` (`vaeljs-lite`)
with both synchronous and async worker-thread APIs (`create`, `extract`,
`list`, `readEntry`); not available on `wasm32`. Never installed on
`globalThis` — import explicitly from `"vael:archive"`.

Enforces path-traversal rejection, symlink/hardlink/special-entry blocking,
bounded streaming decompression, and compression-bomb ratio detection
(`VAEL_ARCHIVE_ZIP_BOMB`). XZ decompression additionally caps the LZMA2
dictionary memory a block may declare (72 MiB ceiling, checked before
allocation), so a crafted tiny `.tar.xz` declaring a multi-GiB dictionary
fails with `VAEL_ARCHIVE_LIMIT_EXCEEDED`.

<div class="vael-api-header-card">
  <div class="vael-api-header-row">
    <span class="vael-api-spec"><code>import ... from "vael:archive"</code></span>
    <div class="vael-api-pills"><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span> <span class="vael-pill vael-pill-v8">vjs (V8)</span> <span class="vael-pill vael-pill-lite">vjs-lite (QuickJS)</span></div>
  </div>
  <div class="vael-api-feature"><strong>Cargo feature:</strong> <code>vael-archive</code> (enabled by default in <code>vaeljs-core</code> and <code>vaeljs-lite-core</code>)</div>
  <div class="vael-api-note">Available in both <code>vjs</code> and native <code>vjs-lite</code> (<code>HostReactor</code>-backed async <code>create</code>, <code>extract</code>, <code>list</code>, <code>readEntry</code> plus all 8 synchronous exports); not available on <code>wasm32</code>.</div>
</div>

## Example

```ts
import { detectFormat, packBytesSync, unpackBytesSync } from "vael:archive";

const bytes = packBytesSync(
  [{ path: "pkg/hello.txt", data: "hello archive" }],
  { format: "tar.gz" },
);
console.log(detectFormat(bytes)); // "tar.gz"
const entries = unpackBytesSync(bytes);
console.log(entries[0].path, entries[0].size);
```

```ts
import { packBytesSync, unpackBytesSync } from "vael:archive";

const xz = packBytesSync([{ path: "note.txt", data: "hi" }], { format: "tar.xz", level: 9 });
const bz2 = packBytesSync([{ path: "note.txt", data: "hi" }], { format: "tbz2", level: 1 });
console.log(unpackBytesSync(xz)[0].path, unpackBytesSync(bz2)[0].path); // "note.txt" "note.txt"
```

<div class="vael-api-toc">
<div class="vael-api-toc-title">API Symbols</div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Functions (11)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#detectformat"><div class="vael-api-toc-name"><code>detectFormat</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Detect an <code>ArchiveFormat</code> from leading archive magic bytes or a filename extension (<code>.tar</code>, <code>.tar.gz</code>, <code>.tgz</code>, <code>.tar.zst</code>, <code>.tzst</code>...</div></a>
<a class="vael-api-toc-item" href="#packbytessync"><div class="vael-api-toc-name"><code>packBytesSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Synchronously pack in-memory entries into a <code>tar</code>, <code>tar.gz</code>, <code>tar.zst</code>, <code>tar.xz</code>, <code>tar.bz2</code>, or <code>zip</code> byte buffer.</div></a>
<a class="vael-api-toc-item" href="#unpackbytessync"><div class="vael-api-toc-name"><code>unpackBytesSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Synchronously unpack an in-memory archive buffer into validated <code>UnpackedEntry</code> items.</div></a>
<a class="vael-api-toc-item" href="#list"><div class="vael-api-toc-name"><code>list</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Asynchronously list validated entry metadata in an archive file on disk without retaining entry payloads.</div></a>
<a class="vael-api-toc-item" href="#listsync"><div class="vael-api-toc-name"><code>listSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Synchronously list validated entry metadata in an archive file on disk without retaining entry payloads.</div></a>
<a class="vael-api-toc-item" href="#readentry"><div class="vael-api-toc-name"><code>readEntry</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Asynchronously read and verify a single regular file entry from an archive file on disk.</div></a>
<a class="vael-api-toc-item" href="#readentrysync"><div class="vael-api-toc-name"><code>readEntrySync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Synchronously read and verify a single regular file entry from an archive file on disk.</div></a>
<a class="vael-api-toc-item" href="#extract"><div class="vael-api-toc-name"><code>extract</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Asynchronously extract an archive file into <code>destDir</code> with symlink guards, canonical containment checks, and atomic overwrite policy.</div></a>
<a class="vael-api-toc-item" href="#extractsync"><div class="vael-api-toc-name"><code>extractSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Synchronously extract an archive file into <code>destDir</code> with symlink guards, canonical containment checks, and atomic overwrite policy.</div></a>
<a class="vael-api-toc-item" href="#create"><div class="vael-api-toc-name"><code>create</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Asynchronously create an archive file at <code>destPath</code> from host files or directories without following symlinks, writing via a sibling temp...</div></a>
<a class="vael-api-toc-item" href="#createsync"><div class="vael-api-toc-name"><code>createSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Synchronously create an archive file at <code>destPath</code> from host files or directories without following symlinks, writing via a sibling temp...</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Classes (1)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#archiveerror"><div class="vael-api-toc-name"><code>ArchiveError</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Error thrown by <code>vael:archive</code> operations carrying a stable <code>VAEL_ARCHIVE_*</code> error code.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Interfaces (11)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#archivelimits"><div class="vael-api-toc-name"><code>ArchiveLimits</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Security and resource bounds enforced during archive reading, listing, unpacking, and extraction.</div></a>
<a class="vael-api-toc-item" href="#packentry"><div class="vael-api-toc-name"><code>PackEntry</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Input entry passed to <code>packBytesSync()</code>.</div></a>
<a class="vael-api-toc-item" href="#packoptions"><div class="vael-api-toc-name"><code>PackOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Options accepted by <code>packBytesSync()</code>.</div></a>
<a class="vael-api-toc-item" href="#unpackoptions"><div class="vael-api-toc-name"><code>UnpackOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Options accepted by <code>unpackBytesSync()</code>, <code>list()</code>, <code>listSync()</code>, <code>readEntry()</code>, and <code>readEntrySync()</code>.</div></a>
<a class="vael-api-toc-item" href="#unpackedentry"><div class="vael-api-toc-name"><code>UnpackedEntry</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Materialized entry returned by <code>unpackBytesSync()</code>.</div></a>
<a class="vael-api-toc-item" href="#archiveentryinfo"><div class="vael-api-toc-name"><code>ArchiveEntryInfo</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Entry metadata summary returned by <code>list()</code> and <code>listSync()</code>.</div></a>
<a class="vael-api-toc-item" href="#extractoptions"><div class="vael-api-toc-name"><code>ExtractOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Options controlling <code>extract()</code> and <code>extractSync()</code>.</div></a>
<a class="vael-api-toc-item" href="#extractresult"><div class="vael-api-toc-name"><code>ExtractResult</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Summary returned by <code>extract()</code> and <code>extractSync()</code>.</div></a>
<a class="vael-api-toc-item" href="#createsource"><div class="vael-api-toc-name"><code>CreateSource</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Host file or directory source specification accepted by <code>create()</code> and <code>createSync()</code>.</div></a>
<a class="vael-api-toc-item" href="#createoptions"><div class="vael-api-toc-name"><code>CreateOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Options controlling <code>create()</code> and <code>createSync()</code>.</div></a>
<a class="vael-api-toc-item" href="#createresult"><div class="vael-api-toc-name"><code>CreateResult</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Summary returned by <code>create()</code> and <code>createSync()</code>.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Type Aliases (2)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#archiveformat"><div class="vael-api-toc-name"><code>ArchiveFormat</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Canonical archive container and compression format identifiers.</div></a>
<a class="vael-api-toc-item" href="#archiveerrorcode"><div class="vael-api-toc-name"><code>ArchiveErrorCode</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Stable machine-readable <code>VAEL_ARCHIVE_*</code> error codes exposed on <code>ArchiveError.code</code>.</div></a>
</div></div>
</div>

## Functions

### detectFormat

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> detectFormat(input: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#archiveformat">ArchiveFormat</a> | <span class="vael-tok-kw">null</span>;</code></pre>

Detect an `ArchiveFormat` from leading archive magic bytes or a filename
extension (`.tar`, `.tar.gz`, `.tgz`, `.tar.zst`, `.tzst`, `.tar.xz`, `.txz`,
`.tar.bz2`, `.tar.bz`, `.tbz2`, `.tbz`, `.zip`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>input</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">string</span></code></td><td>Raw leading archive bytes or a file path/name string.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#archiveformat">ArchiveFormat</a> | <span class="vael-tok-kw">null</span></code> — Detected canonical <code>ArchiveFormat</code>, or <code>null</code> if unrecognized.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>input</code> is neither a <code>Uint8Array</code> nor a string.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { detectFormat } from "vael:archive";

console.log(detectFormat("release.tar.zst")); // "tar.zst"
console.log(detectFormat("release.txz")); // "tar.xz"
console.log(detectFormat("release.tbz")); // "tar.bz2"
console.log(detectFormat(new Uint8Array([0x50, 0x4b, 0x03, 0x04]))); // "zip"
```

### packBytesSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> packBytesSync(entries: <span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#packentry">PackEntry</a>[], options: <a class="vael-type-link" href="#packoptions">PackOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>;</code></pre>

Synchronously pack in-memory entries into a `tar`, `tar.gz`, `tar.zst`,
`tar.xz`, `tar.bz2`, or `zip` byte buffer.

Validates all entry paths, rejects traversal segments and duplicate paths,
and enforces resource limits (defaults for `ArchiveLimits` below, or
`options.limits`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>entries</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#packentry">PackEntry</a>[]</code></td><td>Entries to pack into the archive.</td></tr><tr><td><code>options</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#packoptions">PackOptions</a></code></td><td>Format, optional compression level, and optional limits.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code> — Encoded archive bytes.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on invalid argument types.</li><li><code>ArchiveError</code> — on invalid format, unsafe path, duplicate entry, or limit exceeded.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { packBytesSync } from "vael:archive";

const bytes = packBytesSync(
  [{ path: "app/hello.txt", data: "hello\n", mode: 0o644 }],
  { format: "tar.gz", level: 6 },
);
console.log(bytes.byteLength);
```

### unpackBytesSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> unpackBytesSync(
  archiveBytes: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>,
  options?: <a class="vael-type-link" href="#unpackoptions">UnpackOptions</a>,
): <a class="vael-type-link" href="#unpackedentry">UnpackedEntry</a>[];</code></pre>

Synchronously unpack an in-memory archive buffer into validated
`UnpackedEntry` items.

Enforces path-traversal, forbidden-entry, duplicate-entry, size/count, and
compression-bomb (`VAEL_ARCHIVE_ZIP_BOMB`) protections.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>archiveBytes</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></td><td>Raw archive container bytes.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#unpackoptions">UnpackOptions</a></code></td><td>Optional format override and resource limits.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#unpackedentry">UnpackedEntry</a>[]</code> — Array of unpacked entries with payload bytes.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on invalid argument types.</li><li><code>ArchiveError</code> — on invalid format, corrupt archive, unsafe path, limit exceeded, or zip bomb.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { packBytesSync, unpackBytesSync } from "vael:archive";

const raw = packBytesSync([{ path: "note.txt", data: "hi" }], { format: "zip" });
const entries = unpackBytesSync(raw, { limits: { maxEntries: 100 } });
console.log(entries[0].path, entries[0].size);
```

### list

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> list(path: <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#unpackoptions">UnpackOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#archiveentryinfo">ArchiveEntryInfo</a>[]&gt;;</code></pre>

Asynchronously list validated entry metadata in an archive file on disk
without retaining entry payloads.

Available in both `vjs` (`vaeljs`) and native `vjs-lite` (`vaeljs-lite`);
not available on `wasm32`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Path to the archive file on disk.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#unpackoptions">UnpackOptions</a></code></td><td>Optional format override and resource limits.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#archiveentryinfo">ArchiveEntryInfo</a>[]&gt;</code> — Promise resolving to an array of <code>ArchiveEntryInfo</code> records.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on invalid argument types.</li><li><code>ArchiveError</code> — on invalid format, corrupt archive, unsafe path, limit exceeded, or I/O error.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { list } from "vael:archive";

const entries = await list("./release.tar.gz");
console.log(entries.map((e) => `${e.path} (${e.size})`));
```

### listSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> listSync(path: <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#unpackoptions">UnpackOptions</a>): <a class="vael-type-link" href="#archiveentryinfo">ArchiveEntryInfo</a>[];</code></pre>

Synchronously list validated entry metadata in an archive file on disk
without retaining entry payloads.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Path to the archive file on disk.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#unpackoptions">UnpackOptions</a></code></td><td>Optional format override and resource limits.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#archiveentryinfo">ArchiveEntryInfo</a>[]</code> — Array of <code>ArchiveEntryInfo</code> records.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on invalid argument types.</li><li><code>ArchiveError</code> — on invalid format, corrupt archive, unsafe path, limit exceeded, or I/O error.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { listSync } from "vael:archive";

const entries = listSync("./bundle.zip");
console.log(entries.length);
```

### readEntry

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> readEntry(
  path: <span class="vael-tok-kw">string</span>,
  entryPath: <span class="vael-tok-kw">string</span>,
  options?: <a class="vael-type-link" href="#unpackoptions">UnpackOptions</a>,
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;;</code></pre>

Asynchronously read and verify a single regular file entry from an archive
file on disk.

Available in both `vjs` (`vaeljs`) and native `vjs-lite` (`vaeljs-lite`);
not available on `wasm32`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Path to the archive file on disk.</td></tr><tr><td><code>entryPath</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Normalized archive-relative path of the regular file entry.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#unpackoptions">UnpackOptions</a></code></td><td>Optional format override and resource limits.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;</code> — Promise resolving to the uncompressed file bytes.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on invalid argument types.</li><li><code>ArchiveError</code> — on missing entry, directory entry, unsafe path, limit exceeded, zip bomb, or I/O error.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { readEntry } from "vael:archive";

const bytes = await readEntry("./release.tar.gz", "pkg/manifest.json");
console.log(new TextDecoder().decode(bytes));
```

### readEntrySync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> readEntrySync(
  path: <span class="vael-tok-kw">string</span>,
  entryPath: <span class="vael-tok-kw">string</span>,
  options?: <a class="vael-type-link" href="#unpackoptions">UnpackOptions</a>,
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>;</code></pre>

Synchronously read and verify a single regular file entry from an archive
file on disk.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Path to the archive file on disk.</td></tr><tr><td><code>entryPath</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Normalized archive-relative path of the regular file entry.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#unpackoptions">UnpackOptions</a></code></td><td>Optional format override and resource limits.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code> — Uncompressed file bytes.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on invalid argument types.</li><li><code>ArchiveError</code> — on missing entry, directory entry, unsafe path, limit exceeded, zip bomb, or I/O error.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { readEntrySync } from "vael:archive";

const bytes = readEntrySync("./bundle.zip", "README.md");
console.log(bytes.byteLength);
```

### extract

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> extract(
  archivePath: <span class="vael-tok-kw">string</span>,
  destDir: <span class="vael-tok-kw">string</span>,
  options?: <a class="vael-type-link" href="#extractoptions">ExtractOptions</a>,
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#extractresult">ExtractResult</a>&gt;;</code></pre>

Asynchronously extract an archive file into `destDir` with symlink guards,
canonical containment checks, and atomic overwrite policy.

Available in both `vjs` (`vaeljs`) and native `vjs-lite` (`vaeljs-lite`);
not available on `wasm32`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>archivePath</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Path to the archive file on disk.</td></tr><tr><td><code>destDir</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Destination directory on disk.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#extractoptions">ExtractOptions</a></code></td><td>Optional format, overwrite policy, stripComponents, and limits.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#extractresult">ExtractResult</a>&gt;</code> — Promise resolving to <code>ExtractResult</code> summary counts.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on invalid argument types.</li><li><code>ArchiveError</code> — on unsafe path, existing target (<code>overwrite: false</code>), limit exceeded, zip bomb, or I/O error.</li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { extract } from "vael:archive";

const res = await extract("./release.tar.gz", "./out");
console.log(res.filesExtracted, res.totalBytes);
```

```ts
import { extract } from "vael:archive";

const res = await extract("./pkg.tar.zst", "./app", {
  stripComponents: 1,
  overwrite: true,
  limits: { maxFileBytes: 16 * 1024 * 1024 },
});
console.log(res.dirsCreated, res.filesExtracted);
```

### extractSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> extractSync(
  archivePath: <span class="vael-tok-kw">string</span>,
  destDir: <span class="vael-tok-kw">string</span>,
  options?: <a class="vael-type-link" href="#extractoptions">ExtractOptions</a>,
): <a class="vael-type-link" href="#extractresult">ExtractResult</a>;</code></pre>

Synchronously extract an archive file into `destDir` with symlink guards,
canonical containment checks, and atomic overwrite policy.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>archivePath</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Path to the archive file on disk.</td></tr><tr><td><code>destDir</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Destination directory on disk.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#extractoptions">ExtractOptions</a></code></td><td>Optional format, overwrite policy, stripComponents, and limits.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#extractresult">ExtractResult</a></code> — <code>ExtractResult</code> summary counts.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on invalid argument types.</li><li><code>ArchiveError</code> — on unsafe path, existing target (<code>overwrite: false</code>), limit exceeded, zip bomb, or I/O error.</li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { extractSync } from "vael:archive";

const res = extractSync("./bundle.zip", "./dist");
console.log(res.filesExtracted, res.totalBytes);
```

```ts
import { extractSync } from "vael:archive";

const res = extractSync("./release.tar.gz", "./dist", {
  stripComponents: 1,
  overwrite: true,
});
console.log(res.filesExtracted);
```

### create

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> create(
  destPath: <span class="vael-tok-kw">string</span>,
  sources: <span class="vael-tok-kw">readonly</span> (<span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#createsource">CreateSource</a>)[],
  options?: <a class="vael-type-link" href="#createoptions">CreateOptions</a>,
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#createresult">CreateResult</a>&gt;;</code></pre>

Asynchronously create an archive file at `destPath` from host files or
directories without following symlinks, writing via a sibling temp file
and atomic commit.

Available in both `vjs` (`vaeljs`) and native `vjs-lite` (`vaeljs-lite`);
not available on `wasm32`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>destPath</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Destination archive file path.</td></tr><tr><td><code>sources</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> (<span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#createsource">CreateSource</a>)[]</code></td><td>Host file/directory paths or <code>CreateSource</code> mappings.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#createoptions">CreateOptions</a></code></td><td>Format, optional compression level, and overwrite flag.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#createresult">CreateResult</a>&gt;</code> — Promise resolving to <code>CreateResult</code> summary.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on invalid argument types.</li><li><code>ArchiveError</code> — on existing destination (<code>overwrite: false</code>), unsafe path, or I/O error.</li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { create } from "vael:archive";

const res = await create("./dist.tar.gz", ["./build", "./README.md"]);
console.log(res.entriesWritten, res.archiveBytes);
```

```ts
import { create } from "vael:archive";

const res = await create("./release.zip", [
  { path: "./target/release/vjs", archivePath: "bin/vjs" },
  { path: "./README.md", archivePath: "docs/README.md" },
], { format: "zip", level: 9, overwrite: true });
console.log(res.path, res.entriesWritten);
```

### createSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> createSync(
  destPath: <span class="vael-tok-kw">string</span>,
  sources: <span class="vael-tok-kw">readonly</span> (<span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#createsource">CreateSource</a>)[],
  options?: <a class="vael-type-link" href="#createoptions">CreateOptions</a>,
): <a class="vael-type-link" href="#createresult">CreateResult</a>;</code></pre>

Synchronously create an archive file at `destPath` from host files or
directories without following symlinks, writing via a sibling temp file
and atomic commit.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>destPath</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Destination archive file path.</td></tr><tr><td><code>sources</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> (<span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#createsource">CreateSource</a>)[]</code></td><td>Host file/directory paths or <code>CreateSource</code> mappings.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#createoptions">CreateOptions</a></code></td><td>Optional format, compression level, overwrite, symlink, and limit options.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#createresult">CreateResult</a></code> — <code>CreateResult</code> summary.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on invalid argument types.</li><li><code>ArchiveError</code> — on existing destination (<code>overwrite: false</code>), unsafe path, or I/O error.</li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { createSync } from "vael:archive";

const res = createSync("./backup.tar.zst", ["./config"], { level: 3 });
console.log(res.entriesWritten, res.archiveBytes);
```

```ts
import { createSync } from "vael:archive";

const res = createSync("./artifact.zip", [
  { path: "./dist/app.js", archivePath: "app/index.js" },
], { overwrite: true });
console.log(res.path);
```

## Classes

### ArchiveError

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> ArchiveError <span class="vael-tok-kw">extends</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> {
  <span class="vael-tok-kw">override</span> <span class="vael-tok-kw">readonly</span> name: <span class="vael-tok-str">&quot;ArchiveError&quot;</span>;
  <span class="vael-tok-kw">readonly</span> code: <a class="vael-type-link" href="#archiveerrorcode">ArchiveErrorCode</a>;
  <span class="vael-tok-kw">constructor</span>(code: <a class="vael-type-link" href="#archiveerrorcode">ArchiveErrorCode</a>, message: <span class="vael-tok-kw">string</span>);
}</code></pre>

Error thrown by `vael:archive` operations carrying a stable
`VAEL_ARCHIVE_*` error code.

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code><span class="vael-tok-kw">constructor</span>(code: <a class="vael-type-link" href="#archiveerrorcode">ArchiveErrorCode</a>, message: <span class="vael-tok-kw">string</span>);</code></pre>

Construct an `ArchiveError`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>code</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#archiveerrorcode">ArchiveErrorCode</a></code></td><td>Machine-readable <code>ArchiveErrorCode</code>.</td></tr><tr><td><code>message</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Human-readable error message.</td></tr></tbody></table></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { ArchiveError } from "vael:archive";

const err = new ArchiveError("VAEL_ARCHIVE_UNSAFE_PATH", "path traversal rejected");
console.log(err.name, err.code);
```

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>name</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;ArchiveError&quot;</span></code></td><td>Error name (<code>&quot;ArchiveError&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>code</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#archiveerrorcode">ArchiveErrorCode</a></code></td><td>Machine-readable <code>VAEL_ARCHIVE_*</code> error classification.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

## Interfaces

### ArchiveLimits

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> ArchiveLimits {
  maxEntries?: <span class="vael-tok-kw">number</span>;
  maxFileBytes?: <span class="vael-tok-kw">number</span>;
  maxTotalBytes?: <span class="vael-tok-kw">number</span>;
  maxCompressionRatio?: <span class="vael-tok-kw">number</span>;
  maxPathLen?: <span class="vael-tok-kw">number</span>;
  maxDepth?: <span class="vael-tok-kw">number</span>;
  allowDuplicateEntries?: <span class="vael-tok-kw">boolean</span>;
}</code></pre>

Security and resource bounds enforced during archive reading, listing,
unpacking, and extraction.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>maxEntries</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Maximum number of entries permitted in a single archive (default <code>10_000</code>, hard max <code>100_000</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>maxFileBytes</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Maximum uncompressed bytes for any single entry (default <code>64 MiB</code>, hard max <code>1 GiB</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>maxTotalBytes</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Maximum total uncompressed bytes across all entries (default <code>256 MiB</code>, hard max <code>4 GiB</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>maxCompressionRatio</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Maximum allowed <code>decompressed / compressed</code> ratio once output exceeds 1 MiB (default <code>10_000</code>, hard max <code>10_000</code>). The ratio applies to bytes beyond the 1 MiB floor.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>maxPathLen</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Maximum normalized archive entry path length in bytes (default <code>1024</code>, hard max <code>4096</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>maxDepth</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Maximum path segment depth (default <code>64</code>, hard max <code>128</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>allowDuplicateEntries</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether duplicate normalized entry paths are permitted (default <code>false</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

### PackEntry

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> PackEntry {
  path: <span class="vael-tok-kw">string</span>;
  data?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">string</span>;
  isDir?: <span class="vael-tok-kw">boolean</span>;
  mode?: <span class="vael-tok-kw">number</span>;
  mtime?: <span class="vael-tok-kw">number</span>;
}</code></pre>

Input entry passed to `packBytesSync()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>path</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Archive-relative entry path using POSIX <code>/</code> separators.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>data</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">string</span></code></td><td>File contents as bytes or UTF-8 string (must be empty or omitted when <code>isDir</code> is <code>true</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>isDir</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether this entry is a directory (<code>true</code>) rather than a regular file (<code>false</code>, default).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>mode</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Optional Unix permission bits (masked to <code>0o777</code> on write).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>mtime</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Optional modification time in Unix epoch seconds.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

### PackOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> PackOptions {
  format: <a class="vael-type-link" href="#archiveformat">ArchiveFormat</a> | <span class="vael-tok-str">&quot;tgz&quot;</span> | <span class="vael-tok-str">&quot;tzst&quot;</span> | <span class="vael-tok-str">&quot;txz&quot;</span> | <span class="vael-tok-str">&quot;tar.bz&quot;</span> | <span class="vael-tok-str">&quot;tbz2&quot;</span> | <span class="vael-tok-str">&quot;tbz&quot;</span>;
  level?: <span class="vael-tok-kw">number</span>;
  limits?: <a class="vael-type-link" href="#archivelimits">ArchiveLimits</a>;
}</code></pre>

Options accepted by `packBytesSync()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>format</code> </td><td><code class="vael-type-inline"><a class="vael-type-link" href="#archiveformat">ArchiveFormat</a> | <span class="vael-tok-str">&quot;tgz&quot;</span> | <span class="vael-tok-str">&quot;tzst&quot;</span> | <span class="vael-tok-str">&quot;txz&quot;</span> | <span class="vael-tok-str">&quot;tar.bz&quot;</span> | <span class="vael-tok-str">&quot;tbz2&quot;</span> | <span class="vael-tok-str">&quot;tbz&quot;</span></code></td><td>Target archive format (<code>&quot;tar&quot;</code>, <code>&quot;tar.gz&quot;</code>, <code>&quot;tar.zst&quot;</code>, <code>&quot;tar.xz&quot;</code>, <code>&quot;tar.bz2&quot;</code>, or <code>&quot;zip&quot;</code>, plus <code>&quot;tgz&quot;</code> / <code>&quot;tzst&quot;</code> / <code>&quot;txz&quot;</code> / <code>&quot;tar.bz&quot;</code> / <code>&quot;tbz2&quot;</code> / <code>&quot;tbz&quot;</code> aliases).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>level</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Optional compression level (<code>0..=9</code> for gzip/xz/zip, <code>1..=9</code> for bzip2 — libbz2 has no level 0 — and <code>0..=22</code> for zstd; omitted defaults to 6 for gzip/xz/bzip2).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>limits</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#archivelimits">ArchiveLimits</a></code></td><td>Resource limits applied while packing (same defaults and hard ceilings as <code>unpackBytesSync</code>), so in-memory packing can exceed the 64 MiB default per-entry cap up to the hard 1 GiB limit.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></td></tr></tbody></table></div>

### UnpackOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> UnpackOptions {
  format?: <a class="vael-type-link" href="#archiveformat">ArchiveFormat</a> | <span class="vael-tok-str">&quot;tgz&quot;</span> | <span class="vael-tok-str">&quot;tzst&quot;</span> | <span class="vael-tok-str">&quot;txz&quot;</span> | <span class="vael-tok-str">&quot;tar.bz&quot;</span> | <span class="vael-tok-str">&quot;tbz2&quot;</span> | <span class="vael-tok-str">&quot;tbz&quot;</span>;
  limits?: <a class="vael-type-link" href="#archivelimits">ArchiveLimits</a>;
}</code></pre>

Options accepted by `unpackBytesSync()`, `list()`, `listSync()`,
`readEntry()`, and `readEntrySync()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>format</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#archiveformat">ArchiveFormat</a> | <span class="vael-tok-str">&quot;tgz&quot;</span> | <span class="vael-tok-str">&quot;tzst&quot;</span> | <span class="vael-tok-str">&quot;txz&quot;</span> | <span class="vael-tok-str">&quot;tar.bz&quot;</span> | <span class="vael-tok-str">&quot;tbz2&quot;</span> | <span class="vael-tok-str">&quot;tbz&quot;</span></code></td><td>Explicit archive format override; auto-detected from magic bytes or filename extension when omitted.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>limits</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#archivelimits">ArchiveLimits</a></code></td><td>Resource and security bounds applied during reading or unpacking.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

### UnpackedEntry

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> UnpackedEntry {
  <span class="vael-tok-kw">readonly</span> path: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> size: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> isDir: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">readonly</span> mode: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span>;
  <span class="vael-tok-kw">readonly</span> mtime: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span>;
  <span class="vael-tok-kw">readonly</span> data: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>;
}</code></pre>

Materialized entry returned by `unpackBytesSync()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>path</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Validated, normalized archive-relative path.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>size</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Uncompressed entry size in bytes.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>isDir</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><code>true</code> when the entry is a directory, <code>false</code> for a regular file.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>mode</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span></code></td><td>Unix mode bits reported by the archive header, or <code>null</code> if absent.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>mtime</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span></code></td><td>Modification time in Unix epoch seconds, or <code>null</code> if absent.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>data</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></td><td>Uncompressed payload bytes (empty for directories).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

### ArchiveEntryInfo

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> ArchiveEntryInfo {
  <span class="vael-tok-kw">readonly</span> path: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> size: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> compressedSize: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span>;
  <span class="vael-tok-kw">readonly</span> isDir: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">readonly</span> mode: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span>;
  <span class="vael-tok-kw">readonly</span> mtime: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span>;
}</code></pre>

Entry metadata summary returned by `list()` and `listSync()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>path</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Validated, normalized archive-relative path.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>size</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Uncompressed entry size in bytes.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>compressedSize</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span></code></td><td>Compressed entry size in bytes (present for ZIP entries, <code>null</code> for TAR).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>isDir</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><code>true</code> when the entry is a directory, <code>false</code> for a regular file.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>mode</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span></code></td><td>Unix mode bits reported by the archive header, or <code>null</code> if absent.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>mtime</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span></code></td><td>Modification time in Unix epoch seconds, or <code>null</code> if absent.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

### ExtractOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> ExtractOptions {
  format?: <a class="vael-type-link" href="#archiveformat">ArchiveFormat</a> | <span class="vael-tok-str">&quot;tgz&quot;</span> | <span class="vael-tok-str">&quot;tzst&quot;</span> | <span class="vael-tok-str">&quot;txz&quot;</span> | <span class="vael-tok-str">&quot;tar.bz&quot;</span> | <span class="vael-tok-str">&quot;tbz2&quot;</span> | <span class="vael-tok-str">&quot;tbz&quot;</span>;
  overwrite?: <span class="vael-tok-kw">boolean</span>;
  stripComponents?: <span class="vael-tok-kw">number</span>;
  allowDuplicateEntries?: <span class="vael-tok-kw">boolean</span>;
  limits?: <a class="vael-type-link" href="#archivelimits">ArchiveLimits</a>;
}</code></pre>

Options controlling `extract()` and `extractSync()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>format</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#archiveformat">ArchiveFormat</a> | <span class="vael-tok-str">&quot;tgz&quot;</span> | <span class="vael-tok-str">&quot;tzst&quot;</span> | <span class="vael-tok-str">&quot;txz&quot;</span> | <span class="vael-tok-str">&quot;tar.bz&quot;</span> | <span class="vael-tok-str">&quot;tbz2&quot;</span> | <span class="vael-tok-str">&quot;tbz&quot;</span></code></td><td>Explicit archive format override; auto-detected from bytes/path when omitted.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>overwrite</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether existing regular files at the destination may be overwritten (default <code>false</code>, which fails with <code>&quot;VAEL_ARCHIVE_ALREADY_EXISTS&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>stripComponents</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Number of leading path components to strip from extracted entry paths (default <code>0</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>allowDuplicateEntries</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether duplicate normalized entry paths are permitted (default <code>false</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>limits</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#archivelimits">ArchiveLimits</a></code></td><td>Resource and security bounds applied during extraction.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

### ExtractResult

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> ExtractResult {
  <span class="vael-tok-kw">readonly</span> filesExtracted: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> dirsCreated: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> totalBytes: <span class="vael-tok-kw">number</span>;
}</code></pre>

Summary returned by `extract()` and `extractSync()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>filesExtracted</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Number of regular files written to disk.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>dirsCreated</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Number of directories created or ensured on disk.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>totalBytes</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Total regular file payload bytes written to disk.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

### CreateSource

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> CreateSource {
  path: <span class="vael-tok-kw">string</span>;
  archivePath?: <span class="vael-tok-kw">string</span>;
}</code></pre>

Host file or directory source specification accepted by `create()` and
`createSync()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>path</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Host filesystem path to a regular file or directory.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>archivePath</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Optional archive-relative prefix or target path (defaults to <code>path</code>'s basename).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

### CreateOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> CreateOptions {
  format?: <a class="vael-type-link" href="#archiveformat">ArchiveFormat</a> | <span class="vael-tok-str">&quot;tgz&quot;</span> | <span class="vael-tok-str">&quot;tzst&quot;</span> | <span class="vael-tok-str">&quot;txz&quot;</span> | <span class="vael-tok-str">&quot;tar.bz&quot;</span> | <span class="vael-tok-str">&quot;tbz2&quot;</span> | <span class="vael-tok-str">&quot;tbz&quot;</span>;
  level?: <span class="vael-tok-kw">number</span>;
  overwrite?: <span class="vael-tok-kw">boolean</span>;
  followSymlinks?: <span class="vael-tok-kw">boolean</span>;
  limits?: <a class="vael-type-link" href="#archivelimits">ArchiveLimits</a>;
}</code></pre>

Options controlling `create()` and `createSync()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>format</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#archiveformat">ArchiveFormat</a> | <span class="vael-tok-str">&quot;tgz&quot;</span> | <span class="vael-tok-str">&quot;tzst&quot;</span> | <span class="vael-tok-str">&quot;txz&quot;</span> | <span class="vael-tok-str">&quot;tar.bz&quot;</span> | <span class="vael-tok-str">&quot;tbz2&quot;</span> | <span class="vael-tok-str">&quot;tbz&quot;</span></code></td><td>Target archive format (<code>&quot;tar&quot;</code>, <code>&quot;tar.gz&quot;</code>, <code>&quot;tar.zst&quot;</code>, <code>&quot;tar.xz&quot;</code>, <code>&quot;tar.bz2&quot;</code>, or <code>&quot;zip&quot;</code>, plus <code>&quot;tgz&quot;</code> / <code>&quot;tzst&quot;</code> / <code>&quot;txz&quot;</code> / <code>&quot;tar.bz&quot;</code> / <code>&quot;tbz2&quot;</code> / <code>&quot;tbz&quot;</code> aliases). When omitted, inferred from the <code>destPath</code> file extension.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>level</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Optional compression level (<code>0..=9</code> for <code>tar</code>/<code>tar.gz</code>/<code>tar.xz</code>/<code>zip</code>, <code>1..=9</code> for <code>tar.bz2</code>, <code>0..=22</code> for <code>tar.zst</code>; omitted defaults to 6 for gzip/xz/bzip2).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>overwrite</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether an existing file at <code>destPath</code> may be atomically replaced (default <code>false</code>, which fails with <code>&quot;VAEL_ARCHIVE_ALREADY_EXISTS&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>followSymlinks</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether to follow symbolic links in host source paths (default <code>false</code>, skipping symlinks inside directories and refusing direct symlink sources).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>limits</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#archivelimits">ArchiveLimits</a></code></td><td>Optional entry count, byte size, path length, depth, and duplicate-entry bounds enforced while collecting host sources.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

### CreateResult

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> CreateResult {
  <span class="vael-tok-kw">readonly</span> path: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> entriesWritten: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> archiveBytes: <span class="vael-tok-kw">number</span>;
}</code></pre>

Summary returned by `create()` and `createSync()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>path</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Destination archive path written atomically.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>entriesWritten</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Total archive entries written (files and directories).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>archiveBytes</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Total compressed container bytes written to <code>path</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

## Type Aliases

### ArchiveFormat

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> ArchiveFormat = <span class="vael-tok-str">&quot;tar&quot;</span> | <span class="vael-tok-str">&quot;tar.gz&quot;</span> | <span class="vael-tok-str">&quot;tar.zst&quot;</span> | <span class="vael-tok-str">&quot;tar.xz&quot;</span> | <span class="vael-tok-str">&quot;tar.bz2&quot;</span> | <span class="vael-tok-str">&quot;zip&quot;</span>;</code></pre>

Canonical archive container and compression format identifiers.

### ArchiveErrorCode

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> ArchiveErrorCode =
  | <span class="vael-tok-str">&quot;VAEL_ARCHIVE_INVALID_FORMAT&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_ARCHIVE_INVALID_ARCHIVE&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_ARCHIVE_UNSAFE_PATH&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_ARCHIVE_UNSUPPORTED_ENTRY_TYPE&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_ARCHIVE_DUPLICATE_ENTRY&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_ARCHIVE_LIMIT_EXCEEDED&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_ARCHIVE_ZIP_BOMB&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_ARCHIVE_ENTRY_NOT_FOUND&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_ARCHIVE_ALREADY_EXISTS&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_ARCHIVE_IO&quot;</span>;</code></pre>

Stable machine-readable `VAEL_ARCHIVE_*` error codes exposed on
`ArchiveError.code`.
