---
title: "vael:cron"
description: "UTC five-field cron scheduler and next-occurrence calculator."
---

UTC five-field cron scheduler and next-occurrence calculator.

Available in the `vjs` (`vaeljs`) runtime only; absent in `vjs-lite` and
`wasm32`. Evaluates standard five-field UTC expressions
(`minute hour day-of-month month day-of-week`) with overlap and missed-tick
protection.

Day-of-month and day-of-week follow the POSIX/Vixie rule. A field is
unrestricted when its resolved value set covers the whole field range: `*`,
a wildcard with step 1, and `1-31` for day-of-month (and `0-7` for
day-of-week) all behave as unrestricted. When both fields are restricted, a
day matches when either matches; when only one is restricted, that field
alone decides.

Every occurrence is UTC. There is no local-time mode, DST handling, or
time-zone option; `0 9 * * *` is 09:00 UTC. A local 09:00 schedule must be
converted to the current UTC offset by the caller (for example with `Intl`
or `vael:fmt`) and re-created when the offset changes at a DST transition.

Without an `onEvent` observer, a callback error is written as a diagnostic
line to stderr and the schedule continues; with an observer it is delivered
as a non-fatal `error` event. `onEvent` errors are discarded.

<div class="vael-api-header-card">
  <div class="vael-api-header-row">
    <span class="vael-api-spec"><code>import ... from "vael:cron"</code></span>
    <div class="vael-api-pills"><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span> <span class="vael-pill vael-pill-v8">vjs (V8)</span></div>
  </div>
  <div class="vael-api-feature"><strong>Cargo feature:</strong> Always enabled in <code>vaeljs-core</code> (absent in <code>vaeljs-lite-core</code>)</div>

</div>

## Example

```ts
import { cron, next } from "vael:cron";

const upcoming = next("0 9 * * 1-5", new Date("2026-01-01T00:00:00Z"));
console.log(upcoming?.toISOString());

const job = cron("* * * * *", () => {
  console.log("tick");
});
job.dispose();
```

<div class="vael-api-toc">
<div class="vael-api-toc-title">API Symbols</div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Functions (3)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#cron"><div class="vael-api-toc-name"><code>cron</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Schedule <code>callback</code> on a UTC five-field cron expression (<code>minute hour day-of-month month day-of-week</code>, max 512 bytes).</div></a>
<a class="vael-api-toc-item" href="#next"><div class="vael-api-toc-name"><code>next</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Compute the first UTC occurrence strictly after <code>after</code>, or <code>null</code> if none exists within the 100-year (<code>366 * 100</code> days) search span or...</div></a>
<a class="vael-api-toc-item" href="#activejobs"><div class="vael-api-toc-name"><code>activeJobs</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Number of live cron jobs in this runtime (out of the 1024-job cap).</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Classes (1)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#cronerror"><div class="vael-api-toc-name"><code>CronError</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Error thrown for invalid cron expressions, expression length limits, job limits, missing future occurrences, or invalid cron arguments.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Interfaces (2)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#cronoptions"><div class="vael-api-toc-name"><code>CronOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Options accepted by <code>cron(expression, callback, options)</code>.</div></a>
<a class="vael-api-toc-item" href="#cronjob"><div class="vael-api-toc-name"><code>CronJob</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Frozen handle controlling a scheduled UTC cron job.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Type Aliases (2)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#cronerrorcode"><div class="vael-api-toc-name"><code>CronErrorCode</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Error codes reported on <code>CronError.code</code>.</div></a>
<a class="vael-api-toc-item" href="#cronevent"><div class="vael-api-toc-name"><code>CronEvent</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Scheduler lifecycle event passed to <code>options.onEvent</code>.</div></a>
</div></div>
</div>

## Functions

### cron

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> cron(
  expression: <span class="vael-tok-kw">string</span>,
  callback: () =&gt; <span class="vael-tok-kw">void</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">PromiseLike</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;,
  options?: <a class="vael-type-link" href="#cronoptions">CronOptions</a>,
): <a class="vael-type-link" href="#cronjob">CronJob</a>;</code></pre>

Schedule `callback` on a UTC five-field cron expression
(`minute hour day-of-month month day-of-week`, max 512 bytes).

At most 1024 active jobs may exist concurrently. One callback executes at a
time; returned Promises are awaited before the next tick is eligible.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>expression</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Five-field UTC cron expression (no extended <code>L</code>/<code>W</code>/<code>#</code>/<code>?</code>).</td></tr><tr><td><code>callback</code></td><td><code class="vael-type-inline">() =&gt; <span class="vael-tok-kw">void</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">PromiseLike</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;</code></td><td>Invoked with no arguments on each eligible tick.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#cronoptions">CronOptions</a></code></td><td>Optional <code>{ onEvent }</code> observer.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#cronjob">CronJob</a></code> — Frozen <code>CronJob</code> handle whose <code>dispose()</code> stops future ticks.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on invalid arguments or unknown options.</li><li><code>CronError</code> — with <code>code</code> <code>&quot;VAEL_CRON_EXPRESSION&quot;</code>, <code>&quot;VAEL_CRON_EXPRESSION_LENGTH&quot;</code>, <code>&quot;VAEL_CRON_LIMIT&quot;</code>, <code>&quot;VAEL_CRON_NO_OCCURRENCE&quot;</code>, or <code>&quot;VAEL_CRON_ARGUMENT&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { cron } from "vael:cron";

const job = cron("0 * * * *", async () => {
  console.log("hourly job");
}, {
  onEvent: (ev) => console.warn(ev.type),
});
job.dispose();
```

### next

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> next(expression: <span class="vael-tok-kw">string</span>, after?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date" target="_blank" rel="noopener">Date</a> | <span class="vael-tok-kw">number</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date" target="_blank" rel="noopener">Date</a> | <span class="vael-tok-kw">null</span>;</code></pre>

Compute the first UTC occurrence strictly after `after`, or `null` if none
exists within the 100-year (`366 * 100` days) search span or `Date` range.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>expression</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Five-field UTC cron expression (max 512 bytes).</td></tr><tr><td><code>after</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date" target="_blank" rel="noopener">Date</a> | <span class="vael-tok-kw">number</span></code></td><td>Reference <code>Date</code> or epoch milliseconds (defaults to current host UTC time).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date" target="_blank" rel="noopener">Date</a> | <span class="vael-tok-kw">null</span></code> — Next matching UTC <code>Date</code>, or <code>null</code> when no occurrence exists in range.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>expression</code> or <code>after</code> has an invalid type.</li><li><code>RangeError</code> — when <code>after</code> is an invalid <code>Date</code>, non-finite, or outside the JavaScript <code>Date</code> range (<code>±8.64e15</code> ms).</li><li><code>CronError</code> — with <code>code</code> <code>&quot;VAEL_CRON_EXPRESSION&quot;</code>, <code>&quot;VAEL_CRON_EXPRESSION_LENGTH&quot;</code>, or <code>&quot;VAEL_CRON_ARGUMENT&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { next } from "vael:cron";

const after = new Date("2026-01-01T00:00:00Z");
console.log(next("30 12 * * *", after)?.toISOString());
```

### activeJobs

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> activeJobs(): <span class="vael-tok-kw">number</span>;</code></pre>

Number of live cron jobs in this runtime (out of the 1024-job cap).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code> — Count of active jobs.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { activeJobs, cron } from "vael:cron";

const job = cron("0 * * * *", () => {});
console.log(activeJobs()); // 1
job.dispose();
```

## Classes

### CronError

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> CronError <span class="vael-tok-kw">extends</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> {
  <span class="vael-tok-kw">override</span> name: <span class="vael-tok-str">&quot;CronError&quot;</span>;
  code: <a class="vael-type-link" href="#cronerrorcode">CronErrorCode</a>;
  <span class="vael-tok-kw">constructor</span>(code: <a class="vael-type-link" href="#cronerrorcode">CronErrorCode</a>, message: <span class="vael-tok-kw">string</span>);
}</code></pre>

Error thrown for invalid cron expressions, expression length limits, job
limits, missing future occurrences, or invalid cron arguments.

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code><span class="vael-tok-kw">constructor</span>(code: <a class="vael-type-link" href="#cronerrorcode">CronErrorCode</a>, message: <span class="vael-tok-kw">string</span>);</code></pre>

Construct a `CronError`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>code</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#cronerrorcode">CronErrorCode</a></code></td><td>Machine-readable <code>CronErrorCode</code>.</td></tr><tr><td><code>message</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Human-readable error message.</td></tr></tbody></table></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { CronError } from "vael:cron";

const err = new CronError("VAEL_CRON_EXPRESSION", "invalid minute field");
console.log(err.name, err.code); // "CronError" "VAEL_CRON_EXPRESSION"
```

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>name</code> </td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;CronError&quot;</span></code></td><td>Error name (<code>&quot;CronError&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>code</code> </td><td><code class="vael-type-inline"><a class="vael-type-link" href="#cronerrorcode">CronErrorCode</a></code></td><td>Machine-readable cron error code.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr></tbody></table></div>

## Interfaces

### CronOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> CronOptions {
  onEvent?: (event: <a class="vael-type-link" href="#cronevent">CronEvent</a>) =&gt; <span class="vael-tok-kw">void</span>;
}</code></pre>

Options accepted by `cron(expression, callback, options)`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>onEvent</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">(event: <a class="vael-type-link" href="#cronevent">CronEvent</a>) =&gt; <span class="vael-tok-kw">void</span></code></td><td>Observer invoked with frozen <code>overlap</code>, <code>missed</code>, <code>error</code>, or <code>stop</code> events. It is read once and errors thrown by it are discarded so the schedule stays alive.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr></tbody></table></div>

### CronJob

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> CronJob {
  <span class="vael-tok-kw">readonly</span> expression: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> disposed: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">readonly</span> active: <span class="vael-tok-kw">boolean</span>;
  dispose(): <span class="vael-tok-kw">void</span>;
  next(after?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date" target="_blank" rel="noopener">Date</a> | <span class="vael-tok-kw">number</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date" target="_blank" rel="noopener">Date</a> | <span class="vael-tok-kw">null</span>;
  unref(): <a class="vael-type-link" href="#cronjob">CronJob</a>;
  ref(): <a class="vael-type-link" href="#cronjob">CronJob</a>;
  [Symbol.dispose](): <span class="vael-tok-kw">void</span>;
}</code></pre>

Frozen handle controlling a scheduled UTC cron job.

Undisposed jobs keep the event loop alive by default; `unref()` releases
the event-loop ref while the job remains active, and `ref()` restores it.
`[Symbol.dispose]` is also installed as an alias for `dispose` when
`Symbol.dispose` exists in the engine.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>expression</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Validated cron expression text for this job.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>disposed</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether <code>dispose()</code> has ended this job.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>active</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether this job is still active (<code>!disposed</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### CronJob.dispose

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>dispose(): <span class="vael-tok-kw">void</span>;</code></pre>

Cancel any pending timer wait and release the host job resource.
Idempotent; does not interrupt a callback that is already running.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { cron } from "vael:cron";

const job = cron("5 * * * *", () => {
  console.log("check");
});
job.dispose();
```

#### CronJob.next

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>next(after?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date" target="_blank" rel="noopener">Date</a> | <span class="vael-tok-kw">number</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date" target="_blank" rel="noopener">Date</a> | <span class="vael-tok-kw">null</span>;</code></pre>

Return the next occurrence strictly after `after` (default: now) for this
job's already-parsed expression, or `null` when none exists.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>after</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date" target="_blank" rel="noopener">Date</a> | <span class="vael-tok-kw">number</span></code></td><td>Optional reference <code>Date</code> or epoch milliseconds.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date" target="_blank" rel="noopener">Date</a> | <span class="vael-tok-kw">null</span></code> — Next matching UTC <code>Date</code>, or <code>null</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>after</code> has an invalid type.</li><li><code>RangeError</code> — when <code>after</code> is an invalid <code>Date</code> or non-finite/out-of-range number.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { cron } from "vael:cron";

const job = cron("0 * * * *", () => {});
console.log(job.next(new Date("2026-01-01T00:00:00Z"))?.toISOString());
job.dispose();
```

#### CronJob.unref

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>unref(): <a class="vael-type-link" href="#cronjob">CronJob</a>;</code></pre>

Stop keeping the event loop alive for this job's pending wait.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#cronjob">CronJob</a></code> — This job for chaining.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { cron } from "vael:cron";

const job = cron("0 * * * *", () => {}).unref();
job.dispose();
```

#### CronJob.ref

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>ref(): <a class="vael-type-link" href="#cronjob">CronJob</a>;</code></pre>

Restore the event-loop ref for this job's pending wait.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#cronjob">CronJob</a></code> — This job for chaining.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { cron } from "vael:cron";

const job = cron("0 * * * *", () => {}).unref().ref();
job.dispose();
```

#### CronJob.[Symbol.dispose]

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>[Symbol.dispose](): <span class="vael-tok-kw">void</span>;</code></pre>

Alias for `dispose` when the engine provides `Symbol.dispose`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { cron } from "vael:cron";

const job = cron("0 * * * *", () => {});
job[Symbol.dispose]();
```

## Type Aliases

### CronErrorCode

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> CronErrorCode =
  | <span class="vael-tok-str">&quot;VAEL_CRON_EXPRESSION&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_CRON_EXPRESSION_LENGTH&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_CRON_LIMIT&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_CRON_NO_OCCURRENCE&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_CRON_ARGUMENT&quot;</span>;</code></pre>

Error codes reported on `CronError.code`.

### CronEvent

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> CronEvent =
  | {
      <span class="vael-tok-cmt">/** Tick arrived while the previous callback was still running and was skipped. @since 0.0.0-alpha.0 */</span>
      <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">type</span>: <span class="vael-tok-str">&quot;overlap&quot;</span>;
      <span class="vael-tok-cmt">/** Scheduled UTC occurrence time. @since 0.0.0-alpha.0 */</span>
      <span class="vael-tok-kw">readonly</span> scheduledTime: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date" target="_blank" rel="noopener">Date</a>;
      <span class="vael-tok-cmt">/** Actual UTC wake-up time. @since 0.0.0-alpha.0 */</span>
      <span class="vael-tok-kw">readonly</span> wokeAt: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date" target="_blank" rel="noopener">Date</a>;
    }
  | {
      <span class="vael-tok-cmt">/** Wake-up was late enough that the following occurrence was already due; stale tick was skipped. @since 0.0.0-alpha.0 */</span>
      <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">type</span>: <span class="vael-tok-str">&quot;missed&quot;</span>;
      <span class="vael-tok-cmt">/** Scheduled UTC occurrence time that was missed. @since 0.0.0-alpha.0 */</span>
      <span class="vael-tok-kw">readonly</span> scheduledTime: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date" target="_blank" rel="noopener">Date</a>;
      <span class="vael-tok-cmt">/** Actual UTC wake-up time. @since 0.0.0-alpha.0 */</span>
      <span class="vael-tok-kw">readonly</span> wokeAt: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date" target="_blank" rel="noopener">Date</a>;
      <span class="vael-tok-cmt">/** Number of stale occurrences skipped by this wake-up. @since 0.0.0-alpha.0 */</span>
      <span class="vael-tok-kw">readonly</span> skipped: <span class="vael-tok-kw">number</span>;
    }
  | {
      <span class="vael-tok-cmt">/** Callback threw synchronously, returned a rejected Promise, or the scheduler encountered a wait error. @since 0.0.0-alpha.0 */</span>
      <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">type</span>: <span class="vael-tok-str">&quot;error&quot;</span>;
      <span class="vael-tok-cmt">/** Thrown or rejected value. @since 0.0.0-alpha.0 */</span>
      <span class="vael-tok-kw">readonly</span> error: <span class="vael-tok-kw">unknown</span>;
      <span class="vael-tok-cmt">/** `true` if a fatal scheduler error terminated the job; `false` for a callback error. @since 0.0.0-alpha.0 */</span>
      <span class="vael-tok-kw">readonly</span> fatal: <span class="vael-tok-kw">boolean</span>;
    }
  | {
      <span class="vael-tok-cmt">/** Job ended and released its host resource. @since 0.0.0-alpha.0 */</span>
      <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">type</span>: <span class="vael-tok-str">&quot;stop&quot;</span>;
      <span class="vael-tok-cmt">/** Why the job stopped. @since 0.0.0-alpha.0 */</span>
      <span class="vael-tok-kw">readonly</span> reason: <span class="vael-tok-str">&quot;disposed&quot;</span> | <span class="vael-tok-str">&quot;completed&quot;</span>;
    };</code></pre>

Scheduler lifecycle event passed to `options.onEvent`.
