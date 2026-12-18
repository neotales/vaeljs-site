---
title: "vael:uuid/v7"
description: "RFC 9562 version 7 (Unix-time-ordered + random) UUID generator."
---

RFC 9562 version 7 (Unix-time-ordered + random) UUID generator.

Available in both `vjs` (`vaeljs`) and `vjs-lite` (`vaeljs-lite`) runtimes.
Exports the same synchronous CSPRNG-backed `v7` function as `"vael:uuid"`.

<div class="vael-api-header-card">
  <div class="vael-api-header-row">
    <span class="vael-api-spec"><code>import ... from "vael:uuid/v7"</code></span>
    <div class="vael-api-pills"><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span> <span class="vael-pill vael-pill-v8">vjs (V8)</span> <span class="vael-pill vael-pill-lite">vjs-lite (QuickJS)</span></div>
  </div>
  <div class="vael-api-feature"><strong>Cargo feature:</strong> Always enabled in <code>vaeljs-core</code>; <code>vael-uuid</code> (default) in <code>vaeljs-lite-core</code></div>

</div>

## Example

```ts
import v7 from "vael:uuid/v7";

console.log(v7());
```

<div class="vael-api-toc">
<div class="vael-api-toc-title">API Symbols</div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Functions (1)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#v7"><div class="vael-api-toc-name"><code>v7</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Generate a canonical lowercase RFC 9562 version 7 (Unix-time-ordered + random) UUID string (36 characters) using the OS CSPRNG.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Default Export (1)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#default-export-1"><div class="vael-api-toc-name"><code>default export</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Default export: identical to <code>v7</code>.</div></a>
</div></div>
</div>

## Functions

### v7

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> v7(): <span class="vael-tok-kw">string</span>;</code></pre>

Generate a canonical lowercase RFC 9562 version 7 (Unix-time-ordered +
random) UUID string (36 characters) using the OS CSPRNG.

Identical function object to `v7` from `"vael:uuid"`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Canonical 36-character lowercase RFC 9562 UUIDv7 string.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when any argument is supplied.</li><li><code>import(&quot;vael:uuid&quot;).UuidError</code> — with <code>code</code> <code>&quot;VAEL_UUID_CLOCK&quot;</code> or <code>&quot;VAEL_UUID_RANDOM&quot;</code>.<br><br>The creation time is readable by anyone holding the ID; use <code>v4</code> for identifiers exposed to untrusted parties. Within one millisecond, a monotonic 12-bit counter keeps generation order (RFC 9562 §6.2 Method 1).</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { v7 } from "vael:uuid/v7";

console.log(v7().length); // 36
```

## Default Export

### default export

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">default</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">default</span> v7;</code></pre>

Default export: identical to `v7`.
