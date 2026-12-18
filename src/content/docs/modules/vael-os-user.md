---
title: "vael:os/user"
description: "Operating system user, group, and privilege elevation queries."
---

Operating system user, group, and privilege elevation queries.

Available on native `vjs` (`vaeljs`) and `vjs-lite` (`vaeljs-lite`) runtimes
(not exposed in `wasm32` or `virtual-fs` sandboxes). Backed by thread-safe
reentrant POSIX `getpw*_r`/`getgr*_r`/`getgroups`/`getgrouplist`/`geteuid` on
Unix and Win32 access token and account SID APIs on Windows. Installs no
globals.

<div class="vael-api-header-card">
  <div class="vael-api-header-row">
    <span class="vael-api-spec"><code>import ... from "vael:os/user"</code></span>
    <div class="vael-api-pills"><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span> <span class="vael-pill vael-pill-v8">vjs (V8)</span> <span class="vael-pill vael-pill-lite">vjs-lite (QuickJS)</span></div>
  </div>
  <div class="vael-api-feature"><strong>Cargo feature:</strong> Always enabled in <code>vaeljs-core</code>; <code>vael-os</code> (default) in <code>vaeljs-lite-core</code></div>
  <div class="vael-api-note">Native <code>vjs</code> and <code>vjs-lite</code> only; not available on <code>wasm32</code> / <code>virtual-fs</code>.</div>
</div>

## Example

```ts
import { current, groups, isElevated, lookup, lookupGroup } from "vael:os/user";

const me = current();
console.log(me.username, isElevated(), groups().length);
console.log(lookup(me.username)?.username, lookupGroup("root"));
```

<div class="vael-api-toc">
<div class="vael-api-toc-title">API Symbols</div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Functions (9)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#current"><div class="vael-api-toc-name"><code>current</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Return the current effective OS user as a frozen <code>OsUser</code> record.</div></a>
<a class="vael-api-toc-item" href="#lookup"><div class="vael-api-toc-name"><code>lookup</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Look up a user account by username, numeric UID (Unix), or SID / <code>DOMAIN\user</code> (Windows).</div></a>
<a class="vael-api-toc-item" href="#lookupgroup"><div class="vael-api-toc-name"><code>lookupGroup</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Look up a group by group name, numeric GID (Unix), or SID / <code>DOMAIN\group</code> (Windows).</div></a>
<a class="vael-api-toc-item" href="#groups"><div class="vael-api-toc-name"><code>groups</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Return the primary and supplementary groups for the current effective user or the specified <code>username</code>.</div></a>
<a class="vael-api-toc-item" href="#currentasync"><div class="vael-api-toc-name"><code>currentAsync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Off-thread variant of current. NSS lookups do not run on the JS thread.</div></a>
<a class="vael-api-toc-item" href="#lookupasync"><div class="vael-api-toc-name"><code>lookupAsync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Off-thread variant of lookup. Windows numeric ids return null; use a name or SID.</div></a>
<a class="vael-api-toc-item" href="#lookupgroupasync"><div class="vael-api-toc-name"><code>lookupGroupAsync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Off-thread variant of lookupGroup.</div></a>
<a class="vael-api-toc-item" href="#groupsasync"><div class="vael-api-toc-name"><code>groupsAsync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Off-thread variant of groups. Returns OsGroup records, not the number[] from vael:unix/user.groups.</div></a>
<a class="vael-api-toc-item" href="#iselevated"><div class="vael-api-toc-name"><code>isElevated</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Return <code>true</code> when the caller is running with elevated privileges (<code>geteuid() === 0</code> on Unix; <code>TokenElevation</code> on Windows).</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Interfaces (2)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#osgroup"><div class="vael-api-toc-name"><code>OsGroup</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Frozen operating system group descriptor.</div></a>
<a class="vael-api-toc-item" href="#osuser"><div class="vael-api-toc-name"><code>OsUser</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Frozen operating system user descriptor.</div></a>
</div></div>
</div>

## Functions

### current

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> current(): <a class="vael-type-link" href="#osuser">OsUser</a>;</code></pre>

Return the current effective OS user as a frozen `OsUser` record.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#osuser">OsUser</a></code> — Frozen <code>OsUser</code> record for the effective caller.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when any argument is supplied.</li><li><code>Error</code> — when the host user lookup fails.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { current } from "vael:os/user";

const me = current();
console.log(me.username, me.uid, me.sid);
```

### lookup

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> lookup(nameOrId: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span>): <a class="vael-type-link" href="#osuser">OsUser</a> | <span class="vael-tok-kw">null</span>;</code></pre>

Look up a user account by username, numeric UID (Unix), or SID /
`DOMAIN\user` (Windows).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>nameOrId</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span></code></td><td>Username, numeric UID, or Windows SID string (<code>&quot;S-1-...&quot;</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#osuser">OsUser</a> | <span class="vael-tok-kw">null</span></code> — Frozen <code>OsUser</code> record, or <code>null</code> if no matching account exists.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>nameOrId</code> is not a string or number, or contains NUL bytes.</li><li><code>RangeError</code> — when <code>nameOrId</code> is not a non-negative 32-bit integer.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { current, lookup } from "vael:os/user";

const me = current();
console.log(lookup(me.username)?.username);
```

### lookupGroup

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> lookupGroup(nameOrId: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span>): <a class="vael-type-link" href="#osgroup">OsGroup</a> | <span class="vael-tok-kw">null</span>;</code></pre>

Look up a group by group name, numeric GID (Unix), or SID /
`DOMAIN\group` (Windows).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>nameOrId</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span></code></td><td>Group name, numeric GID, or Windows SID string (<code>&quot;S-1-...&quot;</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#osgroup">OsGroup</a> | <span class="vael-tok-kw">null</span></code> — Frozen <code>OsGroup</code> record, or <code>null</code> if no matching group exists.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>nameOrId</code> is not a string or number, or contains NUL bytes.</li><li><code>RangeError</code> — when <code>nameOrId</code> is not a non-negative 32-bit integer.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { current, lookupGroup } from "vael:os/user";

const pg = current().primaryGroup;
console.log(pg ? lookupGroup(pg.name)?.name : null);
```

### groups

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> groups(username?: <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#osgroup">OsGroup</a>[];</code></pre>

Return the primary and supplementary groups for the current effective user
or the specified `username`.

On Windows, group enumeration inspects the active Win32 access token
(`TokenGroups`) and therefore only returns groups when `username` is
omitted or matches the current token user (by account name,
`DOMAIN\username`, or SID); queries for any other account return `[]`
(full local group enumeration lives in `vael:win32/accounts`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>username</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Optional username; defaults to the current effective user.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#osgroup">OsGroup</a>[]</code> — Frozen array of frozen <code>OsGroup</code> records (empty if <code>username</code> does not exist, or on Windows when <code>username</code> is not the current token user).</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>username</code> is provided and is not a string (or contains NUL bytes).</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { groups } from "vael:os/user";

for (const grp of groups()) {
  console.log(grp.name);
}
```

### currentAsync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> currentAsync(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#osuser">OsUser</a>&gt;;</code></pre>

Off-thread variant of current. NSS lookups do not run on the JS thread.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#osuser">OsUser</a>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { currentAsync } from "vael:os/user";
console.log((await currentAsync()).username);
```

### lookupAsync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> lookupAsync(nameOrId: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#osuser">OsUser</a> | <span class="vael-tok-kw">null</span>&gt;;</code></pre>

Off-thread variant of lookup. Windows numeric ids return null; use a name or SID.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>nameOrId</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#osuser">OsUser</a> | <span class="vael-tok-kw">null</span>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { lookupAsync } from "vael:os/user";
console.log(await lookupAsync("root"));
```

### lookupGroupAsync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> lookupGroupAsync(nameOrId: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#osgroup">OsGroup</a> | <span class="vael-tok-kw">null</span>&gt;;</code></pre>

Off-thread variant of lookupGroup.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>nameOrId</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#osgroup">OsGroup</a> | <span class="vael-tok-kw">null</span>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { lookupGroupAsync } from "vael:os/user";
console.log(await lookupGroupAsync("wheel"));
```

### groupsAsync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> groupsAsync(username?: <span class="vael-tok-kw">string</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#osgroup">OsGroup</a>[]&gt;;</code></pre>

Off-thread variant of groups. Returns OsGroup records, not the number[]
from vael:unix/user.groups.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>username</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#osgroup">OsGroup</a>[]&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { groupsAsync } from "vael:os/user";
console.log((await groupsAsync()).length);
```

### isElevated

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> isElevated(): <span class="vael-tok-kw">boolean</span>;</code></pre>

Return `true` when the caller is running with elevated privileges
(`geteuid() === 0` on Unix; `TokenElevation` on Windows).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code> — <code>true</code> if elevated, <code>false</code> otherwise.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when any argument is supplied.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { isElevated } from "vael:os/user";

console.log(`Elevated: ${isElevated()}`);
```

## Interfaces

### OsGroup

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> OsGroup {
  <span class="vael-tok-kw">readonly</span> name: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> gid: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span>;
  <span class="vael-tok-kw">readonly</span> sid: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;
  <span class="vael-tok-kw">readonly</span> domain: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;
}</code></pre>

Frozen operating system group descriptor.

On Unix, `gid` is populated and `sid`/`domain` are `null`. On Windows,
`sid` and `domain` are populated when available and `gid` is `null`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>name</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Group account name (or numeric/SID fallback if unmapped).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>gid</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span></code></td><td>Numeric POSIX group ID, or <code>null</code> on Windows.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>sid</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span></code></td><td>Windows Security Identifier string (<code>&quot;S-1-...&quot;</code>), or <code>null</code> on Unix.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>domain</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span></code></td><td>Windows account domain name, or <code>null</code> on Unix / when unavailable.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr></tbody></table></div>

### OsUser

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> OsUser {
  <span class="vael-tok-kw">readonly</span> username: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> uid: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span>;
  <span class="vael-tok-kw">readonly</span> gid: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span>;
  <span class="vael-tok-kw">readonly</span> sid: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;
  <span class="vael-tok-kw">readonly</span> domain: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;
  <span class="vael-tok-kw">readonly</span> fullName: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;
  <span class="vael-tok-kw">readonly</span> homeDir: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;
  <span class="vael-tok-kw">readonly</span> shell: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;
  <span class="vael-tok-kw">readonly</span> primaryGroup: <a class="vael-type-link" href="#osgroup">OsGroup</a> | <span class="vael-tok-kw">null</span>;
}</code></pre>

Frozen operating system user descriptor.

On Unix, `uid`, `gid`, `homeDir`, `shell`, and `primaryGroup` are
populated from the system user database. On Windows, `sid`, `domain`,
`homeDir`, and `primaryGroup` are populated from the active access token and
account directory.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>username</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Login or account username.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>uid</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span></code></td><td>Numeric POSIX user ID, or <code>null</code> on Windows.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>gid</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span></code></td><td>Numeric POSIX primary group ID, or <code>null</code> on Windows.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>sid</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span></code></td><td>Windows user SID string (<code>&quot;S-1-...&quot;</code>), or <code>null</code> on Unix.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>domain</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span></code></td><td>Windows account domain name, or <code>null</code> on Unix / when unavailable.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>fullName</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span></code></td><td>Display or GECOS full name, or <code>null</code> when unavailable.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>homeDir</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span></code></td><td>User home directory path, or <code>null</code> when unavailable.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>shell</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span></code></td><td>Login shell path on Unix, or <code>null</code> on Windows / when unavailable.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>primaryGroup</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#osgroup">OsGroup</a> | <span class="vael-tok-kw">null</span></code></td><td>Primary group descriptor, or <code>null</code> when unavailable.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr></tbody></table></div>
