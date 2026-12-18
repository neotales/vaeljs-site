---
title: "vael:fs"
description: "Async-first filesystem operations with explicit Sync variants and an in-memory Wasm backend."
---

Filesystem operations for both runtime profiles. Breaking change: unsuffixed
I/O is asynchronous; use Sync variants for synchronous work. Directory and
traversal results are iterables. The former exists, remove and readDir names
are unavailable. Text uses strict UTF-8. Read and write maxBytes applies to
both async and sync calls. wasm32 / virtual-fs has the same surface but native
capabilities including links, permissions and locks return VAEL_FS_UNSUPPORTED.
Async failures reject; synchronous failures throw. Iterators execute on first next.
Options must be plain own-data objects; unknown keys, accessors, proxies and
extra arguments are rejected. Omitted/undefined fields take defaults, not null.
Paths are native strings or branded local file URLs, never remote URL hosts;
native access is not sandboxed. VFS rejects remaining ".." segments.
Async relative paths capture cwd at invocation; iterator inputs snapshot at first next.
Native limits include 256 open resources/queued operations per runtime and
32 MiB pending buffers (a sole whole-file read may grow beyond that budget).
VFS additionally enforces 128 file inodes, 128 directories, 1 MiB/file,
4 MiB total, depth 32 and 1024 normalized UTF-8 path bytes.

<div class="vael-api-header-card">
  <div class="vael-api-header-row">
    <span class="vael-api-spec"><code>import ... from "vael:fs"</code></span>
    <div class="vael-api-pills"><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span> <span class="vael-pill vael-pill-v8">vjs (V8)</span> <span class="vael-pill vael-pill-lite">vjs-lite (QuickJS)</span></div>
  </div>
  <div class="vael-api-feature"><strong>Cargo feature:</strong> Always enabled in <code>vaeljs-core</code>; <code>vael-fs</code> (default) in <code>vaeljs-lite-core</code></div>

</div>

<div class="vael-api-toc">
<div class="vael-api-toc-title">API Symbols</div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Functions (83)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#chmod"><div class="vael-api-toc-name"><code>chmod</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></span></div><div class="vael-api-toc-desc">Change native permissions; Windows only maps readonly bits, not ACLs. VFS/wasm refuses explicit permission changes.</div></a>
<a class="vael-api-toc-item" href="#chmodsync"><div class="vael-api-toc-name"><code>chmodSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></span></div><div class="vael-api-toc-desc">Synchronously change native permissions; Windows only maps readonly bits.</div></a>
<a class="vael-api-toc-item" href="#chown"><div class="vael-api-toc-name"><code>chown</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></span></div><div class="vael-api-toc-desc">Change native ownership; null leaves that ID unchanged. Windows only supports null/null; VFS/wasm refuses even that form.</div></a>
<a class="vael-api-toc-item" href="#chownsync"><div class="vael-api-toc-name"><code>chownSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></span></div><div class="vael-api-toc-desc">Synchronously change native ownership, preserving IDs passed as null. Windows supports only null/null; VFS/wasm refuses all ownership cha...</div></a>
<a class="vael-api-toc-item" href="#cp"><div class="vael-api-toc-name"><code>cp</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></span></div><div class="vael-api-toc-desc">Recursively copy files/directories and stored symlink targets without following source links. Default no overwrite; overwrite merges dire...</div></a>
<a class="vael-api-toc-item" href="#copyfile"><div class="vael-api-toc-name"><code>copyFile</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Copy a regular file, following the source link but rejecting destination links. Unlike upstream, overwrite defaults false; source/destina...</div></a>
<a class="vael-api-toc-item" href="#copyfilesync"><div class="vael-api-toc-name"><code>copyFileSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></span></div><div class="vael-api-toc-desc">Synchronously copy a regular file; follow source links, reject destination links. Default no overwrite differs from upstream. Identity is...</div></a>
<a class="vael-api-toc-item" href="#cpsync"><div class="vael-api-toc-name"><code>cpSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></span></div><div class="vael-api-toc-desc">Synchronously copy a tree without following source symlinks; default no overwrite. Overwrite merges directories without traversing destin...</div></a>
<a class="vael-api-toc-item" href="#create"><div class="vael-api-toc-name"><code>create</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></span></div><div class="vael-api-toc-desc">Open for writing, creating or truncating the file; read access is disabled.</div></a>
<a class="vael-api-toc-item" href="#createsync"><div class="vael-api-toc-name"><code>createSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></span></div><div class="vael-api-toc-desc">Synchronously create/truncate a write-only file.</div></a>
<a class="vael-api-toc-item" href="#cwd"><div class="vael-api-toc-name"><code>cwd</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></span></div><div class="vael-api-toc-desc">Read the runtime's current working directory; VFS always returns &quot;/&quot;.</div></a>
<a class="vael-api-toc-item" href="#emptydir"><div class="vael-api-toc-name"><code>emptyDir</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></span></div><div class="vael-api-toc-desc">Remove children in sorted no-follow order, retaining the directory inode/metadata. Missing directories are created recursively; terminal...</div></a>
<a class="vael-api-toc-item" href="#emptydirsync"><div class="vael-api-toc-name"><code>emptyDirSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></span></div><div class="vael-api-toc-desc">Synchronously empty a real directory, retaining its inode and metadata. Create missing directories recursively; never traverse a terminal...</div></a>
<a class="vael-api-toc-item" href="#ensuredir"><div class="vael-api-toc-name"><code>ensureDir</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></span></div><div class="vael-api-toc-desc">Recursively create missing directories, accepting existing directories and directory links. Creation races are rechecked; permission and...</div></a>
<a class="vael-api-toc-item" href="#ensuredirsync"><div class="vael-api-toc-name"><code>ensureDirSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></span></div><div class="vael-api-toc-desc">Synchronously ensure a directory and its parents, accepting existing directory links. Recheck creation races; do not chmod existing direc...</div></a>
<a class="vael-api-toc-item" href="#ensurefile"><div class="vael-api-toc-name"><code>ensureFile</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></span></div><div class="vael-api-toc-desc">Ensure parents and a regular file using race-safe exclusive creation. Never truncate or change an existing regular file; reject terminal...</div></a>
<a class="vael-api-toc-item" href="#ensurefilesync"><div class="vael-api-toc-name"><code>ensureFileSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></span></div><div class="vael-api-toc-desc">Synchronously ensure a regular file with exclusive, race-safe creation and parents. Preserve existing file contents/mode; never accept a...</div></a>
<a class="vael-api-toc-item" href="#ensurelink"><div class="vael-api-toc-name"><code>ensureLink</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></span></div><div class="vael-api-toc-desc">Ensure a hard link and its parents; idempotent only for the same non-symlink inode.</div></a>
<a class="vael-api-toc-item" href="#ensurelinksync"><div class="vael-api-toc-name"><code>ensureLinkSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></span></div><div class="vael-api-toc-desc">Synchronously ensure a hard link and parents; accept only the same non-symlink inode.</div></a>
<a class="vael-api-toc-item" href="#ensuresymlink"><div class="vael-api-toc-name"><code>ensureSymlink</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></span></div><div class="vael-api-toc-desc">Ensure parents and a symlink to a live target; accept an existing link only when its target resolves lexically to the same absolute path.</div></a>
<a class="vael-api-toc-item" href="#ensuresymlinksync"><div class="vael-api-toc-name"><code>ensureSymlinkSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></span></div><div class="vael-api-toc-desc">Synchronously ensure parents and a symlink to a live target; accept only existing links resolving lexically to the same absolute target.</div></a>
<a class="vael-api-toc-item" href="#expandglob"><div class="vael-api-toc-name"><code>expandGlob</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></span></div><div class="vael-api-toc-desc">Expand a glob to deduplicated, globally UTF-8-byte-sorted absolute paths. Collect bounded results before first yield; missing branches/no...</div></a>
<a class="vael-api-toc-item" href="#expandglobsync"><div class="vael-api-toc-name"><code>expandGlobSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></span></div><div class="vael-api-toc-desc">Synchronously expand to deduplicated, globally UTF-8-byte-sorted absolute paths. Results are collected before yielding, bounded to depth...</div></a>
<a class="vael-api-toc-item" href="#gid"><div class="vael-api-toc-name"><code>gid</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></span></div><div class="vael-api-toc-desc">Read the real Unix group ID without changing the running program's identity.</div></a>
<a class="vael-api-toc-item" href="#isalreadyexistserror"><div class="vael-api-toc-name"><code>isAlreadyExistsError</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></span></div><div class="vael-api-toc-desc">Classify a branded collision or own data code VAEL_FS_ALREADY_EXISTS/EEXIST. Never invoke getters/proxy traps or inspect messages/prototy...</div></a>
<a class="vael-api-toc-item" href="#isnotfounderror"><div class="vael-api-toc-name"><code>isNotFoundError</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></span></div><div class="vael-api-toc-desc">Classify a branded missing-path error or own data code VAEL_FS_NOT_FOUND/ENOENT. Never invoke getters/proxy traps or inspect messages/pro...</div></a>
<a class="vael-api-toc-item" href="#ispermissiondeniederror"><div class="vael-api-toc-name"><code>isPermissionDeniedError</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></span></div><div class="vael-api-toc-desc">Recognize own data code VAEL_FS_PERMISSION_DENIED, EACCES or EPERM. Never invoke getters/proxy traps or inspect messages/prototypes/causes.</div></a>
<a class="vael-api-toc-item" href="#isdir"><div class="vael-api-toc-name"><code>isDir</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></span></div><div class="vael-api-toc-desc">Test for a directory, following terminal symlinks; do not treat access errors as absence.</div></a>
<a class="vael-api-toc-item" href="#isdirsync"><div class="vael-api-toc-name"><code>isDirSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></span></div><div class="vael-api-toc-desc">Synchronously test for a directory, following terminal symlinks.</div></a>
<a class="vael-api-toc-item" href="#isfile"><div class="vael-api-toc-name"><code>isFile</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></span></div><div class="vael-api-toc-desc">Test for a regular file, following terminal links; access/path errors propagate.</div></a>
<a class="vael-api-toc-item" href="#isfilesync"><div class="vael-api-toc-name"><code>isFileSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></span></div><div class="vael-api-toc-desc">Synchronously test for a regular file, following terminal links.</div></a>
<a class="vael-api-toc-item" href="#link"><div class="vael-api-toc-name"><code>link</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></span></div><div class="vael-api-toc-desc">Create a new hard-link name, never replacing an occupied destination.</div></a>
<a class="vael-api-toc-item" href="#linksync"><div class="vael-api-toc-name"><code>linkSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></span></div><div class="vael-api-toc-desc">Synchronously create a hard-link name without replacing any destination.</div></a>
<a class="vael-api-toc-item" href="#lstat"><div class="vael-api-toc-name"><code>lstat</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Snapshot metadata without following the terminal link/reparse entry. Non-root trailing separators are stripped; trailing &quot;/.&quot; is rejected...</div></a>
<a class="vael-api-toc-item" href="#lstatsync"><div class="vael-api-toc-name"><code>lstatSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></span></div><div class="vael-api-toc-desc">Synchronously snapshot metadata without following the terminal link/reparse entry. Strip non-root trailing separators; reject trailing &quot;/...</div></a>
<a class="vael-api-toc-item" href="#mkdir"><div class="vael-api-toc-name"><code>mkdir</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Create a directory; recursive mode also creates parents and accepts existing directories. Mode is creation-only (Unix default 0o777 befor...</div></a>
<a class="vael-api-toc-item" href="#mkdirsync"><div class="vael-api-toc-name"><code>mkdirSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></span></div><div class="vael-api-toc-desc">Synchronously create a directory; recursive mode creates parents/accepts existing directories. Creation-only mode defaults to Unix 0o777...</div></a>
<a class="vael-api-toc-item" href="#mkdtemp"><div class="vael-api-toc-name"><code>mkdtemp</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></span></div><div class="vael-api-toc-desc">Exclusively create a persistent directory with a CSPRNG 32-hex-character name. Unix mode is 0o700 subject to umask; Windows inherits ACLs...</div></a>
<a class="vael-api-toc-item" href="#mkdtempsync"><div class="vael-api-toc-name"><code>mkdtempSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></span></div><div class="vael-api-toc-desc">Synchronously create a persistent CSPRNG-named directory exclusively. Unix mode is 0o700 subject to umask; Windows inherits ACLs.</div></a>
<a class="vael-api-toc-item" href="#mktemp"><div class="vael-api-toc-name"><code>mktemp</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></span></div><div class="vael-api-toc-desc">Exclusively create a persistent empty file, closing its handle before returning. Names contain 32 CSPRNG hex characters; Unix mode 0o600...</div></a>
<a class="vael-api-toc-item" href="#mktempsync"><div class="vael-api-toc-name"><code>mktempSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></span></div><div class="vael-api-toc-desc">Synchronously create an empty persistent CSPRNG-named file and close its handle. Unix mode 0o600 is subject to umask; Windows inherits AC...</div></a>
<a class="vael-api-toc-item" href="#move"><div class="vael-api-toc-name"><code>move</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></span></div><div class="vael-api-toc-desc">Move without overwriting by default, using atomic no-replace publication. Cross-device moves copy no-follow before removing the source; f...</div></a>
<a class="vael-api-toc-item" href="#movesync"><div class="vael-api-toc-name"><code>moveSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></span></div><div class="vael-api-toc-desc">Synchronously move with atomic no-replace publication by default. Cross-device fallback copies no-follow then removes source; failures ma...</div></a>
<a class="vael-api-toc-item" href="#open"><div class="vael-api-toc-name"><code>open</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></span></div><div class="vael-api-toc-desc">Open a file with an independent cursor; defaults to read-only, without creation. Reserve a resource before side effects; creation mode af...</div></a>
<a class="vael-api-toc-item" href="#opensync"><div class="vael-api-toc-name"><code>openSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></span></div><div class="vael-api-toc-desc">Synchronously open a file with an independent cursor; read-only/no-create by default. Creation mode affects only new files; reserve resou...</div></a>
<a class="vael-api-toc-item" href="#readfile"><div class="vael-api-toc-name"><code>readFile</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Read the whole file as bytes; maxBytes bounds incremental reading, including growth. On <code>vjs-lite</code> (QuickJS), async FIFO reads are capped...</div></a>
<a class="vael-api-toc-item" href="#readfilesync"><div class="vael-api-toc-name"><code>readFileSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></span></div><div class="vael-api-toc-desc">Synchronously read all bytes, enforcing maxBytes even if the file grows.</div></a>
<a class="vael-api-toc-item" href="#readtextfile"><div class="vael-api-toc-name"><code>readTextFile</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Read and strictly decode UTF-8, preserving BOM contents and rejecting invalid bytes. On <code>vjs-lite</code> (QuickJS), async FIFO reads are capped...</div></a>
<a class="vael-api-toc-item" href="#readjson"><div class="vael-api-toc-name"><code>readJson</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.20</span></span></div><div class="vael-api-toc-desc">Read a UTF-8 file and parse it as JSON.</div></a>
<a class="vael-api-toc-item" href="#readjsonsync"><div class="vael-api-toc-name"><code>readJsonSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.20</span></span></div><div class="vael-api-toc-desc">Synchronously read a UTF-8 file and parse it as JSON.</div></a>
<a class="vael-api-toc-item" href="#readtextfilelines"><div class="vael-api-toc-name"><code>readTextFileLines</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.20</span></span></div><div class="vael-api-toc-desc">Read a UTF-8 file and yield its lines.</div></a>
<a class="vael-api-toc-item" href="#readtextfilelinessync"><div class="vael-api-toc-name"><code>readTextFileLinesSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.20</span></span></div><div class="vael-api-toc-desc">Synchronously read a UTF-8 file and return its lines.</div></a>
<a class="vael-api-toc-item" href="#readtextfilesync"><div class="vael-api-toc-name"><code>readTextFileSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></span></div><div class="vael-api-toc-desc">Synchronously decode a whole file as strict UTF-8, preserving BOM contents.</div></a>
<a class="vael-api-toc-item" href="#readdir"><div class="vael-api-toc-name"><code>readdir</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></span></div><div class="vael-api-toc-desc">Enumerate a directory in case-sensitive UTF-8-byte order, excluding dot entries. Materialize at first next(), close the native enumeratio...</div></a>
<a class="vael-api-toc-item" href="#readdirsync"><div class="vael-api-toc-name"><code>readdirSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></span></div><div class="vael-api-toc-desc">Synchronously enumerate a UTF-8-byte-sorted directory snapshot, without dot entries. Materialize/close enumeration at first next(); no de...</div></a>
<a class="vael-api-toc-item" href="#readlink"><div class="vael-api-toc-name"><code>readlink</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></span></div><div class="vael-api-toc-desc">Read a native symlink's stored target spelling, not a canonical resolved path.</div></a>
<a class="vael-api-toc-item" href="#readlinksync"><div class="vael-api-toc-name"><code>readlinkSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></span></div><div class="vael-api-toc-desc">Synchronously read stored native symlink target text, without canonicalizing it.</div></a>
<a class="vael-api-toc-item" href="#realpath"><div class="vael-api-toc-name"><code>realpath</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Resolve an existing path, following links, to a canonical absolute path.</div></a>
<a class="vael-api-toc-item" href="#realpathsync"><div class="vael-api-toc-name"><code>realpathSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></span></div><div class="vael-api-toc-desc">Synchronously resolve links to an existing canonical absolute path.</div></a>
<a class="vael-api-toc-item" href="#rename"><div class="vael-api-toc-name"><code>rename</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Rename directly using OS replacement rules; use move for default no-overwrite safety. No cross-device fallback; rename relinks virtual in...</div></a>
<a class="vael-api-toc-item" href="#renamesync"><div class="vael-api-toc-name"><code>renameSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></span></div><div class="vael-api-toc-desc">Synchronously rename under OS replacement rules, with no cross-device fallback. Use moveSync for default no-overwrite safety; VFS relinks...</div></a>
<a class="vael-api-toc-item" href="#rm"><div class="vael-api-toc-name"><code>rm</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></span></div><div class="vael-api-toc-desc">Remove a file, link or directory without following terminal links/reparse entries. Strip non-root trailing separators; reject trailing &quot;/...</div></a>
<a class="vael-api-toc-item" href="#rmsync"><div class="vael-api-toc-name"><code>rmSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></span></div><div class="vael-api-toc-desc">Synchronously remove an entry, never recursing through terminal links/reparse entries. Strip non-root trailing separators; reject trailin...</div></a>
<a class="vael-api-toc-item" href="#stat"><div class="vael-api-toc-name"><code>stat</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Snapshot metadata for a path, following terminal links; use lstat for the link itself.</div></a>
<a class="vael-api-toc-item" href="#statsync"><div class="vael-api-toc-name"><code>statSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></span></div><div class="vael-api-toc-desc">Synchronously snapshot metadata, following terminal links.</div></a>
<a class="vael-api-toc-item" href="#symlink"><div class="vael-api-toc-name"><code>symlink</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></span></div><div class="vael-api-toc-desc">Create a native symlink exclusively, storing string targets verbatim.</div></a>
<a class="vael-api-toc-item" href="#symlinksync"><div class="vael-api-toc-name"><code>symlinkSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></span></div><div class="vael-api-toc-desc">Synchronously create a native symlink exclusively; string targets are stored verbatim.</div></a>
<a class="vael-api-toc-item" href="#truncate"><div class="vael-api-toc-name"><code>truncate</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></span></div><div class="vael-api-toc-desc">Resize an existing writable file, extending with zero bytes when larger.</div></a>
<a class="vael-api-toc-item" href="#truncatesync"><div class="vael-api-toc-name"><code>truncateSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></span></div><div class="vael-api-toc-desc">Synchronously resize an existing writable file, zero-filling extension.</div></a>
<a class="vael-api-toc-item" href="#uid"><div class="vael-api-toc-name"><code>uid</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></span></div><div class="vael-api-toc-desc">Read the real Unix user ID without changing the running program's identity.</div></a>
<a class="vael-api-toc-item" href="#umask"><div class="vael-api-toc-name"><code>umask</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></span></div><div class="vael-api-toc-desc">Query or change the Unix creation mask shared by all threads/runtimes in this program. Worker mutation is refused; read-only queries are...</div></a>
<a class="vael-api-toc-item" href="#utimes"><div class="vael-api-toc-name"><code>utimes</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></span></div><div class="vael-api-toc-desc">Set file/directory access and modification instants, following terminal links. VFS updates virtual timestamps; numbers are epoch seconds...</div></a>
<a class="vael-api-toc-item" href="#utimessync"><div class="vael-api-toc-name"><code>utimesSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></span></div><div class="vael-api-toc-desc">Synchronously set access/modification instants, following terminal links. VFS updates virtual timestamps; numeric units are epoch seconds.</div></a>
<a class="vael-api-toc-item" href="#walk"><div class="vael-api-toc-name"><code>walk</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></span></div><div class="vael-api-toc-desc">Traverse preorder depth-first with sorted siblings, root depth 0 eligible for emission. Cycle-safe and bounded to depth 64/65,536 inspect...</div></a>
<a class="vael-api-toc-item" href="#walksync"><div class="vael-api-toc-name"><code>walkSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></span></div><div class="vael-api-toc-desc">Synchronously traverse preorder with UTF-8-byte-sorted siblings and eligible root depth 0. Cycle-safe, depth-capped at 64 and bounded to...</div></a>
<a class="vael-api-toc-item" href="#writefile"><div class="vael-api-toc-name"><code>writeFile</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Write bytes, creating/truncating by default; append/createNew are opt-in. Stream input is pulled with backpressure, one chunk at a time...</div></a>
<a class="vael-api-toc-item" href="#writefileatomic"><div class="vael-api-toc-name"><code>writeFileAtomic</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Publish a fully written sibling temp, replacing the terminal entry, not its link target. Defaults sync:true, overwrite:true, new Unix mod...</div></a>
<a class="vael-api-toc-item" href="#writefileatomicsync"><div class="vael-api-toc-name"><code>writeFileAtomicSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></span></div><div class="vael-api-toc-desc">Synchronously publish a fully written sibling temp, replacing the entry rather than following its terminal link. Defaults sync/overwrite...</div></a>
<a class="vael-api-toc-item" href="#writefilesync"><div class="vael-api-toc-name"><code>writeFileSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></span></div><div class="vael-api-toc-desc">Synchronously write bytes, creating/truncating by default; failures can leave partial output.</div></a>
<a class="vael-api-toc-item" href="#writetextfile"><div class="vael-api-toc-name"><code>writeTextFile</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Write strict UTF-8, creating/truncating by default; reject scalar unpaired surrogates before I/O. Text streams carry split surrogate pair...</div></a>
<a class="vael-api-toc-item" href="#writejson"><div class="vael-api-toc-name"><code>writeJson</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.20</span></span></div><div class="vael-api-toc-desc">Atomically write <code>value</code> as JSON text.</div></a>
<a class="vael-api-toc-item" href="#writejsonsync"><div class="vael-api-toc-name"><code>writeJsonSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.20</span></span></div><div class="vael-api-toc-desc">Synchronously and atomically write <code>value</code> as JSON text.</div></a>
<a class="vael-api-toc-item" href="#writetextfilesync"><div class="vael-api-toc-name"><code>writeTextFileSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></span></div><div class="vael-api-toc-desc">Synchronously write strict UTF-8, rejecting unpaired surrogates before file creation/truncation. Create/truncate by default; operational...</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Classes (4)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#notfounderror"><div class="vael-api-toc-name"><code>NotFoundError</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></span></div><div class="vael-api-toc-desc">Missing-path error with fixed VAEL_FS_NOT_FOUND code; directly extends Error.</div></a>
<a class="vael-api-toc-item" href="#alreadyexistserror"><div class="vael-api-toc-name"><code>AlreadyExistsError</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></span></div><div class="vael-api-toc-desc">Exclusive-target collision with fixed VAEL_FS_ALREADY_EXISTS code.</div></a>
<a class="vael-api-toc-item" href="#subdirectorymoveerror"><div class="vael-api-toc-name"><code>SubdirectoryMoveError</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></span></div><div class="vael-api-toc-desc">Refused directory self/descendant move; code is VAEL_FS_INVALID_ARGUMENT.</div></a>
<a class="vael-api-toc-item" href="#walkerror"><div class="vael-api-toc-name"><code>WalkError</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></span></div><div class="vael-api-toc-desc">Traversal failure wrapper; preserves cause and normalized traversal root. The cause's fs code is retained, or VAEL_FS_IO for a foreign/un...</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Interfaces (19)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#readfileoptions"><div class="vael-api-toc-name"><code>ReadFileOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></span></div><div class="vael-api-toc-desc">Whole-file read limits; omitted maxBytes means unlimited, subject to backend quotas.</div></a>
<a class="vael-api-toc-item" href="#writefileoptions"><div class="vael-api-toc-name"><code>WriteFileOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></span></div><div class="vael-api-toc-desc">Scalar/stream write policy; failures can leave partial output.</div></a>
<a class="vael-api-toc-item" href="#atomicwriteoptions"><div class="vael-api-toc-name"><code>AtomicWriteOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Sibling-temp publication policy; does not preserve old destination permissions.</div></a>
<a class="vael-api-toc-item" href="#copyfileoptions"><div class="vael-api-toc-name"><code>CopyFileOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></span></div><div class="vael-api-toc-desc">Single-file copy policy; overwrite defaults to false, unlike upstream.</div></a>
<a class="vael-api-toc-item" href="#cpoptions"><div class="vael-api-toc-name"><code>CpOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Recursive copy policy; overwrite and preserveTimestamps both default to false.</div></a>
<a class="vael-api-toc-item" href="#moveoptions"><div class="vael-api-toc-name"><code>MoveOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></span></div><div class="vael-api-toc-desc">Move policy; overwrite defaults to false.</div></a>
<a class="vael-api-toc-item" href="#mkdiroptions"><div class="vael-api-toc-name"><code>MkdirOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Creation-only mode (default 0o777 on Unix before umask); recursive defaults false.</div></a>
<a class="vael-api-toc-item" href="#rmoptions"><div class="vael-api-toc-name"><code>RmOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Recursive defaults false; terminal links are never traversed.</div></a>
<a class="vael-api-toc-item" href="#maketempoptions"><div class="vael-api-toc-name"><code>MakeTempOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></span></div><div class="vael-api-toc-desc">Persistent temporary path creation. Dir defaults to the OS temp directory (virtual /tmp on VFS); explicit dir must exist. Prefix/suffix d...</div></a>
<a class="vael-api-toc-item" href="#symlinkoptions"><div class="vael-api-toc-name"><code>SymlinkOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></span></div><div class="vael-api-toc-desc">Native link type hint; Unix ignores it after validation, junction is unsupported.</div></a>
<a class="vael-api-toc-item" href="#openoptions"><div class="vael-api-toc-name"><code>OpenOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></span></div><div class="vael-api-toc-desc">Read defaults true; other flags default false, mode defaults 0o666 before umask. Append grants write access. Truncate requires write; cre...</div></a>
<a class="vael-api-toc-item" href="#setrawoptions"><div class="vael-api-toc-name"><code>SetRawOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></span></div><div class="vael-api-toc-desc">Reserved raw-mode option; setRaw remains unsupported.</div></a>
<a class="vael-api-toc-item" href="#globoptions"><div class="vael-api-toc-name"><code>GlobOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></span></div><div class="vael-api-toc-desc">Extended/globstar default true; caseInsensitive defaults false.</div></a>
<a class="vael-api-toc-item" href="#walkoptions"><div class="vael-api-toc-name"><code>WalkOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></span></div><div class="vael-api-toc-desc">Preorder traversal filters. All include flags default true, followSymlinks false, canonicalize true. Max depth defaults to 64; larger val...</div></a>
<a class="vael-api-toc-item" href="#expandgloboptions"><div class="vael-api-toc-name"><code>ExpandGlobOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></span></div><div class="vael-api-toc-desc">Glob search policy: root defaults to captured cwd, exclude to [], includeDirs and canonicalize to true, followSymlinks to false. Absolute...</div></a>
<a class="vael-api-toc-item" href="#direntry"><div class="vael-api-toc-name"><code>DirEntry</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Frozen directory-entry snapshot; name is a basename, never &quot;.&quot; or &quot;..&quot;.</div></a>
<a class="vael-api-toc-item" href="#walkentry"><div class="vael-api-toc-name"><code>WalkEntry</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></span></div><div class="vael-api-toc-desc">Frozen traversal entry; walk preserves relative roots, glob returns absolute paths.</div></a>
<a class="vael-api-toc-item" href="#fileinfo"><div class="vael-api-toc-name"><code>FileInfo</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Frozen metadata snapshot; size is bytes. Unavailable timestamps/platform fields are null, not fabricated values. Dates are fresh but inte...</div></a>
<a class="vael-api-toc-item" href="#fsfile"><div class="vael-api-toc-name"><code>FsFile</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></span></div><div class="vael-api-toc-desc">Caller-owned open file; close/dispose on every exit, after awaiting active work. One operation may be in flight: concurrent calls fail VA...</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Type Aliases (5)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#readoptions"><div class="vael-api-toc-name"><code>ReadOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Compatibility name for whole-file read options.</div></a>
<a class="vael-api-toc-item" href="#writeoptions"><div class="vael-api-toc-name"><code>WriteOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Compatibility name for scalar/stream write options.</div></a>
<a class="vael-api-toc-item" href="#copyoptions"><div class="vael-api-toc-name"><code>CopyOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Compatibility name for recursive copy options.</div></a>
<a class="vael-api-toc-item" href="#removeoptions"><div class="vael-api-toc-name"><code>RemoveOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Compatibility name for recursive removal options.</div></a>
<a class="vael-api-toc-item" href="#fserrorcode"><div class="vael-api-toc-name"><code>FsErrorCode</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Stable own error codes; match codes/classes, never message text. ABORTED, BAD_RESOURCE and UNSUPPORTED were added in 0.0.0-alpha.15.</div></a>
</div></div>
</div>

## Functions

### chmod

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.15</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> chmod(path: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a>, mode: <span class="vael-tok-kw">number</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Change native permissions; Windows only maps readonly bits, not ACLs.
VFS/wasm refuses explicit permission changes.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a></code></td><td>Existing path or local file URL.</td></tr><tr><td><code>mode</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Integer permission bits in 0..0o7777.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code> — Completion of the permission change.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — Invalid path/mode type.</li><li><code>RangeError</code> — Mode is not an integer in 0..0o7777.</li><li><code>NotFoundError</code> — VAEL_FS_NOT_FOUND for an absent target.</li><li><code>Error</code> — VAEL_FS_INVALID_PATH, VAEL_FS_NOT_A_DIRECTORY or VAEL_FS_PERMISSION_DENIED for path access; VAEL_FS_UNSUPPORTED on VFS/wasm; VAEL_FS_IO for other native failures.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { chmod, mktemp, rm } from "vael:fs";
const path = await mktemp();
try { await chmod(path, 0o600); } catch (error) {
  if ((error as { code?: string }).code !== "VAEL_FS_UNSUPPORTED") throw error;
} finally { await rm(path); }
```

### chmodSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.15</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> chmodSync(path: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a>, mode: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Synchronously change native permissions; Windows only maps readonly bits.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a></code></td><td>Existing path or local file URL.</td></tr><tr><td><code>mode</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Integer permission bits in 0..0o7777.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code> — Nothing after changing permissions; no ACL guarantee.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — Invalid path/mode type.</li><li><code>RangeError</code> — Mode is not an integer in 0..0o7777.</li><li><code>NotFoundError</code> — VAEL_FS_NOT_FOUND for an absent target.</li><li><code>Error</code> — VAEL_FS_INVALID_PATH, VAEL_FS_NOT_A_DIRECTORY or VAEL_FS_PERMISSION_DENIED for path access; VAEL_FS_UNSUPPORTED on VFS/wasm; VAEL_FS_IO for other native failures.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { chmodSync, mktempSync, rmSync } from "vael:fs";
const path = mktempSync();
try { chmodSync(path, 0o600); } catch (error) {
  if ((error as { code?: string }).code !== "VAEL_FS_UNSUPPORTED") throw error;
} finally { rmSync(path); }
```

### chown

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.15</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> chown(path: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a>, uid: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span>, gid: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Change native ownership; null leaves that ID unchanged. Windows only supports
null/null; VFS/wasm refuses even that form.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a></code></td><td>Existing path or local file URL.</td></tr><tr><td><code>uid</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span></code></td><td>Owner ID in 0..0xfffffffe, or null to preserve.</td></tr><tr><td><code>gid</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span></code></td><td>Group ID in 0..0xfffffffe, or null to preserve.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code> — Completion of the ownership update.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — Invalid path or ID type.</li><li><code>RangeError</code> — A non-null ID is fractional or outside 0..0xfffffffe.</li><li><code>NotFoundError</code> — VAEL_FS_NOT_FOUND for an absent native target.</li><li><code>Error</code> — VAEL_FS_PERMISSION_DENIED, VAEL_FS_INVALID_PATH, VAEL_FS_NOT_A_DIRECTORY or VAEL_FS_IO on native failure; VAEL_FS_UNSUPPORTED for unavailable ownership changes.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { chown, mktemp, rm, uid, gid } from "vael:fs";
const path = await mktemp();
try { await chown(path, uid(), gid()); } catch (error) {
  if ((error as { code?: string }).code !== "VAEL_FS_UNSUPPORTED") throw error;
} finally { await rm(path); }
```

### chownSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.15</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> chownSync(path: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a>, uid: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span>, gid: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Synchronously change native ownership, preserving IDs passed as null.
Windows supports only null/null; VFS/wasm refuses all ownership changes.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a></code></td><td>Existing path or local file URL.</td></tr><tr><td><code>uid</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span></code></td><td>Owner ID in 0..0xfffffffe, or null.</td></tr><tr><td><code>gid</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span></code></td><td>Group ID in 0..0xfffffffe, or null.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code> — Nothing after updating ownership.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — Invalid path or ID type.</li><li><code>RangeError</code> — A non-null ID is fractional or outside 0..0xfffffffe.</li><li><code>NotFoundError</code> — VAEL_FS_NOT_FOUND for an absent native target.</li><li><code>Error</code> — VAEL_FS_PERMISSION_DENIED, VAEL_FS_INVALID_PATH, VAEL_FS_NOT_A_DIRECTORY or VAEL_FS_IO on native failure; VAEL_FS_UNSUPPORTED for unavailable ownership changes.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { chownSync, mktempSync, rmSync, uid, gid } from "vael:fs";
const path = mktempSync();
try { chownSync(path, uid(), gid()); } catch (error) {
  if ((error as { code?: string }).code !== "VAEL_FS_UNSUPPORTED") throw error;
} finally { rmSync(path); }
```

### cp

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.15</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> cp(src: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a>, dest: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a>, options?: <a class="vael-type-link" href="#cpoptions">CpOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Recursively copy files/directories and stored symlink targets without following
source links. Default no overwrite; overwrite merges directories without following
destination links. Not transactional: failures may leave completed entries.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>src</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a></code></td><td>Source path or local file URL.</td></tr><tr><td><code>dest</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a></code></td><td>Destination path or local file URL.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#cpoptions">CpOptions</a></code></td><td>Overwrite and timestamp preservation both default false.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code> — Completion of the bounded copy (native depth 64, 100,000 inspected entries).</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — Invalid paths or options.</li><li><code>NotFoundError</code> — VAEL_FS_NOT_FOUND for an absent source/parent.</li><li><code>AlreadyExistsError</code> — VAEL_FS_ALREADY_EXISTS for an occupied no-overwrite destination.</li><li><code>Error</code> — VAEL_FS_INVALID_ARGUMENT for same-object/descendant copy; VAEL_FS_INVALID_PATH, VAEL_FS_NOT_A_DIRECTORY or VAEL_FS_PERMISSION_DENIED for path access; VAEL_FS_TOO_LARGE for traversal/quotas; VAEL_FS_UNSUPPORTED for special files or unavailable timestamp/link support; VAEL_FS_IO otherwise.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { cp, mkdtemp, mkdir, rm } from "vael:fs";
import { join } from "vael:path";
const dir = await mkdtemp();
try {
  await mkdir(join(dir, "source"));
  await cp(join(dir, "source"), join(dir, "backup"));
} finally { await rm(dir, { recursive: true }); }
```

### copyFile

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> copyFile(from: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a>, to: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a>, options?: <a class="vael-type-link" href="#copyfileoptions">CopyFileOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Copy a regular file, following the source link but rejecting destination links.
Unlike upstream, overwrite defaults false; source/destination identity is checked
before truncation. Newly owned destinations are cleaned up on copy failure.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>from</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a></code></td><td>Regular-file source path or local file URL.</td></tr><tr><td><code>to</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a></code></td><td>Destination path or local file URL.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#copyfileoptions">CopyFileOptions</a></code></td><td>Only overwrite is accepted, default false.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code> — Completion of the file copy.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — Invalid paths or options.</li><li><code>NotFoundError</code> — VAEL_FS_NOT_FOUND for missing source/parent.</li><li><code>AlreadyExistsError</code> — VAEL_FS_ALREADY_EXISTS for occupied exclusive destination.</li><li><code>Error</code> — VAEL_FS_INVALID_ARGUMENT for identical objects or destination links; VAEL_FS_IS_A_DIRECTORY, VAEL_FS_NOT_A_DIRECTORY, VAEL_FS_INVALID_PATH or VAEL_FS_PERMISSION_DENIED for path failures; VAEL_FS_TOO_LARGE for quotas; VAEL_FS_IO for copy failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { copyFile, mkdtemp, writeTextFile, rm } from "vael:fs";
import { join } from "vael:path";
const dir = await mkdtemp();
try {
  await writeTextFile(join(dir, "source"), "hello");
  await copyFile(join(dir, "source"), join(dir, "copy"));
} finally { await rm(dir, { recursive: true }); }
```

### copyFileSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.15</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> copyFileSync(from: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a>, to: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a>, options?: <a class="vael-type-link" href="#copyfileoptions">CopyFileOptions</a>): <span class="vael-tok-kw">void</span>;</code></pre>

Synchronously copy a regular file; follow source links, reject destination links.
Default no overwrite differs from upstream. Identity is checked before truncation;
newly owned destinations are cleaned up on failure.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>from</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a></code></td><td>Regular-file source path or local file URL.</td></tr><tr><td><code>to</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a></code></td><td>Destination path or local file URL.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#copyfileoptions">CopyFileOptions</a></code></td><td>Only overwrite is accepted, default false.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code> — Nothing after copying.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — Invalid paths or options.</li><li><code>NotFoundError</code> — VAEL_FS_NOT_FOUND for missing source/parent.</li><li><code>AlreadyExistsError</code> — VAEL_FS_ALREADY_EXISTS for occupied exclusive destination.</li><li><code>Error</code> — VAEL_FS_INVALID_ARGUMENT for identical objects or destination links; VAEL_FS_IS_A_DIRECTORY, VAEL_FS_NOT_A_DIRECTORY, VAEL_FS_INVALID_PATH or VAEL_FS_PERMISSION_DENIED for path failures; VAEL_FS_TOO_LARGE for quotas; VAEL_FS_IO for copy failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { copyFileSync, mkdtempSync, writeTextFileSync, rmSync } from "vael:fs";
import { join } from "vael:path";
const dir = mkdtempSync();
try {
  writeTextFileSync(join(dir, "source"), "hello");
  copyFileSync(join(dir, "source"), join(dir, "copy"));
} finally { rmSync(dir, { recursive: true }); }
```

### cpSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.15</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> cpSync(src: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a>, dest: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a>, options?: <a class="vael-type-link" href="#cpoptions">CpOptions</a>): <span class="vael-tok-kw">void</span>;</code></pre>

Synchronously copy a tree without following source symlinks; default no overwrite.
Overwrite merges directories without traversing destination links. Partial completed
entries remain on failure; native recursion is capped at depth 64/100,000 entries.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>src</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a></code></td><td>Source path or local file URL.</td></tr><tr><td><code>dest</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a></code></td><td>Destination path or local file URL.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#cpoptions">CpOptions</a></code></td><td>Overwrite and timestamp preservation both default false.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code> — Nothing after copying.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — Invalid paths or options.</li><li><code>NotFoundError</code> — VAEL_FS_NOT_FOUND for an absent source/parent.</li><li><code>AlreadyExistsError</code> — VAEL_FS_ALREADY_EXISTS for an occupied no-overwrite destination.</li><li><code>Error</code> — VAEL_FS_INVALID_ARGUMENT for same-object/descendant copy; VAEL_FS_INVALID_PATH, VAEL_FS_NOT_A_DIRECTORY or VAEL_FS_PERMISSION_DENIED for path access; VAEL_FS_TOO_LARGE for traversal/quotas; VAEL_FS_UNSUPPORTED for special files or unavailable timestamp/link support; VAEL_FS_IO otherwise.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { cpSync, mkdtempSync, mkdirSync, rmSync } from "vael:fs";
import { join } from "vael:path";
const dir = mkdtempSync();
try {
  mkdirSync(join(dir, "source"));
  cpSync(join(dir, "source"), join(dir, "backup"));
} finally { rmSync(dir, { recursive: true }); }
```

### create

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.15</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> create(path: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#fsfile">FsFile</a>&gt;;</code></pre>

Open for writing, creating or truncating the file; read access is disabled.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a></code></td><td>File path or local file URL; parent must exist.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#fsfile">FsFile</a>&gt;</code> — Caller-owned FsFile; await operations before closing/disposing it.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — Invalid path type.</li><li><code>NotFoundError</code> — VAEL_FS_NOT_FOUND for an absent parent.</li><li><code>Error</code> — VAEL_FS_IS_A_DIRECTORY, VAEL_FS_NOT_A_DIRECTORY, VAEL_FS_INVALID_PATH or VAEL_FS_PERMISSION_DENIED for path failures; VAEL_FS_TOO_LARGE for resource/queue/quotas; VAEL_FS_IO on open failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { create, mktemp, rm } from "vael:fs";
const path = await mktemp();
try { using file = await create(path); await file.sync(); }
finally { await rm(path); }
```

### createSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.15</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> createSync(path: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a>): <a class="vael-type-link" href="#fsfile">FsFile</a>;</code></pre>

Synchronously create/truncate a write-only file.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a></code></td><td>File path or local file URL; parent must exist.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#fsfile">FsFile</a></code> — Caller-owned FsFile; close or dispose on every exit.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — Invalid path type.</li><li><code>NotFoundError</code> — VAEL_FS_NOT_FOUND for an absent parent.</li><li><code>Error</code> — VAEL_FS_IS_A_DIRECTORY, VAEL_FS_NOT_A_DIRECTORY, VAEL_FS_INVALID_PATH or VAEL_FS_PERMISSION_DENIED for path failures; VAEL_FS_TOO_LARGE for resource/quotas; VAEL_FS_IO on open failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createSync, mktempSync, rmSync } from "vael:fs";
const path = mktempSync();
try { using file = createSync(path); file.syncSync(); }
finally { rmSync(path); }
```

### cwd

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.15</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> cwd(): <span class="vael-tok-kw">string</span>;</code></pre>

Read the runtime's current working directory; VFS always returns "/".

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Current absolute path, never an empty fallback on failure.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>NotFoundError</code> — VAEL_FS_NOT_FOUND if the native cwd has disappeared.</li><li><code>Error</code> — VAEL_FS_PERMISSION_DENIED, VAEL_FS_INVALID_UTF8 or VAEL_FS_IO if the native cwd cannot be read or represented.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { cwd } from "vael:fs";
const directory = cwd();
```

### emptyDir

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.15</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> emptyDir(dir: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Remove children in sorted no-follow order, retaining the directory inode/metadata.
Missing directories are created recursively; terminal symlinks are refused.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>dir</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a></code></td><td>Directory path or local file URL.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code> — Completion; concurrent writers and partial failures are not rolled back.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — Invalid path type.</li><li><code>Error</code> — VAEL_FS_NOT_A_DIRECTORY for a terminal symlink; VAEL_FS_NOT_A_DIRECTORY, VAEL_FS_INVALID_PATH or VAEL_FS_PERMISSION_DENIED for path failures; VAEL_FS_TOO_LARGE for quotas; VAEL_FS_IO on deletion/creation failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { emptyDir, mkdtemp, rm } from "vael:fs";
const dir = await mkdtemp();
try { await emptyDir(dir); } finally { await rm(dir); }
```

### emptyDirSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.15</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> emptyDirSync(dir: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a>): <span class="vael-tok-kw">void</span>;</code></pre>

Synchronously empty a real directory, retaining its inode and metadata.
Create missing directories recursively; never traverse a terminal symlink.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>dir</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a></code></td><td>Directory path or local file URL.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code> — Nothing after completion; partial removals are not rolled back.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — Invalid path type.</li><li><code>Error</code> — VAEL_FS_NOT_A_DIRECTORY for a terminal symlink; VAEL_FS_NOT_A_DIRECTORY, VAEL_FS_INVALID_PATH or VAEL_FS_PERMISSION_DENIED for path failures; VAEL_FS_TOO_LARGE for quotas; VAEL_FS_IO on deletion/creation failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { emptyDirSync, mkdtempSync, rmSync } from "vael:fs";
const dir = mkdtempSync();
try { emptyDirSync(dir); } finally { rmSync(dir); }
```

### ensureDir

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.15</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> ensureDir(dir: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Recursively create missing directories, accepting existing directories and directory links.
Creation races are rechecked; permission and non-directory ancestor errors propagate.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>dir</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a></code></td><td>Directory path or local file URL.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code> — Completion without changing permissions on existing directories.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — Invalid path type.</li><li><code>Error</code> — VAEL_FS_NOT_A_DIRECTORY for wrong-kind paths/ancestors; VAEL_FS_INVALID_PATH, VAEL_FS_PERMISSION_DENIED, VAEL_FS_TOO_LARGE or VAEL_FS_IO if creation/access fails.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { ensureDir, mkdtemp, rm } from "vael:fs";
import { join } from "vael:path";
const dir = await mkdtemp();
try { await ensureDir(join(dir, "cache", "items")); }
finally { await rm(dir, { recursive: true }); }
```

### ensureDirSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.15</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> ensureDirSync(dir: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a>): <span class="vael-tok-kw">void</span>;</code></pre>

Synchronously ensure a directory and its parents, accepting existing directory links.
Recheck creation races; do not chmod existing directories.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>dir</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a></code></td><td>Directory path or local file URL.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code> — Nothing once the directory exists.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — Invalid path type.</li><li><code>Error</code> — VAEL_FS_NOT_A_DIRECTORY for wrong-kind paths/ancestors; VAEL_FS_INVALID_PATH, VAEL_FS_PERMISSION_DENIED, VAEL_FS_TOO_LARGE or VAEL_FS_IO if creation/access fails.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { ensureDirSync, mkdtempSync, rmSync } from "vael:fs";
import { join } from "vael:path";
const dir = mkdtempSync();
try { ensureDirSync(join(dir, "cache", "items")); }
finally { rmSync(dir, { recursive: true }); }
```

### ensureFile

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.15</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> ensureFile(path: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Ensure parents and a regular file using race-safe exclusive creation.
Never truncate or change an existing regular file; reject terminal symlinks.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a></code></td><td>File path or local file URL.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code> — Completion once a regular file exists.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — Invalid path type.</li><li><code>Error</code> — VAEL_FS_INVALID_ARGUMENT for terminal links/nonregular entries; VAEL_FS_IS_A_DIRECTORY for directories; VAEL_FS_NOT_A_DIRECTORY, VAEL_FS_INVALID_PATH or VAEL_FS_PERMISSION_DENIED for path access; VAEL_FS_TOO_LARGE for quotas; VAEL_FS_IO for creation failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { ensureFile, mkdtemp, rm } from "vael:fs";
import { join } from "vael:path";
const dir = await mkdtemp();
try { await ensureFile(join(dir, "logs", "app.log")); }
finally { await rm(dir, { recursive: true }); }
```

### ensureFileSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.15</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> ensureFileSync(path: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a>): <span class="vael-tok-kw">void</span>;</code></pre>

Synchronously ensure a regular file with exclusive, race-safe creation and parents.
Preserve existing file contents/mode; never accept a terminal symlink.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a></code></td><td>File path or local file URL.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code> — Nothing once a regular file exists.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — Invalid path type.</li><li><code>Error</code> — VAEL_FS_INVALID_ARGUMENT for terminal links/nonregular entries; VAEL_FS_IS_A_DIRECTORY for directories; VAEL_FS_NOT_A_DIRECTORY, VAEL_FS_INVALID_PATH or VAEL_FS_PERMISSION_DENIED for path access; VAEL_FS_TOO_LARGE for quotas; VAEL_FS_IO for creation failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { ensureFileSync, mkdtempSync, rmSync } from "vael:fs";
import { join } from "vael:path";
const dir = mkdtempSync();
try { ensureFileSync(join(dir, "logs", "app.log")); }
finally { rmSync(dir, { recursive: true }); }
```

### ensureLink

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.15</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> ensureLink(src: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a>, dest: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Ensure a hard link and its parents; idempotent only for the same non-symlink inode.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>src</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a></code></td><td>Existing regular-file source path or local file URL.</td></tr><tr><td><code>dest</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a></code></td><td>Hard-link destination path or local file URL.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code> — Completion without replacing conflicting entries.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — Invalid path types.</li><li><code>NotFoundError</code> — VAEL_FS_NOT_FOUND for absent source.</li><li><code>AlreadyExistsError</code> — VAEL_FS_ALREADY_EXISTS for a different destination object/link.</li><li><code>Error</code> — VAEL_FS_INVALID_ARGUMENT or VAEL_FS_IS_A_DIRECTORY for a nonregular source; VAEL_FS_INVALID_PATH, VAEL_FS_NOT_A_DIRECTORY or VAEL_FS_PERMISSION_DENIED for access; VAEL_FS_UNSUPPORTED on VFS/wasm or unsupported filesystems; VAEL_FS_IO for cross-device/native failure; VAEL_FS_TOO_LARGE for resource limits.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { ensureLink, mkdtemp, writeTextFile, rm } from "vael:fs";
import { join } from "vael:path";
const dir = await mkdtemp();
try {
  await writeTextFile(join(dir, "source"), "hello");
  await ensureLink(join(dir, "source"), join(dir, "alias"));
  await ensureLink(join(dir, "source"), join(dir, "alias"));
} catch (error) {
  if ((error as { code?: string }).code !== "VAEL_FS_UNSUPPORTED") throw error;
} finally { await rm(dir, { recursive: true }); }
```

### ensureLinkSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.15</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> ensureLinkSync(src: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a>, dest: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a>): <span class="vael-tok-kw">void</span>;</code></pre>

Synchronously ensure a hard link and parents; accept only the same non-symlink inode.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>src</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a></code></td><td>Existing regular-file source path or local file URL.</td></tr><tr><td><code>dest</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a></code></td><td>Hard-link destination path or local file URL.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code> — Nothing; conflicting entries are never replaced.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — Invalid path types.</li><li><code>NotFoundError</code> — VAEL_FS_NOT_FOUND for absent source.</li><li><code>AlreadyExistsError</code> — VAEL_FS_ALREADY_EXISTS for a different destination object/link.</li><li><code>Error</code> — VAEL_FS_INVALID_ARGUMENT or VAEL_FS_IS_A_DIRECTORY for a nonregular source; VAEL_FS_INVALID_PATH, VAEL_FS_NOT_A_DIRECTORY or VAEL_FS_PERMISSION_DENIED for access; VAEL_FS_UNSUPPORTED on VFS/wasm or unsupported filesystems; VAEL_FS_IO for cross-device/native failure; VAEL_FS_TOO_LARGE for resource limits.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { ensureLinkSync, mkdtempSync, writeTextFileSync, rmSync } from "vael:fs";
import { join } from "vael:path";
const dir = mkdtempSync();
try {
  writeTextFileSync(join(dir, "source"), "hello");
  ensureLinkSync(join(dir, "source"), join(dir, "alias"));
  ensureLinkSync(join(dir, "source"), join(dir, "alias"));
} catch (error) {
  if ((error as { code?: string }).code !== "VAEL_FS_UNSUPPORTED") throw error;
} finally { rmSync(dir, { recursive: true }); }
```

### ensureSymlink

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.15</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> ensureSymlink(target: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a>, linkName: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Ensure parents and a symlink to a live target; accept an existing link only
when its target resolves lexically to the same absolute path.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>target</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a></code></td><td>Live target; relative strings resolve from the link's parent.</td></tr><tr><td><code>linkName</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a></code></td><td>Link path or local file URL.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code> — Completion without replacing a conflicting entry.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — Invalid path types.</li><li><code>NotFoundError</code> — VAEL_FS_NOT_FOUND for a missing target.</li><li><code>AlreadyExistsError</code> — VAEL_FS_ALREADY_EXISTS for a conflicting destination.</li><li><code>Error</code> — VAEL_FS_INVALID_PATH, VAEL_FS_NOT_A_DIRECTORY, VAEL_FS_PERMISSION_DENIED or VAEL_FS_IO for native failure; VAEL_FS_UNSUPPORTED on VFS/wasm; VAEL_FS_TOO_LARGE for resource limits.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { ensureSymlink, mkdtemp, writeTextFile, rm } from "vael:fs";
import { join } from "vael:path";
const dir = await mkdtemp();
try {
  await writeTextFile(join(dir, "source"), "hello");
  await ensureSymlink("source", join(dir, "alias"));
} catch (error) {
  const code = (error as { code?: string }).code;
  if (code !== "VAEL_FS_UNSUPPORTED" && code !== "VAEL_FS_PERMISSION_DENIED") throw error;
} finally { await rm(dir, { recursive: true }); }
```

### ensureSymlinkSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.15</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> ensureSymlinkSync(target: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a>, linkName: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a>): <span class="vael-tok-kw">void</span>;</code></pre>

Synchronously ensure parents and a symlink to a live target; accept only
existing links resolving lexically to the same absolute target.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>target</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a></code></td><td>Live target; relative strings resolve from the link's parent.</td></tr><tr><td><code>linkName</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a></code></td><td>Link path or local file URL.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code> — Nothing; conflicting entries are never replaced.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — Invalid path types.</li><li><code>NotFoundError</code> — VAEL_FS_NOT_FOUND for a missing target.</li><li><code>AlreadyExistsError</code> — VAEL_FS_ALREADY_EXISTS for a conflicting destination.</li><li><code>Error</code> — VAEL_FS_INVALID_PATH, VAEL_FS_NOT_A_DIRECTORY, VAEL_FS_PERMISSION_DENIED or VAEL_FS_IO for native failure; VAEL_FS_UNSUPPORTED on VFS/wasm; VAEL_FS_TOO_LARGE for resource limits.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { ensureSymlinkSync, mkdtempSync, writeTextFileSync, rmSync } from "vael:fs";
import { join } from "vael:path";
const dir = mkdtempSync();
try {
  writeTextFileSync(join(dir, "source"), "hello");
  ensureSymlinkSync("source", join(dir, "alias"));
} catch (error) {
  const code = (error as { code?: string }).code;
  if (code !== "VAEL_FS_UNSUPPORTED" && code !== "VAEL_FS_PERMISSION_DENIED") throw error;
} finally { rmSync(dir, { recursive: true }); }
```

### expandGlob

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.15</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> expandGlob(glob: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a>, options?: <a class="vael-type-link" href="#expandgloboptions">ExpandGlobOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/AsyncIterator" target="_blank" rel="noopener">AsyncIterableIterator</a>&lt;<a class="vael-type-link" href="#walkentry">WalkEntry</a>&gt;;</code></pre>

Expand a glob to deduplicated, globally UTF-8-byte-sorted absolute paths.
Collect bounded results before first yield; missing branches/no match yield nothing.
Search is cycle-safe, depth-limited to 64 and capped at 65,536 inspected entries.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>glob</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a></code></td><td>Pattern or local file URL; trailing separator selects directories only.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#expandgloboptions">ExpandGlobOptions</a></code></td><td>Root/excludes and matcher policy; defaults in ExpandGlobOptions.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/AsyncIterator" target="_blank" rel="noopener">AsyncIterableIterator</a>&lt;<a class="vael-type-link" href="#walkentry">WalkEntry</a>&gt;</code> — Single-pass iterator; validation, snapshot and search start at first next().</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — Invalid pattern/options.</li><li><code>Error</code> — VAEL_FS_INVALID_PATH for malformed paths or VAEL_FS_INVALID_ARGUMENT for invalid bracket ranges.</li><li><code>WalkError</code> — VAEL_FS_PERMISSION_DENIED, VAEL_FS_NOT_A_DIRECTORY, VAEL_FS_INVALID_UTF8, VAEL_FS_TOO_LARGE, VAEL_FS_UNSUPPORTED or VAEL_FS_IO during search; only genuinely missing branches are suppressed.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { expandGlob, mkdtemp, writeTextFile, rm } from "vael:fs";
import { join } from "vael:path";
const dir = await mkdtemp();
try {
  await writeTextFile(join(dir, "note.txt"), "hello");
  const paths: string[] = [];
  for await (const entry of expandGlob("*.txt", { root: dir })) paths.push(entry.path);
} finally { await rm(dir, { recursive: true }); }
```

### expandGlobSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.15</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> expandGlobSync(glob: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a>, options?: <a class="vael-type-link" href="#expandgloboptions">ExpandGlobOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator" target="_blank" rel="noopener">IterableIterator</a>&lt;<a class="vael-type-link" href="#walkentry">WalkEntry</a>&gt;;</code></pre>

Synchronously expand to deduplicated, globally UTF-8-byte-sorted absolute paths.
Results are collected before yielding, bounded to depth 64/65,536 inspections,
with cycle protection; missing branches/no match yield nothing.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>glob</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a></code></td><td>Pattern or local file URL; trailing separator selects directories only.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#expandgloboptions">ExpandGlobOptions</a></code></td><td>Root/excludes and matcher policy; defaults in ExpandGlobOptions.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator" target="_blank" rel="noopener">IterableIterator</a>&lt;<a class="vael-type-link" href="#walkentry">WalkEntry</a>&gt;</code> — Single-pass iterator; validation/snapshot/search start at first next().</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — Invalid pattern/options.</li><li><code>Error</code> — VAEL_FS_INVALID_PATH for malformed paths or VAEL_FS_INVALID_ARGUMENT for invalid bracket ranges.</li><li><code>WalkError</code> — VAEL_FS_PERMISSION_DENIED, VAEL_FS_NOT_A_DIRECTORY, VAEL_FS_INVALID_UTF8, VAEL_FS_TOO_LARGE, VAEL_FS_UNSUPPORTED or VAEL_FS_IO during search; only genuinely missing branches are suppressed.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { expandGlobSync, mkdtempSync, writeTextFileSync, rmSync } from "vael:fs";
import { join } from "vael:path";
const dir = mkdtempSync();
try {
  writeTextFileSync(join(dir, "note.txt"), "hello");
  const paths = [...expandGlobSync("*.txt", { root: dir })].map(entry => entry.path);
} finally { rmSync(dir, { recursive: true }); }
```

### gid

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.15</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> gid(): <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span>;</code></pre>

Read the real Unix group ID without changing the running program's identity.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span></code> — Real group ID, or null on Windows/VFS/wasm.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { gid } from "vael:fs";
const group = gid();
```

### isAlreadyExistsError

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.15</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> isAlreadyExistsError(error: <span class="vael-tok-kw">unknown</span>): <span class="vael-tok-kw">boolean</span>;</code></pre>

Classify a branded collision or own data code VAEL_FS_ALREADY_EXISTS/EEXIST.
Never invoke getters/proxy traps or inspect messages/prototypes/causes.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>error</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td>Any value, including hostile objects.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code> — True for a recognized collision; false otherwise. Never throws.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { AlreadyExistsError, isAlreadyExistsError } from "vael:fs";
const collision = isAlreadyExistsError(new AlreadyExistsError("Target occupied"));
```

### isNotFoundError

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.15</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> isNotFoundError(error: <span class="vael-tok-kw">unknown</span>): <span class="vael-tok-kw">boolean</span>;</code></pre>

Classify a branded missing-path error or own data code VAEL_FS_NOT_FOUND/ENOENT.
Never invoke getters/proxy traps or inspect messages/prototypes/causes.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>error</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td>Any value, including a WalkError carrying a missing-path code.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code> — True for recognized absence; false otherwise. Never throws.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { NotFoundError, isNotFoundError } from "vael:fs";
const missing = isNotFoundError(new NotFoundError("Missing entry"));
```

### isPermissionDeniedError

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.15</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> isPermissionDeniedError(error: <span class="vael-tok-kw">unknown</span>): <span class="vael-tok-kw">boolean</span>;</code></pre>

Recognize own data code VAEL_FS_PERMISSION_DENIED, EACCES or EPERM.
Never invoke getters/proxy traps or inspect messages/prototypes/causes.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>error</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td>Any value, including hostile objects.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code> — True for recognized denial; false otherwise. Never throws.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { isPermissionDeniedError } from "vael:fs";
const denied = isPermissionDeniedError({ code: "EACCES" });
```

### isDir

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.15</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> isDir(path: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;;</code></pre>

Test for a directory, following terminal symlinks; do not treat access errors as absence.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a></code></td><td>Path or local file URL to inspect.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;</code> — True for a directory; false for other kinds, missing or not-a-directory paths.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — Invalid path type.</li><li><code>Error</code> — VAEL_FS_PERMISSION_DENIED, VAEL_FS_INVALID_PATH, VAEL_FS_TOO_LARGE or VAEL_FS_IO; only NOT_FOUND/NOT_A_DIRECTORY are suppressed.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { isDir, mkdtemp, rm } from "vael:fs";
const path = await mkdtemp();
try { const directory = await isDir(path); } finally { await rm(path); }
```

### isDirSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.15</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> isDirSync(path: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a>): <span class="vael-tok-kw">boolean</span>;</code></pre>

Synchronously test for a directory, following terminal symlinks.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a></code></td><td>Path or local file URL to inspect.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code> — False for missing/wrong-kind paths, not for permission errors.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — Invalid path type.</li><li><code>Error</code> — VAEL_FS_PERMISSION_DENIED, VAEL_FS_INVALID_PATH, VAEL_FS_TOO_LARGE or VAEL_FS_IO; only NOT_FOUND/NOT_A_DIRECTORY are suppressed.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { isDirSync, mkdtempSync, rmSync } from "vael:fs";
const path = mkdtempSync();
try { const directory = isDirSync(path); } finally { rmSync(path); }
```

### isFile

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.15</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> isFile(path: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;;</code></pre>

Test for a regular file, following terminal links; access/path errors propagate.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a></code></td><td>Path or local file URL to inspect.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;</code> — True for a regular file; false for other kinds, missing or not-a-directory paths.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — Invalid path type.</li><li><code>Error</code> — VAEL_FS_PERMISSION_DENIED, VAEL_FS_INVALID_PATH, VAEL_FS_TOO_LARGE or VAEL_FS_IO; only NOT_FOUND/NOT_A_DIRECTORY are suppressed.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { isFile, mktemp, rm } from "vael:fs";
const path = await mktemp();
try { const regular = await isFile(path); } finally { await rm(path); }
```

### isFileSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.15</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> isFileSync(path: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a>): <span class="vael-tok-kw">boolean</span>;</code></pre>

Synchronously test for a regular file, following terminal links.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a></code></td><td>Path or local file URL to inspect.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code> — False for missing/wrong-kind paths, not for permission errors.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — Invalid path type.</li><li><code>Error</code> — VAEL_FS_PERMISSION_DENIED, VAEL_FS_INVALID_PATH, VAEL_FS_TOO_LARGE or VAEL_FS_IO; only NOT_FOUND/NOT_A_DIRECTORY are suppressed.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { isFileSync, mktempSync, rmSync } from "vael:fs";
const path = mktempSync();
try { const regular = isFileSync(path); } finally { rmSync(path); }
```

### link

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.15</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> link(oldpath: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a>, newpath: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Create a new hard-link name, never replacing an occupied destination.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>oldpath</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a></code></td><td>Existing source path or local file URL.</td></tr><tr><td><code>newpath</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a></code></td><td>New name path or local file URL; parent must exist.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code> — Completion of link creation.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — Invalid path types.</li><li><code>NotFoundError</code> — VAEL_FS_NOT_FOUND for absent source/parent.</li><li><code>AlreadyExistsError</code> — VAEL_FS_ALREADY_EXISTS for occupied destination.</li><li><code>Error</code> — VAEL_FS_PERMISSION_DENIED, VAEL_FS_INVALID_PATH, VAEL_FS_NOT_A_DIRECTORY or VAEL_FS_IO (including cross-device links); VAEL_FS_UNSUPPORTED on VFS/wasm or unsupported filesystems.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { link, mkdtemp, writeTextFile, rm } from "vael:fs";
import { join } from "vael:path";
const dir = await mkdtemp();
try {
  await writeTextFile(join(dir, "source"), "hello");
  await link(join(dir, "source"), join(dir, "alias"));
} catch (error) {
  if ((error as { code?: string }).code !== "VAEL_FS_UNSUPPORTED") throw error;
} finally { await rm(dir, { recursive: true }); }
```

### linkSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.15</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> linkSync(oldpath: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a>, newpath: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a>): <span class="vael-tok-kw">void</span>;</code></pre>

Synchronously create a hard-link name without replacing any destination.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>oldpath</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a></code></td><td>Existing source path or local file URL.</td></tr><tr><td><code>newpath</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a></code></td><td>New name path or local file URL; parent must exist.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code> — Nothing after link creation.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — Invalid path types.</li><li><code>NotFoundError</code> — VAEL_FS_NOT_FOUND for absent source/parent.</li><li><code>AlreadyExistsError</code> — VAEL_FS_ALREADY_EXISTS for occupied destination.</li><li><code>Error</code> — VAEL_FS_PERMISSION_DENIED, VAEL_FS_INVALID_PATH, VAEL_FS_NOT_A_DIRECTORY or VAEL_FS_IO (including cross-device links); VAEL_FS_UNSUPPORTED on VFS/wasm or unsupported filesystems.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { linkSync, mkdtempSync, writeTextFileSync, rmSync } from "vael:fs";
import { join } from "vael:path";
const dir = mkdtempSync();
try {
  writeTextFileSync(join(dir, "source"), "hello");
  linkSync(join(dir, "source"), join(dir, "alias"));
} catch (error) {
  if ((error as { code?: string }).code !== "VAEL_FS_UNSUPPORTED") throw error;
} finally { rmSync(dir, { recursive: true }); }
```

### lstat

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> lstat(path: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#fileinfo">FileInfo</a>&gt;;</code></pre>

Snapshot metadata without following the terminal link/reparse entry.
Non-root trailing separators are stripped; trailing "/." is rejected.
VFS has no links, so stat and lstat coincide.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a></code></td><td>Entry path or local file URL; ancestor links still resolve normally.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#fileinfo">FileInfo</a>&gt;</code> — Frozen FileInfo; unavailable platform fields are null.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — Invalid path type.</li><li><code>NotFoundError</code> — VAEL_FS_NOT_FOUND for a missing entry/parent.</li><li><code>Error</code> — VAEL_FS_INVALID_PATH, VAEL_FS_NOT_A_DIRECTORY, VAEL_FS_PERMISSION_DENIED, VAEL_FS_TOO_LARGE or VAEL_FS_IO for lookup/metadata failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { lstat, mktemp, rm } from "vael:fs";
const path = await mktemp();
try { const info = await lstat(path); } finally { await rm(path); }
```

### lstatSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.15</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> lstatSync(path: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a>): <a class="vael-type-link" href="#fileinfo">FileInfo</a>;</code></pre>

Synchronously snapshot metadata without following the terminal link/reparse entry.
Strip non-root trailing separators; reject trailing "/.". VFS matches statSync.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a></code></td><td>Entry path or local file URL; ancestor links resolve normally.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#fileinfo">FileInfo</a></code> — Frozen FileInfo; unavailable platform fields are null.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — Invalid path type.</li><li><code>NotFoundError</code> — VAEL_FS_NOT_FOUND for a missing entry/parent.</li><li><code>Error</code> — VAEL_FS_INVALID_PATH, VAEL_FS_NOT_A_DIRECTORY, VAEL_FS_PERMISSION_DENIED, VAEL_FS_TOO_LARGE or VAEL_FS_IO for lookup/metadata failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { lstatSync, mktempSync, rmSync } from "vael:fs";
const path = mktempSync();
try { const info = lstatSync(path); } finally { rmSync(path); }
```

### mkdir

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> mkdir(path: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a>, options?: <a class="vael-type-link" href="#mkdiroptions">MkdirOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Create a directory; recursive mode also creates parents and accepts existing directories.
Mode is creation-only (Unix default 0o777 before umask); VFS validates hints only.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a></code></td><td>Directory path or local file URL.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#mkdiroptions">MkdirOptions</a></code></td><td>Recursive defaults false; mode is integer 0..0o7777.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code> — Completion, not a created-path list.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — Invalid path/options.</li><li><code>RangeError</code> — Mode is outside the integer permission-bit range.</li><li><code>AlreadyExistsError</code> — VAEL_FS_ALREADY_EXISTS for an occupied nonrecursive target.</li><li><code>NotFoundError</code> — VAEL_FS_NOT_FOUND for a missing nonrecursive parent.</li><li><code>Error</code> — VAEL_FS_NOT_A_DIRECTORY, VAEL_FS_INVALID_PATH, VAEL_FS_PERMISSION_DENIED, VAEL_FS_TOO_LARGE or VAEL_FS_IO on creation failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { mkdir, mkdtemp, rm } from "vael:fs";
import { join } from "vael:path";
const dir = await mkdtemp();
try { await mkdir(join(dir, "a", "b"), { recursive: true }); }
finally { await rm(dir, { recursive: true }); }
```

### mkdirSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.15</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> mkdirSync(path: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a>, options?: <a class="vael-type-link" href="#mkdiroptions">MkdirOptions</a>): <span class="vael-tok-kw">void</span>;</code></pre>

Synchronously create a directory; recursive mode creates parents/accepts existing directories.
Creation-only mode defaults to Unix 0o777 before umask; VFS only validates hints.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a></code></td><td>Directory path or local file URL.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#mkdiroptions">MkdirOptions</a></code></td><td>Recursive defaults false; mode is integer 0..0o7777.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code> — Nothing after creation.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — Invalid path/options.</li><li><code>RangeError</code> — Mode is outside the integer permission-bit range.</li><li><code>AlreadyExistsError</code> — VAEL_FS_ALREADY_EXISTS for an occupied nonrecursive target.</li><li><code>NotFoundError</code> — VAEL_FS_NOT_FOUND for a missing nonrecursive parent.</li><li><code>Error</code> — VAEL_FS_NOT_A_DIRECTORY, VAEL_FS_INVALID_PATH, VAEL_FS_PERMISSION_DENIED, VAEL_FS_TOO_LARGE or VAEL_FS_IO on creation failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { mkdirSync, mkdtempSync, rmSync } from "vael:fs";
import { join } from "vael:path";
const dir = mkdtempSync();
try { mkdirSync(join(dir, "a", "b"), { recursive: true }); }
finally { rmSync(dir, { recursive: true }); }
```

### mkdtemp

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.15</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> mkdtemp(options?: <a class="vael-type-link" href="#maketempoptions">MakeTempOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span>&gt;;</code></pre>

Exclusively create a persistent directory with a CSPRNG 32-hex-character name.
Unix mode is 0o700 subject to umask; Windows inherits ACLs, not a privacy guarantee.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#maketempoptions">MakeTempOptions</a></code></td><td>OS temp dir by default (virtual /tmp on VFS); optional prefix/suffix.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span>&gt;</code> — Caller-owned path; caller must remove it, no automatic cleanup.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — Invalid options/field types.</li><li><code>NotFoundError</code> — VAEL_FS_NOT_FOUND for an absent explicit dir.</li><li><code>Error</code> — VAEL_FS_INVALID_PATH for invalid dir/name components; VAEL_FS_NOT_A_DIRECTORY or VAEL_FS_PERMISSION_DENIED for parent access; VAEL_FS_TOO_LARGE for quotas; VAEL_FS_IO for entropy/I/O or 16 exhausted collisions.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { mkdtemp, readdir, rm } from "vael:fs";
const dir = await mkdtemp({ prefix: "build-", suffix: ".work" });
try {
  const names: string[] = [];
  for await (const entry of readdir(dir)) names.push(entry.name);
} finally { await rm(dir, { recursive: true }); }
```

### mkdtempSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.15</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> mkdtempSync(options?: <a class="vael-type-link" href="#maketempoptions">MakeTempOptions</a>): <span class="vael-tok-kw">string</span>;</code></pre>

Synchronously create a persistent CSPRNG-named directory exclusively.
Unix mode is 0o700 subject to umask; Windows inherits ACLs.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#maketempoptions">MakeTempOptions</a></code></td><td>OS temp dir by default (virtual /tmp on VFS); optional prefix/suffix.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Caller-owned path; remove explicitly after use.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — Invalid options/field types.</li><li><code>NotFoundError</code> — VAEL_FS_NOT_FOUND for an absent explicit dir.</li><li><code>Error</code> — VAEL_FS_INVALID_PATH for invalid dir/name components; VAEL_FS_NOT_A_DIRECTORY or VAEL_FS_PERMISSION_DENIED for parent access; VAEL_FS_TOO_LARGE for quotas; VAEL_FS_IO for entropy/I/O or 16 exhausted collisions.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { mkdtempSync, readdirSync, rmSync } from "vael:fs";
const dir = mkdtempSync({ prefix: "build-", suffix: ".work" });
try { const entries = [...readdirSync(dir)]; }
finally { rmSync(dir, { recursive: true }); }
```

### mktemp

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.15</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> mktemp(options?: <a class="vael-type-link" href="#maketempoptions">MakeTempOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span>&gt;;</code></pre>

Exclusively create a persistent empty file, closing its handle before returning.
Names contain 32 CSPRNG hex characters; Unix mode 0o600 is subject to umask.
Windows inherits ACLs, so this is not a portable confidentiality guarantee.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#maketempoptions">MakeTempOptions</a></code></td><td>OS temp dir by default (virtual /tmp on VFS); optional prefix/suffix.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span>&gt;</code> — Caller-owned path, not an open handle; caller must remove it.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — Invalid options/field types.</li><li><code>NotFoundError</code> — VAEL_FS_NOT_FOUND for an absent explicit dir.</li><li><code>Error</code> — VAEL_FS_INVALID_PATH for invalid dir/name components; VAEL_FS_NOT_A_DIRECTORY or VAEL_FS_PERMISSION_DENIED for parent access; VAEL_FS_TOO_LARGE for quotas/resources; VAEL_FS_IO for entropy/I/O or exhausted collisions.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { mktemp, writeTextFile, rm } from "vael:fs";
const path = await mktemp({ prefix: "report-", suffix: ".txt" });
try { await writeTextFile(path, "ready"); } finally { await rm(path); }
```

### mktempSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.15</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> mktempSync(options?: <a class="vael-type-link" href="#maketempoptions">MakeTempOptions</a>): <span class="vael-tok-kw">string</span>;</code></pre>

Synchronously create an empty persistent CSPRNG-named file and close its handle.
Unix mode 0o600 is subject to umask; Windows inherits ACLs, not private-mode guarantees.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#maketempoptions">MakeTempOptions</a></code></td><td>OS temp dir by default (virtual /tmp on VFS); optional prefix/suffix.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Caller-owned path; explicit removal is required.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — Invalid options/field types.</li><li><code>NotFoundError</code> — VAEL_FS_NOT_FOUND for an absent explicit dir.</li><li><code>Error</code> — VAEL_FS_INVALID_PATH for invalid dir/name components; VAEL_FS_NOT_A_DIRECTORY or VAEL_FS_PERMISSION_DENIED for parent access; VAEL_FS_TOO_LARGE for quotas/resources; VAEL_FS_IO for entropy/I/O or exhausted collisions.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { mktempSync, writeTextFileSync, rmSync } from "vael:fs";
const path = mktempSync({ prefix: "report-", suffix: ".txt" });
try { writeTextFileSync(path, "ready"); } finally { rmSync(path); }
```

### move

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.15</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> move(src: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a>, dest: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a>, options?: <a class="vael-type-link" href="#moveoptions">MoveOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Move without overwriting by default, using atomic no-replace publication.
Cross-device moves copy no-follow before removing the source; failures can leave
partial destination or both copies. Overwrite may lose the old destination on failure.
Identical non-directory objects are a no-op; directory self/descendant moves fail.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>src</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a></code></td><td>Source path or local file URL.</td></tr><tr><td><code>dest</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a></code></td><td>Destination path or local file URL.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#moveoptions">MoveOptions</a></code></td><td>Overwrite defaults false.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code> — Completion; this is not a transactional tree operation.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — Invalid paths/options.</li><li><code>SubdirectoryMoveError</code> — VAEL_FS_INVALID_ARGUMENT for directory self/descendant moves.</li><li><code>NotFoundError</code> — VAEL_FS_NOT_FOUND for missing source/parent.</li><li><code>AlreadyExistsError</code> — VAEL_FS_ALREADY_EXISTS for an occupied exclusive destination.</li><li><code>Error</code> — VAEL_FS_INVALID_PATH, VAEL_FS_NOT_A_DIRECTORY, VAEL_FS_PERMISSION_DENIED or VAEL_FS_IO for move/copy/removal failure; VAEL_FS_TOO_LARGE for native depth 64/100,000 entries or quotas; VAEL_FS_UNSUPPORTED for unavailable no-replace or copy capabilities.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { move, mkdtemp, writeTextFile, rm } from "vael:fs";
import { join } from "vael:path";
const dir = await mkdtemp();
try {
  await writeTextFile(join(dir, "draft"), "hello");
  await move(join(dir, "draft"), join(dir, "final"));
} finally { await rm(dir, { recursive: true }); }
```

### moveSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.15</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> moveSync(src: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a>, dest: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a>, options?: <a class="vael-type-link" href="#moveoptions">MoveOptions</a>): <span class="vael-tok-kw">void</span>;</code></pre>

Synchronously move with atomic no-replace publication by default.
Cross-device fallback copies no-follow then removes source; failures may leave
partial destination/both copies. Overwrite can lose the old destination on failure.
Identical non-directory objects are a no-op; directory self/descendant moves fail.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>src</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a></code></td><td>Source path or local file URL.</td></tr><tr><td><code>dest</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a></code></td><td>Destination path or local file URL.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#moveoptions">MoveOptions</a></code></td><td>Overwrite defaults false.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code> — Nothing after completion; not a transactional tree operation.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — Invalid paths/options.</li><li><code>SubdirectoryMoveError</code> — VAEL_FS_INVALID_ARGUMENT for directory self/descendant moves.</li><li><code>NotFoundError</code> — VAEL_FS_NOT_FOUND for missing source/parent.</li><li><code>AlreadyExistsError</code> — VAEL_FS_ALREADY_EXISTS for an occupied exclusive destination.</li><li><code>Error</code> — VAEL_FS_INVALID_PATH, VAEL_FS_NOT_A_DIRECTORY, VAEL_FS_PERMISSION_DENIED or VAEL_FS_IO for move/copy/removal failure; VAEL_FS_TOO_LARGE for native depth 64/100,000 entries or quotas; VAEL_FS_UNSUPPORTED for unavailable no-replace or copy capabilities.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { moveSync, mkdtempSync, writeTextFileSync, rmSync } from "vael:fs";
import { join } from "vael:path";
const dir = mkdtempSync();
try {
  writeTextFileSync(join(dir, "draft"), "hello");
  moveSync(join(dir, "draft"), join(dir, "final"));
} finally { rmSync(dir, { recursive: true }); }
```

### open

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.15</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> open(path: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a>, options?: <a class="vael-type-link" href="#openoptions">OpenOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#fsfile">FsFile</a>&gt;;</code></pre>

Open a file with an independent cursor; defaults to read-only, without creation.
Reserve a resource before side effects; creation mode affects only new files.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a></code></td><td>File path or local file URL.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#openoptions">OpenOptions</a></code></td><td>Access/creation flags; defaults and contradictions in OpenOptions.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#fsfile">FsFile</a>&gt;</code> — Caller-owned FsFile; close/dispose after awaiting all its operations.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — Invalid path/options.</li><li><code>RangeError</code> — Mode is not an integer in 0..0o7777.</li><li><code>NotFoundError</code> — VAEL_FS_NOT_FOUND for missing file without creation, or parent.</li><li><code>AlreadyExistsError</code> — VAEL_FS_ALREADY_EXISTS for createNew collision.</li><li><code>Error</code> — VAEL_FS_INVALID_ARGUMENT for contradictory access flags; VAEL_FS_IS_A_DIRECTORY, VAEL_FS_NOT_A_DIRECTORY, VAEL_FS_INVALID_PATH or VAEL_FS_PERMISSION_DENIED for path failures; VAEL_FS_TOO_LARGE for resource/queue/quotas; VAEL_FS_IO for open failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { open, mktemp, rm } from "vael:fs";
const path = await mktemp();
try { using file = await open(path); const info = await file.stat(); }
finally { await rm(path); }
```

### openSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.15</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> openSync(path: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a>, options?: <a class="vael-type-link" href="#openoptions">OpenOptions</a>): <a class="vael-type-link" href="#fsfile">FsFile</a>;</code></pre>

Synchronously open a file with an independent cursor; read-only/no-create by default.
Creation mode affects only new files; reserve resources before side effects.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a></code></td><td>File path or local file URL.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#openoptions">OpenOptions</a></code></td><td>Access/creation flags; defaults and contradictions in OpenOptions.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#fsfile">FsFile</a></code> — Caller-owned FsFile; close/dispose on every exit.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — Invalid path/options.</li><li><code>RangeError</code> — Mode is not an integer in 0..0o7777.</li><li><code>NotFoundError</code> — VAEL_FS_NOT_FOUND for missing file without creation, or parent.</li><li><code>AlreadyExistsError</code> — VAEL_FS_ALREADY_EXISTS for createNew collision.</li><li><code>Error</code> — VAEL_FS_INVALID_ARGUMENT for contradictory access flags; VAEL_FS_IS_A_DIRECTORY, VAEL_FS_NOT_A_DIRECTORY, VAEL_FS_INVALID_PATH or VAEL_FS_PERMISSION_DENIED for path failures; VAEL_FS_TOO_LARGE for resource/quotas; VAEL_FS_IO for open failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { openSync, mktempSync, rmSync } from "vael:fs";
const path = mktempSync();
try { using file = openSync(path); const info = file.statSync(); }
finally { rmSync(path); }
```

### readFile

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> readFile(path: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a>, options?: <a class="vael-type-link" href="#readfileoptions">ReadFileOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;;</code></pre>

Read the whole file as bytes; maxBytes bounds incremental reading, including growth.
On `vjs-lite` (QuickJS), async FIFO reads are capped at 4 MiB per read and 2 concurrent FIFO reads, and reject with `VAEL_FS_TOO_LARGE` if exceeded.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a></code></td><td>File path or local file URL, following terminal links.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#readfileoptions">ReadFileOptions</a></code></td><td>Byte ceiling (unlimited by default within backend quotas) and async signal.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;</code> — Owned bytes; internal handles are closed before settlement.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — Invalid path/options/signal.</li><li><code>RangeError</code> — maxBytes is not a nonnegative safe integer.</li><li><code>NotFoundError</code> — VAEL_FS_NOT_FOUND for absent file/parent.</li><li><code>Error</code> — VAEL_FS_TOO_LARGE for maxBytes/quotas/resource limits; VAEL_FS_ABORTED (AbortError) on cancellation; VAEL_FS_IS_A_DIRECTORY, VAEL_FS_NOT_A_DIRECTORY, VAEL_FS_INVALID_PATH, VAEL_FS_PERMISSION_DENIED or VAEL_FS_IO for access/read failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { readFile, mktemp, writeFile, rm } from "vael:fs";
const path = await mktemp();
try {
  await writeFile(path, new Uint8Array([1, 2, 3]));
  const bytes = await readFile(path, { maxBytes: 1024 });
} finally { await rm(path); }
```

### readFileSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.15</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> readFileSync(path: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a>, options?: <a class="vael-type-link" href="#readfileoptions">ReadFileOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>;</code></pre>

Synchronously read all bytes, enforcing maxBytes even if the file grows.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a></code></td><td>File path or local file URL, following terminal links.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#readfileoptions">ReadFileOptions</a></code></td><td>Byte ceiling, unlimited by default within quotas; any defined signal is refused.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code> — Owned bytes after closing the internal handle.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — Invalid path/options.</li><li><code>RangeError</code> — maxBytes is not a nonnegative safe integer.</li><li><code>NotFoundError</code> — VAEL_FS_NOT_FOUND for absent file/parent.</li><li><code>Error</code> — VAEL_FS_INVALID_ARGUMENT for any defined signal; VAEL_FS_TOO_LARGE for byte/backend limits; VAEL_FS_IS_A_DIRECTORY, VAEL_FS_NOT_A_DIRECTORY, VAEL_FS_INVALID_PATH, VAEL_FS_PERMISSION_DENIED or VAEL_FS_IO for access/read failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { readFileSync, mktempSync, writeFileSync, rmSync } from "vael:fs";
const path = mktempSync();
try {
  writeFileSync(path, new Uint8Array([1, 2, 3]));
  const bytes = readFileSync(path, { maxBytes: 1024 });
} finally { rmSync(path); }
```

### readTextFile

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> readTextFile(path: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a>, options?: <a class="vael-type-link" href="#readfileoptions">ReadFileOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span>&gt;;</code></pre>

Read and strictly decode UTF-8, preserving BOM contents and rejecting invalid bytes.
On `vjs-lite` (QuickJS), async FIFO reads are capped at 4 MiB per read and 2 concurrent FIFO reads, and reject with `VAEL_FS_TOO_LARGE` if exceeded.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a></code></td><td>File path or local file URL, following terminal links.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#readfileoptions">ReadFileOptions</a></code></td><td>Encoded-byte ceiling, unlimited by default within quotas; optional async signal.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span>&gt;</code> — Decoded text after closing internal handles.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — Invalid path/options/signal.</li><li><code>RangeError</code> — maxBytes is not a nonnegative safe integer.</li><li><code>NotFoundError</code> — VAEL_FS_NOT_FOUND for absent file/parent.</li><li><code>Error</code> — VAEL_FS_INVALID_UTF8 for malformed contents; VAEL_FS_TOO_LARGE for byte/backend limits; VAEL_FS_ABORTED (AbortError) on cancellation; VAEL_FS_IS_A_DIRECTORY, VAEL_FS_NOT_A_DIRECTORY, VAEL_FS_INVALID_PATH, VAEL_FS_PERMISSION_DENIED or VAEL_FS_IO on read failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { readTextFile, mktemp, writeTextFile, rm } from "vael:fs";
const path = await mktemp();
try {
  await writeTextFile(path, "hello");
  const text = await readTextFile(path, { maxBytes: 1024 });
} finally { await rm(path); }
```

### readJson

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.20</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> readJson(path: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a>, options?: <a class="vael-type-link" href="#readfileoptions">ReadFileOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;;</code></pre>

Read a UTF-8 file and parse it as JSON.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a></code></td><td>File path or local file URL.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#readfileoptions">ReadFileOptions</a></code></td><td>Optional read limits.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;</code> — Parsed JSON value.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { readJson, writeJson, mktemp, rm } from "vael:fs";
const path = await mktemp();
try { await writeJson(path, { ok: true }); await readJson(path); }
finally { await rm(path); }
```

### readJsonSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.20</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> readJsonSync(path: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a>, options?: <a class="vael-type-link" href="#readfileoptions">ReadFileOptions</a>): <span class="vael-tok-kw">unknown</span>;</code></pre>

Synchronously read a UTF-8 file and parse it as JSON.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a></code></td><td>File path or local file URL.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#readfileoptions">ReadFileOptions</a></code></td><td>Optional read limits.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code> — Parsed JSON value.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { readJsonSync, writeJsonSync, mktempSync, rmSync } from "vael:fs";
const path = mktempSync();
try { writeJsonSync(path, { ok: true }); readJsonSync(path); }
finally { rmSync(path); }
```

### readTextFileLines

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.20</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> readTextFileLines(path: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a>, options?: <a class="vael-type-link" href="#readfileoptions">ReadFileOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/AsyncIterator" target="_blank" rel="noopener">AsyncIterableIterator</a>&lt;<span class="vael-tok-kw">string</span>&gt;;</code></pre>

Read a UTF-8 file and yield its lines.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a></code></td><td>File path or local file URL.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#readfileoptions">ReadFileOptions</a></code></td><td>Optional read limits.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/AsyncIterator" target="_blank" rel="noopener">AsyncIterableIterator</a>&lt;<span class="vael-tok-kw">string</span>&gt;</code> — Async iterator of lines without trailing newlines.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { readTextFileLines, writeTextFile, mktemp, rm } from "vael:fs";
const path = await mktemp();
try { await writeTextFile(path, "a\nb\n"); for await (const line of readTextFileLines(path)) { line; } }
finally { await rm(path); }
```

### readTextFileLinesSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.20</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> readTextFileLinesSync(path: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a>, options?: <a class="vael-type-link" href="#readfileoptions">ReadFileOptions</a>): <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[];</code></pre>

Synchronously read a UTF-8 file and return its lines.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a></code></td><td>File path or local file URL.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#readfileoptions">ReadFileOptions</a></code></td><td>Optional read limits.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[]</code> — Frozen array of lines without a trailing empty line.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { readTextFileLinesSync, writeTextFileSync, mktempSync, rmSync } from "vael:fs";
const path = mktempSync();
try { writeTextFileSync(path, "a\nb\n"); readTextFileLinesSync(path); }
finally { rmSync(path); }
```

### readTextFileSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.15</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> readTextFileSync(path: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a>, options?: <a class="vael-type-link" href="#readfileoptions">ReadFileOptions</a>): <span class="vael-tok-kw">string</span>;</code></pre>

Synchronously decode a whole file as strict UTF-8, preserving BOM contents.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a></code></td><td>File path or local file URL, following terminal links.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#readfileoptions">ReadFileOptions</a></code></td><td>Encoded-byte ceiling, unlimited by default within quotas; defined signals refused.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Decoded text, never lossy replacement of malformed bytes.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — Invalid path/options.</li><li><code>RangeError</code> — maxBytes is not a nonnegative safe integer.</li><li><code>NotFoundError</code> — VAEL_FS_NOT_FOUND for absent file/parent.</li><li><code>Error</code> — VAEL_FS_INVALID_UTF8 for malformed contents; VAEL_FS_INVALID_ARGUMENT for a defined signal; VAEL_FS_TOO_LARGE for byte/backend limits; VAEL_FS_IS_A_DIRECTORY, VAEL_FS_NOT_A_DIRECTORY, VAEL_FS_INVALID_PATH, VAEL_FS_PERMISSION_DENIED or VAEL_FS_IO on read failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { readTextFileSync, mktempSync, writeTextFileSync, rmSync } from "vael:fs";
const path = mktempSync();
try {
  writeTextFileSync(path, "hello");
  const text = readTextFileSync(path, { maxBytes: 1024 });
} finally { rmSync(path); }
```

### readdir

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.15</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> readdir(path: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Iteration_protocols" target="_blank" rel="noopener">AsyncIterable</a>&lt;<a class="vael-type-link" href="#direntry">DirEntry</a>&gt;;</code></pre>

Enumerate a directory in case-sensitive UTF-8-byte order, excluding dot entries.
Materialize at first next(), close the native enumeration, then yield frozen snapshots.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a></code></td><td>Directory path or local file URL.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Iteration_protocols" target="_blank" rel="noopener">AsyncIterable</a>&lt;<a class="vael-type-link" href="#direntry">DirEntry</a>&gt;</code> — Single-pass async iterable, not a Promise or array.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — Invalid path type, reported at first iteration.</li><li><code>NotFoundError</code> — VAEL_FS_NOT_FOUND for missing directory.</li><li><code>Error</code> — VAEL_FS_NOT_A_DIRECTORY, VAEL_FS_PERMISSION_DENIED, VAEL_FS_INVALID_PATH, VAEL_FS_INVALID_UTF8 or VAEL_FS_IO for enumeration failure; VAEL_FS_TOO_LARGE above 65,536 entries, without a partial snapshot.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { readdir, mkdtemp, rm } from "vael:fs";
const dir = await mkdtemp();
try {
  const names: string[] = [];
  for await (const entry of readdir(dir)) names.push(entry.name);
} finally { await rm(dir); }
```

### readdirSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.15</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> readdirSync(path: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Iteration_protocols" target="_blank" rel="noopener">Iterable</a>&lt;<a class="vael-type-link" href="#direntry">DirEntry</a>&gt;;</code></pre>

Synchronously enumerate a UTF-8-byte-sorted directory snapshot, without dot entries.
Materialize/close enumeration at first next(); no descriptor is held while yielding.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a></code></td><td>Directory path or local file URL.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Iteration_protocols" target="_blank" rel="noopener">Iterable</a>&lt;<a class="vael-type-link" href="#direntry">DirEntry</a>&gt;</code> — Single-pass iterable of frozen entries, not an array.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — Invalid path type at first iteration.</li><li><code>NotFoundError</code> — VAEL_FS_NOT_FOUND for missing directory.</li><li><code>Error</code> — VAEL_FS_NOT_A_DIRECTORY, VAEL_FS_PERMISSION_DENIED, VAEL_FS_INVALID_PATH, VAEL_FS_INVALID_UTF8 or VAEL_FS_IO for enumeration failure; VAEL_FS_TOO_LARGE above 65,536 entries, without a partial snapshot.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { readdirSync, mkdtempSync, rmSync } from "vael:fs";
const dir = mkdtempSync();
try { const names = [...readdirSync(dir)].map(entry => entry.name); }
finally { rmSync(dir); }
```

### readlink

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.15</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> readlink(path: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span>&gt;;</code></pre>

Read a native symlink's stored target spelling, not a canonical resolved path.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a></code></td><td>Link path or local file URL.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span>&gt;</code> — Strict UTF-8 target text, which may be relative to the link parent.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — Invalid path type.</li><li><code>NotFoundError</code> — VAEL_FS_NOT_FOUND for an absent link/parent.</li><li><code>Error</code> — VAEL_FS_INVALID_ARGUMENT for a non-link; VAEL_FS_INVALID_PATH, VAEL_FS_NOT_A_DIRECTORY, VAEL_FS_INVALID_UTF8, VAEL_FS_PERMISSION_DENIED or VAEL_FS_IO for access; VAEL_FS_UNSUPPORTED on VFS/wasm.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { readlink, symlink, mkdtemp, rm } from "vael:fs";
import { join } from "vael:path";
const dir = await mkdtemp();
try {
  const path = join(dir, "alias");
  await symlink("missing-target", path, { type: "file" });
  const target = await readlink(path);
} catch (error) {
  const code = (error as { code?: string }).code;
  if (code !== "VAEL_FS_UNSUPPORTED" && code !== "VAEL_FS_PERMISSION_DENIED") throw error;
} finally { await rm(dir, { recursive: true }); }
```

### readlinkSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.15</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> readlinkSync(path: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a>): <span class="vael-tok-kw">string</span>;</code></pre>

Synchronously read stored native symlink target text, without canonicalizing it.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a></code></td><td>Link path or local file URL.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Strict UTF-8 stored target, possibly relative to the link parent.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — Invalid path type.</li><li><code>NotFoundError</code> — VAEL_FS_NOT_FOUND for an absent link/parent.</li><li><code>Error</code> — VAEL_FS_INVALID_ARGUMENT for a non-link; VAEL_FS_INVALID_PATH, VAEL_FS_NOT_A_DIRECTORY, VAEL_FS_INVALID_UTF8, VAEL_FS_PERMISSION_DENIED or VAEL_FS_IO for access; VAEL_FS_UNSUPPORTED on VFS/wasm.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { readlinkSync, symlinkSync, mkdtempSync, rmSync } from "vael:fs";
import { join } from "vael:path";
const dir = mkdtempSync();
try {
  const path = join(dir, "alias");
  symlinkSync("missing-target", path, { type: "file" });
  const target = readlinkSync(path);
} catch (error) {
  const code = (error as { code?: string }).code;
  if (code !== "VAEL_FS_UNSUPPORTED" && code !== "VAEL_FS_PERMISSION_DENIED") throw error;
} finally { rmSync(dir, { recursive: true }); }
```

### realpath

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> realpath(path: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span>&gt;;</code></pre>

Resolve an existing path, following links, to a canonical absolute path.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a></code></td><td>Existing path or local file URL.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span>&gt;</code> — Strict UTF-8 canonical path, not a URL.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — Invalid path type.</li><li><code>NotFoundError</code> — VAEL_FS_NOT_FOUND for absent/dangling targets.</li><li><code>Error</code> — VAEL_FS_INVALID_PATH, VAEL_FS_NOT_A_DIRECTORY, VAEL_FS_PERMISSION_DENIED, VAEL_FS_INVALID_UTF8 or VAEL_FS_IO on resolution failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { realpath, mktemp, rm } from "vael:fs";
const path = await mktemp();
try { const canonical = await realpath(path); } finally { await rm(path); }
```

### realpathSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.15</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> realpathSync(path: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a>): <span class="vael-tok-kw">string</span>;</code></pre>

Synchronously resolve links to an existing canonical absolute path.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a></code></td><td>Existing path or local file URL.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Strict UTF-8 canonical path, not a URL.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — Invalid path type.</li><li><code>NotFoundError</code> — VAEL_FS_NOT_FOUND for absent/dangling targets.</li><li><code>Error</code> — VAEL_FS_INVALID_PATH, VAEL_FS_NOT_A_DIRECTORY, VAEL_FS_PERMISSION_DENIED, VAEL_FS_INVALID_UTF8 or VAEL_FS_IO on resolution failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { realpathSync, mktempSync, rmSync } from "vael:fs";
const path = mktempSync();
try { const canonical = realpathSync(path); } finally { rmSync(path); }
```

### rename

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> rename(oldPath: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a>, newPath: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Rename directly using OS replacement rules; use move for default no-overwrite safety.
No cross-device fallback; rename relinks virtual inodes on VFS.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>oldPath</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a></code></td><td>Existing source path or local file URL.</td></tr><tr><td><code>newPath</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a></code></td><td>Destination path or local file URL.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code> — Completion of rename.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — Invalid path types.</li><li><code>NotFoundError</code> — VAEL_FS_NOT_FOUND for missing source/parent.</li><li><code>AlreadyExistsError</code> — VAEL_FS_ALREADY_EXISTS where native replacement is refused.</li><li><code>Error</code> — VAEL_FS_INVALID_PATH, VAEL_FS_INVALID_ARGUMENT, VAEL_FS_IS_A_DIRECTORY, VAEL_FS_NOT_A_DIRECTORY, VAEL_FS_DIRECTORY_NOT_EMPTY, VAEL_FS_PERMISSION_DENIED or VAEL_FS_IO (including cross-device failure); VAEL_FS_TOO_LARGE for backend limits.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { rename, mkdtemp, writeTextFile, rm } from "vael:fs";
import { join } from "vael:path";
const dir = await mkdtemp();
try {
  await writeTextFile(join(dir, "old"), "hello");
  await rename(join(dir, "old"), join(dir, "new"));
} finally { await rm(dir, { recursive: true }); }
```

### renameSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.15</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> renameSync(oldPath: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a>, newPath: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a>): <span class="vael-tok-kw">void</span>;</code></pre>

Synchronously rename under OS replacement rules, with no cross-device fallback.
Use moveSync for default no-overwrite safety; VFS relinks virtual inodes.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>oldPath</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a></code></td><td>Existing source path or local file URL.</td></tr><tr><td><code>newPath</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a></code></td><td>Destination path or local file URL.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code> — Nothing after rename.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — Invalid path types.</li><li><code>NotFoundError</code> — VAEL_FS_NOT_FOUND for missing source/parent.</li><li><code>AlreadyExistsError</code> — VAEL_FS_ALREADY_EXISTS where native replacement is refused.</li><li><code>Error</code> — VAEL_FS_INVALID_PATH, VAEL_FS_INVALID_ARGUMENT, VAEL_FS_IS_A_DIRECTORY, VAEL_FS_NOT_A_DIRECTORY, VAEL_FS_DIRECTORY_NOT_EMPTY, VAEL_FS_PERMISSION_DENIED or VAEL_FS_IO (including cross-device failure); VAEL_FS_TOO_LARGE for backend limits.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { renameSync, mkdtempSync, writeTextFileSync, rmSync } from "vael:fs";
import { join } from "vael:path";
const dir = mkdtempSync();
try {
  writeTextFileSync(join(dir, "old"), "hello");
  renameSync(join(dir, "old"), join(dir, "new"));
} finally { rmSync(dir, { recursive: true }); }
```

### rm

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.15</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> rm(path: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a>, options?: <a class="vael-type-link" href="#rmoptions">RmOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Remove a file, link or directory without following terminal links/reparse entries.
Strip non-root trailing separators; reject trailing "/.". Missing is an error.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a></code></td><td>Entry path or local file URL; ancestor links resolve normally.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#rmoptions">RmOptions</a></code></td><td>Recursive defaults false; empty directories need no recursive flag.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code> — Completion; recursive partial removals are not rolled back.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — Invalid path/options.</li><li><code>NotFoundError</code> — VAEL_FS_NOT_FOUND for a missing entry.</li><li><code>Error</code> — VAEL_FS_DIRECTORY_NOT_EMPTY for populated nonrecursive directories; VAEL_FS_INVALID_PATH, VAEL_FS_NOT_A_DIRECTORY, VAEL_FS_PERMISSION_DENIED or VAEL_FS_IO on removal failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { rm, mktemp } from "vael:fs";
const path = await mktemp();
await rm(path);
```

### rmSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.15</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> rmSync(path: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a>, options?: <a class="vael-type-link" href="#rmoptions">RmOptions</a>): <span class="vael-tok-kw">void</span>;</code></pre>

Synchronously remove an entry, never recursing through terminal links/reparse entries.
Strip non-root trailing separators; reject trailing "/.". Missing is an error.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a></code></td><td>Entry path or local file URL; ancestor links resolve normally.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#rmoptions">RmOptions</a></code></td><td>Recursive defaults false; empty directories can be removed directly.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code> — Nothing after removal; recursive partial deletions are not rolled back.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — Invalid path/options.</li><li><code>NotFoundError</code> — VAEL_FS_NOT_FOUND for a missing entry.</li><li><code>Error</code> — VAEL_FS_DIRECTORY_NOT_EMPTY for populated nonrecursive directories; VAEL_FS_INVALID_PATH, VAEL_FS_NOT_A_DIRECTORY, VAEL_FS_PERMISSION_DENIED or VAEL_FS_IO on removal failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { rmSync, mktempSync } from "vael:fs";
const path = mktempSync();
rmSync(path);
```

### stat

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> stat(path: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#fileinfo">FileInfo</a>&gt;;</code></pre>

Snapshot metadata for a path, following terminal links; use lstat for the link itself.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a></code></td><td>Existing path or local file URL.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#fileinfo">FileInfo</a>&gt;</code> — Frozen FileInfo; dates/platform fields are null where unavailable.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — Invalid path type.</li><li><code>NotFoundError</code> — VAEL_FS_NOT_FOUND for missing/dangling targets.</li><li><code>Error</code> — VAEL_FS_INVALID_PATH, VAEL_FS_NOT_A_DIRECTORY, VAEL_FS_PERMISSION_DENIED, VAEL_FS_TOO_LARGE or VAEL_FS_IO on lookup/metadata failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { stat, mktemp, rm } from "vael:fs";
const path = await mktemp();
try { const info = await stat(path); } finally { await rm(path); }
```

### statSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.15</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> statSync(path: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a>): <a class="vael-type-link" href="#fileinfo">FileInfo</a>;</code></pre>

Synchronously snapshot metadata, following terminal links.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a></code></td><td>Existing path or local file URL.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#fileinfo">FileInfo</a></code> — Frozen FileInfo with null for unavailable dates/platform fields.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — Invalid path type.</li><li><code>NotFoundError</code> — VAEL_FS_NOT_FOUND for missing/dangling targets.</li><li><code>Error</code> — VAEL_FS_INVALID_PATH, VAEL_FS_NOT_A_DIRECTORY, VAEL_FS_PERMISSION_DENIED, VAEL_FS_TOO_LARGE or VAEL_FS_IO on lookup/metadata failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { statSync, mktempSync, rmSync } from "vael:fs";
const path = mktempSync();
try { const info = statSync(path); } finally { rmSync(path); }
```

### symlink

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.15</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> symlink(target: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a>, path: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a>, options?: <a class="vael-type-link" href="#symlinkoptions">SymlinkOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Create a native symlink exclusively, storing string targets verbatim.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>target</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a></code></td><td>Stored target; relative strings resolve from link parent, URLs decode to absolute paths.</td></tr><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a></code></td><td>New link path or local file URL; parent must exist.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#symlinkoptions">SymlinkOptions</a></code></td><td>Windows file/dir hint; omitted type is inferred from a live target. Unix ignores validated hints; junction is unsupported.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code> — Completion of link creation.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — Invalid paths/options.</li><li><code>NotFoundError</code> — VAEL_FS_NOT_FOUND for missing parent or Windows inference target.</li><li><code>AlreadyExistsError</code> — VAEL_FS_ALREADY_EXISTS for an occupied link name.</li><li><code>Error</code> — VAEL_FS_INVALID_PATH, VAEL_FS_NOT_A_DIRECTORY, VAEL_FS_PERMISSION_DENIED (including missing Windows privilege) or VAEL_FS_IO; VAEL_FS_UNSUPPORTED on VFS/wasm or for junctions.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { symlink, mkdtemp, rm } from "vael:fs";
import { join } from "vael:path";
const dir = await mkdtemp();
try { await symlink("future.txt", join(dir, "alias"), { type: "file" }); }
catch (error) {
  const code = (error as { code?: string }).code;
  if (code !== "VAEL_FS_UNSUPPORTED" && code !== "VAEL_FS_PERMISSION_DENIED") throw error;
} finally { await rm(dir, { recursive: true }); }
```

### symlinkSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.15</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> symlinkSync(target: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a>, path: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a>, options?: <a class="vael-type-link" href="#symlinkoptions">SymlinkOptions</a>): <span class="vael-tok-kw">void</span>;</code></pre>

Synchronously create a native symlink exclusively; string targets are stored verbatim.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>target</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a></code></td><td>Stored target; relative strings resolve from link parent, URLs decode to absolute paths.</td></tr><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a></code></td><td>New link path or local file URL; parent must exist.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#symlinkoptions">SymlinkOptions</a></code></td><td>Windows file/dir hint, inferred from live target if omitted. Unix ignores validated hints; junction is unsupported.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code> — Nothing after link creation.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — Invalid paths/options.</li><li><code>NotFoundError</code> — VAEL_FS_NOT_FOUND for missing parent or Windows inference target.</li><li><code>AlreadyExistsError</code> — VAEL_FS_ALREADY_EXISTS for an occupied link name.</li><li><code>Error</code> — VAEL_FS_INVALID_PATH, VAEL_FS_NOT_A_DIRECTORY, VAEL_FS_PERMISSION_DENIED (including missing Windows privilege) or VAEL_FS_IO; VAEL_FS_UNSUPPORTED on VFS/wasm or for junctions.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { symlinkSync, mkdtempSync, rmSync } from "vael:fs";
import { join } from "vael:path";
const dir = mkdtempSync();
try { symlinkSync("future.txt", join(dir, "alias"), { type: "file" }); }
catch (error) {
  const code = (error as { code?: string }).code;
  if (code !== "VAEL_FS_UNSUPPORTED" && code !== "VAEL_FS_PERMISSION_DENIED") throw error;
} finally { rmSync(dir, { recursive: true }); }
```

### truncate

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.15</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> truncate(path: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a>, len?: <span class="vael-tok-kw">number</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Resize an existing writable file, extending with zero bytes when larger.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a></code></td><td>File path or local file URL, following terminal links.</td></tr><tr><td><code>len</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Nonnegative safe-integer byte length; default 0, not negative clamping.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code> — Completion of resize.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — Invalid path/length type.</li><li><code>RangeError</code> — Length is negative, fractional or not safely representable.</li><li><code>NotFoundError</code> — VAEL_FS_NOT_FOUND for an absent file/parent.</li><li><code>Error</code> — VAEL_FS_IS_A_DIRECTORY, VAEL_FS_NOT_A_DIRECTORY, VAEL_FS_INVALID_PATH, VAEL_FS_PERMISSION_DENIED or VAEL_FS_IO on resize failure; VAEL_FS_TOO_LARGE for quotas/resource limits.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { truncate, mktemp, rm } from "vael:fs";
const path = await mktemp();
try { await truncate(path, 128); } finally { await rm(path); }
```

### truncateSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.15</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> truncateSync(path: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a>, len?: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Synchronously resize an existing writable file, zero-filling extension.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a></code></td><td>File path or local file URL, following terminal links.</td></tr><tr><td><code>len</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Nonnegative safe-integer byte length; default 0.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code> — Nothing after resize.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — Invalid path/length type.</li><li><code>RangeError</code> — Length is negative, fractional or not safely representable.</li><li><code>NotFoundError</code> — VAEL_FS_NOT_FOUND for an absent file/parent.</li><li><code>Error</code> — VAEL_FS_IS_A_DIRECTORY, VAEL_FS_NOT_A_DIRECTORY, VAEL_FS_INVALID_PATH, VAEL_FS_PERMISSION_DENIED or VAEL_FS_IO on resize failure; VAEL_FS_TOO_LARGE for quotas/resource limits.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { truncateSync, mktempSync, rmSync } from "vael:fs";
const path = mktempSync();
try { truncateSync(path, 128); } finally { rmSync(path); }
```

### uid

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.15</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> uid(): <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span>;</code></pre>

Read the real Unix user ID without changing the running program's identity.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span></code> — Real user ID, or null on Windows/VFS/wasm.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { uid } from "vael:fs";
const owner = uid();
```

### umask

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.15</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> umask(mask?: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">number</span>;</code></pre>

Query or change the Unix creation mask shared by all threads/runtimes in this program.
Worker mutation is refused;
read-only queries are allowed. Vael creation is synchronized, but foreign native
mask changes are not: embedders must synchronize them separately.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>mask</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Integer 0..0o777; omit to query without a lasting mutation.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code> — Current mask for queries, previous mask for mutations.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — Mask is not a number.</li><li><code>RangeError</code> — Mask is not an integer in 0..0o777.</li><li><code>Error</code> — VAEL_FS_INVALID_ARGUMENT for worker mutation; VAEL_FS_UNSUPPORTED on Windows/VFS/wasm; VAEL_FS_IO on native query/update failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { umask } from "vael:fs";
try { const currentMask = umask(); } catch (error) {
  if ((error as { code?: string }).code !== "VAEL_FS_UNSUPPORTED") throw error;
}
```

### utimes

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.15</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> utimes(path: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a>, atime: <span class="vael-tok-kw">number</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date" target="_blank" rel="noopener">Date</a>, mtime: <span class="vael-tok-kw">number</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date" target="_blank" rel="noopener">Date</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Set file/directory access and modification instants, following terminal links.
VFS updates virtual timestamps; numbers are epoch seconds, not milliseconds.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a></code></td><td>Existing path or local file URL.</td></tr><tr><td><code>atime</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date" target="_blank" rel="noopener">Date</a></code></td><td>Access instant as epoch seconds or a valid Date.</td></tr><tr><td><code>mtime</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date" target="_blank" rel="noopener">Date</a></code></td><td>Modification instant as epoch seconds or a valid Date.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code> — Completion of the timestamp update.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — Invalid path or non-number/non-Date timestamps.</li><li><code>RangeError</code> — Invalid Date, nonfinite value or absolute epoch seconds over 1e11.</li><li><code>NotFoundError</code> — VAEL_FS_NOT_FOUND for absent/dangling targets.</li><li><code>Error</code> — VAEL_FS_INVALID_PATH, VAEL_FS_NOT_A_DIRECTORY, VAEL_FS_PERMISSION_DENIED, VAEL_FS_UNSUPPORTED or VAEL_FS_IO if timestamps cannot be set.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { utimes, mktemp, rm } from "vael:fs";
const path = await mktemp();
try { await utimes(path, 0, 0); } finally { await rm(path); }
```

### utimesSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.15</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> utimesSync(path: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a>, atime: <span class="vael-tok-kw">number</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date" target="_blank" rel="noopener">Date</a>, mtime: <span class="vael-tok-kw">number</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date" target="_blank" rel="noopener">Date</a>): <span class="vael-tok-kw">void</span>;</code></pre>

Synchronously set access/modification instants, following terminal links.
VFS updates virtual timestamps; numeric units are epoch seconds.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a></code></td><td>Existing path or local file URL.</td></tr><tr><td><code>atime</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date" target="_blank" rel="noopener">Date</a></code></td><td>Access instant as epoch seconds or a valid Date.</td></tr><tr><td><code>mtime</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date" target="_blank" rel="noopener">Date</a></code></td><td>Modification instant as epoch seconds or a valid Date.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code> — Nothing after the timestamp update.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — Invalid path or non-number/non-Date timestamps.</li><li><code>RangeError</code> — Invalid Date, nonfinite value or absolute epoch seconds over 1e11.</li><li><code>NotFoundError</code> — VAEL_FS_NOT_FOUND for absent/dangling targets.</li><li><code>Error</code> — VAEL_FS_INVALID_PATH, VAEL_FS_NOT_A_DIRECTORY, VAEL_FS_PERMISSION_DENIED, VAEL_FS_UNSUPPORTED or VAEL_FS_IO if timestamps cannot be set.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { utimesSync, mktempSync, rmSync } from "vael:fs";
const path = mktempSync();
try { utimesSync(path, 0, 0); } finally { rmSync(path); }
```

### walk

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.15</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> walk(root: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a>, options?: <a class="vael-type-link" href="#walkoptions">WalkOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/AsyncIterator" target="_blank" rel="noopener">AsyncIterableIterator</a>&lt;<a class="vael-type-link" href="#walkentry">WalkEntry</a>&gt;;</code></pre>

Traverse preorder depth-first with sorted siblings, root depth 0 eligible for emission.
Cycle-safe and bounded to depth 64/65,536 inspected entries, including filtered ones.
Default no-follow; include flags true, canonicalize true. Skip prunes descent;
exts/match filter emission only. Relative roots retain relative emitted paths.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>root</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a></code></td><td>Traversal root path or local file URL.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#walkoptions">WalkOptions</a></code></td><td>Filters and maxDepth; omitted depth is 64, larger/Infinity cannot bypass it.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/AsyncIterator" target="_blank" rel="noopener">AsyncIterableIterator</a>&lt;<a class="vael-type-link" href="#walkentry">WalkEntry</a>&gt;</code> — Single-pass async iterator, initialized/snapshotted on first next(); concurrent next calls serialize, return() releases traversal state.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — Invalid root/options/regexes.</li><li><code>RangeError</code> — maxDepth is negative, fractional or otherwise invalid.</li><li><code>Error</code> — VAEL_FS_INVALID_PATH for invalid root syntax before traversal.</li><li><code>WalkError</code> — Traversal failures wrapped once: VAEL_FS_NOT_FOUND, VAEL_FS_NOT_A_DIRECTORY, VAEL_FS_PERMISSION_DENIED, VAEL_FS_INVALID_UTF8, VAEL_FS_TOO_LARGE, VAEL_FS_UNSUPPORTED or VAEL_FS_IO.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { walk, mkdtemp, rm, WalkError } from "vael:fs";
const dir = await mkdtemp();
try {
  const paths: string[] = [];
  for await (const entry of walk(dir, { maxDepth: 2 })) paths.push(entry.path);
} catch (error) {
  if (error instanceof WalkError) throw error.cause;
  throw error;
} finally { await rm(dir, { recursive: true }); }
```

### walkSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.15</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> walkSync(root: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a>, options?: <a class="vael-type-link" href="#walkoptions">WalkOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator" target="_blank" rel="noopener">IterableIterator</a>&lt;<a class="vael-type-link" href="#walkentry">WalkEntry</a>&gt;;</code></pre>

Synchronously traverse preorder with UTF-8-byte-sorted siblings and eligible root depth 0.
Cycle-safe, depth-capped at 64 and bounded to 65,536 inspections, including filtered entries.
Default no-follow, include flags true, canonicalize true; skip prunes, exts/match
only filter emission. Relative roots retain relative emitted paths.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>root</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a></code></td><td>Traversal root path or local file URL.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#walkoptions">WalkOptions</a></code></td><td>Filters and maxDepth; omitted 64, larger/Infinity cannot bypass hard cap.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator" target="_blank" rel="noopener">IterableIterator</a>&lt;<a class="vael-type-link" href="#walkentry">WalkEntry</a>&gt;</code> — Single-pass, non-reentrant iterator initialized/snapshotted at first next(); return() releases traversal state.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — Invalid root/options/regexes.</li><li><code>RangeError</code> — maxDepth is negative, fractional or otherwise invalid.</li><li><code>Error</code> — VAEL_FS_INVALID_PATH for invalid root syntax before traversal.</li><li><code>WalkError</code> — Traversal failures wrapped once: VAEL_FS_NOT_FOUND, VAEL_FS_NOT_A_DIRECTORY, VAEL_FS_PERMISSION_DENIED, VAEL_FS_INVALID_UTF8, VAEL_FS_TOO_LARGE, VAEL_FS_UNSUPPORTED or VAEL_FS_IO.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { walkSync, mkdtempSync, rmSync } from "vael:fs";
const dir = mkdtempSync();
try { const paths = [...walkSync(dir, { maxDepth: 2 })].map(entry => entry.path); }
finally { rmSync(dir, { recursive: true }); }
```

### writeFile

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> writeFile(path: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a>, data: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | ReadableStream&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;, options?: <a class="vael-type-link" href="#writefileoptions">WriteFileOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Write bytes, creating/truncating by default; append/createNew are opt-in.
Stream input is pulled with backpressure, one chunk at a time (1 MiB/chunk max).
Failures/abort can leave created, truncated or partially written output.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a></code></td><td>File path or local file URL, following terminal links.</td></tr><tr><td><code>data</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | ReadableStream&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;</code></td><td>Snapshotted bytes or an unlocked byte stream; owned reader is released on completion.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#writefileoptions">WriteFileOptions</a></code></td><td>Write flags, optional mode, cumulative maxBytes and async cancellation.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code> — Completion after closing the internal handle; no byte count.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — Invalid paths/options/bytes/stream or wrong chunk type.</li><li><code>RangeError</code> — Invalid mode or nonnegative-safe-integer maxBytes.</li><li><code>NotFoundError</code> — VAEL_FS_NOT_FOUND for missing parent or create:false target.</li><li><code>AlreadyExistsError</code> — VAEL_FS_ALREADY_EXISTS for createNew collision.</li><li><code>Error</code> — VAEL_FS_INVALID_ARGUMENT for append+createNew; VAEL_FS_TOO_LARGE for chunk/cumulative/staging/backend limits; VAEL_FS_ABORTED (AbortError) on cancellation; VAEL_FS_IS_A_DIRECTORY, VAEL_FS_NOT_A_DIRECTORY, VAEL_FS_INVALID_PATH, VAEL_FS_PERMISSION_DENIED or VAEL_FS_IO for write failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { writeFile, mktemp, rm } from "vael:fs";
const path = await mktemp();
try {
  await writeFile(path, new Uint8Array([1, 2, 3]), { maxBytes: 1024 });
} finally { await rm(path); }
```

### writeFileAtomic

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> writeFileAtomic(path: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a>, data: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#atomicwriteoptions">AtomicWriteOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Publish a fully written sibling temp, replacing the terminal entry, not its link target.
Defaults sync:true, overwrite:true, new Unix mode 0o600 before umask; old permissions
are not preserved. Temp cleanup cannot mask the original error. Abort after commit
may reject despite publication; sync is not a portable power-loss guarantee.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a></code></td><td>Destination file path or local file URL; parent must exist.</td></tr><tr><td><code>data</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">string</span></code></td><td>Bytes or strictly encoded UTF-8 text, not a stream.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#atomicwriteoptions">AtomicWriteOptions</a></code></td><td>Flush/publication/mode policy and optional async cancellation.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code> — Completion of publication and owned-temp cleanup.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — Invalid paths/options/data/signal.</li><li><code>RangeError</code> — Mode is not an integer in 0..0o7777.</li><li><code>NotFoundError</code> — VAEL_FS_NOT_FOUND for missing parent.</li><li><code>AlreadyExistsError</code> — VAEL_FS_ALREADY_EXISTS for occupied overwrite:false destination.</li><li><code>Error</code> — VAEL_FS_INVALID_UTF8 for unpaired text surrogates; VAEL_FS_ABORTED (AbortError) on cancellation; VAEL_FS_UNSUPPORTED when exclusive publication is unavailable; VAEL_FS_TOO_LARGE for staging/quotas; VAEL_FS_IS_A_DIRECTORY, VAEL_FS_NOT_A_DIRECTORY, VAEL_FS_INVALID_PATH, VAEL_FS_PERMISSION_DENIED or VAEL_FS_IO for staging/commit failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { writeFileAtomic, mkdtemp, rm } from "vael:fs";
import { join } from "vael:path";
const dir = await mkdtemp();
try { await writeFileAtomic(join(dir, "state.json"), '{"ready":true}'); }
finally { await rm(dir, { recursive: true }); }
```

### writeFileAtomicSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.15</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> writeFileAtomicSync(path: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a>, data: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#atomicwriteoptions">AtomicWriteOptions</a>): <span class="vael-tok-kw">void</span>;</code></pre>

Synchronously publish a fully written sibling temp, replacing the entry rather than
following its terminal link. Defaults sync/overwrite true, new Unix mode 0o600
before umask; old permissions are not preserved. Cleanup preserves the original
error; sync does not guarantee portable power-loss durability.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a></code></td><td>Destination file path or local file URL; parent must exist.</td></tr><tr><td><code>data</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">string</span></code></td><td>Bytes or strictly encoded UTF-8 text; streams are not accepted.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#atomicwriteoptions">AtomicWriteOptions</a></code></td><td>Flush/publication/mode policy; any defined signal is refused before I/O.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code> — Nothing after publication and owned-temp cleanup.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — Invalid paths/options/data.</li><li><code>RangeError</code> — Mode is not an integer in 0..0o7777.</li><li><code>NotFoundError</code> — VAEL_FS_NOT_FOUND for missing parent.</li><li><code>AlreadyExistsError</code> — VAEL_FS_ALREADY_EXISTS for occupied overwrite:false destination.</li><li><code>Error</code> — VAEL_FS_INVALID_ARGUMENT for a defined signal; VAEL_FS_INVALID_UTF8 for unpaired text surrogates; VAEL_FS_UNSUPPORTED when exclusive publication is unavailable; VAEL_FS_TOO_LARGE for quotas/staging; VAEL_FS_IS_A_DIRECTORY, VAEL_FS_NOT_A_DIRECTORY, VAEL_FS_INVALID_PATH, VAEL_FS_PERMISSION_DENIED or VAEL_FS_IO for staging/commit failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { writeFileAtomicSync, mkdtempSync, rmSync } from "vael:fs";
import { join } from "vael:path";
const dir = mkdtempSync();
try { writeFileAtomicSync(join(dir, "state.json"), '{"ready":true}'); }
finally { rmSync(dir, { recursive: true }); }
```

### writeFileSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.15</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> writeFileSync(path: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a>, data: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>, options?: <a class="vael-type-link" href="#writefileoptions">WriteFileOptions</a>): <span class="vael-tok-kw">void</span>;</code></pre>

Synchronously write bytes, creating/truncating by default; failures can leave partial output.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a></code></td><td>File path or local file URL, following terminal links.</td></tr><tr><td><code>data</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></td><td>Fixed, non-shared byte array; streams are not accepted.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#writefileoptions">WriteFileOptions</a></code></td><td>Append/createNew opt-in, create defaults true; optional mode/maxBytes, with any defined signal refused before I/O.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code> — Nothing after closing the internal handle.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — Invalid paths/options/byte array.</li><li><code>RangeError</code> — Invalid mode or nonnegative-safe-integer maxBytes.</li><li><code>NotFoundError</code> — VAEL_FS_NOT_FOUND for missing parent or create:false target.</li><li><code>AlreadyExistsError</code> — VAEL_FS_ALREADY_EXISTS for createNew collision.</li><li><code>Error</code> — VAEL_FS_INVALID_ARGUMENT for append+createNew or defined signal; VAEL_FS_TOO_LARGE for byte/backend limits; VAEL_FS_IS_A_DIRECTORY, VAEL_FS_NOT_A_DIRECTORY, VAEL_FS_INVALID_PATH, VAEL_FS_PERMISSION_DENIED or VAEL_FS_IO for write failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { writeFileSync, mktempSync, rmSync } from "vael:fs";
const path = mktempSync();
try { writeFileSync(path, new Uint8Array([1, 2, 3]), { maxBytes: 1024 }); }
finally { rmSync(path); }
```

### writeTextFile

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> writeTextFile(path: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a>, data: <span class="vael-tok-kw">string</span> | ReadableStream&lt;<span class="vael-tok-kw">string</span>&gt;, options?: <a class="vael-type-link" href="#writefileoptions">WriteFileOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Write strict UTF-8, creating/truncating by default; reject scalar unpaired surrogates
before I/O. Text streams carry split surrogate pairs between chunks, with backpressure
and a 1 MiB encoded chunk limit. Failures/abort may leave partial output.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a></code></td><td>File path or local file URL, following terminal links.</td></tr><tr><td><code>data</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | ReadableStream&lt;<span class="vael-tok-kw">string</span>&gt;</code></td><td>Text or unlocked text stream; owned reader is released on completion.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#writefileoptions">WriteFileOptions</a></code></td><td>Write flags/mode, cumulative encoded maxBytes and async cancellation.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code> — Completion after closing the internal handle.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — Invalid paths/options/text/stream or wrong chunk types.</li><li><code>RangeError</code> — Invalid mode or nonnegative-safe-integer maxBytes.</li><li><code>NotFoundError</code> — VAEL_FS_NOT_FOUND for missing parent or create:false target.</li><li><code>AlreadyExistsError</code> — VAEL_FS_ALREADY_EXISTS for createNew collision.</li><li><code>Error</code> — VAEL_FS_INVALID_UTF8 for malformed text; VAEL_FS_INVALID_ARGUMENT for append+createNew; VAEL_FS_TOO_LARGE for encoded chunk/cumulative/staging/backend limits; VAEL_FS_ABORTED (AbortError) on cancellation; VAEL_FS_IS_A_DIRECTORY, VAEL_FS_NOT_A_DIRECTORY, VAEL_FS_INVALID_PATH, VAEL_FS_PERMISSION_DENIED or VAEL_FS_IO for write failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { writeTextFile, mktemp, rm } from "vael:fs";
const path = await mktemp();
try { await writeTextFile(path, "hello\n", { maxBytes: 1024 }); }
finally { await rm(path); }
```

### writeJson

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.20</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> writeJson(path: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a>, value: <span class="vael-tok-kw">unknown</span>, options?: <a class="vael-type-link" href="#atomicwriteoptions">AtomicWriteOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Atomically write `value` as JSON text.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a></code></td><td>Destination path or local file URL.</td></tr><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td>JSON-serializable value.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#atomicwriteoptions">AtomicWriteOptions</a></code></td><td>Atomic write options.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code> — Resolves when the name is published.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { writeJson, mktemp, rm } from "vael:fs";
const path = await mktemp();
try { await writeJson(path, { ok: true }); }
finally { await rm(path); }
```

### writeJsonSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.20</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> writeJsonSync(path: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a>, value: <span class="vael-tok-kw">unknown</span>, options?: <a class="vael-type-link" href="#atomicwriteoptions">AtomicWriteOptions</a>): <span class="vael-tok-kw">void</span>;</code></pre>

Synchronously and atomically write `value` as JSON text.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a></code></td><td>Destination path or local file URL.</td></tr><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td>JSON-serializable value.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#atomicwriteoptions">AtomicWriteOptions</a></code></td><td>Atomic write options.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code> — Nothing after the name is published.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { writeJsonSync, mktempSync, rmSync } from "vael:fs";
const path = mktempSync();
try { writeJsonSync(path, { ok: true }); }
finally { rmSync(path); }
```

### writeTextFileSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.15</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> writeTextFileSync(path: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a>, data: <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#writefileoptions">WriteFileOptions</a>): <span class="vael-tok-kw">void</span>;</code></pre>

Synchronously write strict UTF-8, rejecting unpaired surrogates before file creation/truncation.
Create/truncate by default; operational failure can leave partial output.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a></code></td><td>File path or local file URL, following terminal links.</td></tr><tr><td><code>data</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Text, not a stream.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#writefileoptions">WriteFileOptions</a></code></td><td>Append/createNew opt-in, create defaults true; mode/encoded maxBytes optional. Any defined signal is refused before I/O.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code> — Nothing after closing the internal handle.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — Invalid paths/options/text.</li><li><code>RangeError</code> — Invalid mode or nonnegative-safe-integer maxBytes.</li><li><code>NotFoundError</code> — VAEL_FS_NOT_FOUND for missing parent or create:false target.</li><li><code>AlreadyExistsError</code> — VAEL_FS_ALREADY_EXISTS for createNew collision.</li><li><code>Error</code> — VAEL_FS_INVALID_UTF8 for malformed text; VAEL_FS_INVALID_ARGUMENT for append+createNew or defined signal; VAEL_FS_TOO_LARGE for encoded-byte/backend limits; VAEL_FS_IS_A_DIRECTORY, VAEL_FS_NOT_A_DIRECTORY, VAEL_FS_INVALID_PATH, VAEL_FS_PERMISSION_DENIED or VAEL_FS_IO for write failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { writeTextFileSync, mktempSync, rmSync } from "vael:fs";
const path = mktempSync();
try { writeTextFileSync(path, "hello\n", { maxBytes: 1024 }); }
finally { rmSync(path); }
```

## Classes

### NotFoundError

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.15</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> NotFoundError <span class="vael-tok-kw">extends</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> {
  <span class="vael-tok-kw">readonly</span> code: <span class="vael-tok-str">&quot;VAEL_FS_NOT_FOUND&quot;</span>;
  <span class="vael-tok-kw">constructor</span>(message: <span class="vael-tok-kw">string</span>, innerError?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a>);
}</code></pre>

Missing-path error with fixed VAEL_FS_NOT_FOUND code; directly extends Error.

<div class="vael-api-sublabel">Example</div>

```ts
import { NotFoundError } from "vael:fs"; new NotFoundError("missing");
```

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code><span class="vael-tok-kw">constructor</span>(message: <span class="vael-tok-kw">string</span>, innerError?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a>);</code></pre>

Create a missing-path error without performing filesystem I/O.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>message</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Caller-supplied diagnostic; omit sensitive path text.</td></tr><tr><td><code>innerError</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a></code></td><td>Optional underlying error, retained as cause.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — Invalid constructor argument types or arity.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { NotFoundError } from "vael:fs"; new NotFoundError("missing");
```

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>code</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;VAEL_FS_NOT_FOUND&quot;</span></code></td><td>Stable missing-path code, also recognized by isNotFoundError.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></td></tr></tbody></table></div>

### AlreadyExistsError

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.15</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> AlreadyExistsError <span class="vael-tok-kw">extends</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> {
  <span class="vael-tok-kw">readonly</span> code: <span class="vael-tok-str">&quot;VAEL_FS_ALREADY_EXISTS&quot;</span>;
  <span class="vael-tok-kw">constructor</span>(message: <span class="vael-tok-kw">string</span>, innerError?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a>);
}</code></pre>

Exclusive-target collision with fixed VAEL_FS_ALREADY_EXISTS code.

<div class="vael-api-sublabel">Example</div>

```ts
import { AlreadyExistsError } from "vael:fs"; new AlreadyExistsError("exists");
```

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code><span class="vael-tok-kw">constructor</span>(message: <span class="vael-tok-kw">string</span>, innerError?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a>);</code></pre>

Create a target-collision error without performing filesystem I/O.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>message</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Caller-supplied diagnostic; omit sensitive path text.</td></tr><tr><td><code>innerError</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a></code></td><td>Optional underlying error, retained as cause.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — Invalid constructor argument types or arity.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { AlreadyExistsError } from "vael:fs"; new AlreadyExistsError("exists");
```

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>code</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;VAEL_FS_ALREADY_EXISTS&quot;</span></code></td><td>Stable exclusive-collision code.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></td></tr></tbody></table></div>

### SubdirectoryMoveError

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.15</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> SubdirectoryMoveError <span class="vael-tok-kw">extends</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> {
  <span class="vael-tok-kw">readonly</span> code: <span class="vael-tok-str">&quot;VAEL_FS_INVALID_ARGUMENT&quot;</span>;
  <span class="vael-tok-kw">constructor</span>(src: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a>, dest: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a>);
}</code></pre>

Refused directory self/descendant move; code is VAEL_FS_INVALID_ARGUMENT.

<div class="vael-api-sublabel">Example</div>

```ts
import { SubdirectoryMoveError } from "vael:fs"; new SubdirectoryMoveError("src", "dest");
```

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code><span class="vael-tok-kw">constructor</span>(src: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a>, dest: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a>);</code></pre>

Describe a refused directory self/descendant move using a path-redacted message.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>src</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a></code></td><td>Source directory path or local file URL.</td></tr><tr><td><code>dest</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/URL" target="_blank" rel="noopener">URL</a></code></td><td>Refused destination path or local file URL.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — Invalid constructor argument types or arity.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { SubdirectoryMoveError } from "vael:fs"; new SubdirectoryMoveError("src", "dest");
```

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>code</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;VAEL_FS_INVALID_ARGUMENT&quot;</span></code></td><td>Semantic refusal, not a generic native I/O failure.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></td></tr></tbody></table></div>

### WalkError

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.15</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> WalkError <span class="vael-tok-kw">extends</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> {
  <span class="vael-tok-kw">readonly</span> code: <a class="vael-type-link" href="#fserrorcode">FsErrorCode</a>;
  <span class="vael-tok-kw">readonly</span> root: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">constructor</span>(cause: <span class="vael-tok-kw">unknown</span>, root: <span class="vael-tok-kw">string</span>);
}</code></pre>

Traversal failure wrapper; preserves cause and normalized traversal root.
The cause's fs code is retained, or VAEL_FS_IO for a foreign/uncoded cause.

<div class="vael-api-sublabel">Example</div>

```ts
import { WalkError } from "vael:fs"; new WalkError(new Error(), ".");
```

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code><span class="vael-tok-kw">constructor</span>(cause: <span class="vael-tok-kw">unknown</span>, root: <span class="vael-tok-kw">string</span>);</code></pre>

Wrap a traversal failure without coercing the cause or embedding it in the message.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>cause</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td>Underlying failure, retained unmodified.</td></tr><tr><td><code>root</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Normalized input root, deliberately exposed as the root property.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — Root is not a string, or constructor arity is invalid.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { WalkError } from "vael:fs"; new WalkError(new Error(), ".");
```

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>code</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#fserrorcode">FsErrorCode</a></code></td><td>Safely obtained cause code, defaulting to VAEL_FS_IO.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></td></tr><tr><td><code>root</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Normalized traversal input root, not the failed child's path.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></td></tr></tbody></table></div>

## Interfaces

### ReadFileOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.15</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> ReadFileOptions {
  maxBytes?: <span class="vael-tok-kw">number</span>;
  signal?: AbortSignal;
}</code></pre>

Whole-file read limits; omitted maxBytes means unlimited, subject to backend quotas.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>maxBytes</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Nonnegative safe-integer byte ceiling; exceeding it fails VAEL_FS_TOO_LARGE.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>signal</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">AbortSignal</code></td><td>Caller-owned cancellation signal; defined signals are rejected by Sync calls.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></td></tr></tbody></table></div>

### WriteFileOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.15</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> WriteFileOptions {
  append?: <span class="vael-tok-kw">boolean</span>;
  create?: <span class="vael-tok-kw">boolean</span>;
  createNew?: <span class="vael-tok-kw">boolean</span>;
  mode?: <span class="vael-tok-kw">number</span>;
  signal?: AbortSignal;
  maxBytes?: <span class="vael-tok-kw">number</span>;
}</code></pre>

Scalar/stream write policy; failures can leave partial output.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>append</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Append rather than truncate; default false.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>create</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Create missing files; default true.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>createNew</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Exclusive creation, even with create false; incompatible with append.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>mode</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Integer 0..0o7777; when supplied, also applies to existing destinations.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></td></tr><tr><td><code>signal</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">AbortSignal</code></td><td>Async cancellation; Sync calls reject any defined signal.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></td></tr><tr><td><code>maxBytes</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Nonnegative safe-integer encoded-byte ceiling; default unlimited within backend quotas.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></td></tr></tbody></table></div>

### AtomicWriteOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> AtomicWriteOptions {
  sync?: <span class="vael-tok-kw">boolean</span>;
  overwrite?: <span class="vael-tok-kw">boolean</span>;
  mode?: <span class="vael-tok-kw">number</span>;
  signal?: AbortSignal;
}</code></pre>

Sibling-temp publication policy; does not preserve old destination permissions.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>sync</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Flush new file before publication; default true, not a portable power-loss guarantee.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>overwrite</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Replace the destination entry; default true. False requires exclusive publication support.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>mode</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>New inode mode, integer 0..0o7777; default 0o600 on Unix, subject to umask.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></td></tr><tr><td><code>signal</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">AbortSignal</code></td><td>Async cancellation; cancellation after publication does not roll it back.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></td></tr></tbody></table></div>

### CopyFileOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.15</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> CopyFileOptions {
  overwrite?: <span class="vael-tok-kw">boolean</span>;
}</code></pre>

Single-file copy policy; overwrite defaults to false, unlike upstream.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>overwrite</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></td></tr></tbody></table></div>

### CpOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> CpOptions {
  overwrite?: <span class="vael-tok-kw">boolean</span>;
  preserveTimestamps?: <span class="vael-tok-kw">boolean</span>;
}</code></pre>

Recursive copy policy; overwrite and preserveTimestamps both default to false.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>overwrite</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Replace conflicts/merge directories without traversing destination links; default false.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>preserveTimestamps</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Preserve access/modification instants; default false, unsupported preservation fails.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></td></tr></tbody></table></div>

### MoveOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.15</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> MoveOptions {
  overwrite?: <span class="vael-tok-kw">boolean</span>;
}</code></pre>

Move policy; overwrite defaults to false.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>overwrite</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></td></tr></tbody></table></div>

### MkdirOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> MkdirOptions {
  recursive?: <span class="vael-tok-kw">boolean</span>;
  mode?: <span class="vael-tok-kw">number</span>;
}</code></pre>

Creation-only mode (default 0o777 on Unix before umask); recursive defaults false.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>recursive</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Create parents and accept existing directories; default false.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>mode</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Creation-only integer 0..0o7777; Windows/VFS do not enforce Unix permissions.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></td></tr></tbody></table></div>

### RmOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> RmOptions {
  recursive?: <span class="vael-tok-kw">boolean</span>;
}</code></pre>

Recursive defaults false; terminal links are never traversed.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>recursive</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr></tbody></table></div>

### MakeTempOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.15</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> MakeTempOptions {
  dir?: <span class="vael-tok-kw">string</span>;
  prefix?: <span class="vael-tok-kw">string</span>;
  suffix?: <span class="vael-tok-kw">string</span>;
}</code></pre>

Persistent temporary path creation. Dir defaults to the OS temp directory
(virtual /tmp on VFS); explicit dir must exist. Prefix/suffix default empty
and must contain no separators, NUL, or unpaired surrogates.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>dir</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></td></tr><tr><td><code>prefix</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></td></tr><tr><td><code>suffix</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></td></tr></tbody></table></div>

### SymlinkOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.15</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> SymlinkOptions {
  <span class="vael-tok-kw">type</span>: <span class="vael-tok-str">&quot;file&quot;</span> | <span class="vael-tok-str">&quot;dir&quot;</span> | <span class="vael-tok-str">&quot;junction&quot;</span>;
}</code></pre>

Native link type hint; Unix ignores it after validation, junction is unsupported.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>type</code> </td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;file&quot;</span> | <span class="vael-tok-str">&quot;dir&quot;</span> | <span class="vael-tok-str">&quot;junction&quot;</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></td></tr></tbody></table></div>

### OpenOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.15</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> OpenOptions {
  read?: <span class="vael-tok-kw">boolean</span>;
  write?: <span class="vael-tok-kw">boolean</span>;
  append?: <span class="vael-tok-kw">boolean</span>;
  truncate?: <span class="vael-tok-kw">boolean</span>;
  create?: <span class="vael-tok-kw">boolean</span>;
  createNew?: <span class="vael-tok-kw">boolean</span>;
  mode?: <span class="vael-tok-kw">number</span>;
}</code></pre>

Read defaults true; other flags default false, mode defaults 0o666 before umask.
Append grants write access. Truncate requires write; create/createNew requires
write or append. Append+createNew and write+append+truncate are invalid.
Mode affects new files only; Windows modes are not ACL guarantees.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>read</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></td></tr><tr><td><code>write</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></td></tr><tr><td><code>append</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></td></tr><tr><td><code>truncate</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></td></tr><tr><td><code>create</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></td></tr><tr><td><code>createNew</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></td></tr><tr><td><code>mode</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></td></tr></tbody></table></div>

### SetRawOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.15</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> SetRawOptions {
  cbreak: <span class="vael-tok-kw">boolean</span>;
}</code></pre>

Reserved raw-mode option; setRaw remains unsupported.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>cbreak</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></td></tr></tbody></table></div>

### GlobOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.15</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> GlobOptions {
  extended?: <span class="vael-tok-kw">boolean</span>;
  globstar?: <span class="vael-tok-kw">boolean</span>;
  caseInsensitive?: <span class="vael-tok-kw">boolean</span>;
}</code></pre>

Extended/globstar default true; caseInsensitive defaults false.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>extended</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></td></tr><tr><td><code>globstar</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></td></tr><tr><td><code>caseInsensitive</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></td></tr></tbody></table></div>

### WalkOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.15</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> WalkOptions {
  maxDepth?: <span class="vael-tok-kw">number</span>;
  includeFiles?: <span class="vael-tok-kw">boolean</span>;
  includeDirs?: <span class="vael-tok-kw">boolean</span>;
  includeSymlinks?: <span class="vael-tok-kw">boolean</span>;
  followSymlinks?: <span class="vael-tok-kw">boolean</span>;
  canonicalize?: <span class="vael-tok-kw">boolean</span>;
  exts?: <span class="vael-tok-kw">string</span>[];
  match?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp" target="_blank" rel="noopener">RegExp</a>[];
  skip?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp" target="_blank" rel="noopener">RegExp</a>[];
}</code></pre>

Preorder traversal filters. All include flags default true, followSymlinks
false, canonicalize true. Max depth defaults to 64; larger values/Infinity
cannot bypass that hard cap. Skip prunes; exts/match filter emission only.
Arrays OR internally; exts and match combine with AND. Empty exts/match
emits nothing. Regexes are privately copied; caller lastIndex is unchanged.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>maxDepth</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></td></tr><tr><td><code>includeFiles</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></td></tr><tr><td><code>includeDirs</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></td></tr><tr><td><code>includeSymlinks</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></td></tr><tr><td><code>followSymlinks</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></td></tr><tr><td><code>canonicalize</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></td></tr><tr><td><code>exts</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span>[]</code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></td></tr><tr><td><code>match</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp" target="_blank" rel="noopener">RegExp</a>[]</code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></td></tr><tr><td><code>skip</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp" target="_blank" rel="noopener">RegExp</a>[]</code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></td></tr></tbody></table></div>

### ExpandGlobOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.15</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> ExpandGlobOptions <span class="vael-tok-kw">extends</span> <a class="vael-type-link" href="#globoptions">GlobOptions</a> {
  root?: <span class="vael-tok-kw">string</span>;
  exclude?: <span class="vael-tok-kw">string</span>[];
  includeDirs?: <span class="vael-tok-kw">boolean</span>;
  followSymlinks?: <span class="vael-tok-kw">boolean</span>;
  canonicalize?: <span class="vael-tok-kw">boolean</span>;
}</code></pre>

Glob search policy: root defaults to captured cwd, exclude to [], includeDirs
and canonicalize to true, followSymlinks to false. Absolute patterns are not
rebased by root; relative excludes resolve against root and prune directories.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>root</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></td></tr><tr><td><code>exclude</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span>[]</code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></td></tr><tr><td><code>includeDirs</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></td></tr><tr><td><code>followSymlinks</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></td></tr><tr><td><code>canonicalize</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></td></tr></tbody></table></div>

### DirEntry

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> DirEntry {
  name: <span class="vael-tok-kw">string</span>;
  isFile: <span class="vael-tok-kw">boolean</span>;
  isDirectory: <span class="vael-tok-kw">boolean</span>;
  isSymlink: <span class="vael-tok-kw">boolean</span>;
}</code></pre>

Frozen directory-entry snapshot; name is a basename, never "." or "..".

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>name</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Original entry fields, reporting the entry itself rather than following links.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>isFile</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>isDirectory</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>isSymlink</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr></tbody></table></div>

### WalkEntry

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.15</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> WalkEntry <span class="vael-tok-kw">extends</span> <a class="vael-type-link" href="#direntry">DirEntry</a> {
  path: <span class="vael-tok-kw">string</span>;
}</code></pre>

Frozen traversal entry; walk preserves relative roots, glob returns absolute paths.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>path</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></td></tr></tbody></table></div>

### FileInfo

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> FileInfo {
  isFile: <span class="vael-tok-kw">boolean</span>;
  isDirectory: <span class="vael-tok-kw">boolean</span>;
  isSymlink: <span class="vael-tok-kw">boolean</span>;
  size: <span class="vael-tok-kw">number</span>;
  mtime: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date" target="_blank" rel="noopener">Date</a> | <span class="vael-tok-kw">null</span>;
  atime: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date" target="_blank" rel="noopener">Date</a> | <span class="vael-tok-kw">null</span>;
  birthtime: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date" target="_blank" rel="noopener">Date</a> | <span class="vael-tok-kw">null</span>;
  dev: <span class="vael-tok-kw">number</span>;
  ino: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span>;
  mode: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span>;
  nlink: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span>;
  uid: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span>;
  gid: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span>;
  rdev: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span>;
  blksize: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span>;
  blocks: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span>;
  isBlockDevice: <span class="vael-tok-kw">boolean</span> | <span class="vael-tok-kw">null</span>;
  isCharDevice: <span class="vael-tok-kw">boolean</span> | <span class="vael-tok-kw">null</span>;
  isFifo: <span class="vael-tok-kw">boolean</span> | <span class="vael-tok-kw">null</span>;
  isSocket: <span class="vael-tok-kw">boolean</span> | <span class="vael-tok-kw">null</span>;
  modifiedMs: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span>;
  <span class="vael-tok-kw">readonly</span>: <span class="vael-tok-kw">boolean</span>;
}</code></pre>

Frozen metadata snapshot; size is bytes. Unavailable timestamps/platform
fields are null, not fabricated values. Dates are fresh but internally mutable.
Windows Unix-specific fields are null; VFS has virtual inode/timestamps and
no permission enforcement. modifiedMs is whole epoch milliseconds.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>isFile</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Entry kind flags and byte size.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>isDirectory</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>isSymlink</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>size</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>mtime</code> </td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date" target="_blank" rel="noopener">Date</a> | <span class="vael-tok-kw">null</span></code></td><td>Modification/access/birth instants, null when unavailable.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></td></tr><tr><td><code>atime</code> </td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date" target="_blank" rel="noopener">Date</a> | <span class="vael-tok-kw">null</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>birthtime</code> </td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date" target="_blank" rel="noopener">Date</a> | <span class="vael-tok-kw">null</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>dev</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Platform metadata; nullable fields are null when unsupported or not safely representable.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></td></tr><tr><td><code>ino</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>mode</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>nlink</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>uid</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span></code></td><td>Unix owner/group/device metadata.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></td></tr><tr><td><code>gid</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>rdev</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>blksize</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span></code></td><td>Filesystem block size in bytes and allocated block count.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></td></tr><tr><td><code>blocks</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>isBlockDevice</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span> | <span class="vael-tok-kw">null</span></code></td><td>Unix special-file flags, null on Windows.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></td></tr><tr><td><code>isCharDevice</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span> | <span class="vael-tok-kw">null</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>isFifo</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span> | <span class="vael-tok-kw">null</span></code></td><td>Unix special-file flags, null on Windows.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></td></tr><tr><td><code>isSocket</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span> | <span class="vael-tok-kw">null</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>modifiedMs</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span></code></td><td>Whole epoch milliseconds and native readonly flag.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>readonly</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr></tbody></table></div>

### FsFile

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.15</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> FsFile <span class="vael-tok-kw">extends</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Symbol/dispose" target="_blank" rel="noopener">Disposable</a>, <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Symbol/asyncDispose" target="_blank" rel="noopener">AsyncDisposable</a> {
  <span class="vael-tok-kw">readonly</span> readable: ReadableStream&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;;
  <span class="vael-tok-kw">readonly</span> writable: WritableStream&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;;
  close(): <span class="vael-tok-kw">void</span>;
  [Symbol.dispose](): <span class="vael-tok-kw">void</span>;
  isTerminal(): <span class="vael-tok-kw">boolean</span>;
  setRaw(mode: <span class="vael-tok-kw">boolean</span>, options?: <a class="vael-type-link" href="#setrawoptions">SetRawOptions</a>): <span class="vael-tok-kw">void</span>;
  read(p: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span>&gt;;
  readSync(p: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>): <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span>;
  write(p: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">number</span>&gt;;
  writeSync(p: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>): <span class="vael-tok-kw">number</span>;
  stat(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#fileinfo">FileInfo</a>&gt;;
  statSync(): <a class="vael-type-link" href="#fileinfo">FileInfo</a>;
  sync(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
  syncSync(): <span class="vael-tok-kw">void</span>;
  syncData(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
  syncDataSync(): <span class="vael-tok-kw">void</span>;
  truncate(len?: <span class="vael-tok-kw">number</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
  truncateSync(len?: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">void</span>;
  seek(position: <span class="vael-tok-kw">number</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">number</span>&gt;;
  seekSync(position: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">number</span>;
  readAt(buffer: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>, position: <span class="vael-tok-kw">number</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">number</span>&gt;;
  readAtSync(buffer: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>, position: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">number</span>;
  readAll(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;;
  readAllSync(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>;
  [Symbol.asyncDispose](): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
  utimes(atime: <span class="vael-tok-kw">number</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date" target="_blank" rel="noopener">Date</a>, mtime: <span class="vael-tok-kw">number</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date" target="_blank" rel="noopener">Date</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
  utimesSync(atime: <span class="vael-tok-kw">number</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date" target="_blank" rel="noopener">Date</a>, mtime: <span class="vael-tok-kw">number</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date" target="_blank" rel="noopener">Date</a>): <span class="vael-tok-kw">void</span>;
  lock(exclusive?: <span class="vael-tok-kw">boolean</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
  lockSync(exclusive?: <span class="vael-tok-kw">boolean</span>): <span class="vael-tok-kw">void</span>;
  unlock(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
  unlockSync(): <span class="vael-tok-kw">void</span>;
}</code></pre>

Caller-owned open file; close/dispose on every exit, after awaiting active work.
One operation may be in flight: concurrent calls fail VAEL_FS_BAD_RESOURCE.
Streams share the cursor and own their direction until terminal/cancel/abort;
EOF or stream close never closes this file. `seek` moves that shared cursor.
`readAt` is positional and does not move it. There is no raw descriptor.
Whole-file reads are capped at 32 MiB even when `maxBytes` is omitted.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>readable</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline">ReadableStream&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;</code></td><td>Cached 64 KiB pull stream; requires read access. Caller still owns file disposal.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></td></tr><tr><td><code>writable</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline">WritableStream&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;</code></td><td>Cached backpressured stream; requires write access and does not auto-close the file.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.15</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### FsFile.close

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.15</span></div>
<pre class="vael-sig"><code>close(): <span class="vael-tok-kw">void</span>;</code></pre>

Release this file and its locks synchronously; repeated close is a no-op.
Busy refusal neither cancels active work nor closes the file.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code> — Nothing after the idle handle has been released.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>Error</code> — VAEL_FS_BAD_RESOURCE for a forged receiver or busy handle.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { mktemp, open, rm } from "vael:fs";
const path = await mktemp();
try {
  const file = await open(path);
  try { await file.stat(); } finally { file.close(); }
} finally { await rm(path); }
```

#### FsFile.[Symbol.dispose]

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.15</span></div>
<pre class="vael-sig"><code>[Symbol.dispose](): <span class="vael-tok-kw">void</span>;</code></pre>

Dispose exactly as close does; await all operations before leaving a using scope.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code> — Nothing; an already closed file remains closed.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>Error</code> — VAEL_FS_BAD_RESOURCE for a forged receiver or busy handle.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { mktemp, open, rm } from "vael:fs";
const path = await mktemp();
try { using file = await open(path); await file.stat(); }
finally { await rm(path); }
```

#### FsFile.isTerminal

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.15</span></div>
<pre class="vael-sig"><code>isTerminal(): <span class="vael-tok-kw">boolean</span>;</code></pre>

Test whether the native file is a terminal; ordinary files and VFS return false.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code> — Whether the live file is attached to a terminal.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>Error</code> — VAEL_FS_BAD_RESOURCE for a closed, forged or busy handle.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { mktemp, open, rm } from "vael:fs";
const path = await mktemp();
try { using file = await open(path); const terminal = file.isTerminal(); }
finally { await rm(path); }
```

#### FsFile.setRaw

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.15</span></div>
<pre class="vael-sig"><code>setRaw(mode: <span class="vael-tok-kw">boolean</span>, options?: <a class="vael-type-link" href="#setrawoptions">SetRawOptions</a>): <span class="vael-tok-kw">void</span>;</code></pre>

Validate a raw-mode request, then refuse it on every backend, including terminals.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>mode</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether raw mode is requested.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#setrawoptions">SetRawOptions</a></code></td><td>Optional cbreak flag; no raw-mode behavior is implemented.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code> — Never returns successfully.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — Invalid mode or options.</li><li><code>Error</code> — VAEL_FS_BAD_RESOURCE for an invalid/busy handle; otherwise VAEL_FS_UNSUPPORTED.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { mktemp, open, rm } from "vael:fs";
const path = await mktemp();
try {
  using file = await open(path);
  try { file.setRaw(true); } catch (error) {
    if ((error as { code?: string }).code !== "VAEL_FS_UNSUPPORTED") throw error;
  }
} finally { await rm(path); }
```

#### FsFile.read

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.15</span></div>
<pre class="vael-sig"><code>read(p: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span>&gt;;</code></pre>

Fill a buffer prefix and advance the shared cursor; partial reads are normal.
Do not detach or mutate the destination while awaiting completion.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>p</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></td><td>Fixed, non-shared Uint8Array of at most 1 MiB; untouched suffix is preserved.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span>&gt;</code> — Bytes read, null at EOF, or 0 for an empty buffer even at EOF.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — Invalid/detached/resizable/shared buffer, including detachment while pending.</li><li><code>Error</code> — VAEL_FS_BAD_RESOURCE for closed/busy/non-readable or stream-owned access; VAEL_FS_TOO_LARGE for oversized buffers; VAEL_FS_IO for read failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { mktemp, open, writeTextFile, rm } from "vael:fs";
const path = await mktemp();
try {
  await writeTextFile(path, "hello");
  using file = await open(path);
  const bytes = new Uint8Array(8);
  const count = await file.read(bytes);
} finally { await rm(path); }
```

#### FsFile.readSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.15</span></div>
<pre class="vael-sig"><code>readSync(p: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>): <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span>;</code></pre>

Synchronously fill a buffer prefix, advancing the shared cursor.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>p</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></td><td>Fixed, non-shared Uint8Array of at most 1 MiB.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span></code> — Partial byte count, null at EOF, or 0 for an empty buffer.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — Invalid, detached, resizable or shared buffer.</li><li><code>Error</code> — VAEL_FS_BAD_RESOURCE for closed/busy/non-readable or stream-owned access; VAEL_FS_TOO_LARGE for oversized buffers; VAEL_FS_IO for read failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { mktempSync, openSync, writeTextFileSync, rmSync } from "vael:fs";
const path = mktempSync();
try {
  writeTextFileSync(path, "hello");
  using file = openSync(path);
  const count = file.readSync(new Uint8Array(8));
} finally { rmSync(path); }
```

#### FsFile.write

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.15</span></div>
<pre class="vael-sig"><code>write(p: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">number</span>&gt;;</code></pre>

Write snapshotted bytes at the shared cursor; loop on partial progress.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>p</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></td><td>Fixed, non-shared Uint8Array of at most 1 MiB, copied at invocation.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">number</span>&gt;</code> — Bytes written; may be partial, and is 0 for an empty buffer.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — Invalid, detached, resizable or shared buffer.</li><li><code>Error</code> — VAEL_FS_BAD_RESOURCE for closed/busy/non-writable or stream-owned access; VAEL_FS_TOO_LARGE for buffer/backend limits; VAEL_FS_IO for write failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { mktemp, open, rm } from "vael:fs";
const path = await mktemp();
try {
  using file = await open(path, { write: true });
  const bytes = new Uint8Array([104, 105]);
  for (let offset = 0; offset < bytes.length;) {
    const count = await file.write(bytes.subarray(offset));
    if (count === 0) throw new Error("No write progress");
    offset += count;
  }
} finally { await rm(path); }
```

#### FsFile.writeSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.15</span></div>
<pre class="vael-sig"><code>writeSync(p: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>): <span class="vael-tok-kw">number</span>;</code></pre>

Synchronously write at the shared cursor; loop on partial progress.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>p</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></td><td>Fixed, non-shared Uint8Array of at most 1 MiB.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code> — Partial byte count, or 0 for empty input.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — Invalid, detached, resizable or shared buffer.</li><li><code>Error</code> — VAEL_FS_BAD_RESOURCE for closed/busy/non-writable or stream-owned access; VAEL_FS_TOO_LARGE for buffer/backend limits; VAEL_FS_IO for write failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { mktempSync, openSync, rmSync } from "vael:fs";
const path = mktempSync();
try {
  using file = openSync(path, { write: true });
  const bytes = new Uint8Array([104, 105]);
  for (let offset = 0; offset < bytes.length;) {
    const count = file.writeSync(bytes.subarray(offset));
    if (count === 0) throw new Error("No write progress");
    offset += count;
  }
} finally { rmSync(path); }
```

#### FsFile.stat

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.15</span></div>
<pre class="vael-sig"><code>stat(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#fileinfo">FileInfo</a>&gt;;</code></pre>

Snapshot metadata for the opened inode, even after its path is renamed/unlinked.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#fileinfo">FileInfo</a>&gt;</code> — Frozen metadata with byte size and nullable platform fields.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>Error</code> — VAEL_FS_BAD_RESOURCE for closed/forged/busy handles; VAEL_FS_TOO_LARGE for unrepresentable size; VAEL_FS_IO for metadata failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { mktemp, open, rm } from "vael:fs";
const path = await mktemp();
try { using file = await open(path); const info = await file.stat(); }
finally { await rm(path); }
```

#### FsFile.statSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.15</span></div>
<pre class="vael-sig"><code>statSync(): <a class="vael-type-link" href="#fileinfo">FileInfo</a>;</code></pre>

Synchronously snapshot metadata for the opened inode, not its former path.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#fileinfo">FileInfo</a></code> — Frozen metadata with byte size and nullable platform fields.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>Error</code> — VAEL_FS_BAD_RESOURCE for closed/forged/busy handles; VAEL_FS_TOO_LARGE for unrepresentable size; VAEL_FS_IO for metadata failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { mktempSync, openSync, rmSync } from "vael:fs";
const path = mktempSync();
try { using file = openSync(path); const info = file.statSync(); }
finally { rmSync(path); }
```

#### FsFile.sync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.15</span></div>
<pre class="vael-sig"><code>sync(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Flush file data and metadata to storage; VFS validates and does no device I/O.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code> — Completion of the flush, not a portable directory-entry durability guarantee.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>Error</code> — VAEL_FS_BAD_RESOURCE for closed/forged/busy handles; VAEL_FS_IO or VAEL_FS_UNSUPPORTED if the storage flush fails.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { mktemp, open, rm } from "vael:fs";
const path = await mktemp();
try { using file = await open(path, { write: true }); await file.sync(); }
finally { await rm(path); }
```

#### FsFile.syncSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.15</span></div>
<pre class="vael-sig"><code>syncSync(): <span class="vael-tok-kw">void</span>;</code></pre>

Synchronously flush file data and metadata; VFS performs a validated no-op.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code> — Nothing after flush; does not promise portable directory-entry durability.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>Error</code> — VAEL_FS_BAD_RESOURCE for closed/forged/busy handles; VAEL_FS_IO or VAEL_FS_UNSUPPORTED if the storage flush fails.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { mktempSync, openSync, rmSync } from "vael:fs";
const path = mktempSync();
try { using file = openSync(path, { write: true }); file.syncSync(); }
finally { rmSync(path); }
```

#### FsFile.syncData

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.15</span></div>
<pre class="vael-sig"><code>syncData(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Flush file content without requiring unrelated metadata; VFS is a validated no-op.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code> — Completion of the data flush.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>Error</code> — VAEL_FS_BAD_RESOURCE for closed/forged/busy handles; VAEL_FS_IO or VAEL_FS_UNSUPPORTED if the storage flush fails.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { mktemp, open, rm } from "vael:fs";
const path = await mktemp();
try { using file = await open(path, { write: true }); await file.syncData(); }
finally { await rm(path); }
```

#### FsFile.syncDataSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.15</span></div>
<pre class="vael-sig"><code>syncDataSync(): <span class="vael-tok-kw">void</span>;</code></pre>

Synchronously flush content without requiring unrelated metadata; VFS is a no-op.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code> — Nothing after the validated data flush.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>Error</code> — VAEL_FS_BAD_RESOURCE for closed/forged/busy handles; VAEL_FS_IO or VAEL_FS_UNSUPPORTED if the storage flush fails.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { mktempSync, openSync, rmSync } from "vael:fs";
const path = mktempSync();
try { using file = openSync(path, { write: true }); file.syncDataSync(); }
finally { rmSync(path); }
```

#### FsFile.truncate

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.15</span></div>
<pre class="vael-sig"><code>truncate(len?: <span class="vael-tok-kw">number</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Resize the open writable file, extending with zero bytes; does not seek the cursor.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>len</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Nonnegative safe-integer byte length; default 0.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code> — Completion of resizing.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — Length is not a number.</li><li><code>RangeError</code> — Length is negative, fractional or not safely representable.</li><li><code>Error</code> — VAEL_FS_BAD_RESOURCE for closed/busy/non-writable handles; VAEL_FS_TOO_LARGE for backend quotas; VAEL_FS_IO for resize failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { mktemp, open, rm } from "vael:fs";
const path = await mktemp();
try { using file = await open(path, { write: true }); await file.truncate(32); }
finally { await rm(path); }
```

#### FsFile.truncateSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.15</span></div>
<pre class="vael-sig"><code>truncateSync(len?: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Synchronously resize the writable file, zero-filling extension without seeking.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>len</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Nonnegative safe-integer byte length; default 0.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code> — Nothing after resizing.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — Length is not a number.</li><li><code>RangeError</code> — Length is negative, fractional or not safely representable.</li><li><code>Error</code> — VAEL_FS_BAD_RESOURCE for closed/busy/non-writable handles; VAEL_FS_TOO_LARGE for backend quotas; VAEL_FS_IO for resize failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { mktempSync, openSync, rmSync } from "vael:fs";
const path = mktempSync();
try { using file = openSync(path, { write: true }); file.truncateSync(32); }
finally { rmSync(path); }
```

#### FsFile.seek

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.20</span></div>
<pre class="vael-sig"><code>seek(position: <span class="vael-tok-kw">number</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">number</span>&gt;;</code></pre>

Move the shared file cursor to an absolute byte offset.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>position</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Nonnegative safe-integer byte offset.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">number</span>&gt;</code> — The resulting cursor position.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — Position is not a number.</li><li><code>RangeError</code> — Position is negative, fractional, or not a safe integer.</li><li><code>Error</code> — VAEL_FS_BAD_RESOURCE for a closed, forged, or busy handle.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { mktemp, open, rm, writeFile } from "vael:fs";
const path = await mktemp();
try { await writeFile(path, "abcdef"); using file = await open(path); await file.seek(2); }
finally { await rm(path); }
```

#### FsFile.seekSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.20</span></div>
<pre class="vael-sig"><code>seekSync(position: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">number</span>;</code></pre>

Synchronously move the shared file cursor.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>position</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Nonnegative safe-integer byte offset.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code> — The resulting cursor position.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — Position is not a number.</li><li><code>RangeError</code> — Position is negative, fractional, or not a safe integer.</li><li><code>Error</code> — VAEL_FS_BAD_RESOURCE for a closed, forged, or busy handle.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { mktempSync, openSync, rmSync, writeFileSync } from "vael:fs";
const path = mktempSync();
try { writeFileSync(path, "abcdef"); using file = openSync(path); file.seekSync(2); }
finally { rmSync(path); }
```

#### FsFile.readAt

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.20</span></div>
<pre class="vael-sig"><code>readAt(buffer: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>, position: <span class="vael-tok-kw">number</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">number</span>&gt;;</code></pre>

Read into a buffer at an absolute offset without moving the shared cursor.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>buffer</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></td><td>Destination view, at most 1 MiB.</td></tr><tr><td><code>position</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Nonnegative safe-integer byte offset.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">number</span>&gt;</code> — Bytes copied, or 0 at EOF.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — Destination view or position is invalid.</li><li><code>RangeError</code> — Position is not a safe integer, or the buffer exceeds 1 MiB.</li><li><code>Error</code> — VAEL_FS_BAD_RESOURCE for a closed, non-readable, or busy handle.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { mktemp, open, rm, writeFile } from "vael:fs";
const path = await mktemp();
try { await writeFile(path, "abcdef"); using file = await open(path); await file.readAt(new Uint8Array(3), 2); }
finally { await rm(path); }
```

#### FsFile.readAtSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.20</span></div>
<pre class="vael-sig"><code>readAtSync(buffer: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>, position: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">number</span>;</code></pre>

Synchronously read at an absolute offset without moving the shared cursor.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>buffer</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></td><td>Destination view, at most 1 MiB.</td></tr><tr><td><code>position</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Nonnegative safe-integer byte offset.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code> — Bytes copied, or 0 at EOF.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — Destination view or position is invalid.</li><li><code>RangeError</code> — Position is not a safe integer, or the buffer exceeds 1 MiB.</li><li><code>Error</code> — VAEL_FS_BAD_RESOURCE for a closed, non-readable, or busy handle.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { mktempSync, openSync, rmSync, writeFileSync } from "vael:fs";
const path = mktempSync();
try { writeFileSync(path, "abcdef"); using file = openSync(path); file.readAtSync(new Uint8Array(3), 2); }
finally { rmSync(path); }
```

#### FsFile.readAll

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.20</span></div>
<pre class="vael-sig"><code>readAll(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;;</code></pre>

Read from the shared cursor until EOF, capped at 32 MiB.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;</code> — The bytes that were read.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>Error</code> — VAEL_FS_TOO_LARGE above 32 MiB, or VAEL_FS_BAD_RESOURCE when closed or busy.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { mktemp, open, rm, writeFile } from "vael:fs";
const path = await mktemp();
try { await writeFile(path, "hi"); using file = await open(path); await file.readAll(); }
finally { await rm(path); }
```

#### FsFile.readAllSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.20</span></div>
<pre class="vael-sig"><code>readAllSync(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>;</code></pre>

Synchronously read from the shared cursor until EOF, capped at 32 MiB.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code> — The bytes that were read.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>Error</code> — VAEL_FS_TOO_LARGE above 32 MiB, or VAEL_FS_BAD_RESOURCE when closed or busy.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { mktempSync, openSync, rmSync, writeFileSync } from "vael:fs";
const path = mktempSync();
try { writeFileSync(path, "hi"); using file = openSync(path); file.readAllSync(); }
finally { rmSync(path); }
```

#### FsFile.[Symbol.asyncDispose]

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.20</span></div>
<pre class="vael-sig"><code>[Symbol.asyncDispose](): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Wait for in-flight work, then close this file.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code> — Nothing after the handle is closed.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>Error</code> — VAEL_FS_BAD_RESOURCE for a forged or busy receiver.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { mktemp, open, rm } from "vael:fs";
const path = await mktemp();
try { const file = await open(path); await file[Symbol.asyncDispose](); }
finally { await rm(path); }
```

#### FsFile.utimes

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.15</span></div>
<pre class="vael-sig"><code>utimes(atime: <span class="vael-tok-kw">number</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date" target="_blank" rel="noopener">Date</a>, mtime: <span class="vael-tok-kw">number</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date" target="_blank" rel="noopener">Date</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Set access/modification times on this inode, including virtual files.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>atime</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date" target="_blank" rel="noopener">Date</a></code></td><td>Access instant: epoch seconds or a valid Date.</td></tr><tr><td><code>mtime</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date" target="_blank" rel="noopener">Date</a></code></td><td>Modification instant: epoch seconds or a valid Date.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code> — Completion of the timestamp update.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — Timestamp is neither a number nor a branded Date.</li><li><code>RangeError</code> — Invalid Date, nonfinite value or absolute epoch seconds over 1e11.</li><li><code>Error</code> — VAEL_FS_BAD_RESOURCE for closed/forged/busy handles; VAEL_FS_PERMISSION_DENIED, VAEL_FS_UNSUPPORTED or VAEL_FS_IO if times cannot be set.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { mktemp, open, rm } from "vael:fs";
const path = await mktemp();
try { using file = await open(path, { write: true }); await file.utimes(0, 0); }
finally { await rm(path); }
```

#### FsFile.utimesSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.15</span></div>
<pre class="vael-sig"><code>utimesSync(atime: <span class="vael-tok-kw">number</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date" target="_blank" rel="noopener">Date</a>, mtime: <span class="vael-tok-kw">number</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date" target="_blank" rel="noopener">Date</a>): <span class="vael-tok-kw">void</span>;</code></pre>

Synchronously set this inode's timestamps, including virtual files.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>atime</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date" target="_blank" rel="noopener">Date</a></code></td><td>Access instant: epoch seconds or a valid Date.</td></tr><tr><td><code>mtime</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date" target="_blank" rel="noopener">Date</a></code></td><td>Modification instant: epoch seconds or a valid Date.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code> — Nothing after updating timestamps.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — Timestamp is neither a number nor a branded Date.</li><li><code>RangeError</code> — Invalid Date, nonfinite value or absolute epoch seconds over 1e11.</li><li><code>Error</code> — VAEL_FS_BAD_RESOURCE for closed/forged/busy handles; VAEL_FS_PERMISSION_DENIED, VAEL_FS_UNSUPPORTED or VAEL_FS_IO if times cannot be set.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { mktempSync, openSync, rmSync } from "vael:fs";
const path = mktempSync();
try { using file = openSync(path, { write: true }); file.utimesSync(0, 0); }
finally { rmSync(path); }
```

#### FsFile.lock

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.15</span></div>
<pre class="vael-sig"><code>lock(exclusive?: <span class="vael-tok-kw">boolean</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Acquire a native advisory lock; nonparticipating writers need not obey it.
Lock state belongs to this handle and is released on close.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>exclusive</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>True (default) for exclusive, false for shared locking.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code> — Completion when acquired; do not overlap other operations while waiting.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — Exclusive is not boolean.</li><li><code>Error</code> — VAEL_FS_BAD_RESOURCE for closed/busy/already-locked handles; VAEL_FS_UNSUPPORTED on VFS/wasm or unsupported filesystems; VAEL_FS_IO for lock failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { mktemp, open, rm } from "vael:fs";
const path = await mktemp();
try {
  using file = await open(path, { write: true });
  try { await file.lock(); await file.unlock(); } catch (error) {
    if ((error as { code?: string }).code !== "VAEL_FS_UNSUPPORTED") throw error;
  }
} finally { await rm(path); }
```

#### FsFile.lockSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.15</span></div>
<pre class="vael-sig"><code>lockSync(exclusive?: <span class="vael-tok-kw">boolean</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Block for a native advisory lock; never schedule its release on this same event loop.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>exclusive</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>True (default) for exclusive, false for shared locking.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code> — Nothing when acquired; close also releases the lock.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — Exclusive is not boolean.</li><li><code>Error</code> — VAEL_FS_BAD_RESOURCE for closed/busy/already-locked handles; VAEL_FS_UNSUPPORTED on VFS/wasm or unsupported filesystems; VAEL_FS_IO for lock failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { mktempSync, openSync, rmSync } from "vael:fs";
const path = mktempSync();
try {
  using file = openSync(path, { write: true });
  try { file.lockSync(); file.unlockSync(); } catch (error) {
    if ((error as { code?: string }).code !== "VAEL_FS_UNSUPPORTED") throw error;
  }
} finally { rmSync(path); }
```

#### FsFile.unlock

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.15</span></div>
<pre class="vael-sig"><code>unlock(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Release this handle's advisory lock; idle unlocked native handles are a no-op.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code> — Completion of unlock.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>Error</code> — VAEL_FS_BAD_RESOURCE for closed/forged/busy handles; VAEL_FS_UNSUPPORTED on VFS/wasm even without a lock; VAEL_FS_IO on native failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { mktemp, open, rm } from "vael:fs";
const path = await mktemp();
try {
  using file = await open(path, { write: true });
  try { await file.lock(); await file.unlock(); } catch (error) {
    if ((error as { code?: string }).code !== "VAEL_FS_UNSUPPORTED") throw error;
  }
} finally { await rm(path); }
```

#### FsFile.unlockSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.15</span></div>
<pre class="vael-sig"><code>unlockSync(): <span class="vael-tok-kw">void</span>;</code></pre>

Synchronously release this handle's advisory lock; native idle unlock is a no-op.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code> — Nothing after unlock.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>Error</code> — VAEL_FS_BAD_RESOURCE for closed/forged/busy handles; VAEL_FS_UNSUPPORTED on VFS/wasm even without a lock; VAEL_FS_IO on native failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { mktempSync, openSync, rmSync } from "vael:fs";
const path = mktempSync();
try {
  using file = openSync(path, { write: true });
  try { file.lockSync(); file.unlockSync(); } catch (error) {
    if ((error as { code?: string }).code !== "VAEL_FS_UNSUPPORTED") throw error;
  }
} finally { rmSync(path); }
```

## Type Aliases

### ReadOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> ReadOptions = <a class="vael-type-link" href="#readfileoptions">ReadFileOptions</a>;</code></pre>

Compatibility name for whole-file read options.

### WriteOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> WriteOptions = <a class="vael-type-link" href="#writefileoptions">WriteFileOptions</a>;</code></pre>

Compatibility name for scalar/stream write options.

### CopyOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> CopyOptions = <a class="vael-type-link" href="#cpoptions">CpOptions</a>;</code></pre>

Compatibility name for recursive copy options.

### RemoveOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> RemoveOptions = <a class="vael-type-link" href="#rmoptions">RmOptions</a>;</code></pre>

Compatibility name for recursive removal options.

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
  | <span class="vael-tok-str">&quot;VAEL_FS_IO&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_FS_ABORTED&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_FS_BAD_RESOURCE&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_FS_UNSUPPORTED&quot;</span>;</code></pre>

Stable own error codes; match codes/classes, never message text.
ABORTED, BAD_RESOURCE and UNSUPPORTED were added in 0.0.0-alpha.15.
