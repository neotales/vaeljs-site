---
title: "vael:win32/accounts"
description: "Local Windows user and group management (`NetAPI32.dll`)."
---

Local Windows user and group management (`NetAPI32.dll`).

Available on native `vjs` (`vaeljs`) and `vjs-lite` (`vaeljs-lite`) runtimes
(not exposed in `wasm32` or `virtual-fs` sandboxes). On non-Windows hosts,
`isAvailable()` returns `false` and account operations reject/throw with
`code: "VAEL_UNSUPPORTED_PLATFORM"`. Enforces strict SAM username/groupname
validation and scrubs password strings. Installs no globals.

<div class="vael-api-header-card">
  <div class="vael-api-header-row">
    <span class="vael-api-spec"><code>import ... from "vael:win32/accounts"</code></span>
    <div class="vael-api-pills"><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span> <span class="vael-pill vael-pill-v8">vjs (V8)</span> <span class="vael-pill vael-pill-lite">vjs-lite (QuickJS)</span></div>
  </div>
  <div class="vael-api-feature"><strong>Cargo feature:</strong> <code>vael-win32</code> (enabled by default in <code>vaeljs-core</code> and <code>vaeljs-lite-core</code>)</div>
  <div class="vael-api-note">Importable on all native OSes (<code>isAvailable()</code> returns <code>false</code> and operations throw <code>VAEL_UNSUPPORTED_PLATFORM</code> off Windows); not available on <code>wasm32</code>.</div>
</div>

## Example

```ts
import { getUser, isAvailable, listGroups, listUsers } from "vael:win32/accounts";

if (isAvailable()) {
  const users = await listUsers();
  const groups = await listGroups();
  console.log(users.length, groups.length, await getUser("Administrator"));
}
```

<div class="vael-api-toc">
<div class="vael-api-toc-title">API Symbols</div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Functions (25)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#isavailable"><div class="vael-api-toc-name"><code>isAvailable</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Return <code>true</code> when running on Windows where <code>NetAPI32</code> local account APIs are available.</div></a>
<a class="vael-api-toc-item" href="#listusers"><div class="vael-api-toc-name"><code>listUsers</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Asynchronously enumerate local Windows user accounts.</div></a>
<a class="vael-api-toc-item" href="#listuserssync"><div class="vael-api-toc-name"><code>listUsersSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Synchronously enumerate local Windows user accounts.</div></a>
<a class="vael-api-toc-item" href="#getuser"><div class="vael-api-toc-name"><code>getUser</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Asynchronously look up a single local Windows user by name (<code>null</code> if missing).</div></a>
<a class="vael-api-toc-item" href="#getusersync"><div class="vael-api-toc-name"><code>getUserSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Synchronously look up a single local Windows user by name (<code>null</code> if missing).</div></a>
<a class="vael-api-toc-item" href="#createuser"><div class="vael-api-toc-name"><code>createUser</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Asynchronously create a local Windows user account.</div></a>
<a class="vael-api-toc-item" href="#createusersync"><div class="vael-api-toc-name"><code>createUserSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Synchronously create a local Windows user account.</div></a>
<a class="vael-api-toc-item" href="#updateuser"><div class="vael-api-toc-name"><code>updateUser</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Asynchronously update properties of an existing local Windows user.</div></a>
<a class="vael-api-toc-item" href="#updateusersync"><div class="vael-api-toc-name"><code>updateUserSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Synchronously update properties of an existing local Windows user.</div></a>
<a class="vael-api-toc-item" href="#deleteuser"><div class="vael-api-toc-name"><code>deleteUser</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Asynchronously delete a local Windows user account.</div></a>
<a class="vael-api-toc-item" href="#deleteusersync"><div class="vael-api-toc-name"><code>deleteUserSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Synchronously delete a local Windows user account.</div></a>
<a class="vael-api-toc-item" href="#listgroups"><div class="vael-api-toc-name"><code>listGroups</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Asynchronously enumerate local Windows groups.</div></a>
<a class="vael-api-toc-item" href="#listgroupssync"><div class="vael-api-toc-name"><code>listGroupsSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Synchronously enumerate local Windows groups.</div></a>
<a class="vael-api-toc-item" href="#getgroup"><div class="vael-api-toc-name"><code>getGroup</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Asynchronously look up a single local Windows group by name (<code>null</code> if missing).</div></a>
<a class="vael-api-toc-item" href="#getgroupsync"><div class="vael-api-toc-name"><code>getGroupSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Synchronously look up a single local Windows group by name (<code>null</code> if missing).</div></a>
<a class="vael-api-toc-item" href="#creategroup"><div class="vael-api-toc-name"><code>createGroup</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Asynchronously create a local Windows group.</div></a>
<a class="vael-api-toc-item" href="#creategroupsync"><div class="vael-api-toc-name"><code>createGroupSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Synchronously create a local Windows group.</div></a>
<a class="vael-api-toc-item" href="#deletegroup"><div class="vael-api-toc-name"><code>deleteGroup</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Asynchronously delete a local Windows group.</div></a>
<a class="vael-api-toc-item" href="#deletegroupsync"><div class="vael-api-toc-name"><code>deleteGroupSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Synchronously delete a local Windows group.</div></a>
<a class="vael-api-toc-item" href="#listgroupmembers"><div class="vael-api-toc-name"><code>listGroupMembers</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Asynchronously list members of a local Windows group.</div></a>
<a class="vael-api-toc-item" href="#listgroupmemberssync"><div class="vael-api-toc-name"><code>listGroupMembersSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Synchronously list members of a local Windows group.</div></a>
<a class="vael-api-toc-item" href="#addgroupmember"><div class="vael-api-toc-name"><code>addGroupMember</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Asynchronously add a user or domain account to a local Windows group.</div></a>
<a class="vael-api-toc-item" href="#addgroupmembersync"><div class="vael-api-toc-name"><code>addGroupMemberSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Synchronously add a user or domain account to a local Windows group.</div></a>
<a class="vael-api-toc-item" href="#removegroupmember"><div class="vael-api-toc-name"><code>removeGroupMember</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Asynchronously remove a user or domain account from a local Windows group.</div></a>
<a class="vael-api-toc-item" href="#removegroupmembersync"><div class="vael-api-toc-name"><code>removeGroupMemberSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Synchronously remove a user or domain account from a local Windows group.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Interfaces (5)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#localuserinfo"><div class="vael-api-toc-name"><code>LocalUserInfo</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Local Windows user account descriptor.</div></a>
<a class="vael-api-toc-item" href="#createuseroptions"><div class="vael-api-toc-name"><code>CreateUserOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Options for creating a local Windows user account via <code>createUser</code>.</div></a>
<a class="vael-api-toc-item" href="#updateuseroptions"><div class="vael-api-toc-name"><code>UpdateUserOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Partial update options for <code>updateUser</code> / <code>updateUserSync</code>.</div></a>
<a class="vael-api-toc-item" href="#localgroupinfo"><div class="vael-api-toc-name"><code>LocalGroupInfo</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Local Windows group descriptor.</div></a>
<a class="vael-api-toc-item" href="#localgroupmember"><div class="vael-api-toc-name"><code>LocalGroupMember</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Local group membership descriptor (<code>DOMAIN\Account</code>).</div></a>
</div></div>
</div>

## Functions

### isAvailable

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> isAvailable(): <span class="vael-tok-kw">boolean</span>;</code></pre>

Return `true` when running on Windows where `NetAPI32` local account APIs
are available.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code> — <code>true</code> on Windows, <code>false</code> otherwise.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { isAvailable } from "vael:win32/accounts";

console.log(isAvailable());
```

### listUsers

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> listUsers(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#localuserinfo">LocalUserInfo</a>[]&gt;;</code></pre>

Asynchronously enumerate local Windows user accounts.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#localuserinfo">LocalUserInfo</a>[]&gt;</code> — Array of local user descriptors.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — if argument types are invalid or an options object is a <code>Proxy</code>.</li><li><code>Error</code> — with <code>code: &quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code> on non-Windows hosts, <code>&quot;VAEL_WIN32_INVALID_ARGUMENT&quot;</code> on invalid SAM username/group name, <code>&quot;VAEL_WIN32_ACCESS_DENIED&quot;</code> when administrator privileges are required, <code>&quot;VAEL_WIN32_NOT_FOUND&quot;</code> when the target user or group does not exist, <code>&quot;VAEL_WIN32_LIMIT_EXCEEDED&quot;</code> if enumeration exceeds bounds, or <code>&quot;VAEL_WIN32_SYSTEM&quot;</code> on <code>NetAPI32</code> failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { listUsers } from "vael:win32/accounts";

const users = await listUsers();
console.log(users.map((u) => u.name));
```

### listUsersSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> listUsersSync(): <span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#localuserinfo">LocalUserInfo</a>[];</code></pre>

Synchronously enumerate local Windows user accounts.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#localuserinfo">LocalUserInfo</a>[]</code> — Array of local user descriptors.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — if argument types are invalid or an options object is a <code>Proxy</code>.</li><li><code>Error</code> — with <code>code: &quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code> on non-Windows hosts, <code>&quot;VAEL_WIN32_INVALID_ARGUMENT&quot;</code> on invalid SAM username/group name, <code>&quot;VAEL_WIN32_ACCESS_DENIED&quot;</code> when administrator privileges are required, <code>&quot;VAEL_WIN32_NOT_FOUND&quot;</code> when the target user or group does not exist, <code>&quot;VAEL_WIN32_LIMIT_EXCEEDED&quot;</code> if enumeration exceeds bounds, or <code>&quot;VAEL_WIN32_SYSTEM&quot;</code> on <code>NetAPI32</code> failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { listUsersSync } from "vael:win32/accounts";

console.log(listUsersSync().length);
```

### getUser

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> getUser(name: <span class="vael-tok-kw">string</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#localuserinfo">LocalUserInfo</a> | <span class="vael-tok-kw">null</span>&gt;;</code></pre>

Asynchronously look up a single local Windows user by name (`null` if missing).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>SAM username.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#localuserinfo">LocalUserInfo</a> | <span class="vael-tok-kw">null</span>&gt;</code> — User descriptor, or <code>null</code> if not found.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — if argument types are invalid or an options object is a <code>Proxy</code>.</li><li><code>Error</code> — with <code>code: &quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code> on non-Windows hosts, <code>&quot;VAEL_WIN32_INVALID_ARGUMENT&quot;</code> on invalid SAM username/group name, <code>&quot;VAEL_WIN32_ACCESS_DENIED&quot;</code> when administrator privileges are required, <code>&quot;VAEL_WIN32_NOT_FOUND&quot;</code> when the target user or group does not exist, <code>&quot;VAEL_WIN32_LIMIT_EXCEEDED&quot;</code> if enumeration exceeds bounds, or <code>&quot;VAEL_WIN32_SYSTEM&quot;</code> on <code>NetAPI32</code> failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { getUser } from "vael:win32/accounts";

console.log(await getUser("Administrator"));
```

### getUserSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> getUserSync(name: <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#localuserinfo">LocalUserInfo</a> | <span class="vael-tok-kw">null</span>;</code></pre>

Synchronously look up a single local Windows user by name (`null` if missing).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>SAM username.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#localuserinfo">LocalUserInfo</a> | <span class="vael-tok-kw">null</span></code> — User descriptor, or <code>null</code> if not found.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — if argument types are invalid or an options object is a <code>Proxy</code>.</li><li><code>Error</code> — with <code>code: &quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code> on non-Windows hosts, <code>&quot;VAEL_WIN32_INVALID_ARGUMENT&quot;</code> on invalid SAM username/group name, <code>&quot;VAEL_WIN32_ACCESS_DENIED&quot;</code> when administrator privileges are required, <code>&quot;VAEL_WIN32_NOT_FOUND&quot;</code> when the target user or group does not exist, <code>&quot;VAEL_WIN32_LIMIT_EXCEEDED&quot;</code> if enumeration exceeds bounds, or <code>&quot;VAEL_WIN32_SYSTEM&quot;</code> on <code>NetAPI32</code> failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { getUserSync } from "vael:win32/accounts";

console.log(getUserSync("Guest")?.disabled);
```

### createUser

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> createUser(options: <a class="vael-type-link" href="#createuseroptions">CreateUserOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Asynchronously create a local Windows user account.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#createuseroptions">CreateUserOptions</a></code></td><td>Account creation parameters.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — if argument types are invalid or an options object is a <code>Proxy</code>.</li><li><code>Error</code> — with <code>code: &quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code> on non-Windows hosts, <code>&quot;VAEL_WIN32_INVALID_ARGUMENT&quot;</code> on invalid SAM username/group name, <code>&quot;VAEL_WIN32_ACCESS_DENIED&quot;</code> when administrator privileges are required, <code>&quot;VAEL_WIN32_NOT_FOUND&quot;</code> when the target user or group does not exist, <code>&quot;VAEL_WIN32_ALREADY_EXISTS&quot;</code> when creating an existing user or group, <code>&quot;VAEL_WIN32_LIMIT_EXCEEDED&quot;</code> if enumeration exceeds bounds, or <code>&quot;VAEL_WIN32_SYSTEM&quot;</code> on <code>NetAPI32</code> failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createUser } from "vael:win32/accounts";

await createUser({
  name: "vael_runner",
  password: "ChangeMe!12345",
  comment: "Automation account",
  dontExpirePassword: true,
});
```

### createUserSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> createUserSync(options: <a class="vael-type-link" href="#createuseroptions">CreateUserOptions</a>): <span class="vael-tok-kw">void</span>;</code></pre>

Synchronously create a local Windows user account.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#createuseroptions">CreateUserOptions</a></code></td><td>Account creation parameters.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — if argument types are invalid or an options object is a <code>Proxy</code>.</li><li><code>Error</code> — with <code>code: &quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code> on non-Windows hosts, <code>&quot;VAEL_WIN32_INVALID_ARGUMENT&quot;</code> on invalid SAM username/group name, <code>&quot;VAEL_WIN32_ACCESS_DENIED&quot;</code> when administrator privileges are required, <code>&quot;VAEL_WIN32_NOT_FOUND&quot;</code> when the target user or group does not exist, <code>&quot;VAEL_WIN32_ALREADY_EXISTS&quot;</code> when creating an existing user or group, <code>&quot;VAEL_WIN32_LIMIT_EXCEEDED&quot;</code> if enumeration exceeds bounds, or <code>&quot;VAEL_WIN32_SYSTEM&quot;</code> on <code>NetAPI32</code> failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createUserSync } from "vael:win32/accounts";

createUserSync({ name: "vael_runner", password: "ChangeMe!12345", disabled: true });
```

### updateUser

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> updateUser(name: <span class="vael-tok-kw">string</span>, options: <a class="vael-type-link" href="#updateuseroptions">UpdateUserOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Asynchronously update properties of an existing local Windows user.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>SAM username.</td></tr><tr><td><code>options</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#updateuseroptions">UpdateUserOptions</a></code></td><td>Fields to update.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — if argument types are invalid or an options object is a <code>Proxy</code>.</li><li><code>Error</code> — with <code>code: &quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code> on non-Windows hosts, <code>&quot;VAEL_WIN32_INVALID_ARGUMENT&quot;</code> on invalid SAM username/group name, <code>&quot;VAEL_WIN32_ACCESS_DENIED&quot;</code> when administrator privileges are required, <code>&quot;VAEL_WIN32_NOT_FOUND&quot;</code> when the target user or group does not exist, <code>&quot;VAEL_WIN32_LIMIT_EXCEEDED&quot;</code> if enumeration exceeds bounds, or <code>&quot;VAEL_WIN32_SYSTEM&quot;</code> on <code>NetAPI32</code> failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { updateUser } from "vael:win32/accounts";

await updateUser("vael_runner", { disabled: false, comment: "Active runner" });
```

### updateUserSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> updateUserSync(name: <span class="vael-tok-kw">string</span>, options: <a class="vael-type-link" href="#updateuseroptions">UpdateUserOptions</a>): <span class="vael-tok-kw">void</span>;</code></pre>

Synchronously update properties of an existing local Windows user.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>SAM username.</td></tr><tr><td><code>options</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#updateuseroptions">UpdateUserOptions</a></code></td><td>Fields to update.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — if argument types are invalid or an options object is a <code>Proxy</code>.</li><li><code>Error</code> — with <code>code: &quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code> on non-Windows hosts, <code>&quot;VAEL_WIN32_INVALID_ARGUMENT&quot;</code> on invalid SAM username/group name, <code>&quot;VAEL_WIN32_ACCESS_DENIED&quot;</code> when administrator privileges are required, <code>&quot;VAEL_WIN32_NOT_FOUND&quot;</code> when the target user or group does not exist, <code>&quot;VAEL_WIN32_LIMIT_EXCEEDED&quot;</code> if enumeration exceeds bounds, or <code>&quot;VAEL_WIN32_SYSTEM&quot;</code> on <code>NetAPI32</code> failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { updateUserSync } from "vael:win32/accounts";

updateUserSync("vael_runner", { disabled: true });
```

### deleteUser

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> deleteUser(name: <span class="vael-tok-kw">string</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;;</code></pre>

Asynchronously delete a local Windows user account.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>SAM username.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;</code> — <code>true</code> if deleted, <code>false</code> if absent.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — if argument types are invalid or an options object is a <code>Proxy</code>.</li><li><code>Error</code> — with <code>code: &quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code> on non-Windows hosts, <code>&quot;VAEL_WIN32_INVALID_ARGUMENT&quot;</code> on invalid SAM username/group name, <code>&quot;VAEL_WIN32_ACCESS_DENIED&quot;</code> when administrator privileges are required, <code>&quot;VAEL_WIN32_NOT_FOUND&quot;</code> when the target user or group does not exist, <code>&quot;VAEL_WIN32_LIMIT_EXCEEDED&quot;</code> if enumeration exceeds bounds, or <code>&quot;VAEL_WIN32_SYSTEM&quot;</code> on <code>NetAPI32</code> failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { deleteUser } from "vael:win32/accounts";

console.log(await deleteUser("vael_runner"));
```

### deleteUserSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> deleteUserSync(name: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">boolean</span>;</code></pre>

Synchronously delete a local Windows user account.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>SAM username.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code> — <code>true</code> if deleted, <code>false</code> if absent.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — if argument types are invalid or an options object is a <code>Proxy</code>.</li><li><code>Error</code> — with <code>code: &quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code> on non-Windows hosts, <code>&quot;VAEL_WIN32_INVALID_ARGUMENT&quot;</code> on invalid SAM username/group name, <code>&quot;VAEL_WIN32_ACCESS_DENIED&quot;</code> when administrator privileges are required, <code>&quot;VAEL_WIN32_NOT_FOUND&quot;</code> when the target user or group does not exist, <code>&quot;VAEL_WIN32_LIMIT_EXCEEDED&quot;</code> if enumeration exceeds bounds, or <code>&quot;VAEL_WIN32_SYSTEM&quot;</code> on <code>NetAPI32</code> failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { deleteUserSync } from "vael:win32/accounts";

console.log(deleteUserSync("vael_runner"));
```

### listGroups

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> listGroups(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#localgroupinfo">LocalGroupInfo</a>[]&gt;;</code></pre>

Asynchronously enumerate local Windows groups.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#localgroupinfo">LocalGroupInfo</a>[]&gt;</code> — Array of local group descriptors.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — if argument types are invalid or an options object is a <code>Proxy</code>.</li><li><code>Error</code> — with <code>code: &quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code> on non-Windows hosts, <code>&quot;VAEL_WIN32_INVALID_ARGUMENT&quot;</code> on invalid SAM username/group name, <code>&quot;VAEL_WIN32_ACCESS_DENIED&quot;</code> when administrator privileges are required, <code>&quot;VAEL_WIN32_NOT_FOUND&quot;</code> when the target user or group does not exist, <code>&quot;VAEL_WIN32_LIMIT_EXCEEDED&quot;</code> if enumeration exceeds bounds, or <code>&quot;VAEL_WIN32_SYSTEM&quot;</code> on <code>NetAPI32</code> failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { listGroups } from "vael:win32/accounts";

const groups = await listGroups();
console.log(groups.map((g) => g.name));
```

### listGroupsSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> listGroupsSync(): <span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#localgroupinfo">LocalGroupInfo</a>[];</code></pre>

Synchronously enumerate local Windows groups.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#localgroupinfo">LocalGroupInfo</a>[]</code> — Array of local group descriptors.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — if argument types are invalid or an options object is a <code>Proxy</code>.</li><li><code>Error</code> — with <code>code: &quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code> on non-Windows hosts, <code>&quot;VAEL_WIN32_INVALID_ARGUMENT&quot;</code> on invalid SAM username/group name, <code>&quot;VAEL_WIN32_ACCESS_DENIED&quot;</code> when administrator privileges are required, <code>&quot;VAEL_WIN32_NOT_FOUND&quot;</code> when the target user or group does not exist, <code>&quot;VAEL_WIN32_LIMIT_EXCEEDED&quot;</code> if enumeration exceeds bounds, or <code>&quot;VAEL_WIN32_SYSTEM&quot;</code> on <code>NetAPI32</code> failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { listGroupsSync } from "vael:win32/accounts";

console.log(listGroupsSync().length);
```

### getGroup

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> getGroup(name: <span class="vael-tok-kw">string</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#localgroupinfo">LocalGroupInfo</a> | <span class="vael-tok-kw">null</span>&gt;;</code></pre>

Asynchronously look up a single local Windows group by name (`null` if missing).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Local group name.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#localgroupinfo">LocalGroupInfo</a> | <span class="vael-tok-kw">null</span>&gt;</code> — Group descriptor, or <code>null</code> if not found.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — if argument types are invalid or an options object is a <code>Proxy</code>.</li><li><code>Error</code> — with <code>code: &quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code> on non-Windows hosts, <code>&quot;VAEL_WIN32_INVALID_ARGUMENT&quot;</code> on invalid SAM username/group name, <code>&quot;VAEL_WIN32_ACCESS_DENIED&quot;</code> when administrator privileges are required, <code>&quot;VAEL_WIN32_NOT_FOUND&quot;</code> when the target user or group does not exist, <code>&quot;VAEL_WIN32_LIMIT_EXCEEDED&quot;</code> if enumeration exceeds bounds, or <code>&quot;VAEL_WIN32_SYSTEM&quot;</code> on <code>NetAPI32</code> failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { getGroup } from "vael:win32/accounts";

console.log(await getGroup("Administrators"));
```

### getGroupSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> getGroupSync(name: <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#localgroupinfo">LocalGroupInfo</a> | <span class="vael-tok-kw">null</span>;</code></pre>

Synchronously look up a single local Windows group by name (`null` if missing).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Local group name.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#localgroupinfo">LocalGroupInfo</a> | <span class="vael-tok-kw">null</span></code> — Group descriptor, or <code>null</code> if not found.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — if argument types are invalid or an options object is a <code>Proxy</code>.</li><li><code>Error</code> — with <code>code: &quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code> on non-Windows hosts, <code>&quot;VAEL_WIN32_INVALID_ARGUMENT&quot;</code> on invalid SAM username/group name, <code>&quot;VAEL_WIN32_ACCESS_DENIED&quot;</code> when administrator privileges are required, <code>&quot;VAEL_WIN32_NOT_FOUND&quot;</code> when the target user or group does not exist, <code>&quot;VAEL_WIN32_LIMIT_EXCEEDED&quot;</code> if enumeration exceeds bounds, or <code>&quot;VAEL_WIN32_SYSTEM&quot;</code> on <code>NetAPI32</code> failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { getGroupSync } from "vael:win32/accounts";

console.log(getGroupSync("Users")?.name);
```

### createGroup

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> createGroup(name: <span class="vael-tok-kw">string</span>, comment?: <span class="vael-tok-kw">string</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Asynchronously create a local Windows group.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Local group name.</td></tr><tr><td><code>comment</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Optional group description.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — if argument types are invalid or an options object is a <code>Proxy</code>.</li><li><code>Error</code> — with <code>code: &quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code> on non-Windows hosts, <code>&quot;VAEL_WIN32_INVALID_ARGUMENT&quot;</code> on invalid SAM username/group name, <code>&quot;VAEL_WIN32_ACCESS_DENIED&quot;</code> when administrator privileges are required, <code>&quot;VAEL_WIN32_NOT_FOUND&quot;</code> when the target user or group does not exist, <code>&quot;VAEL_WIN32_ALREADY_EXISTS&quot;</code> when creating an existing user or group, <code>&quot;VAEL_WIN32_LIMIT_EXCEEDED&quot;</code> if enumeration exceeds bounds, or <code>&quot;VAEL_WIN32_SYSTEM&quot;</code> on <code>NetAPI32</code> failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createGroup } from "vael:win32/accounts";

await createGroup("VaelOperators", "Operators group");
```

### createGroupSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> createGroupSync(name: <span class="vael-tok-kw">string</span>, comment?: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Synchronously create a local Windows group.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Local group name.</td></tr><tr><td><code>comment</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Optional group description.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — if argument types are invalid or an options object is a <code>Proxy</code>.</li><li><code>Error</code> — with <code>code: &quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code> on non-Windows hosts, <code>&quot;VAEL_WIN32_INVALID_ARGUMENT&quot;</code> on invalid SAM username/group name, <code>&quot;VAEL_WIN32_ACCESS_DENIED&quot;</code> when administrator privileges are required, <code>&quot;VAEL_WIN32_NOT_FOUND&quot;</code> when the target user or group does not exist, <code>&quot;VAEL_WIN32_ALREADY_EXISTS&quot;</code> when creating an existing user or group, <code>&quot;VAEL_WIN32_LIMIT_EXCEEDED&quot;</code> if enumeration exceeds bounds, or <code>&quot;VAEL_WIN32_SYSTEM&quot;</code> on <code>NetAPI32</code> failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createGroupSync } from "vael:win32/accounts";

createGroupSync("VaelOperators", "Operators group");
```

### deleteGroup

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> deleteGroup(name: <span class="vael-tok-kw">string</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;;</code></pre>

Asynchronously delete a local Windows group.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Local group name.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;</code> — <code>true</code> if deleted, <code>false</code> if absent.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — if argument types are invalid or an options object is a <code>Proxy</code>.</li><li><code>Error</code> — with <code>code: &quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code> on non-Windows hosts, <code>&quot;VAEL_WIN32_INVALID_ARGUMENT&quot;</code> on invalid SAM username/group name, <code>&quot;VAEL_WIN32_ACCESS_DENIED&quot;</code> when administrator privileges are required, <code>&quot;VAEL_WIN32_NOT_FOUND&quot;</code> when the target user or group does not exist, <code>&quot;VAEL_WIN32_LIMIT_EXCEEDED&quot;</code> if enumeration exceeds bounds, or <code>&quot;VAEL_WIN32_SYSTEM&quot;</code> on <code>NetAPI32</code> failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { deleteGroup } from "vael:win32/accounts";

console.log(await deleteGroup("VaelOperators"));
```

### deleteGroupSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> deleteGroupSync(name: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">boolean</span>;</code></pre>

Synchronously delete a local Windows group.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Local group name.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code> — <code>true</code> if deleted, <code>false</code> if absent.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — if argument types are invalid or an options object is a <code>Proxy</code>.</li><li><code>Error</code> — with <code>code: &quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code> on non-Windows hosts, <code>&quot;VAEL_WIN32_INVALID_ARGUMENT&quot;</code> on invalid SAM username/group name, <code>&quot;VAEL_WIN32_ACCESS_DENIED&quot;</code> when administrator privileges are required, <code>&quot;VAEL_WIN32_NOT_FOUND&quot;</code> when the target user or group does not exist, <code>&quot;VAEL_WIN32_LIMIT_EXCEEDED&quot;</code> if enumeration exceeds bounds, or <code>&quot;VAEL_WIN32_SYSTEM&quot;</code> on <code>NetAPI32</code> failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { deleteGroupSync } from "vael:win32/accounts";

console.log(deleteGroupSync("VaelOperators"));
```

### listGroupMembers

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> listGroupMembers(group: <span class="vael-tok-kw">string</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#localgroupmember">LocalGroupMember</a>[]&gt;;</code></pre>

Asynchronously list members of a local Windows group.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>group</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Local group name.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#localgroupmember">LocalGroupMember</a>[]&gt;</code> — Array of group member descriptors.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — if argument types are invalid or an options object is a <code>Proxy</code>.</li><li><code>Error</code> — with <code>code: &quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code> on non-Windows hosts, <code>&quot;VAEL_WIN32_INVALID_ARGUMENT&quot;</code> on invalid SAM username/group name, <code>&quot;VAEL_WIN32_ACCESS_DENIED&quot;</code> when administrator privileges are required, <code>&quot;VAEL_WIN32_NOT_FOUND&quot;</code> when the target user or group does not exist, <code>&quot;VAEL_WIN32_LIMIT_EXCEEDED&quot;</code> if enumeration exceeds bounds, or <code>&quot;VAEL_WIN32_SYSTEM&quot;</code> on <code>NetAPI32</code> failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { listGroupMembers } from "vael:win32/accounts";

console.log(await listGroupMembers("Administrators"));
```

### listGroupMembersSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> listGroupMembersSync(group: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#localgroupmember">LocalGroupMember</a>[];</code></pre>

Synchronously list members of a local Windows group.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>group</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Local group name.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#localgroupmember">LocalGroupMember</a>[]</code> — Array of group member descriptors.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — if argument types are invalid or an options object is a <code>Proxy</code>.</li><li><code>Error</code> — with <code>code: &quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code> on non-Windows hosts, <code>&quot;VAEL_WIN32_INVALID_ARGUMENT&quot;</code> on invalid SAM username/group name, <code>&quot;VAEL_WIN32_ACCESS_DENIED&quot;</code> when administrator privileges are required, <code>&quot;VAEL_WIN32_NOT_FOUND&quot;</code> when the target user or group does not exist, <code>&quot;VAEL_WIN32_LIMIT_EXCEEDED&quot;</code> if enumeration exceeds bounds, or <code>&quot;VAEL_WIN32_SYSTEM&quot;</code> on <code>NetAPI32</code> failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { listGroupMembersSync } from "vael:win32/accounts";

console.log(listGroupMembersSync("Users").length);
```

### addGroupMember

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> addGroupMember(group: <span class="vael-tok-kw">string</span>, member: <span class="vael-tok-kw">string</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Asynchronously add a user or domain account to a local Windows group.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>group</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Local group name.</td></tr><tr><td><code>member</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Account name or <code>&quot;DOMAIN\\Account&quot;</code>.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — if argument types are invalid or an options object is a <code>Proxy</code>.</li><li><code>Error</code> — with <code>code: &quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code> on non-Windows hosts, <code>&quot;VAEL_WIN32_INVALID_ARGUMENT&quot;</code> on invalid SAM username/group name, <code>&quot;VAEL_WIN32_ACCESS_DENIED&quot;</code> when administrator privileges are required, <code>&quot;VAEL_WIN32_NOT_FOUND&quot;</code> when the target user or group does not exist, <code>&quot;VAEL_WIN32_LIMIT_EXCEEDED&quot;</code> if enumeration exceeds bounds, or <code>&quot;VAEL_WIN32_SYSTEM&quot;</code> on <code>NetAPI32</code> failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { addGroupMember } from "vael:win32/accounts";

await addGroupMember("VaelOperators", "vael_runner");
```

### addGroupMemberSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> addGroupMemberSync(group: <span class="vael-tok-kw">string</span>, member: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Synchronously add a user or domain account to a local Windows group.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>group</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Local group name.</td></tr><tr><td><code>member</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Account name or <code>&quot;DOMAIN\\Account&quot;</code>.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — if argument types are invalid or an options object is a <code>Proxy</code>.</li><li><code>Error</code> — with <code>code: &quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code> on non-Windows hosts, <code>&quot;VAEL_WIN32_INVALID_ARGUMENT&quot;</code> on invalid SAM username/group name, <code>&quot;VAEL_WIN32_ACCESS_DENIED&quot;</code> when administrator privileges are required, <code>&quot;VAEL_WIN32_NOT_FOUND&quot;</code> when the target user or group does not exist, <code>&quot;VAEL_WIN32_LIMIT_EXCEEDED&quot;</code> if enumeration exceeds bounds, or <code>&quot;VAEL_WIN32_SYSTEM&quot;</code> on <code>NetAPI32</code> failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { addGroupMemberSync } from "vael:win32/accounts";

addGroupMemberSync("VaelOperators", "vael_runner");
```

### removeGroupMember

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> removeGroupMember(group: <span class="vael-tok-kw">string</span>, member: <span class="vael-tok-kw">string</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Asynchronously remove a user or domain account from a local Windows group.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>group</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Local group name.</td></tr><tr><td><code>member</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Account name or <code>&quot;DOMAIN\\Account&quot;</code>.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — if argument types are invalid or an options object is a <code>Proxy</code>.</li><li><code>Error</code> — with <code>code: &quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code> on non-Windows hosts, <code>&quot;VAEL_WIN32_INVALID_ARGUMENT&quot;</code> on invalid SAM username/group name, <code>&quot;VAEL_WIN32_ACCESS_DENIED&quot;</code> when administrator privileges are required, <code>&quot;VAEL_WIN32_NOT_FOUND&quot;</code> when the target user or group does not exist, <code>&quot;VAEL_WIN32_LIMIT_EXCEEDED&quot;</code> if enumeration exceeds bounds, or <code>&quot;VAEL_WIN32_SYSTEM&quot;</code> on <code>NetAPI32</code> failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { removeGroupMember } from "vael:win32/accounts";

await removeGroupMember("VaelOperators", "vael_runner");
```

### removeGroupMemberSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> removeGroupMemberSync(group: <span class="vael-tok-kw">string</span>, member: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Synchronously remove a user or domain account from a local Windows group.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>group</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Local group name.</td></tr><tr><td><code>member</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Account name or <code>&quot;DOMAIN\\Account&quot;</code>.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — if argument types are invalid or an options object is a <code>Proxy</code>.</li><li><code>Error</code> — with <code>code: &quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code> on non-Windows hosts, <code>&quot;VAEL_WIN32_INVALID_ARGUMENT&quot;</code> on invalid SAM username/group name, <code>&quot;VAEL_WIN32_ACCESS_DENIED&quot;</code> when administrator privileges are required, <code>&quot;VAEL_WIN32_NOT_FOUND&quot;</code> when the target user or group does not exist, <code>&quot;VAEL_WIN32_LIMIT_EXCEEDED&quot;</code> if enumeration exceeds bounds, or <code>&quot;VAEL_WIN32_SYSTEM&quot;</code> on <code>NetAPI32</code> failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { removeGroupMemberSync } from "vael:win32/accounts";

removeGroupMemberSync("VaelOperators", "vael_runner");
```

## Interfaces

### LocalUserInfo

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> LocalUserInfo {
  <span class="vael-tok-kw">readonly</span> name: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> fullName: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;
  <span class="vael-tok-kw">readonly</span> comment: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;
  <span class="vael-tok-kw">readonly</span> homeDir: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;
  <span class="vael-tok-kw">readonly</span> disabled: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">readonly</span> passwordCantChange: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">readonly</span> dontExpirePassword: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">readonly</span> lockout: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">readonly</span> passwordAgeSecs: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> privilege: <span class="vael-tok-kw">number</span>;
}</code></pre>

Local Windows user account descriptor.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>name</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>SAM account username.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>fullName</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span></code></td><td>User full display name, or <code>null</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>comment</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span></code></td><td>Account comment/description, or <code>null</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>homeDir</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span></code></td><td>Configured home directory path, or <code>null</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>disabled</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether the account is disabled (<code>UF_ACCOUNTDISABLE</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>passwordCantChange</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether the user cannot change their password (<code>UF_PASSWD_CANT_CHANGE</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>dontExpirePassword</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether the password never expires (<code>UF_DONT_EXPIRE_PASSWD</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>lockout</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether the account is currently locked out (<code>UF_LOCKOUT</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>passwordAgeSecs</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Elapsed password age in seconds.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>privilege</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Numeric privilege level (<code>0</code> = Guest, <code>1</code> = User, <code>2</code> = Administrator).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr></tbody></table></div>

### CreateUserOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> CreateUserOptions {
  name: <span class="vael-tok-kw">string</span>;
  password: <span class="vael-tok-kw">string</span>;
  fullName?: <span class="vael-tok-kw">string</span>;
  comment?: <span class="vael-tok-kw">string</span>;
  homeDir?: <span class="vael-tok-kw">string</span>;
  disabled?: <span class="vael-tok-kw">boolean</span>;
  dontExpirePassword?: <span class="vael-tok-kw">boolean</span>;
}</code></pre>

Options for creating a local Windows user account via `createUser`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>name</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>SAM username (1..=256 chars, excluding SAM-disallowed punctuation).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>password</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Initial account password (scrubbed internally after FFI call).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>fullName</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Optional full display name.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>comment</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Optional comment/description.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>homeDir</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Optional home directory path.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>disabled</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Create the account in disabled state (default: <code>false</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>dontExpirePassword</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Set <code>UF_DONT_EXPIRE_PASSWD</code> (default: <code>false</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr></tbody></table></div>

### UpdateUserOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> UpdateUserOptions {
  password?: <span class="vael-tok-kw">string</span>;
  comment?: <span class="vael-tok-kw">string</span>;
  homeDir?: <span class="vael-tok-kw">string</span>;
  disabled?: <span class="vael-tok-kw">boolean</span>;
}</code></pre>

Partial update options for `updateUser` / `updateUserSync`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>password</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>New password (scrubbed internally after FFI call).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>comment</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Updated comment/description.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>homeDir</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Updated home directory path.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>disabled</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Enable (<code>false</code>) or disable (<code>true</code>) the account.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr></tbody></table></div>

### LocalGroupInfo

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> LocalGroupInfo {
  <span class="vael-tok-kw">readonly</span> name: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> comment: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;
}</code></pre>

Local Windows group descriptor.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>name</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Local group name.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>comment</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span></code></td><td>Optional group comment/description, or <code>null</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr></tbody></table></div>

### LocalGroupMember

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> LocalGroupMember {
  <span class="vael-tok-kw">readonly</span> domainAndName: <span class="vael-tok-kw">string</span>;
}</code></pre>

Local group membership descriptor (`DOMAIN\Account`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>domainAndName</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Domain-qualified account name (for example <code>&quot;MACHINE\\Alice&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr></tbody></table></div>
