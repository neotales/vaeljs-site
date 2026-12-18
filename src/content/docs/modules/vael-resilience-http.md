---
title: "vael:resilience/http"
description: "HTTP retry classification and `Retry-After` header parsing helpers."
---

HTTP retry classification and `Retry-After` header parsing helpers.

Available in both `vjs` (`vaeljs`) and `vjs-lite` (`vaeljs-lite`) runtimes.
Provides RFC-compliant `Retry-After` parsing (`delta-seconds`, IMF-fixdate,
RFC 850, and ANSI C `asctime`), retryable HTTP status classification, and
idempotent HTTP method checks.

<div class="vael-api-header-card">
  <div class="vael-api-header-row">
    <span class="vael-api-spec"><code>import ... from "vael:resilience/http"</code></span>
    <div class="vael-api-pills"><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span> <span class="vael-pill vael-pill-v8">vjs (V8)</span> <span class="vael-pill vael-pill-lite">vjs-lite (QuickJS)</span></div>
  </div>
  <div class="vael-api-feature"><strong>Cargo feature:</strong> <code>vael-resilience</code> (enabled by default in <code>vaeljs-core</code> and <code>vaeljs-lite-core</code>)</div>

</div>

## Example

```ts
import { mayRetryMethod, retryAfter, retryStatus } from "vael:resilience/http";

if (mayRetryMethod("GET") && retryStatus(429)) {
  const delayMs = retryAfter("120", { maxMs: 30_000 }) ?? 1000;
  console.log("Retry after ms:", delayMs);
}
```

<div class="vael-api-toc">
<div class="vael-api-toc-title">API Symbols</div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Functions (3)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#retrystatus"><div class="vael-api-toc-name"><code>retryStatus</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></span></div><div class="vael-api-toc-desc">Return whether an HTTP response <code>status</code> code is retryable (<code>408</code>, <code>429</code>, or <code>500..=599</code> by default; opt into the transient-only set with...</div></a>
<a class="vael-api-toc-item" href="#retryafter"><div class="vael-api-toc-name"><code>retryAfter</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></span></div><div class="vael-api-toc-desc">Parse an HTTP <code>Retry-After</code> header value (<code>delta-seconds</code> or IMF-fixdate / RFC 850 / <code>asctime</code> HTTP-date) into milliseconds clamped to...</div></a>
<a class="vael-api-toc-item" href="#mayretrymethod"><div class="vael-api-toc-name"><code>mayRetryMethod</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></span></div><div class="vael-api-toc-desc">Return whether an HTTP <code>method</code> may be safely retried: <code>GET</code>, <code>HEAD</code>, <code>OPTIONS</code>, and <code>TRACE</code> unconditionally; <code>PUT</code> and <code>DELETE</code> only whe...</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Interfaces (2)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#retryafteroptions"><div class="vael-api-toc-name"><code>RetryAfterOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></span></div><div class="vael-api-toc-desc">Options accepted by <code>retryAfter(headerValue, options)</code>.</div></a>
<a class="vael-api-toc-item" href="#retrystatusoptions"><div class="vael-api-toc-name"><code>RetryStatusOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></span></div><div class="vael-api-toc-desc">Options accepted by <code>retryStatus(status, options)</code>.</div></a>
</div></div>
</div>

## Functions

### retryStatus

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> retryStatus(status: <span class="vael-tok-kw">number</span>, options?: <a class="vael-type-link" href="#retrystatusoptions">RetryStatusOptions</a>): <span class="vael-tok-kw">boolean</span>;</code></pre>

Return whether an HTTP response `status` code is retryable (`408`, `429`,
or `500..=599` by default; opt into the transient-only set with
`{ includeServerError: "transient" }`).

Non-integer or non-numeric values return `false`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>status</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>HTTP status code to classify.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#retrystatusoptions">RetryStatusOptions</a></code></td><td>Optional <code>{ includeServerError }</code> mode.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code> — <code>true</code> if <code>status</code> is retryable under the chosen mode.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { retryStatus } from "vael:resilience/http";

console.log(retryStatus(429)); // true
console.log(retryStatus(404)); // false
```

### retryAfter

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> retryAfter(
  headerValue: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span> | <span class="vael-tok-kw">undefined</span>,
  options?: <a class="vael-type-link" href="#retryafteroptions">RetryAfterOptions</a>,
): <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span>;</code></pre>

Parse an HTTP `Retry-After` header value (`delta-seconds` or IMF-fixdate /
RFC 850 / `asctime` HTTP-date) into milliseconds clamped to `0..=maxMs`.

Returns `null` when `headerValue` is `null`, `undefined`, empty,
malformed, or in the past relative to `nowMs`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>headerValue</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span> | <span class="vael-tok-kw">undefined</span></code></td><td>Raw <code>Retry-After</code> header string, <code>null</code>, or <code>undefined</code>.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#retryafteroptions">RetryAfterOptions</a></code></td><td>Optional <code>{ nowMs, maxMs }</code> overrides.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span></code> — Delay in milliseconds (<code>0..=maxMs</code>), or <code>null</code> if absent, invalid, or expired.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>headerValue</code> is not a string, <code>null</code>, or <code>undefined</code>, or <code>options</code> is invalid.</li><li><code>RangeError</code> — when <code>nowMs</code> is non-finite or <code>maxMs</code> is negative or <code>NaN</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { retryAfter } from "vael:resilience/http";

console.log(retryAfter("30")); // 30000
console.log(retryAfter("120", { maxMs: 60_000 })); // 60000
console.log(retryAfter(null)); // null
```

### mayRetryMethod

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> mayRetryMethod(method: <span class="vael-tok-kw">string</span>, bodyRewindable?: <span class="vael-tok-kw">boolean</span>): <span class="vael-tok-kw">boolean</span>;</code></pre>

Return whether an HTTP `method` may be safely retried: `GET`, `HEAD`,
`OPTIONS`, and `TRACE` unconditionally; `PUT` and `DELETE` only when
`bodyRewindable` is truthy.

Input is trimmed and matched case-insensitively.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>method</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>HTTP method name (for example <code>&quot;GET&quot;</code>, <code>&quot;POST&quot;</code>, <code>&quot;PUT&quot;</code>).</td></tr><tr><td><code>bodyRewindable</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether the request body can be replayed on retry (defaults to <code>false</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code> — <code>true</code> if the method is safe to retry.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>method</code> is not a string.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { mayRetryMethod } from "vael:resilience/http";

console.log(mayRetryMethod("GET")); // true
console.log(mayRetryMethod("POST")); // false
console.log(mayRetryMethod("PUT", true)); // true
```

## Interfaces

### RetryAfterOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> RetryAfterOptions {
  <span class="vael-tok-kw">readonly</span> nowMs?: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> maxMs?: <span class="vael-tok-kw">number</span>;
}</code></pre>

Options accepted by `retryAfter(headerValue, options)`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>nowMs</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Current epoch timestamp in milliseconds used to compute relative HTTP-date deltas (defaults to <code>Date.now()</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr><tr><td><code>maxMs</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Maximum delay cap in milliseconds (<code>&gt;= 0</code> or <code>Infinity</code>, defaults to <code>2147483647</code> to stay within the timer contract).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr></tbody></table></div>

### RetryStatusOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> RetryStatusOptions {
  <span class="vael-tok-kw">readonly</span> includeServerError?: <span class="vael-tok-str">&quot;all&quot;</span> | <span class="vael-tok-str">&quot;transient&quot;</span>;
}</code></pre>

Options accepted by `retryStatus(status, options)`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>includeServerError</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;all&quot;</span> | <span class="vael-tok-str">&quot;transient&quot;</span></code></td><td>Which 5xx range to retry: <code>&quot;all&quot;</code> (<code>500..=599</code>, default) or <code>&quot;transient&quot;</code> (<code>500</code>, <code>502</code>, <code>503</code>, <code>504</code> only).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr></tbody></table></div>
