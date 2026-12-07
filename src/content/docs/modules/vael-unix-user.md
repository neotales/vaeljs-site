---
title: "vael:unix/user"
description: "POSIX / Unix user, group, and file mode creation mask (`umask`) inspection and configuration."
---

POSIX / Unix user, group, and file mode creation mask (`umask`) inspection
and configuration.

Available on native `vjs` (`vaeljs`) and `vjs-lite` (`vaeljs-lite`) runtimes
on Unix hosts. On non-Unix platforms (such as Windows), `isAvailable()`
returns `false` and OS-bound operations reject or throw with `.code` set to
`"VAEL_UNSUPPORTED_PLATFORM"`. Installs no globals.

<div class="vael-api-header-card">
  <div class="vael-api-header-row">
    <span class="vael-api-spec"><code>import ... from "vael:unix/user"</code></span>
    <div class="vael-api-pills"><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span> <span class="vael-pill vael-pill-v8">vjs (V8)</span> <span class="vael-pill vael-pill-lite">vjs-lite (QuickJS)</span></div>
  </div>
  <div class="vael-api-feature"><strong>Cargo feature:</strong> <code>vael-unix</code> (enabled by default in <code>vaeljs-core</code> and <code>vaeljs-lite-core</code>)</div>
  <div class="vael-api-note">Importable on all native OSes (<code>isAvailable()</code> returns <code>false</code> on Windows); not available on <code>wasm32</code>.</div>
</div>

## Example

```ts
import { euid, getPasswdSync, isAvailable, uid, umask } from "vael:unix/user";

if (isAvailable()) {
  console.log(uid(), euid(), umask().toString(8));
  console.log(getPasswdSync(uid())?.name);
}
```

<div class="vael-api-toc">
<div class="vael-api-toc-title">API Symbols</div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Functions (12)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#isavailable"><div class="vael-api-toc-name"><code>isAvailable</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Return <code>true</code> when POSIX user/group/umask primitives are supported on the host platform (<code>false</code> on Windows).</div></a>
<a class="vael-api-toc-item" href="#uid"><div class="vael-api-toc-name"><code>uid</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Return the real user ID (<code>getuid()</code>) of the caller.</div></a>
<a class="vael-api-toc-item" href="#euid"><div class="vael-api-toc-name"><code>euid</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Return the effective user ID (<code>geteuid()</code>) of the caller.</div></a>
<a class="vael-api-toc-item" href="#gid"><div class="vael-api-toc-name"><code>gid</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Return the real group ID (<code>getgid()</code>) of the caller.</div></a>
<a class="vael-api-toc-item" href="#egid"><div class="vael-api-toc-name"><code>egid</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Return the effective group ID (<code>getegid()</code>) of the caller.</div></a>
<a class="vael-api-toc-item" href="#groups"><div class="vael-api-toc-name"><code>groups</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Asynchronously return the supplementary group IDs (<code>getgroups()</code>) of the calling task.</div></a>
<a class="vael-api-toc-item" href="#groupssync"><div class="vael-api-toc-name"><code>groupsSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Synchronously return the supplementary group IDs (<code>getgroups()</code>) of the calling task.</div></a>
<a class="vael-api-toc-item" href="#getpasswd"><div class="vael-api-toc-name"><code>getPasswd</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Asynchronously look up a POSIX <code>passwd</code> entry by numeric UID or username using thread-safe <code>getpwuid_r</code> / <code>getpwnam_r</code>.</div></a>
<a class="vael-api-toc-item" href="#getpasswdsync"><div class="vael-api-toc-name"><code>getPasswdSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Synchronously look up a POSIX <code>passwd</code> entry by numeric UID or username using thread-safe <code>getpwuid_r</code> / <code>getpwnam_r</code>.</div></a>
<a class="vael-api-toc-item" href="#getgroup"><div class="vael-api-toc-name"><code>getGroup</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Asynchronously look up a POSIX <code>group</code> entry by numeric GID or group name using thread-safe <code>getgrgid_r</code> / <code>getgrnam_r</code>.</div></a>
<a class="vael-api-toc-item" href="#getgroupsync"><div class="vael-api-toc-name"><code>getGroupSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Synchronously look up a POSIX <code>group</code> entry by numeric GID or group name using thread-safe <code>getgrgid_r</code> / <code>getgrnam_r</code>.</div></a>
<a class="vael-api-toc-item" href="#umask"><div class="vael-api-toc-name"><code>umask</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Read or update the file mode creation mask (<code>umask</code>).</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Interfaces (2)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#passwdentry"><div class="vael-api-toc-name"><code>PasswdEntry</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Decoded POSIX <code>passwd</code> database record returned by <code>getPasswd</code> / <code>getPasswdSync</code>.</div></a>
<a class="vael-api-toc-item" href="#groupentry"><div class="vael-api-toc-name"><code>GroupEntry</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Decoded POSIX <code>group</code> database record returned by <code>getGroup</code> / <code>getGroupSync</code>.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Type Aliases (1)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#unixusererrorcode"><div class="vael-api-toc-name"><code>UnixUserErrorCode</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Stable machine-readable error codes exposed on <code>Error.code</code> by <code>vael:unix/user</code>.</div></a>
</div></div>
</div>

## Functions

### isAvailable

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> isAvailable(): <span class="vael-tok-kw">boolean</span>;</code></pre>

Return `true` when POSIX user/group/umask primitives are supported on the
host platform (`false` on Windows).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code> — <code>true</code> on Unix hosts, <code>false</code> otherwise.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { isAvailable } from "vael:unix/user";

console.log("Unix user API available:", isAvailable());
```

### uid

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> uid(): <span class="vael-tok-kw">number</span>;</code></pre>

Return the real user ID (`getuid()`) of the caller.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code> — Numeric real UID.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when any argument is supplied.</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code> on non-Unix hosts.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { isAvailable, uid } from "vael:unix/user";

if (isAvailable()) {
  console.log("UID:", uid());
}
```

### euid

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> euid(): <span class="vael-tok-kw">number</span>;</code></pre>

Return the effective user ID (`geteuid()`) of the caller.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code> — Numeric effective UID.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when any argument is supplied.</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code> on non-Unix hosts.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { euid, isAvailable } from "vael:unix/user";

if (isAvailable()) {
  console.log("EUID:", euid());
}
```

### gid

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> gid(): <span class="vael-tok-kw">number</span>;</code></pre>

Return the real group ID (`getgid()`) of the caller.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code> — Numeric real GID.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when any argument is supplied.</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code> on non-Unix hosts.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { gid, isAvailable } from "vael:unix/user";

if (isAvailable()) {
  console.log("GID:", gid());
}
```

### egid

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> egid(): <span class="vael-tok-kw">number</span>;</code></pre>

Return the effective group ID (`getegid()`) of the caller.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code> — Numeric effective GID.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when any argument is supplied.</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code> on non-Unix hosts.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { egid, isAvailable } from "vael:unix/user";

if (isAvailable()) {
  console.log("EGID:", egid());
}
```

### groups

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> groups(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">number</span>[]&gt;;</code></pre>

Asynchronously return the supplementary group IDs (`getgroups()`) of the
calling task.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">number</span>[]&gt;</code> — Promise resolving to an array of numeric GIDs.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when any argument is supplied.</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code>, <code>&quot;VAEL_UNIX_LIMIT_EXCEEDED&quot;</code> (more than <code>65_536</code> supplementary groups), or <code>&quot;VAEL_UNIX_SYSTEM&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { groups, isAvailable } from "vael:unix/user";

if (isAvailable()) {
  console.log(await groups());
}
```

### groupsSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> groupsSync(): <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">number</span>[];</code></pre>

Synchronously return the supplementary group IDs (`getgroups()`) of the
calling task.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">number</span>[]</code> — Frozen array of numeric GIDs.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when any argument is supplied.</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code>, <code>&quot;VAEL_UNIX_LIMIT_EXCEEDED&quot;</code> (more than <code>65_536</code> supplementary groups), or <code>&quot;VAEL_UNIX_SYSTEM&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { groupsSync, isAvailable } from "vael:unix/user";

if (isAvailable()) {
  console.log(groupsSync());
}
```

### getPasswd

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> getPasswd(uidOrName: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">string</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#passwdentry">PasswdEntry</a> | <span class="vael-tok-kw">null</span>&gt;;</code></pre>

Asynchronously look up a POSIX `passwd` entry by numeric UID or username
using thread-safe `getpwuid_r` / `getpwnam_r`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>uidOrName</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">string</span></code></td><td>Numeric UID or account login name.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#passwdentry">PasswdEntry</a> | <span class="vael-tok-kw">null</span>&gt;</code> — Promise resolving to a <code>PasswdEntry</code>, or <code>null</code> if not found.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>uidOrName</code> is neither a number nor a string.</li><li><code>RangeError</code> — when <code>uidOrName</code> is a negative, non-integer, or out-of-range numeric UID (<code>0..=4294967295</code>).</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code>, <code>&quot;VAEL_UNIX_INVALID_INPUT&quot;</code> (empty username or NUL byte), <code>&quot;VAEL_UNIX_LIMIT_EXCEEDED&quot;</code> (libc record exceeds <code>1 MiB</code>), or <code>&quot;VAEL_UNIX_SYSTEM&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { getPasswd, isAvailable, uid } from "vael:unix/user";

if (isAvailable()) {
  const entry = await getPasswd(uid());
  console.log(entry?.shell);
}
```

### getPasswdSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> getPasswdSync(uidOrName: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#passwdentry">PasswdEntry</a> | <span class="vael-tok-kw">null</span>;</code></pre>

Synchronously look up a POSIX `passwd` entry by numeric UID or username
using thread-safe `getpwuid_r` / `getpwnam_r`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>uidOrName</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">string</span></code></td><td>Numeric UID or account login name.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#passwdentry">PasswdEntry</a> | <span class="vael-tok-kw">null</span></code> — <code>PasswdEntry</code>, or <code>null</code> if not found.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>uidOrName</code> is neither a number nor a string.</li><li><code>RangeError</code> — when <code>uidOrName</code> is a negative, non-integer, or out-of-range numeric UID (<code>0..=4294967295</code>).</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code>, <code>&quot;VAEL_UNIX_INVALID_INPUT&quot;</code> (empty username or NUL byte), <code>&quot;VAEL_UNIX_LIMIT_EXCEEDED&quot;</code> (libc record exceeds <code>1 MiB</code>), or <code>&quot;VAEL_UNIX_SYSTEM&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { getPasswdSync, isAvailable, uid } from "vael:unix/user";

if (isAvailable()) {
  console.log(getPasswdSync(uid())?.dir);
}
```

### getGroup

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> getGroup(gidOrName: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">string</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#groupentry">GroupEntry</a> | <span class="vael-tok-kw">null</span>&gt;;</code></pre>

Asynchronously look up a POSIX `group` entry by numeric GID or group name
using thread-safe `getgrgid_r` / `getgrnam_r`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>gidOrName</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">string</span></code></td><td>Numeric GID or group name.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#groupentry">GroupEntry</a> | <span class="vael-tok-kw">null</span>&gt;</code> — Promise resolving to a <code>GroupEntry</code>, or <code>null</code> if not found.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>gidOrName</code> is neither a number nor a string.</li><li><code>RangeError</code> — when <code>gidOrName</code> is a negative, non-integer, or out-of-range numeric GID (<code>0..=4294967295</code>).</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code>, <code>&quot;VAEL_UNIX_INVALID_INPUT&quot;</code> (empty group name or NUL byte), <code>&quot;VAEL_UNIX_LIMIT_EXCEEDED&quot;</code> (libc buffer exceeds <code>1 MiB</code> or <code>gr_mem</code> exceeds <code>65_536</code> members), or <code>&quot;VAEL_UNIX_SYSTEM&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { getGroup, gid, isAvailable } from "vael:unix/user";

if (isAvailable()) {
  const entry = await getGroup(gid());
  console.log(entry?.name);
}
```

### getGroupSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> getGroupSync(gidOrName: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#groupentry">GroupEntry</a> | <span class="vael-tok-kw">null</span>;</code></pre>

Synchronously look up a POSIX `group` entry by numeric GID or group name
using thread-safe `getgrgid_r` / `getgrnam_r`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>gidOrName</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">string</span></code></td><td>Numeric GID or group name.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#groupentry">GroupEntry</a> | <span class="vael-tok-kw">null</span></code> — <code>GroupEntry</code>, or <code>null</code> if not found.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>gidOrName</code> is neither a number nor a string.</li><li><code>RangeError</code> — when <code>gidOrName</code> is a negative, non-integer, or out-of-range numeric GID (<code>0..=4294967295</code>).</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code>, <code>&quot;VAEL_UNIX_INVALID_INPUT&quot;</code> (empty group name or NUL byte), <code>&quot;VAEL_UNIX_LIMIT_EXCEEDED&quot;</code> (libc buffer exceeds <code>1 MiB</code> or <code>gr_mem</code> exceeds <code>65_536</code> members), or <code>&quot;VAEL_UNIX_SYSTEM&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { getGroupSync, gid, isAvailable } from "vael:unix/user";

if (isAvailable()) {
  console.log(getGroupSync(gid())?.members);
}
```

### umask

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> umask(mask?: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">number</span>;</code></pre>

Read or update the file mode creation mask (`umask`).

When `mask` is omitted, reads and restores the current mask under a
synchronization lock without widening permissions. When `mask` is provided
(`0o000..=0o777`), applies it and returns the previous mask.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>mask</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Optional octal permission bits (<code>0o000..=0o777</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code> — Previous (or current, when <code>mask</code> is omitted) umask value.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>mask</code> is provided and is not a number.</li><li><code>RangeError</code> — when <code>mask</code> is negative, non-integer, or non-finite.</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code> or <code>&quot;VAEL_UNIX_INVALID_INPUT&quot;</code> (<code>mask</code> sets bits outside <code>0o000..=0o777</code>).</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { isAvailable, umask } from "vael:unix/user";

if (isAvailable()) {
  const current = umask();
  console.log("Current umask:", current.toString(8));
}
```

## Interfaces

### PasswdEntry

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> PasswdEntry {
  <span class="vael-tok-kw">readonly</span> name: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> uid: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> gid: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> gecos: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;
  <span class="vael-tok-kw">readonly</span> dir: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> shell: <span class="vael-tok-kw">string</span>;
}</code></pre>

Decoded POSIX `passwd` database record returned by `getPasswd` /
`getPasswdSync`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>name</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Account login name.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>uid</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Numeric POSIX user ID.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>gid</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Numeric primary group ID.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>gecos</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span></code></td><td>GECOS / display info string, or <code>null</code> when empty.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>dir</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>User home directory path.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>shell</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Login shell path.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr></tbody></table></div>

### GroupEntry

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> GroupEntry {
  <span class="vael-tok-kw">readonly</span> name: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> gid: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> members: <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[];
}</code></pre>

Decoded POSIX `group` database record returned by `getGroup` /
`getGroupSync`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>name</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Group name.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>gid</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Numeric POSIX group ID.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>members</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[]</code></td><td>Supplementary member account names listed in <code>gr_mem</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr></tbody></table></div>

## Type Aliases

### UnixUserErrorCode

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> UnixUserErrorCode =
  | <span class="vael-tok-str">&quot;VAEL_UNSUPPORTED_PLATFORM&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_UNIX_INVALID_INPUT&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_UNIX_NOT_FOUND&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_UNIX_PERMISSION_DENIED&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_UNIX_LIMIT_EXCEEDED&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_UNIX_SYSTEM&quot;</span>;</code></pre>

Stable machine-readable error codes exposed on `Error.code` by
`vael:unix/user`.
