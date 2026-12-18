---
title: "vael:freebsd/jails"
description: "FreeBSD jail introspection (`sysctlbyname` + `jls --libxo=json`)."
---

FreeBSD jail introspection (`sysctlbyname` + `jls --libxo=json`).

Available on native `vjs` (`vaeljs`) and `vjs-lite` (`vaeljs-lite`) runtimes
on FreeBSD hosts. The whole specifier (including the pure
`parseJlsJson()` parser) is native-only: it is not registered on
`wasm32` or in Lite `--virtual-fs` mode. On non-FreeBSD hosts,
`isAvailable()` returns `false` and OS-bound operations
reject/throw with `.code` `"VAEL_UNSUPPORTED_PLATFORM"`.
Jail identifiers are capped at 256 bytes. `list()` returns raw
`jls` names unfiltered; `get()` validates its argument strictly
(identifiers validated only on input), so a listed name outside
`[A-Za-z0-9_.-]` may be rejected by `get()`. Installs no globals.

<div class="vael-api-header-card">
  <div class="vael-api-header-row">
    <span class="vael-api-spec"><code>import ... from "vael:freebsd/jails"</code></span>
    <div class="vael-api-pills"><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span> <span class="vael-pill vael-pill-v8">vjs (V8)</span> <span class="vael-pill vael-pill-lite">vjs-lite (QuickJS)</span></div>
  </div>
  <div class="vael-api-feature"><strong>Cargo feature:</strong> <code>vael-freebsd</code> (enabled by default in <code>vaeljs-core</code> and <code>vaeljs-lite-core</code>)</div>
  <div class="vael-api-note">Importable on all native OSes (<code>isAvailable()</code> returns <code>false</code> off FreeBSD); not available on <code>wasm32</code>.</div>
</div>

## Example

```ts
import { currentJid, isAvailable, isJailed, list } from "vael:freebsd/jails";

if (isAvailable()) {
  console.log("Jailed:", isJailed(), "JID:", currentJid());
  console.log(await list());
}
```

<div class="vael-api-toc">
<div class="vael-api-toc-title">API Symbols</div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Functions (8)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#isavailable"><div class="vael-api-toc-name"><code>isAvailable</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Return <code>true</code> when FreeBSD jail introspection is supported on this host.</div></a>
<a class="vael-api-toc-item" href="#isjailed"><div class="vael-api-toc-name"><code>isJailed</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Return <code>true</code> when the caller is running inside a FreeBSD jail (<code>sysctlbyname(&quot;security.jail.jailed&quot;) !== 0</code>).</div></a>
<a class="vael-api-toc-item" href="#currentjid"><div class="vael-api-toc-name"><code>currentJid</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Return the current FreeBSD jail ID (<code>0</code> on host, <code>&gt; 0</code> inside a jail) via <code>sysctlbyname(&quot;security.jail.jid&quot;)</code>.</div></a>
<a class="vael-api-toc-item" href="#list"><div class="vael-api-toc-name"><code>list</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Asynchronously enumerate active jails via <code>jls --libxo=json -v</code>.</div></a>
<a class="vael-api-toc-item" href="#listsync"><div class="vael-api-toc-name"><code>listSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Synchronously enumerate active jails via <code>jls --libxo=json -v</code>.</div></a>
<a class="vael-api-toc-item" href="#get"><div class="vael-api-toc-name"><code>get</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Asynchronously inspect a jail by numeric JID or name.</div></a>
<a class="vael-api-toc-item" href="#getsync"><div class="vael-api-toc-name"><code>getSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Synchronously inspect a jail by numeric JID or name.</div></a>
<a class="vael-api-toc-item" href="#parsejlsjson"><div class="vael-api-toc-name"><code>parseJlsJson</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Pure bounded parser for <code>jls --libxo=json -v</code> output (native-only specifier; see module header). Empty input and an empty <code>{}</code> root objec...</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Interfaces (1)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#jailinfo"><div class="vael-api-toc-name"><code>JailInfo</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">FreeBSD jail metadata record parsed from <code>jls --libxo=json -v</code>.</div></a>
</div></div>
</div>

## Functions

### isAvailable

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> isAvailable(): <span class="vael-tok-kw">boolean</span>;</code></pre>

Return `true` when FreeBSD jail introspection is supported on this host.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code> — <code>true</code> on FreeBSD hosts, <code>false</code> otherwise.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { isAvailable } from "vael:freebsd/jails";

console.log(isAvailable());
```

### isJailed

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> isJailed(): <span class="vael-tok-kw">boolean</span>;</code></pre>

Return `true` when the caller is running inside a FreeBSD jail
(`sysctlbyname("security.jail.jailed") !== 0`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code> — <code>true</code> if jailed, <code>false</code> on the FreeBSD host.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when any argument is supplied.</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code> (non-FreeBSD) or <code>&quot;VAEL_FREEBSD_SYSTEM&quot;</code> (<code>sysctlbyname</code> failure).</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { isAvailable, isJailed } from "vael:freebsd/jails";

if (isAvailable()) {
  console.log("Inside jail:", isJailed());
}
```

### currentJid

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> currentJid(): <span class="vael-tok-kw">number</span>;</code></pre>

Return the current FreeBSD jail ID (`0` on host, `> 0` inside a jail) via
`sysctlbyname("security.jail.jid")`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code> — Numeric jail ID.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when any argument is supplied.</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code> (non-FreeBSD) or <code>&quot;VAEL_FREEBSD_SYSTEM&quot;</code> (<code>sysctlbyname</code> failure).</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { currentJid, isAvailable } from "vael:freebsd/jails";

if (isAvailable()) {
  console.log("JID:", currentJid());
}
```

### list

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> list(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#jailinfo">JailInfo</a>[]&gt;;</code></pre>

Asynchronously enumerate active jails via `jls --libxo=json -v`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#jailinfo">JailInfo</a>[]&gt;</code> — Promise resolving to an array of <code>JailInfo</code> records.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when any argument is supplied.</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code>, <code>&quot;VAEL_FREEBSD_LIMIT_EXCEEDED&quot;</code> (<code>jls</code> output exceeds <code>4 MiB</code>), <code>&quot;VAEL_FREEBSD_COMMAND_FAILED&quot;</code>, <code>&quot;VAEL_FREEBSD_TIMEOUT&quot;</code>, <code>&quot;VAEL_FREEBSD_INVALID_FORMAT&quot;</code>, or <code>&quot;VAEL_FREEBSD_SYSTEM&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { isAvailable, list } from "vael:freebsd/jails";

if (isAvailable()) {
  console.log(await list());
}
```

### listSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> listSync(): <span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#jailinfo">JailInfo</a>[];</code></pre>

Synchronously enumerate active jails via `jls --libxo=json -v`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#jailinfo">JailInfo</a>[]</code> — Frozen array of <code>JailInfo</code> records.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when any argument is supplied.</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code>, <code>&quot;VAEL_FREEBSD_LIMIT_EXCEEDED&quot;</code> (<code>jls</code> output exceeds <code>4 MiB</code>), <code>&quot;VAEL_FREEBSD_COMMAND_FAILED&quot;</code>, <code>&quot;VAEL_FREEBSD_TIMEOUT&quot;</code>, <code>&quot;VAEL_FREEBSD_INVALID_FORMAT&quot;</code>, or <code>&quot;VAEL_FREEBSD_SYSTEM&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { isAvailable, listSync } from "vael:freebsd/jails";

if (isAvailable()) {
  console.log(listSync().length);
}
```

### get

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> get(jidOrName: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">string</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#jailinfo">JailInfo</a> | <span class="vael-tok-kw">null</span>&gt;;</code></pre>

Asynchronously inspect a jail by numeric JID or name.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>jidOrName</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">string</span></code></td><td>Numeric jail ID or validated jail name.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#jailinfo">JailInfo</a> | <span class="vael-tok-kw">null</span>&gt;</code> — Promise resolving to <code>JailInfo</code>, or <code>null</code> if not found.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>jidOrName</code> is neither a number nor a string.</li><li><code>RangeError</code> — when <code>jidOrName</code> is negative, non-integer, or non-finite.</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code>, <code>&quot;VAEL_FREEBSD_INVALID_INPUT&quot;</code>, <code>&quot;VAEL_FREEBSD_LIMIT_EXCEEDED&quot;</code>, <code>&quot;VAEL_FREEBSD_COMMAND_FAILED&quot;</code>, <code>&quot;VAEL_FREEBSD_TIMEOUT&quot;</code>, <code>&quot;VAEL_FREEBSD_INVALID_FORMAT&quot;</code>, or <code>&quot;VAEL_FREEBSD_SYSTEM&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { get, isAvailable } from "vael:freebsd/jails";

if (isAvailable()) {
  console.log(await get("web01"));
}
```

### getSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> getSync(jidOrName: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#jailinfo">JailInfo</a> | <span class="vael-tok-kw">null</span>;</code></pre>

Synchronously inspect a jail by numeric JID or name.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>jidOrName</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">string</span></code></td><td>Numeric jail ID or validated jail name.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#jailinfo">JailInfo</a> | <span class="vael-tok-kw">null</span></code> — <code>JailInfo</code>, or <code>null</code> if not found.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>jidOrName</code> is neither a number nor a string.</li><li><code>RangeError</code> — when <code>jidOrName</code> is negative, non-integer, or non-finite.</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code>, <code>&quot;VAEL_FREEBSD_INVALID_INPUT&quot;</code>, <code>&quot;VAEL_FREEBSD_LIMIT_EXCEEDED&quot;</code>, <code>&quot;VAEL_FREEBSD_COMMAND_FAILED&quot;</code>, <code>&quot;VAEL_FREEBSD_TIMEOUT&quot;</code>, <code>&quot;VAEL_FREEBSD_INVALID_FORMAT&quot;</code>, or <code>&quot;VAEL_FREEBSD_SYSTEM&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { getSync, isAvailable } from "vael:freebsd/jails";

if (isAvailable()) {
  console.log(getSync("web01")?.path ?? null);
}
```

### parseJlsJson

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> parseJlsJson(text: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#jailinfo">JailInfo</a>[];</code></pre>

Pure bounded parser for `jls --libxo=json -v` output (native-only
specifier; see module header). Empty input and an empty `{}` root
object both parse as an empty jail list. Address fields accept
string, string-array, and object (`{"addr": ...}`) forms.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>text</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Raw JSON string emitted by <code>jls --libxo=json</code>.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#jailinfo">JailInfo</a>[]</code> — Frozen array of <code>JailInfo</code> records.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>text</code> is not a string.</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_FREEBSD_INVALID_FORMAT&quot;</code> (malformed JSON or missing <code>jid</code> field) or <code>&quot;VAEL_FREEBSD_LIMIT_EXCEEDED&quot;</code> (input exceeds <code>4 MiB</code> or JSON nesting depth).</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { parseJlsJson } from "vael:freebsd/jails";

const jails = parseJlsJson('{"jail-information":{"jail":[{"jid":1,"name":"db"}]}}');
console.log(jails[0].jid, jails[0].name);
```

## Interfaces

### JailInfo

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> JailInfo {
  <span class="vael-tok-kw">readonly</span> jid: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> name: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> hostHostname: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;
  <span class="vael-tok-kw">readonly</span> path: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;
  <span class="vael-tok-kw">readonly</span> ipv4: <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[];
  <span class="vael-tok-kw">readonly</span> ipv6: <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[];
  <span class="vael-tok-kw">readonly</span> state: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;
  <span class="vael-tok-kw">readonly</span> raw: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#readonlytype" target="_blank" rel="noopener">Readonly</a>&lt;<a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span>&gt;&gt;;
}</code></pre>

FreeBSD jail metadata record parsed from `jls --libxo=json -v`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>jid</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Numeric jail identifier (<code>jid</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>name</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Jail name.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>hostHostname</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span></code></td><td>Configured jail hostname (<code>host.hostname</code>), or <code>null</code> when unavailable.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>path</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span></code></td><td>Jail root filesystem path, or <code>null</code> when unavailable.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>ipv4</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[]</code></td><td>Assigned IPv4 addresses.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>ipv6</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[]</code></td><td>Assigned IPv6 addresses.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>state</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span></code></td><td>Jail lifecycle state, or <code>null</code> when unavailable.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>raw</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#readonlytype" target="_blank" rel="noopener">Readonly</a>&lt;<a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span>&gt;&gt;</code></td><td>Flat string map of all parsed <code>jls</code> fields. Nested arrays and objects are serialized as compact JSON (never a placeholder).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr></tbody></table></div>
