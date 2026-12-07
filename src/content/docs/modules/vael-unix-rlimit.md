---
title: "vael:unix/rlimit"
description: "POSIX resource limit (`getrlimit` / `setrlimit`) inspection and updates."
---

POSIX resource limit (`getrlimit` / `setrlimit`) inspection and updates.

Available on native `vjs` (`vaeljs`) and `vjs-lite` (`vaeljs-lite`) runtimes
on Unix hosts. On non-Unix platforms, `isAvailable()` returns `false` and
`get` / `set` throw with `.code` `"VAEL_UNSUPPORTED_PLATFORM"`. Installs no
globals.

<div class="vael-api-header-card">
  <div class="vael-api-header-row">
    <span class="vael-api-spec"><code>import ... from "vael:unix/rlimit"</code></span>
    <div class="vael-api-pills"><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span> <span class="vael-pill vael-pill-v8">vjs (V8)</span> <span class="vael-pill vael-pill-lite">vjs-lite (QuickJS)</span></div>
  </div>
  <div class="vael-api-feature"><strong>Cargo feature:</strong> <code>vael-unix</code> (enabled by default in <code>vaeljs-core</code> and <code>vaeljs-lite-core</code>)</div>
  <div class="vael-api-note">Importable on all native OSes (<code>isAvailable()</code> returns <code>false</code> on Windows); not available on <code>wasm32</code>.</div>
</div>

## Example

```ts
import { get, isAvailable, set } from "vael:unix/rlimit";

if (isAvailable()) {
  const nofile = get("nofile");
  console.log("NOFILE soft/hard:", nofile.soft, nofile.hard);
  set("nofile", nofile.soft, nofile.hard);
}
```

<div class="vael-api-toc">
<div class="vael-api-toc-title">API Symbols</div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Functions (3)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#isavailable"><div class="vael-api-toc-name"><code>isAvailable</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Return <code>true</code> when POSIX <code>rlimit</code> primitives are supported on the host.</div></a>
<a class="vael-api-toc-item" href="#get"><div class="vael-api-toc-name"><code>get</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Query the soft and hard limits for <code>resource</code> via <code>getrlimit(2)</code>.</div></a>
<a class="vael-api-toc-item" href="#set"><div class="vael-api-toc-name"><code>set</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Update the soft and hard limits for <code>resource</code> via <code>setrlimit(2)</code>.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Interfaces (1)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#rlimit"><div class="vael-api-toc-name"><code>RLimit</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Soft and hard limit pair (<code>null</code> represents <code>RLIM_INFINITY</code> / unlimited).</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Type Aliases (1)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#rlimitresource"><div class="vael-api-toc-name"><code>RLimitResource</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Supported POSIX <code>rlimit</code> resource identifiers.</div></a>
</div></div>
</div>

## Functions

### isAvailable

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> isAvailable(): <span class="vael-tok-kw">boolean</span>;</code></pre>

Return `true` when POSIX `rlimit` primitives are supported on the host.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code> — <code>true</code> on Unix hosts, <code>false</code> otherwise.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { isAvailable } from "vael:unix/rlimit";

console.log(isAvailable());
```

### get

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> get(resource: <a class="vael-type-link" href="#rlimitresource">RLimitResource</a>): <a class="vael-type-link" href="#rlimit">RLimit</a>;</code></pre>

Query the soft and hard limits for `resource` via `getrlimit(2)`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>resource</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#rlimitresource">RLimitResource</a></code></td><td>Target resource identifier (for example <code>&quot;nofile&quot;</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#rlimit">RLimit</a></code> — Frozen <code>RLimit</code> object (<code>null</code> represents <code>RLIM_INFINITY</code>).</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>resource</code> is not a valid <code>RLimitResource</code> string.</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code>, <code>&quot;VAEL_UNIX_INVALID_INPUT&quot;</code> (unrecognized resource or negative kernel value), <code>&quot;VAEL_UNIX_PERMISSION_DENIED&quot;</code>, or <code>&quot;VAEL_UNIX_SYSTEM&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { get, isAvailable } from "vael:unix/rlimit";

if (isAvailable()) {
  console.log(get("stack"));
}
```

### set

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> set(
  resource: <a class="vael-type-link" href="#rlimitresource">RLimitResource</a>,
  soft: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span>,
  hard: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span>,
): <span class="vael-tok-kw">void</span>;</code></pre>

Update the soft and hard limits for `resource` via `setrlimit(2)`.

Pass `null` for `RLIM_INFINITY`. Rejects `soft > hard` before calling the
kernel.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>resource</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#rlimitresource">RLimitResource</a></code></td><td>Target resource identifier.</td></tr><tr><td><code>soft</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span></code></td><td>New soft limit, or <code>null</code> for unlimited.</td></tr><tr><td><code>hard</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span></code></td><td>New hard limit, or <code>null</code> for unlimited.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>resource</code> is not a valid <code>RLimitResource</code> string or <code>soft</code>/<code>hard</code> is neither a number nor <code>null</code>.</li><li><code>RangeError</code> — when <code>soft</code> or <code>hard</code> is negative, non-integer, or non-finite.</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code>, <code>&quot;VAEL_UNIX_INVALID_INPUT&quot;</code> (<code>soft &gt; hard</code>, finite value <code>&gt;= RLIM_INFINITY</code>, or out of platform <code>rlim_t</code> bounds), <code>&quot;VAEL_UNIX_PERMISSION_DENIED&quot;</code> (<code>EPERM</code> raising hard limit), or <code>&quot;VAEL_UNIX_SYSTEM&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { get, isAvailable, set } from "vael:unix/rlimit";

if (isAvailable()) {
  const cur = get("core");
  set("core", 0, cur.hard);
}
```

## Interfaces

### RLimit

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> RLimit {
  <span class="vael-tok-kw">readonly</span> soft: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span>;
  <span class="vael-tok-kw">readonly</span> hard: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span>;
}</code></pre>

Soft and hard limit pair (`null` represents `RLIM_INFINITY` / unlimited).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>soft</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span></code></td><td>Current soft limit, or <code>null</code> when unlimited (<code>RLIM_INFINITY</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>hard</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span></code></td><td>Maximum hard limit, or <code>null</code> when unlimited (<code>RLIM_INFINITY</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr></tbody></table></div>

## Type Aliases

### RLimitResource

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> RLimitResource =
  | <span class="vael-tok-str">&quot;nofile&quot;</span>
  | <span class="vael-tok-str">&quot;nproc&quot;</span>
  | <span class="vael-tok-str">&quot;as&quot;</span>
  | <span class="vael-tok-str">&quot;core&quot;</span>
  | <span class="vael-tok-str">&quot;cpu&quot;</span>
  | <span class="vael-tok-str">&quot;fsize&quot;</span>
  | <span class="vael-tok-str">&quot;memlock&quot;</span>
  | <span class="vael-tok-str">&quot;stack&quot;</span>;</code></pre>

Supported POSIX `rlimit` resource identifiers.
