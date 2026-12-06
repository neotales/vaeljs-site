---
title: "vael:fs/acl"
description: "Cross-platform POSIX permission modes, POSIX.1e ACLs, Windows DACLs, and extended attributes (`xattr`)."
---

Cross-platform POSIX permission modes, POSIX.1e ACLs, Windows DACLs, and
extended attributes (`xattr`).

Available in both `vjs` (`vaeljs`) and `vjs-lite` (`vaeljs-lite`) runtimes.
Exposes `capabilities()` for feature detection and refuses symbolic links
by default (`followSymlinks: false`) with `"VAEL_FS_ACL_SYMLINK_REFUSED"`.
Unsupported operations on a host OS or filesystem fail explicitly with
`"VAEL_FS_ACL_UNSUPPORTED"`. Never installed on `globalThis` — import
explicitly from `"vael:fs/acl"`.

<div class="vael-api-header-card">
  <div class="vael-api-header-row">
    <span class="vael-api-spec"><code>import ... from "vael:fs/acl"</code></span>
    <div class="vael-api-pills"><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span> <span class="vael-pill vael-pill-v8">vjs (V8)</span> <span class="vael-pill vael-pill-lite">vjs-lite (QuickJS)</span></div>
  </div>
  <div class="vael-api-feature"><strong>Cargo feature:</strong> Always enabled in <code>vaeljs-core</code>; <code>vael-fs</code> (default) in <code>vaeljs-lite-core</code></div>
  <div class="vael-api-note">Available on native <code>vjs</code> and <code>vjs-lite</code>; not available on <code>wasm32</code> / <code>virtual-fs</code>.</div>
</div>

## Example

```ts
import { capabilities, getAclSync, getModeSync, setModeSync } from "vael:fs/acl";

const caps = capabilities();
if (caps.posixMode) {
  setModeSync("./secret.txt", 0o600);
  console.log(getModeSync("./secret.txt").permissions.toString(8));
}
console.log(getAclSync("./secret.txt").scheme);
```

<div class="vael-api-toc">
<div class="vael-api-toc-title">API Symbols</div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Functions (9)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#capabilities"><div class="vael-api-toc-name"><code>capabilities</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Return the frozen host capability flags for <code>vael:fs/acl</code>.</div></a>
<a class="vael-api-toc-item" href="#getmodesync"><div class="vael-api-toc-name"><code>getModeSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Synchronously read file mode and ownership metadata for <code>path</code>.</div></a>
<a class="vael-api-toc-item" href="#setmodesync"><div class="vael-api-toc-name"><code>setModeSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Synchronously set POSIX mode permission bits (<code>0o0000..=0o7777</code>) on <code>path</code>.</div></a>
<a class="vael-api-toc-item" href="#getaclsync"><div class="vael-api-toc-name"><code>getAclSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Synchronously inspect the ACL of <code>path</code>.</div></a>
<a class="vael-api-toc-item" href="#setaclsync"><div class="vael-api-toc-name"><code>setAclSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Synchronously update the ACL of <code>path</code>.</div></a>
<a class="vael-api-toc-item" href="#listxattrssync"><div class="vael-api-toc-name"><code>listXattrsSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Synchronously list all extended attribute (<code>xattr</code>) names on <code>path</code>, sorted lexicographically.</div></a>
<a class="vael-api-toc-item" href="#getxattrsync"><div class="vael-api-toc-name"><code>getXattrSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Synchronously read the raw bytes of extended attribute <code>name</code> on <code>path</code>.</div></a>
<a class="vael-api-toc-item" href="#setxattrsync"><div class="vael-api-toc-name"><code>setXattrSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Synchronously set extended attribute <code>name</code> to <code>value</code> on <code>path</code>.</div></a>
<a class="vael-api-toc-item" href="#removexattrsync"><div class="vael-api-toc-name"><code>removeXattrSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Synchronously remove extended attribute <code>name</code> from <code>path</code>.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Classes (1)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#aclerror"><div class="vael-api-toc-name"><code>AclError</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Error thrown by <code>vael:fs/acl</code> operations carrying a stable <code>VAEL_FS_ACL_*</code> error code.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Interfaces (7)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#aclcapabilities"><div class="vael-api-toc-name"><code>AclCapabilities</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Host ACL and extended-attribute capability flags returned by <code>capabilities()</code>.</div></a>
<a class="vael-api-toc-item" href="#aclpathoptions"><div class="vael-api-toc-name"><code>AclPathOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Path-traversal and symlink-handling options shared by <code>vael:fs/acl</code> operations.</div></a>
<a class="vael-api-toc-item" href="#setacloptions"><div class="vael-api-toc-name"><code>SetAclOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Options controlling <code>setAclSync()</code>.</div></a>
<a class="vael-api-toc-item" href="#modeinfo"><div class="vael-api-toc-name"><code>ModeInfo</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Snapshot file mode and ownership metadata returned by <code>getModeSync()</code>.</div></a>
<a class="vael-api-toc-item" href="#aclentry"><div class="vael-api-toc-name"><code>AclEntry</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Frozen cross-platform ACL entry returned inside <code>AclInfo.entries</code>.</div></a>
<a class="vael-api-toc-item" href="#aclentryinput"><div class="vael-api-toc-name"><code>AclEntryInput</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Input ACL entry accepted by <code>setAclSync()</code>.</div></a>
<a class="vael-api-toc-item" href="#aclinfo"><div class="vael-api-toc-name"><code>AclInfo</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Snapshot ACL information returned by <code>getAclSync()</code>.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Type Aliases (2)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#aclerrorcode"><div class="vael-api-toc-name"><code>AclErrorCode</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Stable machine-readable <code>VAEL_FS_ACL_*</code> error codes exposed on <code>AclError.code</code>.</div></a>
<a class="vael-api-toc-item" href="#aclscheme"><div class="vael-api-toc-name"><code>AclScheme</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Platform ACL scheme identifier (<code>&quot;posix&quot;</code> or <code>&quot;windows&quot;</code>).</div></a>
</div></div>
</div>

## Functions

### capabilities

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> capabilities(): <a class="vael-type-link" href="#aclcapabilities">AclCapabilities</a>;</code></pre>

Return the frozen host capability flags for `vael:fs/acl`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#aclcapabilities">AclCapabilities</a></code> — Frozen <code>AclCapabilities</code> object describing supported host features.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when any argument is supplied.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { capabilities } from "vael:fs/acl";

const caps = capabilities();
console.log(caps.platform, caps.posixMode, caps.xattr);
```

### getModeSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> getModeSync(path: <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#aclpathoptions">AclPathOptions</a>): <a class="vael-type-link" href="#modeinfo">ModeInfo</a>;</code></pre>

Synchronously read file mode and ownership metadata for `path`.

When `options.followSymlinks` is `false` (default), inspects the link
itself without dereferencing.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Target filesystem path.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#aclpathoptions">AclPathOptions</a></code></td><td>Optional symlink-handling options.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#modeinfo">ModeInfo</a></code> — Frozen <code>ModeInfo</code> snapshot.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on wrong argument types.</li><li><code>AclError</code> — on invalid path, missing target, permission error, or I/O failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { getModeSync } from "vael:fs/acl";

const info = getModeSync("./secret.txt");
console.log(info.permissions.toString(8), info.owner, info.readonly);
```

### setModeSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> setModeSync(path: <span class="vael-tok-kw">string</span>, mode: <span class="vael-tok-kw">number</span>, options?: <a class="vael-type-link" href="#aclpathoptions">AclPathOptions</a>): <span class="vael-tok-kw">void</span>;</code></pre>

Synchronously set POSIX mode permission bits (`0o0000..=0o7777`) on `path`.

Refuses symbolic links with `"VAEL_FS_ACL_SYMLINK_REFUSED"` when
`options.followSymlinks` is `false` (default). On Windows, special bits
(`mode & ~0o777`) fail with `"VAEL_FS_ACL_UNSUPPORTED"` and owner write
(`0o200`) maps to the read-only attribute.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Target filesystem path.</td></tr><tr><td><code>mode</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Integer permission mask in <code>0o0000..=0o7777</code>.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#aclpathoptions">AclPathOptions</a></code></td><td>Optional symlink-handling options.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on wrong argument types.</li><li><code>AclError</code> — on invalid mode/path, symlink refusal, unsupported bits, or I/O error.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { setModeSync } from "vael:fs/acl";

setModeSync("./deploy.key", 0o600);
```

### getAclSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> getAclSync(path: <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#aclpathoptions">AclPathOptions</a>): <a class="vael-type-link" href="#aclinfo">AclInfo</a>;</code></pre>

Synchronously inspect the ACL of `path`.

Returns `"posix"` entries on Unix (plus Linux `system.posix_acl_access`
entries when present) or `"windows"` DACL entries on Windows.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Target filesystem path.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#aclpathoptions">AclPathOptions</a></code></td><td>Optional symlink-handling options.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#aclinfo">AclInfo</a></code> — Frozen <code>AclInfo</code> snapshot.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on wrong argument types.</li><li><code>AclError</code> — on invalid path, missing target, permission error, or unsupported OS.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { getAclSync } from "vael:fs/acl";

const acl = getAclSync("./secret.txt");
console.log(acl.scheme, acl.entries.length);
```

### setAclSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> setAclSync(
  path: <span class="vael-tok-kw">string</span>,
  entries: <span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#aclentryinput">AclEntryInput</a>[],
  options?: <a class="vael-type-link" href="#setacloptions">SetAclOptions</a>,
): <span class="vael-tok-kw">void</span>;</code></pre>

Synchronously update the ACL of `path`.

Refuses symbolic links with `"VAEL_FS_ACL_SYMLINK_REFUSED"` when
`options.followSymlinks` is `false` (default), and rejects unsupported
schemes, POSIX deny ACEs, or unsupported extended entries with
`"VAEL_FS_ACL_UNSUPPORTED"`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Target filesystem path.</td></tr><tr><td><code>entries</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#aclentryinput">AclEntryInput</a>[]</code></td><td>ACL entries to apply.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#setacloptions">SetAclOptions</a></code></td><td>Optional scheme, replace mode, and symlink-handling options.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on wrong argument types.</li><li><code>AclError</code> — on invalid argument, symlink refusal, unsupported scheme/entry, or I/O error.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { setAclSync } from "vael:fs/acl";

setAclSync("./secret.txt", [
  { principal: "owner", read: true, write: true, execute: false },
  { principal: "group", read: false, write: false, execute: false },
  { principal: "other", read: false, write: false, execute: false },
], { scheme: "posix" });
```

### listXattrsSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> listXattrsSync(path: <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#aclpathoptions">AclPathOptions</a>): <span class="vael-tok-kw">string</span>[];</code></pre>

Synchronously list all extended attribute (`xattr`) names on `path`,
sorted lexicographically.

Fails with `"VAEL_FS_ACL_UNSUPPORTED"` on platforms or filesystems without
extended attribute support.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Target filesystem path.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#aclpathoptions">AclPathOptions</a></code></td><td>Optional symlink-handling options.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span>[]</code> — Sorted array of extended attribute names.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on wrong argument types.</li><li><code>AclError</code> — on unsupported OS/filesystem, missing path, limit exceeded, or I/O error.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { capabilities, listXattrsSync } from "vael:fs/acl";

if (capabilities().xattr) {
  console.log(listXattrsSync("./artifact.bin"));
}
```

### getXattrSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> getXattrSync(
  path: <span class="vael-tok-kw">string</span>,
  name: <span class="vael-tok-kw">string</span>,
  options?: <a class="vael-type-link" href="#aclpathoptions">AclPathOptions</a>,
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">null</span>;</code></pre>

Synchronously read the raw bytes of extended attribute `name` on `path`.

Returns `null` when the attribute is absent.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Target filesystem path.</td></tr><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Extended attribute name.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#aclpathoptions">AclPathOptions</a></code></td><td>Optional symlink-handling options.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">null</span></code> — Raw attribute bytes, or <code>null</code> if absent.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on wrong argument types.</li><li><code>AclError</code> — on unsupported OS/filesystem, invalid name/path, limit exceeded, or I/O error.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { getXattrSync } from "vael:fs/acl";

const raw = getXattrSync("./artifact.bin", "user.checksum");
console.log(raw ? raw.byteLength : null);
```

### setXattrSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> setXattrSync(
  path: <span class="vael-tok-kw">string</span>,
  name: <span class="vael-tok-kw">string</span>,
  value: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">string</span>,
  options?: <a class="vael-type-link" href="#aclpathoptions">AclPathOptions</a>,
): <span class="vael-tok-kw">void</span>;</code></pre>

Synchronously set extended attribute `name` to `value` on `path`.

Refuses symbolic links with `"VAEL_FS_ACL_SYMLINK_REFUSED"` when
`options.followSymlinks` is `false` (default).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Target filesystem path.</td></tr><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Extended attribute name.</td></tr><tr><td><code>value</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">string</span></code></td><td>Attribute value bytes or UTF-8 string (max 64 KiB).</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#aclpathoptions">AclPathOptions</a></code></td><td>Optional symlink-handling options.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on wrong argument types.</li><li><code>AclError</code> — on unsupported OS/filesystem, symlink refusal, limit exceeded, or I/O error.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { setXattrSync } from "vael:fs/acl";

setXattrSync("./artifact.bin", "user.origin", "ci-build-42");
```

### removeXattrSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> removeXattrSync(path: <span class="vael-tok-kw">string</span>, name: <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#aclpathoptions">AclPathOptions</a>): <span class="vael-tok-kw">void</span>;</code></pre>

Synchronously remove extended attribute `name` from `path`.

Refuses symbolic links with `"VAEL_FS_ACL_SYMLINK_REFUSED"` when
`options.followSymlinks` is `false` (default), and throws
`"VAEL_FS_ACL_NOT_FOUND"` when the attribute does not exist.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Target filesystem path.</td></tr><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Extended attribute name.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#aclpathoptions">AclPathOptions</a></code></td><td>Optional symlink-handling options.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on wrong argument types.</li><li><code>AclError</code> — on unsupported OS/filesystem, symlink refusal, missing attribute, or I/O error.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { removeXattrSync } from "vael:fs/acl";

removeXattrSync("./artifact.bin", "user.origin");
```

## Classes

### AclError

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> AclError <span class="vael-tok-kw">extends</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> {
  <span class="vael-tok-kw">override</span> name: <span class="vael-tok-str">&quot;AclError&quot;</span>;
  code: <a class="vael-type-link" href="#aclerrorcode">AclErrorCode</a>;
  <span class="vael-tok-kw">constructor</span>(code: <a class="vael-type-link" href="#aclerrorcode">AclErrorCode</a>, message: <span class="vael-tok-kw">string</span>);
}</code></pre>

Error thrown by `vael:fs/acl` operations carrying a stable
`VAEL_FS_ACL_*` error code.

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code><span class="vael-tok-kw">constructor</span>(code: <a class="vael-type-link" href="#aclerrorcode">AclErrorCode</a>, message: <span class="vael-tok-kw">string</span>);</code></pre>

Construct an `AclError`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>code</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#aclerrorcode">AclErrorCode</a></code></td><td>Machine-readable <code>AclErrorCode</code>.</td></tr><tr><td><code>message</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Human-readable error message.</td></tr></tbody></table></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { AclError } from "vael:fs/acl";

const err = new AclError("VAEL_FS_ACL_SYMLINK_REFUSED", "refused symlink target");
console.log(err.name, err.code);
```

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>name</code> </td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;AclError&quot;</span></code></td><td>Error name (<code>&quot;AclError&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>code</code> </td><td><code class="vael-type-inline"><a class="vael-type-link" href="#aclerrorcode">AclErrorCode</a></code></td><td>Machine-readable <code>VAEL_FS_ACL_*</code> error classification.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

## Interfaces

### AclCapabilities

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> AclCapabilities {
  <span class="vael-tok-kw">readonly</span> platform: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> posixMode: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">readonly</span> posixAcl: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">readonly</span> xattr: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">readonly</span> windowsDacl: <span class="vael-tok-kw">boolean</span>;
}</code></pre>

Host ACL and extended-attribute capability flags returned by
`capabilities()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>platform</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Host operating system identifier (such as <code>&quot;linux&quot;</code>, <code>&quot;macos&quot;</code>, or <code>&quot;windows&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>posixMode</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether POSIX mode permission bits (<code>0o7777</code>) are natively supported.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>posixAcl</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether extended POSIX.1e ACLs (<code>system.posix_acl_access</code>) are supported.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>xattr</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether extended attributes (<code>listXattrsSync</code> / <code>getXattrSync</code> / <code>setXattrSync</code> / <code>removeXattrSync</code>) are supported on the host OS.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>windowsDacl</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether Windows Discretionary Access Control Lists (DACLs) are supported.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

### AclPathOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> AclPathOptions {
  followSymlinks?: <span class="vael-tok-kw">boolean</span>;
}</code></pre>

Path-traversal and symlink-handling options shared by `vael:fs/acl`
operations.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>followSymlinks</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Follow symbolic links instead of acting on or refusing the link itself (default <code>false</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

### SetAclOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> SetAclOptions <span class="vael-tok-kw">extends</span> <a class="vael-type-link" href="#aclpathoptions">AclPathOptions</a> {
  scheme?: <a class="vael-type-link" href="#aclscheme">AclScheme</a>;
  replace?: <span class="vael-tok-kw">boolean</span>;
}</code></pre>

Options controlling `setAclSync()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>scheme</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#aclscheme">AclScheme</a></code></td><td>Expected ACL scheme (<code>&quot;posix&quot;</code> or <code>&quot;windows&quot;</code>); fails with <code>&quot;VAEL_FS_ACL_UNSUPPORTED&quot;</code> if unsupported on the host OS.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>replace</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Replace existing ACL entries rather than merging (default <code>true</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

### ModeInfo

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> ModeInfo {
  <span class="vael-tok-kw">readonly</span> mode: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> permissions: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> owner: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span>;
  <span class="vael-tok-kw">readonly</span> group: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span>;
  <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">readonly</span>: <span class="vael-tok-kw">boolean</span>;
}</code></pre>

Snapshot file mode and ownership metadata returned by `getModeSync()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>mode</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Full raw OS mode word (<code>st_mode</code> on Unix, basic mask on Windows).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>permissions</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Permission and special mode bits masked to <code>0o7777</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>owner</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span></code></td><td>Numeric owning user ID (<code>uid</code>) on Unix, or <code>null</code> on Windows.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>group</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span></code></td><td>Numeric owning group ID (<code>gid</code>) on Unix, or <code>null</code> on Windows.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>readonly</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether the filesystem entry is marked read-only.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

### AclEntry

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> AclEntry {
  <span class="vael-tok-kw">readonly</span> principal: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> allow: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">readonly</span> read: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">readonly</span> write: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">readonly</span> execute: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">readonly</span> rawMask: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span>;
}</code></pre>

Frozen cross-platform ACL entry returned inside `AclInfo.entries`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>principal</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Principal identifier (<code>&quot;owner&quot;</code>, <code>&quot;group&quot;</code>, <code>&quot;other&quot;</code>, <code>&quot;mask&quot;</code>, <code>&quot;user:&lt;uid&gt;&quot;</code>, <code>&quot;group:&lt;gid&gt;&quot;</code> on POSIX; SID string on Windows).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>allow</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><code>true</code> for allow ACEs, <code>false</code> for deny ACEs (unsupported on POSIX).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>read</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Read access granted (or denied when <code>allow</code> is <code>false</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>write</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Write access granted (or denied when <code>allow</code> is <code>false</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>execute</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Execute/traverse access granted (or denied when <code>allow</code> is <code>false</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>rawMask</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span></code></td><td>Optional platform-native bitmask (<code>0..=7</code> on POSIX, Win32 <code>ACCESS_MASK</code> on Windows), or <code>null</code> if absent.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

### AclEntryInput

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> AclEntryInput {
  principal: <span class="vael-tok-kw">string</span>;
  allow?: <span class="vael-tok-kw">boolean</span>;
  read: <span class="vael-tok-kw">boolean</span>;
  write: <span class="vael-tok-kw">boolean</span>;
  execute: <span class="vael-tok-kw">boolean</span>;
  rawMask?: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span>;
}</code></pre>

Input ACL entry accepted by `setAclSync()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>principal</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Principal identifier (<code>&quot;owner&quot;</code>, <code>&quot;group&quot;</code>, <code>&quot;other&quot;</code>, <code>&quot;mask&quot;</code>, <code>&quot;user:&lt;uid&gt;&quot;</code>, <code>&quot;group:&lt;gid&gt;&quot;</code> on POSIX; SID string on Windows).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>allow</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><code>true</code> for allow ACEs, <code>false</code> for deny ACEs (default <code>true</code>; deny ACEs are unsupported on POSIX).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>read</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Read permission bit.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>write</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Write permission bit.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>execute</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Execute/traverse permission bit.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>rawMask</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span></code></td><td>Optional platform-native bitmask (<code>0..=7</code> on POSIX, Win32 <code>ACCESS_MASK</code> on Windows).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

### AclInfo

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> AclInfo {
  <span class="vael-tok-kw">readonly</span> scheme: <a class="vael-type-link" href="#aclscheme">AclScheme</a>;
  <span class="vael-tok-kw">readonly</span> mode: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span>;
  <span class="vael-tok-kw">readonly</span> entries: <span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#aclentry">AclEntry</a>[];
}</code></pre>

Snapshot ACL information returned by `getAclSync()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>scheme</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#aclscheme">AclScheme</a></code></td><td>Platform ACL scheme (<code>&quot;posix&quot;</code> or <code>&quot;windows&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>mode</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span></code></td><td>POSIX mode bits (<code>0o7777</code>) when available on Unix, or <code>null</code> on Windows.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>entries</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#aclentry">AclEntry</a>[]</code></td><td>Frozen ordered array of ACL entries.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

## Type Aliases

### AclErrorCode

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> AclErrorCode =
  | <span class="vael-tok-str">&quot;VAEL_FS_ACL_NOT_FOUND&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_FS_ACL_PERMISSION_DENIED&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_FS_ACL_INVALID_ARGUMENT&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_FS_ACL_UNSUPPORTED&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_FS_ACL_SYMLINK_REFUSED&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_FS_ACL_LIMIT_EXCEEDED&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_FS_ACL_IO&quot;</span>;</code></pre>

Stable machine-readable `VAEL_FS_ACL_*` error codes exposed on
`AclError.code`.

### AclScheme

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> AclScheme = <span class="vael-tok-str">&quot;posix&quot;</span> | <span class="vael-tok-str">&quot;windows&quot;</span>;</code></pre>

Platform ACL scheme identifier (`"posix"` or `"windows"`).
