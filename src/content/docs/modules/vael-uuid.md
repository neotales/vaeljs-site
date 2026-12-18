---
title: "vael:uuid"
description: "RFC 9562 UUID v4 and v7 generators backed by the operating system CSPRNG."
---

RFC 9562 UUID v4 and v7 generators backed by the operating system CSPRNG.

Available in both `vjs` (`vaeljs`) and `vjs-lite` (`vaeljs-lite`) runtimes.
Both generators are synchronous, take no arguments, and return canonical
36-character lowercase hyphenated UUID strings.

<div class="vael-api-header-card">
  <div class="vael-api-header-row">
    <span class="vael-api-spec"><code>import ... from "vael:uuid"</code></span>
    <div class="vael-api-pills"><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span> <span class="vael-pill vael-pill-v8">vjs (V8)</span> <span class="vael-pill vael-pill-lite">vjs-lite (QuickJS)</span></div>
  </div>
  <div class="vael-api-feature"><strong>Cargo feature:</strong> Always enabled in <code>vaeljs-core</code>; <code>vael-uuid</code> (default) in <code>vaeljs-lite-core</code></div>

</div>

## Example

```ts
import { v4, v7 } from "vael:uuid";

console.log("v4:", v4());
console.log("v7:", v7());
```

<div class="vael-api-toc">
<div class="vael-api-toc-title">API Symbols</div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Functions (2)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#v4"><div class="vael-api-toc-name"><code>v4</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Generate a canonical lowercase RFC 9562 version 4 (random) UUID string (36 characters) using the OS CSPRNG.</div></a>
<a class="vael-api-toc-item" href="#v7"><div class="vael-api-toc-name"><code>v7</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Generate a canonical lowercase RFC 9562 version 7 (Unix-time-ordered + random) UUID string (36 characters) using the OS CSPRNG.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Interfaces (1)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#uuiderror"><div class="vael-api-toc-name"><code>UuidError</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Error thrown by <code>vael:uuid</code> generators on entropy, clock-range, or allocation failure.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Type Aliases (1)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#uuiderrorcode"><div class="vael-api-toc-name"><code>UuidErrorCode</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Error codes thrown by <code>vael:uuid</code> generators on <code>Error.code</code>.</div></a>
</div></div>
</div>

## Functions

### v4

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> v4(): <span class="vael-tok-kw">string</span>;</code></pre>

Generate a canonical lowercase RFC 9562 version 4 (random) UUID string
(36 characters) using the OS CSPRNG.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Canonical 36-character lowercase RFC 9562 UUIDv4 string.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when any argument is supplied.</li><li><code>UuidError</code> — with <code>code = &quot;VAEL_UUID_RANDOM&quot;</code> when the OS CSPRNG fails.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { v4 } from "vael:uuid";

const id = v4();
console.log(id.length); // 36
```

### v7

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> v7(): <span class="vael-tok-kw">string</span>;</code></pre>

Generate a canonical lowercase RFC 9562 version 7 (Unix-time-ordered +
random) UUID string (36 characters) using the OS CSPRNG.

Embeds the current Unix millisecond timestamp in the high 48 bits; does not
promise strict monotonicity within a millisecond or across clock steps.
Refuses timestamps before the Unix epoch or `>= 2^48` ms with `VAEL_UUID_CLOCK`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Canonical 36-character lowercase RFC 9562 UUIDv7 string.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when any argument is supplied.</li><li><code>UuidError</code> — with <code>code</code> <code>&quot;VAEL_UUID_CLOCK&quot;</code> or <code>&quot;VAEL_UUID_RANDOM&quot;</code>.<br><br>The creation time is readable by anyone holding the ID; use <code>v4()</code> for identifiers exposed to untrusted parties. Within one millisecond, a monotonic 12-bit counter keeps generation order (RFC 9562 §6.2 Method 1); a backward clock step can still produce an earlier timestamp than an ID issued before the step.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { v7 } from "vael:uuid";

const id = v7();
console.log(id.length); // 36
```

## Interfaces

### UuidError

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> UuidError <span class="vael-tok-kw">extends</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> {
  <span class="vael-tok-kw">readonly</span> code: <a class="vael-type-link" href="#uuiderrorcode">UuidErrorCode</a>;
  <span class="vael-tok-kw">readonly</span> cause?: <span class="vael-tok-kw">string</span>;
}</code></pre>

Error thrown by `vael:uuid` generators on entropy, clock-range, or
allocation failure.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>code</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#uuiderrorcode">UuidErrorCode</a></code></td><td>Stable machine-readable code.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>cause</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Fixed non-secret diagnostic (OS error number or category) on random failures.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr></tbody></table></div>

## Type Aliases

### UuidErrorCode

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> UuidErrorCode = <span class="vael-tok-str">&quot;VAEL_UUID_RANDOM&quot;</span> | <span class="vael-tok-str">&quot;VAEL_UUID_CLOCK&quot;</span> | <span class="vael-tok-str">&quot;VAEL_UUID_INTERNAL&quot;</span>;</code></pre>

Error codes thrown by `vael:uuid` generators on `Error.code`.
