---
title: "vael:resilience"
description: "Composable fault-tolerance primitives (`Policy`, `Pipeline`), retry loops (`retry`, `retrySync`, `Delay`), circuit breakers..."
---

Composable fault-tolerance primitives (`Policy`, `Pipeline`), retry loops
(`retry`, `retrySync`, `Delay`), circuit breakers (`CircuitBreaker`),
bulkheads (`Bulkhead`), rate limiters (`RateLimiter`), and deterministic
clocks (`SystemClock`, `ManualClock`).

Available in both `vjs` (`vaeljs`) and `vjs-lite` (`vaeljs-lite`) runtimes.
Policy state is isolate-local (never shared across isolates). Operations in
`Pipeline.execute()` / `Pipeline.executeSync()` and `retry()` / `retrySync()`
return `Result` values rather than throwing expected failures.

<div class="vael-api-header-card">
  <div class="vael-api-header-row">
    <span class="vael-api-spec"><code>import ... from "vael:resilience"</code></span>
    <div class="vael-api-pills"><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span> <span class="vael-pill vael-pill-v8">vjs (V8)</span> <span class="vael-pill vael-pill-lite">vjs-lite (QuickJS)</span></div>
  </div>
  <div class="vael-api-feature"><strong>Cargo feature:</strong> <code>vael-resilience</code> (enabled by default in <code>vaeljs-core</code> and <code>vaeljs-lite-core</code>; requires <code>vael-error</code>, <code>vael-results</code>, and <code>vael-concurrency</code>)</div>
  <div class="vael-api-note">Delayed retries, hedges, and timeouts use native timers on <code>vjs</code> and <code>vjs-lite</code> (<code>timers</code> feature) and support <code>ManualClock</code> or custom sleepers on <code>wasm32</code>.</div>
</div>

## Example

```ts
import { ok, fail } from "vael:results";
import {
  CircuitBreaker,
  Delay,
  Pipeline,
  Policy,
  outcomeToResult,
} from "vael:resilience";

const breaker = new CircuitBreaker({ threshold: 3, breakForMs: 5000 });
const pipeline = new Pipeline([
  Policy.timeout(1000),
  Policy.retry({ maxAttempts: 3, delay: Delay.exponential({ baseMs: 25, maxMs: 250 }) }),
  Policy.breaker(breaker),
]);

const outcome = await pipeline.execute(async (signal) => {
  if (signal.aborted) return fail("aborted");
  return ok("ready");
}, { idempotent: true });

const res = outcomeToResult(outcome);
console.log(res.valueOr("unavailable"));
```

<div class="vael-api-toc">
<div class="vael-api-toc-title">API Symbols</div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Functions (3)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#outcometoresult"><div class="vael-api-toc-name"><code>outcomeToResult</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></span></div><div class="vael-api-toc-desc">Convert an <code>Outcome&lt;T, E&gt;</code> into a <code>Result</code> (<code>Ok&lt;T&gt;</code> for <code>&quot;success&quot;</code>, <code>Fail&lt;never, E&gt;</code> for <code>&quot;failure&quot;</code>, <code>Fail&lt;never, TimeoutError&gt;</code> for...</div></a>
<a class="vael-api-toc-item" href="#retry"><div class="vael-api-toc-name"><code>retry</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></span></div><div class="vael-api-toc-desc">Standalone async-first retry runner for <code>Result</code>-returning operations.</div></a>
<a class="vael-api-toc-item" href="#retrysync"><div class="vael-api-toc-name"><code>retrySync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></span></div><div class="vael-api-toc-desc">Synchronous counterpart to <code>retry()</code> for synchronous <code>Result</code>-returning operations.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Classes (6)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#resilienceerror"><div class="vael-api-toc-name"><code>ResilienceError</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></span></div><div class="vael-api-toc-desc">Error raised by <code>vael:resilience</code> for invalid policy configuration or rejected execution outcomes (<code>breaker_open</code>, <code>bulkhead_full</code>, etc.).</div></a>
<a class="vael-api-toc-item" href="#manualclock"><div class="vael-api-toc-name"><code>ManualClock</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></span></div><div class="vael-api-toc-desc">Deterministic injectable clock whose time advances only via <code>advance()</code> or <code>set()</code>.</div></a>
<a class="vael-api-toc-item" href="#circuitbreaker"><div class="vael-api-toc-name"><code>CircuitBreaker</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></span></div><div class="vael-api-toc-desc">Isolate-local circuit breaker supporting <code>&quot;consecutive&quot;</code> (default) and <code>&quot;rate&quot;</code> failure modes, single <code>half_open</code> probe admission...</div></a>
<a class="vael-api-toc-item" href="#bulkhead"><div class="vael-api-toc-name"><code>Bulkhead</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></span></div><div class="vael-api-toc-desc">Concurrency bulkhead with <code>maxInFlight</code> slots, optional bounded FIFO <code>maxQueue</code>, <code>tryAcquire()</code>, cancellable <code>acquire()</code>, and <code>execute</code>/...</div></a>
<a class="vael-api-toc-item" href="#ratelimiter"><div class="vael-api-toc-name"><code>RateLimiter</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></span></div><div class="vael-api-toc-desc">Token-bucket and <code>fixed_window</code> rate limiter with injectable <code>Clock</code>, non-blocking <code>tryAcquire(cost?)</code>, and waiting <code>acquire(options?)</code>.</div></a>
<a class="vael-api-toc-item" href="#pipeline"><div class="vael-api-toc-name"><code>Pipeline</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></span></div><div class="vael-api-toc-desc">Ordered policy composition pipeline (outermost policy at index <code>0</code>), supporting both async <code>execute()</code> and synchronous <code>executeSync()</code>.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Interfaces (18)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#resilienceerroroptions"><div class="vael-api-toc-name"><code>ResilienceErrorOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></span></div><div class="vael-api-toc-desc">Options accepted by <code>new ResilienceError(code, message, options)</code>.</div></a>
<a class="vael-api-toc-item" href="#clock"><div class="vael-api-toc-name"><code>Clock</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></span></div><div class="vael-api-toc-desc">Injectable monotonic clock contract used by <code>CircuitBreaker</code>, <code>RateLimiter</code>, <code>Pipeline</code>, and <code>retry</code>.</div></a>
<a class="vael-api-toc-item" href="#exponentialdelayoptions"><div class="vael-api-toc-name"><code>ExponentialDelayOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></span></div><div class="vael-api-toc-desc">Exponential backoff options accepted by <code>Delay.exponential</code>.</div></a>
<a class="vael-api-toc-item" href="#jitteredexponentialdelayoptions"><div class="vael-api-toc-name"><code>JitteredExponentialDelayOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></span></div><div class="vael-api-toc-desc">Jittered exponential backoff options accepted by <code>Delay.jitteredExponential</code>.</div></a>
<a class="vael-api-toc-item" href="#classifiercontext"><div class="vael-api-toc-name"><code>ClassifierContext</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></span></div><div class="vael-api-toc-desc">Execution context passed as the optional second <code>classify</code> argument.</div></a>
<a class="vael-api-toc-item" href="#resilienceevent"><div class="vael-api-toc-name"><code>ResilienceEvent</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></span></div><div class="vael-api-toc-desc">Observability event emitted to <code>options.onEvent</code> during <code>Pipeline</code>, <code>CircuitBreaker</code>, or <code>Bulkhead</code> execution.</div></a>
<a class="vael-api-toc-item" href="#guardexecoptions"><div class="vael-api-toc-name"><code>GuardExecOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></span></div><div class="vael-api-toc-desc">Options accepted by <code>CircuitBreaker.execute</code> / <code>executeSync</code> and <code>Bulkhead.execute</code> / <code>executeSync</code>.</div></a>
<a class="vael-api-toc-item" href="#consecutivecircuitbreakeroptions"><div class="vael-api-toc-name"><code>ConsecutiveCircuitBreakerOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></span></div><div class="vael-api-toc-desc">Configuration for a consecutive-failure <code>CircuitBreaker</code>.</div></a>
<a class="vael-api-toc-item" href="#ratecircuitbreakeroptions"><div class="vael-api-toc-name"><code>RateCircuitBreakerOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></span></div><div class="vael-api-toc-desc">Configuration for a sliding-count failure-rate <code>CircuitBreaker</code>.</div></a>
<a class="vael-api-toc-item" href="#bulkheadoptions"><div class="vael-api-toc-name"><code>BulkheadOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></span></div><div class="vael-api-toc-desc">Options accepted by <code>new Bulkhead(options)</code>.</div></a>
<a class="vael-api-toc-item" href="#tokenbucketratelimiteroptions"><div class="vael-api-toc-name"><code>TokenBucketRateLimiterOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></span></div><div class="vael-api-toc-desc">Token-bucket options for <code>RateLimiter.tokenBucket</code> (and <code>new RateLimiter</code>).</div></a>
<a class="vael-api-toc-item" href="#fixedwindowratelimiteroptions"><div class="vael-api-toc-name"><code>FixedWindowRateLimiterOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></span></div><div class="vael-api-toc-desc">Options for <code>RateLimiter.fixedWindow</code> (and <code>new RateLimiter</code>).</div></a>
<a class="vael-api-toc-item" href="#ratelimiteracquireoptions"><div class="vael-api-toc-name"><code>RateLimiterAcquireOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></span></div><div class="vael-api-toc-desc">Options accepted by <code>RateLimiter.acquire(options)</code>.</div></a>
<a class="vael-api-toc-item" href="#retryconfig"><div class="vael-api-toc-name"><code>RetryConfig</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></span></div><div class="vael-api-toc-desc">Configuration accepted by <code>Policy.retry(config)</code> and <code>retry(op, config)</code>.</div></a>
<a class="vael-api-toc-item" href="#hedgeoptions"><div class="vael-api-toc-name"><code>HedgeOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></span></div><div class="vael-api-toc-desc">Options accepted by <code>Policy.hedge(options)</code>.</div></a>
<a class="vael-api-toc-item" href="#policyspec"><div class="vael-api-toc-name"><code>PolicySpec</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></span></div><div class="vael-api-toc-desc">Opaque variance-annotated frozen policy descriptor created by <code>Policy.*</code> factories and passed to <code>new Pipeline(policies)</code>.</div></a>
<a class="vael-api-toc-item" href="#execoptions"><div class="vael-api-toc-name"><code>ExecOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></span></div><div class="vael-api-toc-desc">Options accepted by <code>Pipeline.execute</code>.</div></a>
<a class="vael-api-toc-item" href="#syncexecoptions"><div class="vael-api-toc-name"><code>SyncExecOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></span></div><div class="vael-api-toc-desc">Options accepted by <code>Pipeline.executeSync</code>.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Type Aliases (20)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#resilienceerrorcode"><div class="vael-api-toc-name"><code>ResilienceErrorCode</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></span></div><div class="vael-api-toc-desc">Machine-readable error codes raised on <code>ResilienceError.code</code>.</div></a>
<a class="vael-api-toc-item" href="#resiliencereason"><div class="vael-api-toc-name"><code>ResilienceReason</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></span></div><div class="vael-api-toc-desc">Lifecycle and rejection reason tags reported on <code>Outcome</code> (<code>kind: &quot;rejected&quot;</code>), <code>ResilienceError.reason</code>, and <code>ResilienceEvent.reason</code>.</div></a>
<a class="vael-api-toc-item" href="#failureclass"><div class="vael-api-toc-name"><code>FailureClass</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></span></div><div class="vael-api-toc-desc">Classification assigned to a failure, timeout, or rejection by <code>classify</code>.</div></a>
<a class="vael-api-toc-item" href="#breakerstate"><div class="vael-api-toc-name"><code>BreakerState</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></span></div><div class="vael-api-toc-desc">Current state of a <code>CircuitBreaker</code>.</div></a>
<a class="vael-api-toc-item" href="#delayconfig"><div class="vael-api-toc-name"><code>DelayConfig</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></span></div><div class="vael-api-toc-desc">Immutable retry backoff strategy descriptor produced by <code>Delay</code>.</div></a>
<a class="vael-api-toc-item" href="#classifieditem"><div class="vael-api-toc-name"><code>ClassifiedItem</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></span></div><div class="vael-api-toc-desc">Input passed to a custom <code>classify(item)</code> predicate.</div></a>
<a class="vael-api-toc-item" href="#classifier"><div class="vael-api-toc-name"><code>Classifier</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></span></div><div class="vael-api-toc-desc">Predicate classifying a failure, timeout, or rejection as <code>&quot;handled&quot;</code> or <code>&quot;unhandled&quot;</code>; receives <code>{ probe }</code> as an optional second argument.</div></a>
<a class="vael-api-toc-item" href="#outcome"><div class="vael-api-toc-name"><code>Outcome</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></span></div><div class="vael-api-toc-desc">Structured outcome returned by <code>Pipeline.execute</code> / <code>Pipeline.executeSync</code>, <code>CircuitBreaker.execute</code> / <code>executeSync</code>, and...</div></a>
<a class="vael-api-toc-item" href="#circuitbreakeroptions"><div class="vael-api-toc-name"><code>CircuitBreakerOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></span></div><div class="vael-api-toc-desc">Options accepted by <code>new CircuitBreaker(options)</code>.</div></a>
<a class="vael-api-toc-item" href="#ratelimiteroptions"><div class="vael-api-toc-name"><code>RateLimiterOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></span></div><div class="vael-api-toc-desc">Discriminated options accepted by <code>new RateLimiter(options)</code>.</div></a>
<a class="vael-api-toc-item" href="#asyncsleeper"><div class="vael-api-toc-name"><code>AsyncSleeper</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></span></div><div class="vael-api-toc-desc">Asynchronous sleep hook signature accepted by <code>RateLimiter.acquire</code>, <code>RetryConfig</code>, <code>retry</code>, and <code>Pipeline.execute</code>.</div></a>
<a class="vael-api-toc-item" href="#syncsleeper"><div class="vael-api-toc-name"><code>SyncSleeper</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></span></div><div class="vael-api-toc-desc">Synchronous sleep hook signature accepted by <code>retrySync</code> and <code>Pipeline.executeSync</code>.</div></a>
<a class="vael-api-toc-item" href="#policymode"><div class="vael-api-toc-name"><code>PolicyMode</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></span></div><div class="vael-api-toc-desc">Execution mode of a <code>PolicySpec</code> or <code>Pipeline</code> (<code>&quot;sync&quot;</code> or <code>&quot;async&quot;</code>).</div></a>
<a class="vael-api-toc-item" href="#fallbackvalue"><div class="vael-api-toc-name"><code>FallbackValue</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></span></div><div class="vael-api-toc-desc">Extract the success value type contributed by a <code>Policy.fallback</code> return value <code>R</code> (<code>T</code> for <code>Ok&lt;T, unknown&gt;</code>, <code>never</code> for <code>Fail</code>, or <code>R</code>...</div></a>
<a class="vael-api-toc-item" href="#fallbackerror"><div class="vael-api-toc-name"><code>FallbackError</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></span></div><div class="vael-api-toc-desc">Extract the error type contributed by a <code>Policy.fallback</code> return value <code>R</code> (<code>E</code> for <code>Fail&lt;unknown, E&gt;</code> or <code>Ok&lt;unknown, E&gt;</code>, otherwise...</div></a>
<a class="vael-api-toc-item" href="#pipelineint"><div class="vael-api-toc-name"><code>PipelineInT</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></span></div><div class="vael-api-toc-desc">Intersection of input value constraints required across all <code>Policies</code> in a <code>Pipeline</code>.</div></a>
<a class="vael-api-toc-item" href="#pipelineine"><div class="vael-api-toc-name"><code>PipelineInE</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></span></div><div class="vael-api-toc-desc">Intersection of input error constraints required across all <code>Policies</code> in a <code>Pipeline</code>.</div></a>
<a class="vael-api-toc-item" href="#pipelineoutt"><div class="vael-api-toc-name"><code>PipelineOutT</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></span></div><div class="vael-api-toc-desc">Union of additional success value types contributed by policies (such as <code>Policy.fallback</code>) in a <code>Pipeline</code>.</div></a>
<a class="vael-api-toc-item" href="#pipelineoute"><div class="vael-api-toc-name"><code>PipelineOutE</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></span></div><div class="vael-api-toc-desc">Union of additional error types contributed by policies (such as <code>Policy.fallback</code>) in a <code>Pipeline</code>.</div></a>
<a class="vael-api-toc-item" href="#pipelinemode"><div class="vael-api-toc-name"><code>PipelineMode</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></span></div><div class="vael-api-toc-desc">Effective execution mode (<code>&quot;sync&quot;</code> or <code>&quot;async&quot;</code>) derived from <code>Policies</code>.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Constants (3)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#systemclock"><div class="vael-api-toc-name"><code>SystemClock</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></span></div><div class="vael-api-toc-desc">Monotonic-clamped system clock backed by the host monotonic timer (or <code>Date.now()</code>).</div></a>
<a class="vael-api-toc-item" href="#delay"><div class="vael-api-toc-name"><code>Delay</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></span></div><div class="vael-api-toc-desc">Retry backoff delay builders.</div></a>
<a class="vael-api-toc-item" href="#policy"><div class="vael-api-toc-name"><code>Policy</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></span></div><div class="vael-api-toc-desc">Policy factory constructors for <code>Pipeline</code>.</div></a>
</div></div>
</div>

## Functions

### outcomeToResult

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> outcomeToResult&lt;T, E&gt;(
  outcome: <a class="vael-type-link" href="#outcome">Outcome</a>&lt;T, E&gt;,
): import(<span class="vael-tok-str">&quot;vael:results&quot;</span>).Result&lt;
  T,
  E | import(<span class="vael-tok-str">&quot;vael:error&quot;</span>).TimeoutError | import(<span class="vael-tok-str">&quot;vael:error&quot;</span>).CancelledError | <a class="vael-type-link" href="#resilienceerror">ResilienceError</a>
&gt;;</code></pre>

Convert an `Outcome<T, E>` into a `Result` (`Ok<T>` for `"success"`,
`Fail<never, E>` for `"failure"`, `Fail<never, TimeoutError>` for `"timed_out"`,
`Fail<never, CancelledError | Error>` for `"cancelled"`, or
`Fail<never, ResilienceError>` with `VAEL_RESILIENCE_REJECTED` for `"rejected"`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>outcome</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#outcome">Outcome</a>&lt;T, E&gt;</code></td><td>Outcome returned by a <code>Pipeline</code>, <code>CircuitBreaker</code>, or <code>Bulkhead</code>.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">import(<span class="vael-tok-str">&quot;vael:results&quot;</span>).Result&lt;
    T,
    E | import(<span class="vael-tok-str">&quot;vael:error&quot;</span>).TimeoutError | import(<span class="vael-tok-str">&quot;vael:error&quot;</span>).CancelledError | <a class="vael-type-link" href="#resilienceerror">ResilienceError</a>
  &gt;</code> — Corresponding <code>Result</code> value.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>outcome</code> is not a valid <code>Outcome</code> object.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { ok } from "vael:results";
import { Pipeline, Policy, outcomeToResult } from "vael:resilience";

const pipeline = new Pipeline([Policy.timeout(500)]);
const outcome = await pipeline.execute(async () => ok("pong"));
const res = outcomeToResult(outcome);
console.log(res.valueOr("timeout")); // "pong"
```

### retry

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> retry&lt;T, E&gt;(
  operation: (context: {
    <span class="vael-tok-kw">readonly</span> attempt: <span class="vael-tok-kw">number</span>;
    <span class="vael-tok-kw">readonly</span> signal: import(<span class="vael-tok-str">&quot;vael:concurrency&quot;</span>).CancellationSignal;
  }) =&gt; <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">PromiseLike</a>&lt;import(<span class="vael-tok-str">&quot;vael:results&quot;</span>).Result&lt;T, E&gt;&gt; | import(<span class="vael-tok-str">&quot;vael:results&quot;</span>).Result&lt;T, E&gt;,
  options: <a class="vael-type-link" href="#retryconfig">RetryConfig</a>&lt;E&gt; &amp; {
    <span class="vael-tok-kw">readonly</span> signal?: import(<span class="vael-tok-str">&quot;vael:concurrency&quot;</span>).AbortSignalLike;
  },
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;import(<span class="vael-tok-str">&quot;vael:results&quot;</span>).Result&lt;T, E&gt;&gt;;</code></pre>

Standalone async-first retry runner for `Result`-returning operations.

Unlike `Pipeline` + `Policy.retry`, does not need an `idempotent` flag.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>operation</code></td><td><code class="vael-type-inline">(context: {
      <span class="vael-tok-kw">readonly</span> attempt: <span class="vael-tok-kw">number</span>;
      <span class="vael-tok-kw">readonly</span> signal: import(<span class="vael-tok-str">&quot;vael:concurrency&quot;</span>).CancellationSignal;
    }) =&gt; <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">PromiseLike</a>&lt;import(<span class="vael-tok-str">&quot;vael:results&quot;</span>).Result&lt;T, E&gt;&gt; | import(<span class="vael-tok-str">&quot;vael:results&quot;</span>).Result&lt;T, E&gt;</code></td><td>Async or sync function receiving <code>{ attempt, signal }</code> and returning a <code>Result</code>.</td></tr><tr><td><code>options</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#retryconfig">RetryConfig</a>&lt;E&gt; &amp; {
      <span class="vael-tok-kw">readonly</span> signal?: import(<span class="vael-tok-str">&quot;vael:concurrency&quot;</span>).AbortSignalLike;
    }</code></td><td>Retry configuration including <code>maxAttempts</code> and <code>delay</code>.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;import(<span class="vael-tok-str">&quot;vael:results&quot;</span>).Result&lt;T, E&gt;&gt;</code> — Promise resolving to the winning <code>Ok&lt;T&gt;</code> or final <code>Fail&lt;never, E&gt;</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>operation</code> is not a function or returns a non-<code>Result</code>.</li><li><code>ResilienceError</code> — (<code>VAEL_RESILIENCE_INVALID_POLICY</code>) when <code>options</code> are invalid.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { fail, ok } from "vael:results";
import { Delay, retry } from "vael:resilience";

let calls = 0;
const res = await retry(
  async () => (++calls < 2 ? fail("E_TRANSIENT") : ok("connected")),
  { maxAttempts: 3, delay: Delay.exponential({ baseMs: 10, maxMs: 100 }) },
);
console.log(res.valueOr("failed")); // "connected"
```

### retrySync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> retrySync&lt;T, E&gt;(
  operation: (context: {
    <span class="vael-tok-kw">readonly</span> attempt: <span class="vael-tok-kw">number</span>;
    <span class="vael-tok-kw">readonly</span> signal: import(<span class="vael-tok-str">&quot;vael:concurrency&quot;</span>).CancellationSignal;
  }) =&gt; import(<span class="vael-tok-str">&quot;vael:results&quot;</span>).Result&lt;T, E&gt;,
  options: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#omittype-keys" target="_blank" rel="noopener">Omit</a>&lt;<a class="vael-type-link" href="#retryconfig">RetryConfig</a>&lt;E&gt;, <span class="vael-tok-str">&quot;sleeper&quot;</span>&gt; &amp; {
    <span class="vael-tok-kw">readonly</span> signal?: import(<span class="vael-tok-str">&quot;vael:concurrency&quot;</span>).AbortSignalLike;
    <span class="vael-tok-kw">readonly</span> sleeper?: (ms: <span class="vael-tok-kw">number</span>) =&gt; <span class="vael-tok-kw">void</span>;
  },
): import(<span class="vael-tok-str">&quot;vael:results&quot;</span>).Result&lt;T, E&gt;;</code></pre>

Synchronous counterpart to `retry()` for synchronous `Result`-returning
operations.

Non-zero retry delays must supply a synchronous `sleeper`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>operation</code></td><td><code class="vael-type-inline">(context: {
      <span class="vael-tok-kw">readonly</span> attempt: <span class="vael-tok-kw">number</span>;
      <span class="vael-tok-kw">readonly</span> signal: import(<span class="vael-tok-str">&quot;vael:concurrency&quot;</span>).CancellationSignal;
    }) =&gt; import(<span class="vael-tok-str">&quot;vael:results&quot;</span>).Result&lt;T, E&gt;</code></td><td>Synchronous function receiving <code>{ attempt, signal }</code> and returning a <code>Result</code>.</td></tr><tr><td><code>options</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#omittype-keys" target="_blank" rel="noopener">Omit</a>&lt;<a class="vael-type-link" href="#retryconfig">RetryConfig</a>&lt;E&gt;, <span class="vael-tok-str">&quot;sleeper&quot;</span>&gt; &amp; {
      <span class="vael-tok-kw">readonly</span> signal?: import(<span class="vael-tok-str">&quot;vael:concurrency&quot;</span>).AbortSignalLike;
      <span class="vael-tok-kw">readonly</span> sleeper?: (ms: <span class="vael-tok-kw">number</span>) =&gt; <span class="vael-tok-kw">void</span>;
    }</code></td><td>Synchronous retry configuration.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">import(<span class="vael-tok-str">&quot;vael:results&quot;</span>).Result&lt;T, E&gt;</code> — Winning <code>Ok&lt;T&gt;</code> or final <code>Fail&lt;never, E&gt;</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>operation</code> is not a function or returns a non-<code>Result</code>.</li><li><code>ResilienceError</code> — (<code>VAEL_RESILIENCE_INVALID_POLICY</code>) when returning a <code>PromiseLike</code> or retrying <code>delayMs &gt; 0</code> without a sync <code>sleeper</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { fail, ok } from "vael:results";
import { Delay, retrySync } from "vael:resilience";

let attempts = 0;
const res = retrySync(
  () => (++attempts < 2 ? fail("E_BUSY") : ok("ready")),
  { maxAttempts: 3, delay: Delay.fixed(0) },
);
console.log(res.valueOr("unavailable")); // "ready"
```

## Classes

### ResilienceError

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> ResilienceError <span class="vael-tok-kw">extends</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> {
  <span class="vael-tok-kw">constructor</span>(
      code: <a class="vael-type-link" href="#resilienceerrorcode">ResilienceErrorCode</a>,
      message?: <span class="vael-tok-kw">string</span>,
      options?: <a class="vael-type-link" href="#resilienceerroroptions">ResilienceErrorOptions</a>,
    );
  <span class="vael-tok-kw">override</span> <span class="vael-tok-kw">readonly</span> name: <span class="vael-tok-str">&quot;ResilienceError&quot;</span>;
  <span class="vael-tok-kw">readonly</span> code: <a class="vael-type-link" href="#resilienceerrorcode">ResilienceErrorCode</a>;
  <span class="vael-tok-kw">readonly</span> reason?: <a class="vael-type-link" href="#resiliencereason">ResilienceReason</a>;
  <span class="vael-tok-kw">readonly</span> _tag: <span class="vael-tok-str">&quot;ResilienceError&quot;</span>;
}</code></pre>

Error raised by `vael:resilience` for invalid policy configuration or
rejected execution outcomes (`breaker_open`, `bulkhead_full`, etc.).

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code><span class="vael-tok-kw">constructor</span>(
  code: <a class="vael-type-link" href="#resilienceerrorcode">ResilienceErrorCode</a>,
  message?: <span class="vael-tok-kw">string</span>,
  options?: <a class="vael-type-link" href="#resilienceerroroptions">ResilienceErrorOptions</a>,
);</code></pre>

Construct a `ResilienceError` with `code`, optional `message`, and
optional metadata.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>code</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#resilienceerrorcode">ResilienceErrorCode</a></code></td><td>Machine-readable error code.</td></tr><tr><td><code>message</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Human-readable error message (defaults to <code>code</code>).</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#resilienceerroroptions">ResilienceErrorOptions</a></code></td><td>Optional <code>cause</code> and <code>reason</code>.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>code</code> is not a non-empty string or <code>options</code> is invalid.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { ResilienceError } from "vael:resilience";

const err = new ResilienceError("VAEL_RESILIENCE_REJECTED", "breaker open", {
  reason: "breaker_open",
});
console.log(err.code, err.reason); // "VAEL_RESILIENCE_REJECTED" "breaker_open"
```

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>name</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;ResilienceError&quot;</span></code></td><td>Error class name (<code>&quot;ResilienceError&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr><tr><td><code>code</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#resilienceerrorcode">ResilienceErrorCode</a></code></td><td>Machine-readable error code.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr><tr><td><code>reason</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#resiliencereason">ResilienceReason</a></code></td><td>Rejection reason attached when <code>code === &quot;VAEL_RESILIENCE_REJECTED&quot;</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr><tr><td><code>_tag</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;ResilienceError&quot;</span></code></td><td>Discriminant tag (<code>&quot;ResilienceError&quot;</code>), branded as a <code>TaggedError</code> so <code>isTaggedError</code>, <code>matchError</code>, <code>findCause</code>, and <code>formatError</code> accept it.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr></tbody></table></div>

### ManualClock

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> ManualClock <span class="vael-tok-kw">implements</span> <a class="vael-type-link" href="#clock">Clock</a> {
  <span class="vael-tok-kw">constructor</span>(initialMs?: <span class="vael-tok-kw">number</span>);
  nowMs(): <span class="vael-tok-kw">number</span>;
  advance(ms: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">void</span>;
  set(ms: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">void</span>;
}</code></pre>

Deterministic injectable clock whose time advances only via `advance()` or
`set()`.

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code><span class="vael-tok-kw">constructor</span>(initialMs?: <span class="vael-tok-kw">number</span>);</code></pre>

Construct a `ManualClock` starting at `initialMs` (defaults to `0`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>initialMs</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Initial finite non-negative timestamp in milliseconds.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>RangeError</code> — when <code>initialMs</code> is negative or non-finite.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { ManualClock } from "vael:resilience";

const clock = new ManualClock(1000);
console.log(clock.nowMs()); // 1000
```

<div class="vael-api-sublabel">Methods</div>

#### ManualClock.nowMs

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span></div>
<pre class="vael-sig"><code>nowMs(): <span class="vael-tok-kw">number</span>;</code></pre>

Return the current manual clock timestamp in milliseconds.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code> — Current timestamp in milliseconds.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { ManualClock } from "vael:resilience";

const clock = new ManualClock();
clock.advance(250);
console.log(clock.nowMs()); // 250
```

#### ManualClock.advance

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span></div>
<pre class="vael-sig"><code>advance(ms: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Advance the clock forward by `ms` milliseconds.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>ms</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Non-negative finite duration to add.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>RangeError</code> — when <code>ms</code> is negative or non-finite.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { ManualClock } from "vael:resilience";

const clock = new ManualClock();
clock.advance(500);
console.log(clock.nowMs()); // 500
```

#### ManualClock.set

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span></div>
<pre class="vael-sig"><code>set(ms: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Set the clock timestamp to an absolute value `ms` (monotonic: `ms >= nowMs()`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>ms</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Non-negative finite timestamp in milliseconds (<code>&gt;= nowMs()</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>RangeError</code> — when <code>ms</code> is negative, non-finite, or <code>&lt; nowMs()</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { ManualClock } from "vael:resilience";

const clock = new ManualClock(100);
clock.set(500);
console.log(clock.nowMs()); // 500
```

### CircuitBreaker

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> CircuitBreaker {
  <span class="vael-tok-kw">constructor</span>(options: <a class="vael-type-link" href="#circuitbreakeroptions">CircuitBreakerOptions</a>);
  <span class="vael-tok-kw">readonly</span> state: <a class="vael-type-link" href="#breakerstate">BreakerState</a>;
  reset(): <span class="vael-tok-kw">void</span>;
  isolate(): <span class="vael-tok-kw">void</span>;
  execute&lt;T, E&gt;(
      operation: (
        signal: import(<span class="vael-tok-str">&quot;vael:concurrency&quot;</span>).CancellationSignal,
      ) =&gt; <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">PromiseLike</a>&lt;import(<span class="vael-tok-str">&quot;vael:results&quot;</span>).Result&lt;T, E&gt;&gt; | import(<span class="vael-tok-str">&quot;vael:results&quot;</span>).Result&lt;T, E&gt;,
      options?: <a class="vael-type-link" href="#guardexecoptions">GuardExecOptions</a>&lt;NoInfer&lt;E&gt;&gt;,
    ): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#outcome">Outcome</a>&lt;T, E&gt;&gt;;
  executeSync&lt;T, E&gt;(
      operation: (
        signal: import(<span class="vael-tok-str">&quot;vael:concurrency&quot;</span>).CancellationSignal,
      ) =&gt; import(<span class="vael-tok-str">&quot;vael:results&quot;</span>).Result&lt;T, E&gt;,
      options?: <a class="vael-type-link" href="#guardexecoptions">GuardExecOptions</a>&lt;NoInfer&lt;E&gt;&gt;,
    ): <a class="vael-type-link" href="#outcome">Outcome</a>&lt;T, E&gt;;
}</code></pre>

Isolate-local circuit breaker supporting `"consecutive"` (default) and
`"rate"` failure modes, single `half_open` probe admission, `isolate()`,
`reset()`, and direct `execute` / `executeSync`.

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code><span class="vael-tok-kw">constructor</span>(options: <a class="vael-type-link" href="#circuitbreakeroptions">CircuitBreakerOptions</a>);</code></pre>

Construct a `CircuitBreaker` in `"closed"` state.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#circuitbreakeroptions">CircuitBreakerOptions</a></code></td><td>Consecutive or rate-based breaker configuration.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>ResilienceError</code> — (<code>VAEL_RESILIENCE_INVALID_POLICY</code>) when options are invalid.</li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { CircuitBreaker } from "vael:resilience";

const breaker = new CircuitBreaker({ threshold: 3, breakForMs: 5000 });
console.log(breaker.state); // "closed"
```

```ts
import { CircuitBreaker, ManualClock } from "vael:resilience";

const clock = new ManualClock();
const breaker = new CircuitBreaker({
  mode: "rate",
  failureRateThreshold: 0.5,
  minimumCalls: 4,
  windowSize: 10,
  breakForMs: 1000,
  clock,
});
console.log(breaker.state); // "closed"
```

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>state</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#breakerstate">BreakerState</a></code></td><td>Current circuit state (<code>&quot;closed&quot;</code>, <code>&quot;open&quot;</code>, or <code>&quot;half_open&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### CircuitBreaker.reset

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span></div>
<pre class="vael-sig"><code>reset(): <span class="vael-tok-kw">void</span>;</code></pre>

Force the circuit breaker back to `"closed"`, clearing failure counters
and manual isolation.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { CircuitBreaker } from "vael:resilience";

const breaker = new CircuitBreaker({ threshold: 1, breakForMs: 5000 });
breaker.isolate();
breaker.reset();
console.log(breaker.state); // "closed"
```

#### CircuitBreaker.isolate

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span></div>
<pre class="vael-sig"><code>isolate(): <span class="vael-tok-kw">void</span>;</code></pre>

Manually isolate the breaker in `"open"` state (rejecting all calls
until `reset()` is called).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { CircuitBreaker } from "vael:resilience";

const breaker = new CircuitBreaker({ threshold: 3, breakForMs: 5000 });
breaker.isolate();
console.log(breaker.state); // "open"
```

#### CircuitBreaker.execute

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span></div>
<pre class="vael-sig"><code>execute&lt;T, E&gt;(
  operation: (
    signal: import(<span class="vael-tok-str">&quot;vael:concurrency&quot;</span>).CancellationSignal,
  ) =&gt; <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">PromiseLike</a>&lt;import(<span class="vael-tok-str">&quot;vael:results&quot;</span>).Result&lt;T, E&gt;&gt; | import(<span class="vael-tok-str">&quot;vael:results&quot;</span>).Result&lt;T, E&gt;,
  options?: <a class="vael-type-link" href="#guardexecoptions">GuardExecOptions</a>&lt;NoInfer&lt;E&gt;&gt;,
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#outcome">Outcome</a>&lt;T, E&gt;&gt;;</code></pre>

Execute an async or sync `Result`-returning operation through this breaker.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>operation</code></td><td><code class="vael-type-inline">(
        signal: import(<span class="vael-tok-str">&quot;vael:concurrency&quot;</span>).CancellationSignal,
      ) =&gt; <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">PromiseLike</a>&lt;import(<span class="vael-tok-str">&quot;vael:results&quot;</span>).Result&lt;T, E&gt;&gt; | import(<span class="vael-tok-str">&quot;vael:results&quot;</span>).Result&lt;T, E&gt;</code></td><td>Function receiving the attempt <code>CancellationSignal</code> and returning a <code>Result</code>.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#guardexecoptions">GuardExecOptions</a>&lt;NoInfer&lt;E&gt;&gt;</code></td><td>Optional guard execution options (<code>signal</code>, <code>classify</code>, <code>onEvent</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#outcome">Outcome</a>&lt;T, E&gt;&gt;</code> — Promise resolving to the execution <code>Outcome&lt;T, E&gt;</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>operation</code> is not a function or does not return a <code>Result</code>.</li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { ok } from "vael:results";
import { CircuitBreaker, outcomeToResult } from "vael:resilience";

const breaker = new CircuitBreaker({ threshold: 2, breakForMs: 5000 });
const outcome = await breaker.execute(async () => ok("healthy"));
console.log(outcomeToResult(outcome).valueOr("down")); // "healthy"
```

```ts
import { fail } from "vael:results";
import { CircuitBreaker } from "vael:resilience";

const breaker = new CircuitBreaker({ threshold: 1, breakForMs: 1000 });
await breaker.execute(async () => fail("404"), {
  classify: (item) => (item.kind === "failure" && item.error === "404" ? "unhandled" : "handled"),
});
console.log(breaker.state); // "closed"
```

#### CircuitBreaker.executeSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span></div>
<pre class="vael-sig"><code>executeSync&lt;T, E&gt;(
  operation: (
    signal: import(<span class="vael-tok-str">&quot;vael:concurrency&quot;</span>).CancellationSignal,
  ) =&gt; import(<span class="vael-tok-str">&quot;vael:results&quot;</span>).Result&lt;T, E&gt;,
  options?: <a class="vael-type-link" href="#guardexecoptions">GuardExecOptions</a>&lt;NoInfer&lt;E&gt;&gt;,
): <a class="vael-type-link" href="#outcome">Outcome</a>&lt;T, E&gt;;</code></pre>

Synchronously execute a `Result`-returning operation through this breaker.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>operation</code></td><td><code class="vael-type-inline">(
        signal: import(<span class="vael-tok-str">&quot;vael:concurrency&quot;</span>).CancellationSignal,
      ) =&gt; import(<span class="vael-tok-str">&quot;vael:results&quot;</span>).Result&lt;T, E&gt;</code></td><td>Synchronous function returning a <code>Result</code>.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#guardexecoptions">GuardExecOptions</a>&lt;NoInfer&lt;E&gt;&gt;</code></td><td>Optional guard execution options (<code>signal</code>, <code>classify</code>, <code>onEvent</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#outcome">Outcome</a>&lt;T, E&gt;</code> — Synchronous execution <code>Outcome&lt;T, E&gt;</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>operation</code> is not a function or does not return a <code>Result</code>.</li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { ok } from "vael:results";
import { CircuitBreaker } from "vael:resilience";

const breaker = new CircuitBreaker({ threshold: 2, breakForMs: 5000 });
const outcome = breaker.executeSync(() => ok(42));
console.log(outcome.kind); // "success"
```

```ts
import { fail } from "vael:results";
import { CircuitBreaker, outcomeToResult } from "vael:resilience";

const breaker = new CircuitBreaker({ threshold: 1, breakForMs: 5000 });
breaker.executeSync(() => fail("E_DOWN"));
const rejected = breaker.executeSync(() => fail("E_DOWN"));
console.log(outcomeToResult(rejected).failed, breaker.state); // true "open"
```

### Bulkhead

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> Bulkhead {
  <span class="vael-tok-kw">constructor</span>(options: <a class="vael-type-link" href="#bulkheadoptions">BulkheadOptions</a>);
  <span class="vael-tok-kw">readonly</span> maxInFlight: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> maxQueue: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> inFlight: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> queued: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> available: <span class="vael-tok-kw">number</span>;
  tryAcquire(): import(<span class="vael-tok-str">&quot;vael:concurrency&quot;</span>).Permit | <span class="vael-tok-kw">null</span>;
  acquire(options?: {
      <span class="vael-tok-kw">readonly</span> signal?: import(<span class="vael-tok-str">&quot;vael:concurrency&quot;</span>).AbortSignalLike;
    }): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;import(<span class="vael-tok-str">&quot;vael:concurrency&quot;</span>).Permit&gt;;
  withPermit&lt;T&gt;(
      fn: () =&gt; <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">PromiseLike</a>&lt;T&gt; | T,
      options?: { <span class="vael-tok-kw">readonly</span> signal?: import(<span class="vael-tok-str">&quot;vael:concurrency&quot;</span>).AbortSignalLike },
    ): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;T&gt;;
  execute&lt;T, E&gt;(
      operation: (
        signal: import(<span class="vael-tok-str">&quot;vael:concurrency&quot;</span>).CancellationSignal,
      ) =&gt; <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">PromiseLike</a>&lt;import(<span class="vael-tok-str">&quot;vael:results&quot;</span>).Result&lt;T, E&gt;&gt; | import(<span class="vael-tok-str">&quot;vael:results&quot;</span>).Result&lt;T, E&gt;,
      options?: <a class="vael-type-link" href="#guardexecoptions">GuardExecOptions</a>&lt;NoInfer&lt;E&gt;&gt;,
    ): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#outcome">Outcome</a>&lt;T, E&gt;&gt;;
  executeSync&lt;T, E&gt;(
      operation: (
        signal: import(<span class="vael-tok-str">&quot;vael:concurrency&quot;</span>).CancellationSignal,
      ) =&gt; import(<span class="vael-tok-str">&quot;vael:results&quot;</span>).Result&lt;T, E&gt;,
      options?: <a class="vael-type-link" href="#guardexecoptions">GuardExecOptions</a>&lt;NoInfer&lt;E&gt;&gt;,
    ): <a class="vael-type-link" href="#outcome">Outcome</a>&lt;T, E&gt;;
}</code></pre>

Concurrency bulkhead with `maxInFlight` slots, optional bounded FIFO
`maxQueue`, `tryAcquire()`, cancellable `acquire()`, and `execute`/`executeSync`.

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code><span class="vael-tok-kw">constructor</span>(options: <a class="vael-type-link" href="#bulkheadoptions">BulkheadOptions</a>);</code></pre>

Construct a `Bulkhead` with `maxInFlight` and optional `maxQueue`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#bulkheadoptions">BulkheadOptions</a></code></td><td>Bulkhead capacity configuration.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>ResilienceError</code> — (<code>VAEL_RESILIENCE_INVALID_POLICY</code>) when options are invalid.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Bulkhead } from "vael:resilience";

const bulkhead = new Bulkhead({ maxInFlight: 4, maxQueue: 8 });
console.log(bulkhead.maxInFlight, bulkhead.maxQueue); // 4 8
```

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>maxInFlight</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Configured maximum concurrent slots.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr><tr><td><code>maxQueue</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Configured maximum waiting queue length.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr><tr><td><code>inFlight</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Current number of active in-flight slots.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr><tr><td><code>queued</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Current number of queued waiters.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr><tr><td><code>available</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Current number of free in-flight slots.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### Bulkhead.tryAcquire

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span></div>
<pre class="vael-sig"><code>tryAcquire(): import(<span class="vael-tok-str">&quot;vael:concurrency&quot;</span>).Permit | <span class="vael-tok-kw">null</span>;</code></pre>

Attempt to acquire an execution slot immediately without queueing.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">import(<span class="vael-tok-str">&quot;vael:concurrency&quot;</span>).Permit | <span class="vael-tok-kw">null</span></code> — Disposable <code>Permit</code> on success, or <code>null</code> if <code>inFlight &gt;= maxInFlight</code>.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Bulkhead } from "vael:resilience";

const bulkhead = new Bulkhead({ maxInFlight: 1 });
using slot = bulkhead.tryAcquire();
console.log(slot !== null, bulkhead.tryAcquire()); // true null
```

#### Bulkhead.acquire

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span></div>
<pre class="vael-sig"><code>acquire(options?: {
  <span class="vael-tok-kw">readonly</span> signal?: import(<span class="vael-tok-str">&quot;vael:concurrency&quot;</span>).AbortSignalLike;
}): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;import(<span class="vael-tok-str">&quot;vael:concurrency&quot;</span>).Permit&gt;;</code></pre>

Asynchronously acquire an execution slot, queueing up to `maxQueue`
waiters in FIFO order.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">{
      <span class="vael-tok-kw">readonly</span> signal?: import(<span class="vael-tok-str">&quot;vael:concurrency&quot;</span>).AbortSignalLike;
    }</code></td><td>Optional <code>{ signal }</code> to cancel waiting.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;import(<span class="vael-tok-str">&quot;vael:concurrency&quot;</span>).Permit&gt;</code> — Promise resolving to a disposable <code>Permit</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>ResilienceError</code> — (<code>VAEL_RESILIENCE_REJECTED</code>, <code>reason: &quot;bulkhead_full&quot;</code>) when queue capacity is full.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Bulkhead } from "vael:resilience";

const bulkhead = new Bulkhead({ maxInFlight: 2, maxQueue: 4 });
using slot = await bulkhead.acquire();
console.log(bulkhead.inFlight); // 1
```

#### Bulkhead.withPermit

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span></div>
<pre class="vael-sig"><code>withPermit&lt;T&gt;(
  fn: () =&gt; <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">PromiseLike</a>&lt;T&gt; | T,
  options?: { <span class="vael-tok-kw">readonly</span> signal?: import(<span class="vael-tok-str">&quot;vael:concurrency&quot;</span>).AbortSignalLike },
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;T&gt;;</code></pre>

Acquire an execution slot, run `fn()`, and release the slot in `finally`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>fn</code></td><td><code class="vael-type-inline">() =&gt; <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">PromiseLike</a>&lt;T&gt; | T</code></td><td>Operation to execute while holding the slot.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">{ <span class="vael-tok-kw">readonly</span> signal?: import(<span class="vael-tok-str">&quot;vael:concurrency&quot;</span>).AbortSignalLike }</code></td><td>Optional <code>{ signal }</code> cancellation.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;T&gt;</code> — Promise resolving to the operation result.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Bulkhead } from "vael:resilience";

const bulkhead = new Bulkhead({ maxInFlight: 2, maxQueue: 1 });
const out = await bulkhead.withPermit(async () => "done");
console.log(out); // "done"
```

#### Bulkhead.execute

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span></div>
<pre class="vael-sig"><code>execute&lt;T, E&gt;(
  operation: (
    signal: import(<span class="vael-tok-str">&quot;vael:concurrency&quot;</span>).CancellationSignal,
  ) =&gt; <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">PromiseLike</a>&lt;import(<span class="vael-tok-str">&quot;vael:results&quot;</span>).Result&lt;T, E&gt;&gt; | import(<span class="vael-tok-str">&quot;vael:results&quot;</span>).Result&lt;T, E&gt;,
  options?: <a class="vael-type-link" href="#guardexecoptions">GuardExecOptions</a>&lt;NoInfer&lt;E&gt;&gt;,
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#outcome">Outcome</a>&lt;T, E&gt;&gt;;</code></pre>

Execute an async or sync `Result`-returning operation guarded by this bulkhead.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>operation</code></td><td><code class="vael-type-inline">(
        signal: import(<span class="vael-tok-str">&quot;vael:concurrency&quot;</span>).CancellationSignal,
      ) =&gt; <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">PromiseLike</a>&lt;import(<span class="vael-tok-str">&quot;vael:results&quot;</span>).Result&lt;T, E&gt;&gt; | import(<span class="vael-tok-str">&quot;vael:results&quot;</span>).Result&lt;T, E&gt;</code></td><td>Function receiving the attempt <code>CancellationSignal</code> and returning a <code>Result</code>.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#guardexecoptions">GuardExecOptions</a>&lt;NoInfer&lt;E&gt;&gt;</code></td><td>Optional guard execution options (<code>signal</code>, <code>classify</code>, <code>onEvent</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#outcome">Outcome</a>&lt;T, E&gt;&gt;</code> — Promise resolving to the execution <code>Outcome&lt;T, E&gt;</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>operation</code> is not a function or does not return a <code>Result</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { ok } from "vael:results";
import { Bulkhead } from "vael:resilience";

const bulkhead = new Bulkhead({ maxInFlight: 2, maxQueue: 2 });
const outcome = await bulkhead.execute(async () => ok("processed"));
console.log(outcome.kind); // "success"
```

#### Bulkhead.executeSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span></div>
<pre class="vael-sig"><code>executeSync&lt;T, E&gt;(
  operation: (
    signal: import(<span class="vael-tok-str">&quot;vael:concurrency&quot;</span>).CancellationSignal,
  ) =&gt; import(<span class="vael-tok-str">&quot;vael:results&quot;</span>).Result&lt;T, E&gt;,
  options?: <a class="vael-type-link" href="#guardexecoptions">GuardExecOptions</a>&lt;NoInfer&lt;E&gt;&gt;,
): <a class="vael-type-link" href="#outcome">Outcome</a>&lt;T, E&gt;;</code></pre>

Synchronously execute a `Result`-returning operation guarded by this bulkhead
using non-blocking `tryAcquire()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>operation</code></td><td><code class="vael-type-inline">(
        signal: import(<span class="vael-tok-str">&quot;vael:concurrency&quot;</span>).CancellationSignal,
      ) =&gt; import(<span class="vael-tok-str">&quot;vael:results&quot;</span>).Result&lt;T, E&gt;</code></td><td>Synchronous function returning a <code>Result</code>.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#guardexecoptions">GuardExecOptions</a>&lt;NoInfer&lt;E&gt;&gt;</code></td><td>Optional guard execution options (<code>signal</code>, <code>classify</code>, <code>onEvent</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#outcome">Outcome</a>&lt;T, E&gt;</code> — Execution <code>Outcome&lt;T, E&gt;</code> (<code>kind: &quot;rejected&quot;, reason: &quot;bulkhead_full&quot;</code> if saturated).</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>operation</code> is not a function or does not return a <code>Result</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { ok } from "vael:results";
import { Bulkhead } from "vael:resilience";

const bulkhead = new Bulkhead({ maxInFlight: 1 });
const outcome = bulkhead.executeSync(() => ok("fast"));
console.log(outcome.kind); // "success"
```

### RateLimiter

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> RateLimiter {
  <span class="vael-tok-kw">constructor</span>(options: <a class="vael-type-link" href="#ratelimiteroptions">RateLimiterOptions</a>);
  <span class="vael-tok-kw">static</span> tokenBucket(options: <a class="vael-type-link" href="#tokenbucketratelimiteroptions">TokenBucketRateLimiterOptions</a>): <a class="vael-type-link" href="#ratelimiter">RateLimiter</a>;
  <span class="vael-tok-kw">static</span> fixedWindow(options: <a class="vael-type-link" href="#fixedwindowratelimiteroptions">FixedWindowRateLimiterOptions</a>): <a class="vael-type-link" href="#ratelimiter">RateLimiter</a>;
  tryAcquire(cost?: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">boolean</span>;
  acquire(options?: <a class="vael-type-link" href="#ratelimiteracquireoptions">RateLimiterAcquireOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
}</code></pre>

Token-bucket and `fixed_window` rate limiter with injectable `Clock`,
non-blocking `tryAcquire(cost?)`, and waiting `acquire(options?)`.

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code><span class="vael-tok-kw">constructor</span>(options: <a class="vael-type-link" href="#ratelimiteroptions">RateLimiterOptions</a>);</code></pre>

Construct a `RateLimiter` using `"token_bucket"` or `"fixed_window"`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#ratelimiteroptions">RateLimiterOptions</a></code></td><td>Discriminated rate-limiter configuration.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>ResilienceError</code> — (<code>VAEL_RESILIENCE_INVALID_POLICY</code>) when options are invalid.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { RateLimiter } from "vael:resilience";

const limiter = new RateLimiter({
  algorithm: "token_bucket",
  capacity: 10,
  refill: 5,
  intervalMs: 1000,
});
console.log(limiter.tryAcquire()); // true
```

<div class="vael-api-sublabel">Methods</div>

#### RateLimiter.tokenBucket

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-kind">static</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">static</span> tokenBucket(options: <a class="vael-type-link" href="#tokenbucketratelimiteroptions">TokenBucketRateLimiterOptions</a>): <a class="vael-type-link" href="#ratelimiter">RateLimiter</a>;</code></pre>

Construct a token-bucket `RateLimiter`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#tokenbucketratelimiteroptions">TokenBucketRateLimiterOptions</a></code></td><td><code>{ capacity, refill, intervalMs, clock? }</code>.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#ratelimiter">RateLimiter</a></code> — Configured <code>RateLimiter</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>ResilienceError</code> — (<code>VAEL_RESILIENCE_INVALID_POLICY</code>) when options are invalid.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { RateLimiter } from "vael:resilience";

const limiter = RateLimiter.tokenBucket({ capacity: 5, refill: 1, intervalMs: 200 });
console.log(limiter.tryAcquire(2)); // true
```

#### RateLimiter.fixedWindow

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-kind">static</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">static</span> fixedWindow(options: <a class="vael-type-link" href="#fixedwindowratelimiteroptions">FixedWindowRateLimiterOptions</a>): <a class="vael-type-link" href="#ratelimiter">RateLimiter</a>;</code></pre>

Construct a `fixed_window` `RateLimiter`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#fixedwindowratelimiteroptions">FixedWindowRateLimiterOptions</a></code></td><td><code>{ limit, windowMs, clock? }</code>.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#ratelimiter">RateLimiter</a></code> — Configured <code>RateLimiter</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>ResilienceError</code> — (<code>VAEL_RESILIENCE_INVALID_POLICY</code>) when options are invalid.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { RateLimiter } from "vael:resilience";

const limiter = RateLimiter.fixedWindow({ limit: 3, windowMs: 1000 });
console.log(limiter.tryAcquire(3), limiter.tryAcquire(1)); // true false
```

#### RateLimiter.tryAcquire

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span></div>
<pre class="vael-sig"><code>tryAcquire(cost?: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">boolean</span>;</code></pre>

Attempt to consume `cost` tokens immediately without waiting.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>cost</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Token cost to consume (defaults to <code>1</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code> — <code>true</code> if admitted, <code>false</code> if rate limited.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>ResilienceError</code> — (<code>VAEL_RESILIENCE_INVALID_POLICY</code>) when <code>cost</code> is invalid.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { RateLimiter } from "vael:resilience";

const limiter = RateLimiter.fixedWindow({ limit: 2, windowMs: 1000 });
console.log(limiter.tryAcquire(), limiter.tryAcquire(), limiter.tryAcquire()); // true true false
```

#### RateLimiter.acquire

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span></div>
<pre class="vael-sig"><code>acquire(options?: <a class="vael-type-link" href="#ratelimiteracquireoptions">RateLimiterAcquireOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Wait until `cost` tokens are available and consume them.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#ratelimiteracquireoptions">RateLimiterAcquireOptions</a></code></td><td>Optional <code>{ cost, signal, sleeper }</code>.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code> — Promise resolving once the cost is admitted.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>ResilienceError</code> — (<code>VAEL_RESILIENCE_INVALID_POLICY</code>) when <code>cost</code> is invalid or <code>refill === 0</code> with a deficit.</li><li><code>TypeError</code> — when <code>sleeper</code> or <code>signal</code> is invalid.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { ManualClock, RateLimiter } from "vael:resilience";

const clock = new ManualClock();
const limiter = RateLimiter.tokenBucket({ capacity: 1, refill: 1, intervalMs: 100, clock });
await limiter.acquire({ sleeper: (ms) => clock.advance(ms) });
await limiter.acquire({ sleeper: (ms) => clock.advance(ms) });
console.log(clock.nowMs()); // 100
```

### Pipeline

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> Pipeline&lt;
    <span class="vael-tok-kw">const</span> Policies <span class="vael-tok-kw">extends</span> <span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#policyspec">PolicySpec</a>&lt;<span class="vael-tok-kw">any</span>, <span class="vael-tok-kw">any</span>, <span class="vael-tok-kw">any</span>, <span class="vael-tok-kw">any</span>, <span class="vael-tok-kw">any</span>&gt;[] = <span class="vael-tok-kw">readonly</span> [],
  &gt; {
  <span class="vael-tok-kw">constructor</span>(policies: Policies);
  execute&lt;OpT <span class="vael-tok-kw">extends</span> <a class="vael-type-link" href="#pipelineint">PipelineInT</a>&lt;Policies&gt;, OpE <span class="vael-tok-kw">extends</span> <a class="vael-type-link" href="#pipelineine">PipelineInE</a>&lt;Policies&gt;&gt;(
      operation: (
        signal: import(<span class="vael-tok-str">&quot;vael:concurrency&quot;</span>).CancellationSignal,
      ) =&gt;
        | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">PromiseLike</a>&lt;import(<span class="vael-tok-str">&quot;vael:results&quot;</span>).Result&lt;OpT, OpE&gt;&gt;
        | import(<span class="vael-tok-str">&quot;vael:results&quot;</span>).Result&lt;OpT, OpE&gt;,
      options?: <a class="vael-type-link" href="#execoptions">ExecOptions</a>&lt;NoInfer&lt;OpE&gt;&gt;,
    ): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#outcome">Outcome</a>&lt;OpT | <a class="vael-type-link" href="#pipelineoutt">PipelineOutT</a>&lt;Policies&gt;, OpE | <a class="vael-type-link" href="#pipelineoute">PipelineOutE</a>&lt;Policies&gt;&gt;&gt;;
  executeSync&lt;OpT <span class="vael-tok-kw">extends</span> <a class="vael-type-link" href="#pipelineint">PipelineInT</a>&lt;Policies&gt;, OpE <span class="vael-tok-kw">extends</span> <a class="vael-type-link" href="#pipelineine">PipelineInE</a>&lt;Policies&gt;&gt;(
      <span class="vael-tok-kw">this</span>: <a class="vael-type-link" href="#pipelinemode">PipelineMode</a>&lt;Policies&gt; <span class="vael-tok-kw">extends</span> <span class="vael-tok-str">&quot;sync&quot;</span> ? <span class="vael-tok-kw">this</span> : <span class="vael-tok-kw">never</span>,
      operation: (
        signal: import(<span class="vael-tok-str">&quot;vael:concurrency&quot;</span>).CancellationSignal,
      ) =&gt; import(<span class="vael-tok-str">&quot;vael:results&quot;</span>).Result&lt;OpT, OpE&gt;,
      options?: <a class="vael-type-link" href="#syncexecoptions">SyncExecOptions</a>&lt;NoInfer&lt;OpE&gt;&gt;,
    ): <a class="vael-type-link" href="#outcome">Outcome</a>&lt;OpT | <a class="vael-type-link" href="#pipelineoutt">PipelineOutT</a>&lt;Policies&gt;, OpE | <a class="vael-type-link" href="#pipelineoute">PipelineOutE</a>&lt;Policies&gt;&gt;;
}</code></pre>

Ordered policy composition pipeline (outermost policy at index `0`),
supporting both async `execute()` and synchronous `executeSync()`.

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code><span class="vael-tok-kw">constructor</span>(policies: Policies);</code></pre>

Construct a `Pipeline` from an ordered tuple/array of `Policy.*` specs.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>policies</code></td><td><code class="vael-type-inline">Policies</code></td><td>Ordered <code>PolicySpec</code> list (outermost first).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>ResilienceError</code> — (<code>VAEL_RESILIENCE_INVALID_POLICY</code>) when <code>policies</code> is invalid or contains non-<code>PolicySpec</code> items.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { ok } from "vael:results";
import { Delay, Pipeline, Policy } from "vael:resilience";

const pipeline = new Pipeline([
  Policy.timeout(1000),
  Policy.retry({ maxAttempts: 2, delay: Delay.fixed(20) }),
]);
const outcome = await pipeline.execute(async () => ok("ready"), { idempotent: true });
console.log(outcome.kind); // "success"
```

<div class="vael-api-sublabel">Methods</div>

#### Pipeline.execute

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span></div>
<pre class="vael-sig"><code>execute&lt;OpT <span class="vael-tok-kw">extends</span> <a class="vael-type-link" href="#pipelineint">PipelineInT</a>&lt;Policies&gt;, OpE <span class="vael-tok-kw">extends</span> <a class="vael-type-link" href="#pipelineine">PipelineInE</a>&lt;Policies&gt;&gt;(
  operation: (
    signal: import(<span class="vael-tok-str">&quot;vael:concurrency&quot;</span>).CancellationSignal,
  ) =&gt;
    | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">PromiseLike</a>&lt;import(<span class="vael-tok-str">&quot;vael:results&quot;</span>).Result&lt;OpT, OpE&gt;&gt;
    | import(<span class="vael-tok-str">&quot;vael:results&quot;</span>).Result&lt;OpT, OpE&gt;,
  options?: <a class="vael-type-link" href="#execoptions">ExecOptions</a>&lt;NoInfer&lt;OpE&gt;&gt;,
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#outcome">Outcome</a>&lt;OpT | <a class="vael-type-link" href="#pipelineoutt">PipelineOutT</a>&lt;Policies&gt;, OpE | <a class="vael-type-link" href="#pipelineoute">PipelineOutE</a>&lt;Policies&gt;&gt;&gt;;</code></pre>

Execute an async or sync `Result`-returning `operation` through the
policy pipeline.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>operation</code></td><td><code class="vael-type-inline">(
        signal: import(<span class="vael-tok-str">&quot;vael:concurrency&quot;</span>).CancellationSignal,
      ) =&gt;
        | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">PromiseLike</a>&lt;import(<span class="vael-tok-str">&quot;vael:results&quot;</span>).Result&lt;OpT, OpE&gt;&gt;
        | import(<span class="vael-tok-str">&quot;vael:results&quot;</span>).Result&lt;OpT, OpE&gt;</code></td><td>Function receiving the attempt <code>CancellationSignal</code> and returning a <code>Result</code>.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#execoptions">ExecOptions</a>&lt;NoInfer&lt;OpE&gt;&gt;</code></td><td>Optional execution configuration.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#outcome">Outcome</a>&lt;OpT | <a class="vael-type-link" href="#pipelineoutt">PipelineOutT</a>&lt;Policies&gt;, OpE | <a class="vael-type-link" href="#pipelineoute">PipelineOutE</a>&lt;Policies&gt;&gt;&gt;</code> — Promise resolving to the final <code>Outcome</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>operation</code> is not a function or does not return a <code>Result</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { ok } from "vael:results";
import { Pipeline, Policy, outcomeToResult } from "vael:resilience";

const pipeline = new Pipeline([Policy.timeout(500)]);
const outcome = await pipeline.execute(async (signal) => {
  signal.throwIfAborted();
  return ok(200);
});
console.log(outcomeToResult(outcome).valueOr(500)); // 200
```

#### Pipeline.executeSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span></div>
<pre class="vael-sig"><code>executeSync&lt;OpT <span class="vael-tok-kw">extends</span> <a class="vael-type-link" href="#pipelineint">PipelineInT</a>&lt;Policies&gt;, OpE <span class="vael-tok-kw">extends</span> <a class="vael-type-link" href="#pipelineine">PipelineInE</a>&lt;Policies&gt;&gt;(
  <span class="vael-tok-kw">this</span>: <a class="vael-type-link" href="#pipelinemode">PipelineMode</a>&lt;Policies&gt; <span class="vael-tok-kw">extends</span> <span class="vael-tok-str">&quot;sync&quot;</span> ? <span class="vael-tok-kw">this</span> : <span class="vael-tok-kw">never</span>,
  operation: (
    signal: import(<span class="vael-tok-str">&quot;vael:concurrency&quot;</span>).CancellationSignal,
  ) =&gt; import(<span class="vael-tok-str">&quot;vael:results&quot;</span>).Result&lt;OpT, OpE&gt;,
  options?: <a class="vael-type-link" href="#syncexecoptions">SyncExecOptions</a>&lt;NoInfer&lt;OpE&gt;&gt;,
): <a class="vael-type-link" href="#outcome">Outcome</a>&lt;OpT | <a class="vael-type-link" href="#pipelineoutt">PipelineOutT</a>&lt;Policies&gt;, OpE | <a class="vael-type-link" href="#pipelineoute">PipelineOutE</a>&lt;Policies&gt;&gt;;</code></pre>

Synchronously execute a `Result`-returning `operation` through the policy
pipeline.

Compile-time constrained to synchronous pipelines (`PipelineMode<Policies> extends "sync"`).
Async-only policies (`hedge`, async fallback, or `PromiseLike`-returning
operations) settle as `{ kind: "rejected", reason: "async_only" }`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>this</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#pipelinemode">PipelineMode</a>&lt;Policies&gt; <span class="vael-tok-kw">extends</span> <span class="vael-tok-str">&quot;sync&quot;</span> ? <span class="vael-tok-kw">this</span> : <span class="vael-tok-kw">never</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>operation</code></td><td><code class="vael-type-inline">(
        signal: import(<span class="vael-tok-str">&quot;vael:concurrency&quot;</span>).CancellationSignal,
      ) =&gt; import(<span class="vael-tok-str">&quot;vael:results&quot;</span>).Result&lt;OpT, OpE&gt;</code></td><td>Synchronous function receiving <code>CancellationSignal</code> and returning a <code>Result</code>.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#syncexecoptions">SyncExecOptions</a>&lt;NoInfer&lt;OpE&gt;&gt;</code></td><td>Optional synchronous execution configuration.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#outcome">Outcome</a>&lt;OpT | <a class="vael-type-link" href="#pipelineoutt">PipelineOutT</a>&lt;Policies&gt;, OpE | <a class="vael-type-link" href="#pipelineoute">PipelineOutE</a>&lt;Policies&gt;&gt;</code> — Final <code>Outcome</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>operation</code> is not a function or does not return a <code>Result</code>.</li><li><code>ResilienceError</code> — (<code>VAEL_RESILIENCE_INVALID_POLICY</code>) when retrying with <code>delayMs &gt; 0</code> without a sync <code>sleeper</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { fail, ok } from "vael:results";
import { Delay, Pipeline, Policy } from "vael:resilience";

let tries = 0;
const pipeline = new Pipeline([
  Policy.retry({ maxAttempts: 2, delay: Delay.fixed(0) }),
]);
const outcome = pipeline.executeSync(() => (++tries < 2 ? fail("E_AGAIN") : ok("ok")), {
  idempotent: true,
});
console.log(outcome.kind); // "success"
```

## Interfaces

### ResilienceErrorOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> ResilienceErrorOptions {
  <span class="vael-tok-kw">readonly</span> reason?: <a class="vael-type-link" href="#resiliencereason">ResilienceReason</a>;
  <span class="vael-tok-kw">readonly</span> cause?: <span class="vael-tok-kw">unknown</span>;
}</code></pre>

Options accepted by `new ResilienceError(code, message, options)`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>reason</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#resiliencereason">ResilienceReason</a></code></td><td>Optional rejection reason associated with <code>VAEL_RESILIENCE_REJECTED</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr><tr><td><code>cause</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td>Underlying error or thrown value stored on <code>error.cause</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr></tbody></table></div>

### Clock

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> Clock {
  nowMs(): <span class="vael-tok-kw">number</span>;
}</code></pre>

Injectable monotonic clock contract used by `CircuitBreaker`,
`RateLimiter`, `Pipeline`, and `retry`.

<div class="vael-api-sublabel">Methods</div>

#### Clock.nowMs

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span></div>
<pre class="vael-sig"><code>nowMs(): <span class="vael-tok-kw">number</span>;</code></pre>

Return the current clock timestamp in milliseconds.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code> — Non-negative timestamp in milliseconds.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { SystemClock } from "vael:resilience";

const t0 = SystemClock.nowMs();
console.log(t0 >= 0); // true
```

### ExponentialDelayOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> ExponentialDelayOptions {
  <span class="vael-tok-kw">readonly</span> baseMs: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> maxMs: <span class="vael-tok-kw">number</span>;
}</code></pre>

Exponential backoff options accepted by `Delay.exponential`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>baseMs</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Initial delay in milliseconds (finite <code>&gt;= 0</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr><tr><td><code>maxMs</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Maximum delay cap in milliseconds (finite <code>&gt;= 0</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr></tbody></table></div>

### JitteredExponentialDelayOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> JitteredExponentialDelayOptions <span class="vael-tok-kw">extends</span> <a class="vael-type-link" href="#exponentialdelayoptions">ExponentialDelayOptions</a> {
  <span class="vael-tok-kw">readonly</span> random?: () =&gt; <span class="vael-tok-kw">number</span>;
}</code></pre>

Jittered exponential backoff options accepted by `Delay.jitteredExponential`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>random</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">() =&gt; <span class="vael-tok-kw">number</span></code></td><td>Optional deterministic RNG returning values in <code>[0, 1]</code> (defaults to <code>Math.random</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr></tbody></table></div>

### ClassifierContext

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> ClassifierContext {
  <span class="vael-tok-kw">readonly</span> probe: <span class="vael-tok-kw">boolean</span>;
}</code></pre>

Execution context passed as the optional second `classify` argument.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>probe</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether the call is a <code>half_open</code> circuit-breaker probe.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr></tbody></table></div>

### ResilienceEvent

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> ResilienceEvent {
  <span class="vael-tok-kw">readonly</span> kind: <a class="vael-type-link" href="#outcome">Outcome</a>&lt;<span class="vael-tok-kw">unknown</span>, <span class="vael-tok-kw">unknown</span>&gt;[<span class="vael-tok-str">&quot;kind&quot;</span>] | <span class="vael-tok-str">&quot;transition&quot;</span>;
  <span class="vael-tok-kw">readonly</span> phase?: <span class="vael-tok-str">&quot;half_open&quot;</span>;
  <span class="vael-tok-kw">readonly</span> attempt: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> reason: <a class="vael-type-link" href="#resiliencereason">ResilienceReason</a>;
}</code></pre>

Observability event emitted to `options.onEvent` during `Pipeline`,
`CircuitBreaker`, or `Bulkhead` execution.

Note: breaker transitions emit `kind: "transition"` (matching
`neotales-resilience` 1:1): `breaker_half_open` on probe admission, and
`breaker_open` / `breaker_closed` when a settled call moves the breaker.
A `hedge` launch likewise emits `kind: "transition"` with
`reason: "hedge"`.

Observer callbacks are wrapped in `try/catch`; observer throws never alter
resilience outcomes.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>kind</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#outcome">Outcome</a>&lt;<span class="vael-tok-kw">unknown</span>, <span class="vael-tok-kw">unknown</span>&gt;[<span class="vael-tok-str">&quot;kind&quot;</span>] | <span class="vael-tok-str">&quot;transition&quot;</span></code></td><td>Outcome kind associated with the event, or <code>&quot;transition&quot;</code> for breaker/hedge transitions.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr><tr><td><code>phase</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;half_open&quot;</span></code></td><td>Present as <code>&quot;half_open&quot;</code> on probe-admission transition events.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr><tr><td><code>attempt</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Attempt counter when the event occurred.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr><tr><td><code>reason</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#resiliencereason">ResilienceReason</a></code></td><td>Specific lifecycle reason or transition tag.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr></tbody></table></div>

### GuardExecOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> GuardExecOptions&lt;E&gt; {
  <span class="vael-tok-kw">readonly</span> signal?: import(<span class="vael-tok-str">&quot;vael:concurrency&quot;</span>).AbortSignalLike;
  <span class="vael-tok-kw">readonly</span> classify?: <a class="vael-type-link" href="#classifier">Classifier</a>&lt;E&gt;;
  <span class="vael-tok-kw">readonly</span> onEvent?: (event: <a class="vael-type-link" href="#resilienceevent">ResilienceEvent</a>) =&gt; <span class="vael-tok-kw">void</span>;
  <span class="vael-tok-kw">readonly</span> idempotent?: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">readonly</span> clock?: <a class="vael-type-link" href="#clock">Clock</a>;
  <span class="vael-tok-kw">readonly</span> sleeper?: <a class="vael-type-link" href="#asyncsleeper">AsyncSleeper</a>;
}</code></pre>

Options accepted by `CircuitBreaker.execute` / `executeSync` and
`Bulkhead.execute` / `executeSync`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>signal</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">import(<span class="vael-tok-str">&quot;vael:concurrency&quot;</span>).AbortSignalLike</code></td><td>Caller cancellation signal propagated into the guarded operation.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr><tr><td><code>classify</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#classifier">Classifier</a>&lt;E&gt;</code></td><td>Optional classifier marking failures, timeouts, or rejections as <code>&quot;handled&quot;</code> or <code>&quot;unhandled&quot;</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr><tr><td><code>onEvent</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">(event: <a class="vael-type-link" href="#resilienceevent">ResilienceEvent</a>) =&gt; <span class="vael-tok-kw">void</span></code></td><td>Optional event observer invoked on state transitions and final outcomes.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr><tr><td><code>idempotent</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Optional idempotency flag forwarded to the underlying pipeline.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr><tr><td><code>clock</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#clock">Clock</a></code></td><td>Optional clock forwarded to the underlying pipeline.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr><tr><td><code>sleeper</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#asyncsleeper">AsyncSleeper</a></code></td><td>Optional async sleep hook forwarded to the underlying pipeline.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr></tbody></table></div>

### ConsecutiveCircuitBreakerOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> ConsecutiveCircuitBreakerOptions {
  <span class="vael-tok-kw">readonly</span> mode?: <span class="vael-tok-str">&quot;consecutive&quot;</span>;
  <span class="vael-tok-kw">readonly</span> threshold: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> breakForMs: <span class="vael-tok-kw">number</span> | <a class="vael-type-link" href="#delayconfig">DelayConfig</a>;
  <span class="vael-tok-kw">readonly</span> maxBreakForMs?: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> clock?: <a class="vael-type-link" href="#clock">Clock</a>;
}</code></pre>

Configuration for a consecutive-failure `CircuitBreaker`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>mode</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;consecutive&quot;</span></code></td><td>Failure counting mode (<code>&quot;consecutive&quot;</code>, the default).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr><tr><td><code>threshold</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Consecutive handled failures required to open the circuit (<code>&gt;= 1</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr><tr><td><code>breakForMs</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span> | <a class="vael-type-link" href="#delayconfig">DelayConfig</a></code></td><td>Open duration in milliseconds or a <code>DelayConfig</code> backoff before admitting a <code>half_open</code> probe.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr><tr><td><code>maxBreakForMs</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Optional cap in milliseconds on computed open durations (<code>&lt;= 2147483647</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr><tr><td><code>clock</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#clock">Clock</a></code></td><td>Optional clock (defaults to <code>SystemClock</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr></tbody></table></div>

### RateCircuitBreakerOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> RateCircuitBreakerOptions {
  <span class="vael-tok-kw">readonly</span> mode: <span class="vael-tok-str">&quot;rate&quot;</span>;
  <span class="vael-tok-kw">readonly</span> failureRateThreshold: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> minimumCalls: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> windowSize: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> breakForMs: <span class="vael-tok-kw">number</span> | <a class="vael-type-link" href="#delayconfig">DelayConfig</a>;
  <span class="vael-tok-kw">readonly</span> maxBreakForMs?: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> clock?: <a class="vael-type-link" href="#clock">Clock</a>;
}</code></pre>

Configuration for a sliding-count failure-rate `CircuitBreaker`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>mode</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;rate&quot;</span></code></td><td>Failure counting mode (<code>&quot;rate&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr><tr><td><code>failureRateThreshold</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Failure ratio in <code>(0, 1]</code> required to trip the breaker once <code>minimumCalls</code> is reached.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr><tr><td><code>minimumCalls</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Minimum recorded calls before evaluating <code>failureRateThreshold</code> (<code>&gt;= 1</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr><tr><td><code>windowSize</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Ring-buffer sample count (<code>&gt;= minimumCalls</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr><tr><td><code>breakForMs</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span> | <a class="vael-type-link" href="#delayconfig">DelayConfig</a></code></td><td>Open duration in milliseconds or a <code>DelayConfig</code> backoff before admitting a <code>half_open</code> probe.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr><tr><td><code>maxBreakForMs</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Optional cap in milliseconds on computed open durations (<code>&lt;= 2147483647</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr><tr><td><code>clock</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#clock">Clock</a></code></td><td>Optional clock (defaults to <code>SystemClock</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr></tbody></table></div>

### BulkheadOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> BulkheadOptions {
  <span class="vael-tok-kw">readonly</span> maxInFlight: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> maxQueue?: <span class="vael-tok-kw">number</span>;
}</code></pre>

Options accepted by `new Bulkhead(options)`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>maxInFlight</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Maximum concurrent executions admitted (<code>&gt;= 1</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr><tr><td><code>maxQueue</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Maximum queued waiters when <code>maxInFlight</code> is saturated (<code>&gt;= 0</code>, defaults to <code>0</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr></tbody></table></div>

### TokenBucketRateLimiterOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> TokenBucketRateLimiterOptions {
  <span class="vael-tok-kw">readonly</span> capacity: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> refill: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> intervalMs: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> clock?: <a class="vael-type-link" href="#clock">Clock</a>;
}</code></pre>

Token-bucket options for `RateLimiter.tokenBucket` (and `new RateLimiter`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>capacity</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Maximum token burst capacity (<code>&gt;= 1</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr><tr><td><code>refill</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Tokens added per <code>intervalMs</code> (<code>&gt;= 0</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr><tr><td><code>intervalMs</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Refill interval in milliseconds (<code>&gt; 0</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr><tr><td><code>clock</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#clock">Clock</a></code></td><td>Optional clock (defaults to <code>SystemClock</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr></tbody></table></div>

### FixedWindowRateLimiterOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> FixedWindowRateLimiterOptions {
  <span class="vael-tok-kw">readonly</span> limit: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> windowMs: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> clock?: <a class="vael-type-link" href="#clock">Clock</a>;
}</code></pre>

Options for `RateLimiter.fixedWindow` (and `new RateLimiter`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>limit</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Maximum admitted cost per interval (<code>&gt;= 1</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr><tr><td><code>windowMs</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Interval duration in milliseconds (<code>&gt; 0</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr><tr><td><code>clock</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#clock">Clock</a></code></td><td>Optional clock (defaults to <code>SystemClock</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr></tbody></table></div>

### RateLimiterAcquireOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> RateLimiterAcquireOptions {
  <span class="vael-tok-kw">readonly</span> cost?: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> signal?: import(<span class="vael-tok-str">&quot;vael:concurrency&quot;</span>).AbortSignalLike;
  <span class="vael-tok-kw">readonly</span> sleeper?: <a class="vael-type-link" href="#asyncsleeper">AsyncSleeper</a>;
}</code></pre>

Options accepted by `RateLimiter.acquire(options)`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>cost</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Token cost to consume (integer <code>1..=capacity|limit</code>, defaults to <code>1</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr><tr><td><code>signal</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">import(<span class="vael-tok-str">&quot;vael:concurrency&quot;</span>).AbortSignalLike</code></td><td>Optional cancellation signal to abort waiting.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr><tr><td><code>sleeper</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#asyncsleeper">AsyncSleeper</a></code></td><td>Optional custom async sleep hook (useful with <code>ManualClock</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr></tbody></table></div>

### RetryConfig

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> RetryConfig&lt;E = <span class="vael-tok-kw">unknown</span>&gt; {
  <span class="vael-tok-kw">readonly</span> maxAttempts: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> delay: <a class="vael-type-link" href="#delayconfig">DelayConfig</a>;
  <span class="vael-tok-kw">readonly</span> budgetMs?: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> retryAfterMs?: (error: E, attempt: <span class="vael-tok-kw">number</span>) =&gt; <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span> | <span class="vael-tok-kw">undefined</span>;
  <span class="vael-tok-kw">readonly</span> maxRetryAfterMs?: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> shouldRetry?: (error: E, attempt: <span class="vael-tok-kw">number</span>) =&gt; <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">readonly</span> onRetry?: (attempt: <span class="vael-tok-kw">number</span>, delayMs: <span class="vael-tok-kw">number</span>) =&gt; <span class="vael-tok-kw">void</span>;
  <span class="vael-tok-kw">readonly</span> clock?: <a class="vael-type-link" href="#clock">Clock</a>;
  <span class="vael-tok-kw">readonly</span> sleeper?: <a class="vael-type-link" href="#asyncsleeper">AsyncSleeper</a>;
}</code></pre>

Configuration accepted by `Policy.retry(config)` and `retry(op, config)`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>maxAttempts</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Total maximum attempts including the initial attempt (<code>&gt;= 1</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr><tr><td><code>delay</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#delayconfig">DelayConfig</a></code></td><td>Backoff delay strategy built via <code>Delay</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr><tr><td><code>budgetMs</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Optional elapsed retry time budget in milliseconds (<code>0..2147483647</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr><tr><td><code>retryAfterMs</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">(error: E, attempt: <span class="vael-tok-kw">number</span>) =&gt; <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span> | <span class="vael-tok-kw">undefined</span></code></td><td>Optional server-hint hook returning a minimum delay in milliseconds for the failed attempt, or <code>null</code>/<code>undefined</code> to ignore.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr><tr><td><code>maxRetryAfterMs</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Optional cap in milliseconds applied to <code>retryAfterMs</code> hints.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr><tr><td><code>shouldRetry</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">(error: E, attempt: <span class="vael-tok-kw">number</span>) =&gt; <span class="vael-tok-kw">boolean</span></code></td><td>Optional predicate deciding whether a failure should be retried.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr><tr><td><code>onRetry</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">(attempt: <span class="vael-tok-kw">number</span>, delayMs: <span class="vael-tok-kw">number</span>) =&gt; <span class="vael-tok-kw">void</span></code></td><td>Optional observer called before sleeping between retry attempts.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr><tr><td><code>clock</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#clock">Clock</a></code></td><td>Optional clock used for <code>budgetMs</code> accounting (defaults to <code>SystemClock</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr><tr><td><code>sleeper</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#asyncsleeper">AsyncSleeper</a></code></td><td>Optional async sleep hook (useful with <code>ManualClock</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr></tbody></table></div>

### HedgeOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> HedgeOptions {
  <span class="vael-tok-kw">readonly</span> maxHedges: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> maxAttempts?: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> delayMs: <span class="vael-tok-kw">number</span>;
}</code></pre>

Options accepted by `Policy.hedge(options)`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>maxHedges</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Total hedged attempts to launch including the first (<code>1..=32</code>; alias <code>maxAttempts</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr><tr><td><code>maxAttempts</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Alias for <code>maxHedges</code>; total attempts including the first (<code>1..=32</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr><tr><td><code>delayMs</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Delay in milliseconds before launching each subsequent hedged attempt (<code>0..=2147483647</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr></tbody></table></div>

### PolicySpec

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> PolicySpec&lt;
    in InT = <span class="vael-tok-kw">unknown</span>,
    in InE = <span class="vael-tok-kw">unknown</span>,
    out OutT = <span class="vael-tok-kw">never</span>,
    out OutE = <span class="vael-tok-kw">never</span>,
    out Mode <span class="vael-tok-kw">extends</span> <a class="vael-type-link" href="#policymode">PolicyMode</a> = <span class="vael-tok-str">&quot;sync&quot;</span>,
  &gt; {
  <span class="vael-tok-kw">readonly</span> kind: <span class="vael-tok-str">&quot;retry&quot;</span> | <span class="vael-tok-str">&quot;timeout&quot;</span> | <span class="vael-tok-str">&quot;breaker&quot;</span> | <span class="vael-tok-str">&quot;bulkhead&quot;</span> | <span class="vael-tok-str">&quot;rate_limit&quot;</span> | <span class="vael-tok-str">&quot;hedge&quot;</span> | <span class="vael-tok-str">&quot;fallback&quot;</span>;
  <span class="vael-tok-kw">readonly</span> [POLICY_SPEC_BRAND]: (t: InT, e: InE) =&gt; <span class="vael-tok-kw">readonly</span> [OutT, OutE, Mode];
}</code></pre>

Opaque variance-annotated frozen policy descriptor created by `Policy.*`
factories and passed to `new Pipeline(policies)`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>kind</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;retry&quot;</span> | <span class="vael-tok-str">&quot;timeout&quot;</span> | <span class="vael-tok-str">&quot;breaker&quot;</span> | <span class="vael-tok-str">&quot;bulkhead&quot;</span> | <span class="vael-tok-str">&quot;rate_limit&quot;</span> | <span class="vael-tok-str">&quot;hedge&quot;</span> | <span class="vael-tok-str">&quot;fallback&quot;</span></code></td><td>Policy variant identifier.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr><tr><td><code>[POLICY_SPEC_BRAND]</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline">(t: InT, e: InE) =&gt; <span class="vael-tok-kw">readonly</span> [OutT, OutE, Mode]</code></td><td>Phantom brand carrying input/output type and mode variance for <code>Pipeline</code> inference.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr></tbody></table></div>

### ExecOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> ExecOptions&lt;E&gt; {
  <span class="vael-tok-kw">readonly</span> idempotent?: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">readonly</span> signal?: import(<span class="vael-tok-str">&quot;vael:concurrency&quot;</span>).AbortSignalLike;
  <span class="vael-tok-kw">readonly</span> clock?: <a class="vael-type-link" href="#clock">Clock</a>;
  <span class="vael-tok-kw">readonly</span> classify?: <a class="vael-type-link" href="#classifier">Classifier</a>&lt;E&gt;;
  <span class="vael-tok-kw">readonly</span> onEvent?: (event: <a class="vael-type-link" href="#resilienceevent">ResilienceEvent</a>) =&gt; <span class="vael-tok-kw">void</span>;
  <span class="vael-tok-kw">readonly</span> sleeper?: <a class="vael-type-link" href="#asyncsleeper">AsyncSleeper</a>;
}</code></pre>

Options accepted by `Pipeline.execute`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>idempotent</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Explicitly declare that the operation is safe for <code>retry</code> and <code>hedge</code> policies (defaults to <code>false</code>; omitting yields <code>rejected: &quot;not_idempotent&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr><tr><td><code>signal</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">import(<span class="vael-tok-str">&quot;vael:concurrency&quot;</span>).AbortSignalLike</code></td><td>Caller cancellation signal propagated into the pipeline.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr><tr><td><code>clock</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#clock">Clock</a></code></td><td>Optional clock overriding policy clocks and <code>SystemClock</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr><tr><td><code>classify</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#classifier">Classifier</a>&lt;E&gt;</code></td><td>Optional classifier marking failures, timeouts, or rejections as <code>&quot;handled&quot;</code> or <code>&quot;unhandled&quot;</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr><tr><td><code>onEvent</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">(event: <a class="vael-type-link" href="#resilienceevent">ResilienceEvent</a>) =&gt; <span class="vael-tok-kw">void</span></code></td><td>Optional event observer invoked on retries, hedges, fallbacks, breaker transitions, and final outcomes.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr><tr><td><code>sleeper</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#asyncsleeper">AsyncSleeper</a></code></td><td>Optional async sleep hook overriding host timers for retry, timeout, and hedge delays.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr></tbody></table></div>

### SyncExecOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> SyncExecOptions&lt;E&gt; {
  <span class="vael-tok-kw">readonly</span> idempotent?: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">readonly</span> signal?: import(<span class="vael-tok-str">&quot;vael:concurrency&quot;</span>).AbortSignalLike;
  <span class="vael-tok-kw">readonly</span> clock?: <a class="vael-type-link" href="#clock">Clock</a>;
  <span class="vael-tok-kw">readonly</span> classify?: <a class="vael-type-link" href="#classifier">Classifier</a>&lt;E&gt;;
  <span class="vael-tok-kw">readonly</span> onEvent?: (event: <a class="vael-type-link" href="#resilienceevent">ResilienceEvent</a>) =&gt; <span class="vael-tok-kw">void</span>;
  <span class="vael-tok-kw">readonly</span> sleeper?: (ms: <span class="vael-tok-kw">number</span>) =&gt; <span class="vael-tok-kw">void</span>;
}</code></pre>

Options accepted by `Pipeline.executeSync`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>idempotent</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Explicitly declare that the operation is safe for <code>retry</code> policies (defaults to <code>false</code>; omitting yields <code>rejected: &quot;not_idempotent&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr><tr><td><code>signal</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">import(<span class="vael-tok-str">&quot;vael:concurrency&quot;</span>).AbortSignalLike</code></td><td>Caller cancellation signal propagated into the pipeline.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr><tr><td><code>clock</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#clock">Clock</a></code></td><td>Optional clock overriding policy clocks and <code>SystemClock</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr><tr><td><code>classify</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#classifier">Classifier</a>&lt;E&gt;</code></td><td>Optional classifier marking failures, timeouts, or rejections as <code>&quot;handled&quot;</code> or <code>&quot;unhandled&quot;</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr><tr><td><code>onEvent</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">(event: <a class="vael-type-link" href="#resilienceevent">ResilienceEvent</a>) =&gt; <span class="vael-tok-kw">void</span></code></td><td>Optional event observer invoked on retries, fallbacks, breaker transitions, and final outcomes.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr><tr><td><code>sleeper</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">(ms: <span class="vael-tok-kw">number</span>) =&gt; <span class="vael-tok-kw">void</span></code></td><td>Optional synchronous sleep hook (required if <code>executeSync</code> retries with <code>delayMs &gt; 0</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr></tbody></table></div>

## Type Aliases

### ResilienceErrorCode

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> ResilienceErrorCode =
  | <span class="vael-tok-str">&quot;VAEL_RESILIENCE_INVALID_POLICY&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_RESILIENCE_REJECTED&quot;</span>;</code></pre>

Machine-readable error codes raised on `ResilienceError.code`.

### ResilienceReason

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> ResilienceReason =
  | <span class="vael-tok-str">&quot;completed&quot;</span>
  | <span class="vael-tok-str">&quot;handled_failure&quot;</span>
  | <span class="vael-tok-str">&quot;unhandled_failure&quot;</span>
  | <span class="vael-tok-str">&quot;caller_cancelled&quot;</span>
  | <span class="vael-tok-str">&quot;deadline&quot;</span>
  | <span class="vael-tok-str">&quot;breaker_open&quot;</span>
  | <span class="vael-tok-str">&quot;breaker_closed&quot;</span>
  | <span class="vael-tok-str">&quot;breaker_half_open&quot;</span>
  | <span class="vael-tok-str">&quot;bulkhead_full&quot;</span>
  | <span class="vael-tok-str">&quot;rate_limited&quot;</span>
  | <span class="vael-tok-str">&quot;not_idempotent&quot;</span>
  | <span class="vael-tok-str">&quot;async_only&quot;</span>
  | <span class="vael-tok-str">&quot;retry&quot;</span>
  | <span class="vael-tok-str">&quot;hedge&quot;</span>
  | <span class="vael-tok-str">&quot;fallback&quot;</span>;</code></pre>

Lifecycle and rejection reason tags reported on `Outcome` (`kind: "rejected"`),
`ResilienceError.reason`, and `ResilienceEvent.reason`.

### FailureClass

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> FailureClass = <span class="vael-tok-str">&quot;handled&quot;</span> | <span class="vael-tok-str">&quot;unhandled&quot;</span>;</code></pre>

Classification assigned to a failure, timeout, or rejection by `classify`.

`"handled"` failures trigger retries, fallback, and circuit-breaker
failure counting; `"unhandled"` failures bypass those policies.

### BreakerState

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> BreakerState = <span class="vael-tok-str">&quot;closed&quot;</span> | <span class="vael-tok-str">&quot;open&quot;</span> | <span class="vael-tok-str">&quot;half_open&quot;</span>;</code></pre>

Current state of a `CircuitBreaker`.

### DelayConfig

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> DelayConfig =
  | { <span class="vael-tok-kw">readonly</span> kind: <span class="vael-tok-str">&quot;fixed&quot;</span>; <span class="vael-tok-kw">readonly</span> ms: <span class="vael-tok-kw">number</span> }
  | { <span class="vael-tok-kw">readonly</span> kind: <span class="vael-tok-str">&quot;exponential&quot;</span>; <span class="vael-tok-kw">readonly</span> baseMs: <span class="vael-tok-kw">number</span>; <span class="vael-tok-kw">readonly</span> maxMs: <span class="vael-tok-kw">number</span> }
  | {
      <span class="vael-tok-kw">readonly</span> kind: <span class="vael-tok-str">&quot;jittered_exponential&quot;</span>;
      <span class="vael-tok-kw">readonly</span> baseMs: <span class="vael-tok-kw">number</span>;
      <span class="vael-tok-kw">readonly</span> maxMs: <span class="vael-tok-kw">number</span>;
      <span class="vael-tok-kw">readonly</span> random?: () =&gt; <span class="vael-tok-kw">number</span>;
    };</code></pre>

Immutable retry backoff strategy descriptor produced by `Delay`.

### ClassifiedItem

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> ClassifiedItem&lt;E&gt; =
  | { <span class="vael-tok-kw">readonly</span> kind: <span class="vael-tok-str">&quot;failure&quot;</span>; <span class="vael-tok-kw">readonly</span> error: E }
  | { <span class="vael-tok-kw">readonly</span> kind: <span class="vael-tok-str">&quot;timeout&quot;</span>; <span class="vael-tok-kw">readonly</span> timeoutMs: <span class="vael-tok-kw">number</span> }
  | { <span class="vael-tok-kw">readonly</span> kind: <span class="vael-tok-str">&quot;rejected&quot;</span>; <span class="vael-tok-kw">readonly</span> reason: <a class="vael-type-link" href="#resiliencereason">ResilienceReason</a> };</code></pre>

Input passed to a custom `classify(item)` predicate.

### Classifier

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> Classifier&lt;E&gt; = (
  item: <a class="vael-type-link" href="#classifieditem">ClassifiedItem</a>&lt;E&gt;,
  context?: <a class="vael-type-link" href="#classifiercontext">ClassifierContext</a>,
) =&gt; <a class="vael-type-link" href="#failureclass">FailureClass</a>;</code></pre>

Predicate classifying a failure, timeout, or rejection as `"handled"` or
`"unhandled"`; receives `{ probe }` as an optional second argument.

### Outcome

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> Outcome&lt;T, E&gt; =
  | { <span class="vael-tok-kw">readonly</span> kind: <span class="vael-tok-str">&quot;success&quot;</span>; <span class="vael-tok-kw">readonly</span> value: T; <span class="vael-tok-kw">readonly</span> attempt: <span class="vael-tok-kw">number</span> }
  | {
      <span class="vael-tok-kw">readonly</span> kind: <span class="vael-tok-str">&quot;failure&quot;</span>;
      <span class="vael-tok-kw">readonly</span> error: E;
      <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">class</span>: <a class="vael-type-link" href="#failureclass">FailureClass</a>;
      <span class="vael-tok-kw">readonly</span> attempt: <span class="vael-tok-kw">number</span>;
    }
  | { <span class="vael-tok-kw">readonly</span> kind: <span class="vael-tok-str">&quot;cancelled&quot;</span>; <span class="vael-tok-kw">readonly</span> reason?: <span class="vael-tok-kw">unknown</span>; <span class="vael-tok-kw">readonly</span> attempt: <span class="vael-tok-kw">number</span> }
  | { <span class="vael-tok-kw">readonly</span> kind: <span class="vael-tok-str">&quot;timed_out&quot;</span>; <span class="vael-tok-kw">readonly</span> timeoutMs: <span class="vael-tok-kw">number</span>; <span class="vael-tok-kw">readonly</span> attempt: <span class="vael-tok-kw">number</span> }
  | {
      <span class="vael-tok-kw">readonly</span> kind: <span class="vael-tok-str">&quot;rejected&quot;</span>;
      <span class="vael-tok-kw">readonly</span> reason: <a class="vael-type-link" href="#resiliencereason">ResilienceReason</a>;
      <span class="vael-tok-kw">readonly</span> attempt: <span class="vael-tok-kw">number</span>;
    };</code></pre>

Structured outcome returned by `Pipeline.execute` / `Pipeline.executeSync`,
`CircuitBreaker.execute` / `executeSync`, and `Bulkhead.execute` /
`executeSync`.

### CircuitBreakerOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> CircuitBreakerOptions =
  | <a class="vael-type-link" href="#consecutivecircuitbreakeroptions">ConsecutiveCircuitBreakerOptions</a>
  | <a class="vael-type-link" href="#ratecircuitbreakeroptions">RateCircuitBreakerOptions</a>;</code></pre>

Options accepted by `new CircuitBreaker(options)`.

### RateLimiterOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> RateLimiterOptions =
  | ({ <span class="vael-tok-kw">readonly</span> algorithm: <span class="vael-tok-str">&quot;token_bucket&quot;</span> } &amp; <a class="vael-type-link" href="#tokenbucketratelimiteroptions">TokenBucketRateLimiterOptions</a>)
  | ({ <span class="vael-tok-kw">readonly</span> algorithm: <span class="vael-tok-str">&quot;fixed_window&quot;</span> } &amp; <a class="vael-type-link" href="#fixedwindowratelimiteroptions">FixedWindowRateLimiterOptions</a>);</code></pre>

Discriminated options accepted by `new RateLimiter(options)`.

### AsyncSleeper

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> AsyncSleeper = (
  ms: <span class="vael-tok-kw">number</span>,
  signal: import(<span class="vael-tok-str">&quot;vael:concurrency&quot;</span>).AbortSignalLike,
) =&gt; <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">PromiseLike</a>&lt;<span class="vael-tok-kw">void</span>&gt; | <span class="vael-tok-kw">void</span>;</code></pre>

Asynchronous sleep hook signature accepted by `RateLimiter.acquire`,
`RetryConfig`, `retry`, and `Pipeline.execute`.

### SyncSleeper

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> SyncSleeper = (ms: <span class="vael-tok-kw">number</span>) =&gt; <span class="vael-tok-kw">void</span>;</code></pre>

Synchronous sleep hook signature accepted by `retrySync` and
`Pipeline.executeSync`.

### PolicyMode

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> PolicyMode = <span class="vael-tok-str">&quot;sync&quot;</span> | <span class="vael-tok-str">&quot;async&quot;</span>;</code></pre>

Execution mode of a `PolicySpec` or `Pipeline` (`"sync"` or `"async"`).

### FallbackValue

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> FallbackValue&lt;R&gt; =
  R <span class="vael-tok-kw">extends</span> import(<span class="vael-tok-str">&quot;vael:results&quot;</span>).Ok&lt;<span class="vael-tok-kw">infer</span> T, <span class="vael-tok-kw">unknown</span>&gt; ? T :
  R <span class="vael-tok-kw">extends</span> import(<span class="vael-tok-str">&quot;vael:results&quot;</span>).Fail&lt;<span class="vael-tok-kw">unknown</span>, <span class="vael-tok-kw">unknown</span>&gt; ? <span class="vael-tok-kw">never</span> :
  R;</code></pre>

Extract the success value type contributed by a `Policy.fallback` return
value `R` (`T` for `Ok<T, unknown>`, `never` for `Fail`, or `R` directly).

### FallbackError

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> FallbackError&lt;R&gt; =
  R <span class="vael-tok-kw">extends</span> import(<span class="vael-tok-str">&quot;vael:results&quot;</span>).Fail&lt;<span class="vael-tok-kw">unknown</span>, <span class="vael-tok-kw">infer</span> E&gt; ? E :
  R <span class="vael-tok-kw">extends</span> import(<span class="vael-tok-str">&quot;vael:results&quot;</span>).Ok&lt;<span class="vael-tok-kw">unknown</span>, <span class="vael-tok-kw">infer</span> E&gt; ? E :
  <span class="vael-tok-kw">never</span>;</code></pre>

Extract the error type contributed by a `Policy.fallback` return value `R`
(`E` for `Fail<unknown, E>` or `Ok<unknown, E>`, otherwise `never`).

### PipelineInT

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> PipelineInT&lt;Policies <span class="vael-tok-kw">extends</span> <span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#policyspec">PolicySpec</a>&lt;<span class="vael-tok-kw">any</span>, <span class="vael-tok-kw">any</span>, <span class="vael-tok-kw">any</span>, <span class="vael-tok-kw">any</span>, <span class="vael-tok-kw">any</span>&gt;[]&gt; =
  [Policies[<span class="vael-tok-kw">number</span>]] <span class="vael-tok-kw">extends</span> [<span class="vael-tok-kw">never</span>]
    ? <span class="vael-tok-kw">unknown</span>
    : {
        [K in <span class="vael-tok-kw">keyof</span> Policies]: (
          t: Policies[K] <span class="vael-tok-kw">extends</span> <a class="vael-type-link" href="#policyspec">PolicySpec</a>&lt;<span class="vael-tok-kw">infer</span> InT, <span class="vael-tok-kw">any</span>, <span class="vael-tok-kw">any</span>, <span class="vael-tok-kw">any</span>, <span class="vael-tok-kw">any</span>&gt; ? InT : <span class="vael-tok-kw">unknown</span>,
        ) =&gt; <span class="vael-tok-kw">void</span>;
      }[<span class="vael-tok-kw">number</span>] <span class="vael-tok-kw">extends</span> (t: <span class="vael-tok-kw">infer</span> AllInT) =&gt; <span class="vael-tok-kw">void</span>
        ? AllInT
        : <span class="vael-tok-kw">unknown</span>;</code></pre>

Intersection of input value constraints required across all `Policies` in
a `Pipeline`.

### PipelineInE

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> PipelineInE&lt;Policies <span class="vael-tok-kw">extends</span> <span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#policyspec">PolicySpec</a>&lt;<span class="vael-tok-kw">any</span>, <span class="vael-tok-kw">any</span>, <span class="vael-tok-kw">any</span>, <span class="vael-tok-kw">any</span>, <span class="vael-tok-kw">any</span>&gt;[]&gt; =
  [Policies[<span class="vael-tok-kw">number</span>]] <span class="vael-tok-kw">extends</span> [<span class="vael-tok-kw">never</span>]
    ? <span class="vael-tok-kw">unknown</span>
    : {
        [K in <span class="vael-tok-kw">keyof</span> Policies]: (
          e: Policies[K] <span class="vael-tok-kw">extends</span> <a class="vael-type-link" href="#policyspec">PolicySpec</a>&lt;<span class="vael-tok-kw">any</span>, <span class="vael-tok-kw">infer</span> InE, <span class="vael-tok-kw">any</span>, <span class="vael-tok-kw">any</span>, <span class="vael-tok-kw">any</span>&gt; ? InE : <span class="vael-tok-kw">unknown</span>,
        ) =&gt; <span class="vael-tok-kw">void</span>;
      }[<span class="vael-tok-kw">number</span>] <span class="vael-tok-kw">extends</span> (e: <span class="vael-tok-kw">infer</span> AllInE) =&gt; <span class="vael-tok-kw">void</span>
        ? AllInE
        : <span class="vael-tok-kw">unknown</span>;</code></pre>

Intersection of input error constraints required across all `Policies` in
a `Pipeline`.

### PipelineOutT

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> PipelineOutT&lt;Policies <span class="vael-tok-kw">extends</span> <span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#policyspec">PolicySpec</a>&lt;<span class="vael-tok-kw">any</span>, <span class="vael-tok-kw">any</span>, <span class="vael-tok-kw">any</span>, <span class="vael-tok-kw">any</span>, <span class="vael-tok-kw">any</span>&gt;[]&gt; =
  PolicyOutT&lt;Policies[<span class="vael-tok-kw">number</span>]&gt;;</code></pre>

Union of additional success value types contributed by policies (such as
`Policy.fallback`) in a `Pipeline`.

### PipelineOutE

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> PipelineOutE&lt;Policies <span class="vael-tok-kw">extends</span> <span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#policyspec">PolicySpec</a>&lt;<span class="vael-tok-kw">any</span>, <span class="vael-tok-kw">any</span>, <span class="vael-tok-kw">any</span>, <span class="vael-tok-kw">any</span>, <span class="vael-tok-kw">any</span>&gt;[]&gt; =
  PolicyOutE&lt;Policies[<span class="vael-tok-kw">number</span>]&gt;;</code></pre>

Union of additional error types contributed by policies (such as
`Policy.fallback`) in a `Pipeline`.

### PipelineMode

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> PipelineMode&lt;Policies <span class="vael-tok-kw">extends</span> <span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#policyspec">PolicySpec</a>&lt;<span class="vael-tok-kw">any</span>, <span class="vael-tok-kw">any</span>, <span class="vael-tok-kw">any</span>, <span class="vael-tok-kw">any</span>, <span class="vael-tok-kw">any</span>&gt;[]&gt; =
  [Policies[<span class="vael-tok-kw">number</span>]] <span class="vael-tok-kw">extends</span> [<span class="vael-tok-kw">never</span>] ? <span class="vael-tok-str">&quot;sync&quot;</span> : PolicyModeOf&lt;Policies[<span class="vael-tok-kw">number</span>]&gt;;</code></pre>

Effective execution mode (`"sync"` or `"async"`) derived from `Policies`.

## Constants

### SystemClock

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> SystemClock: <a class="vael-type-link" href="#clock">Clock</a>;</code></pre>

Monotonic-clamped system clock backed by the host monotonic timer (or
`Date.now()`).

### Delay

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> Delay: {
  fixed(ms: <span class="vael-tok-kw">number</span>): <a class="vael-type-link" href="#delayconfig">DelayConfig</a>;
  exponential(options: <a class="vael-type-link" href="#exponentialdelayoptions">ExponentialDelayOptions</a>): <a class="vael-type-link" href="#delayconfig">DelayConfig</a>;
  jitteredExponential(options: <a class="vael-type-link" href="#jitteredexponentialdelayoptions">JitteredExponentialDelayOptions</a>): <a class="vael-type-link" href="#delayconfig">DelayConfig</a>;
};</code></pre>

Retry backoff delay builders.

<div class="vael-api-sublabel">Methods</div>

#### Delay.fixed

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span></div>
<pre class="vael-sig"><code>fixed(ms: <span class="vael-tok-kw">number</span>): <a class="vael-type-link" href="#delayconfig">DelayConfig</a>;</code></pre>

Constant delay of `ms` milliseconds between retry attempts.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>ms</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Finite non-negative delay in milliseconds.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#delayconfig">DelayConfig</a></code> — Frozen <code>DelayConfig</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>ResilienceError</code> — (<code>VAEL_RESILIENCE_INVALID_POLICY</code>) when <code>ms</code> is invalid.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Delay } from "vael:resilience";

const backoff = Delay.fixed(100);
console.log(backoff.kind); // "fixed"
```

#### Delay.exponential

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span></div>
<pre class="vael-sig"><code>exponential(options: <a class="vael-type-link" href="#exponentialdelayoptions">ExponentialDelayOptions</a>): <a class="vael-type-link" href="#delayconfig">DelayConfig</a>;</code></pre>

Deterministic doubling backoff starting at `baseMs` and capped at `maxMs`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#exponentialdelayoptions">ExponentialDelayOptions</a></code></td><td><code>{ baseMs, maxMs }</code> configuration.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#delayconfig">DelayConfig</a></code> — Frozen <code>DelayConfig</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>ResilienceError</code> — (<code>VAEL_RESILIENCE_INVALID_POLICY</code>) when options are invalid.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Delay } from "vael:resilience";

const backoff = Delay.exponential({ baseMs: 50, maxMs: 2000 });
console.log(backoff.kind); // "exponential"
```

#### Delay.jitteredExponential

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span></div>
<pre class="vael-sig"><code>jitteredExponential(options: <a class="vael-type-link" href="#jitteredexponentialdelayoptions">JitteredExponentialDelayOptions</a>): <a class="vael-type-link" href="#delayconfig">DelayConfig</a>;</code></pre>

Decorrelated jittered exponential backoff bounded by `[baseMs, maxMs]`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#jitteredexponentialdelayoptions">JitteredExponentialDelayOptions</a></code></td><td><code>{ baseMs, maxMs, random? }</code> configuration.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#delayconfig">DelayConfig</a></code> — Frozen <code>DelayConfig</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>ResilienceError</code> — (<code>VAEL_RESILIENCE_INVALID_POLICY</code>) when options are invalid.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Delay } from "vael:resilience";

const backoff = Delay.jitteredExponential({ baseMs: 25, maxMs: 1000 });
console.log(backoff.kind); // "jittered_exponential"
```

### Policy

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> Policy: {
  retry&lt;InE = <span class="vael-tok-kw">unknown</span>&gt;(
    config: <a class="vael-type-link" href="#retryconfig">RetryConfig</a>&lt;InE&gt; &amp; { <span class="vael-tok-kw">readonly</span> sleeper: <a class="vael-type-link" href="#asyncsleeper">AsyncSleeper</a> },
  ): <a class="vael-type-link" href="#policyspec">PolicySpec</a>&lt;<span class="vael-tok-kw">unknown</span>, InE, <span class="vael-tok-kw">never</span>, <span class="vael-tok-kw">never</span>, <span class="vael-tok-str">&quot;async&quot;</span>&gt;;
  retry&lt;InE = <span class="vael-tok-kw">unknown</span>&gt;(
    config: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#omittype-keys" target="_blank" rel="noopener">Omit</a>&lt;<a class="vael-type-link" href="#retryconfig">RetryConfig</a>&lt;InE&gt;, <span class="vael-tok-str">&quot;sleeper&quot;</span>&gt; &amp; { <span class="vael-tok-kw">readonly</span> sleeper?: <span class="vael-tok-kw">undefined</span> },
  ): <a class="vael-type-link" href="#policyspec">PolicySpec</a>&lt;<span class="vael-tok-kw">unknown</span>, InE, <span class="vael-tok-kw">never</span>, <span class="vael-tok-kw">never</span>, <span class="vael-tok-str">&quot;sync&quot;</span>&gt;;
  retry&lt;InE = <span class="vael-tok-kw">unknown</span>&gt;(config: <a class="vael-type-link" href="#retryconfig">RetryConfig</a>&lt;InE&gt;): <a class="vael-type-link" href="#policyspec">PolicySpec</a>&lt;<span class="vael-tok-kw">unknown</span>, InE, <span class="vael-tok-kw">never</span>, <span class="vael-tok-kw">never</span>, <span class="vael-tok-str">&quot;async&quot;</span>&gt;;
  timeout(timeoutMs: <span class="vael-tok-kw">number</span>): <a class="vael-type-link" href="#policyspec">PolicySpec</a>&lt;<span class="vael-tok-kw">unknown</span>, <span class="vael-tok-kw">unknown</span>, <span class="vael-tok-kw">never</span>, <span class="vael-tok-kw">never</span>, <span class="vael-tok-str">&quot;sync&quot;</span>&gt;;
  breaker(breaker: <a class="vael-type-link" href="#circuitbreaker">CircuitBreaker</a>): <a class="vael-type-link" href="#policyspec">PolicySpec</a>&lt;<span class="vael-tok-kw">unknown</span>, <span class="vael-tok-kw">unknown</span>, <span class="vael-tok-kw">never</span>, <span class="vael-tok-kw">never</span>, <span class="vael-tok-str">&quot;sync&quot;</span>&gt;;
  bulkhead(bulkhead: <a class="vael-type-link" href="#bulkhead">Bulkhead</a>): <a class="vael-type-link" href="#policyspec">PolicySpec</a>&lt;<span class="vael-tok-kw">unknown</span>, <span class="vael-tok-kw">unknown</span>, <span class="vael-tok-kw">never</span>, <span class="vael-tok-kw">never</span>, <span class="vael-tok-str">&quot;sync&quot;</span>&gt;;
  rateLimit(
    limiter: <a class="vael-type-link" href="#ratelimiter">RateLimiter</a>,
    options?: {
      <span class="vael-tok-kw">readonly</span> cost?: <span class="vael-tok-kw">number</span>;
      <span class="vael-tok-kw">readonly</span> mode?: <span class="vael-tok-str">&quot;fail&quot;</span> | <span class="vael-tok-str">&quot;delay&quot;</span>;
    },
  ): <a class="vael-type-link" href="#policyspec">PolicySpec</a>&lt;<span class="vael-tok-kw">unknown</span>, <span class="vael-tok-kw">unknown</span>, <span class="vael-tok-kw">never</span>, <span class="vael-tok-kw">never</span>, <span class="vael-tok-str">&quot;sync&quot;</span>&gt;;
  hedge(options: {
    <span class="vael-tok-kw">readonly</span> maxHedges?: <span class="vael-tok-kw">number</span>;
    <span class="vael-tok-kw">readonly</span> maxAttempts?: <span class="vael-tok-kw">number</span>;
    <span class="vael-tok-kw">readonly</span> delayMs: <span class="vael-tok-kw">number</span>;
  }): <a class="vael-type-link" href="#policyspec">PolicySpec</a>&lt;<span class="vael-tok-kw">unknown</span>, <span class="vael-tok-kw">unknown</span>, <span class="vael-tok-kw">never</span>, <span class="vael-tok-kw">never</span>, <span class="vael-tok-str">&quot;async&quot;</span>&gt;;
  fallback&lt;InT = <span class="vael-tok-kw">unknown</span>, InE = <span class="vael-tok-kw">unknown</span>, R = <span class="vael-tok-kw">never</span>&gt;(
    create: (outcome: <a class="vael-type-link" href="#outcome">Outcome</a>&lt;InT, InE&gt;) =&gt; <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">PromiseLike</a>&lt;R&gt;,
  ): <a class="vael-type-link" href="#policyspec">PolicySpec</a>&lt;InT, InE, <a class="vael-type-link" href="#fallbackvalue">FallbackValue</a>&lt;R&gt;, <a class="vael-type-link" href="#fallbackerror">FallbackError</a>&lt;R&gt;, <span class="vael-tok-str">&quot;async&quot;</span>&gt;;
  fallback&lt;InT = <span class="vael-tok-kw">unknown</span>, InE = <span class="vael-tok-kw">unknown</span>, R = <span class="vael-tok-kw">never</span>&gt;(
    create: (outcome: <a class="vael-type-link" href="#outcome">Outcome</a>&lt;InT, InE&gt;) =&gt; R <span class="vael-tok-kw">extends</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">PromiseLike</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; ? <span class="vael-tok-kw">never</span> : R,
  ): <a class="vael-type-link" href="#policyspec">PolicySpec</a>&lt;InT, InE, <a class="vael-type-link" href="#fallbackvalue">FallbackValue</a>&lt;R&gt;, <a class="vael-type-link" href="#fallbackerror">FallbackError</a>&lt;R&gt;, <span class="vael-tok-str">&quot;sync&quot;</span>&gt;;
};</code></pre>

Policy factory constructors for `Pipeline`.

<div class="vael-api-sublabel">Methods</div>

#### Policy.retry

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span></div>
<pre class="vael-sig"><code>retry&lt;InE = <span class="vael-tok-kw">unknown</span>&gt;(
  config: <a class="vael-type-link" href="#retryconfig">RetryConfig</a>&lt;InE&gt; &amp; { <span class="vael-tok-kw">readonly</span> sleeper: <a class="vael-type-link" href="#asyncsleeper">AsyncSleeper</a> },
): <a class="vael-type-link" href="#policyspec">PolicySpec</a>&lt;<span class="vael-tok-kw">unknown</span>, InE, <span class="vael-tok-kw">never</span>, <span class="vael-tok-kw">never</span>, <span class="vael-tok-str">&quot;async&quot;</span>&gt;;
retry&lt;InE = <span class="vael-tok-kw">unknown</span>&gt;(
  config: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#omittype-keys" target="_blank" rel="noopener">Omit</a>&lt;<a class="vael-type-link" href="#retryconfig">RetryConfig</a>&lt;InE&gt;, <span class="vael-tok-str">&quot;sleeper&quot;</span>&gt; &amp; { <span class="vael-tok-kw">readonly</span> sleeper?: <span class="vael-tok-kw">undefined</span> },
): <a class="vael-type-link" href="#policyspec">PolicySpec</a>&lt;<span class="vael-tok-kw">unknown</span>, InE, <span class="vael-tok-kw">never</span>, <span class="vael-tok-kw">never</span>, <span class="vael-tok-str">&quot;sync&quot;</span>&gt;;
retry&lt;InE = <span class="vael-tok-kw">unknown</span>&gt;(config: <a class="vael-type-link" href="#retryconfig">RetryConfig</a>&lt;InE&gt;): <a class="vael-type-link" href="#policyspec">PolicySpec</a>&lt;<span class="vael-tok-kw">unknown</span>, InE, <span class="vael-tok-kw">never</span>, <span class="vael-tok-kw">never</span>, <span class="vael-tok-str">&quot;async&quot;</span>&gt;;</code></pre>

Create an async-mode retry policy with an explicit `AsyncSleeper`
(requires `{ idempotent: true }` on `Pipeline.execute`; disallowed in
`Pipeline.executeSync` at compile time).

Create a retry policy (requires `{ idempotent: true }` on `Pipeline.execute` / `executeSync`).

Create a retry policy from a generic `RetryConfig` (treated as async-mode
when `sleeper` may be present).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>config</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#retryconfig">RetryConfig</a>&lt;InE&gt; &amp; { <span class="vael-tok-kw">readonly</span> sleeper: <a class="vael-type-link" href="#asyncsleeper">AsyncSleeper</a> } | <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#omittype-keys" target="_blank" rel="noopener">Omit</a>&lt;<a class="vael-type-link" href="#retryconfig">RetryConfig</a>&lt;InE&gt;, <span class="vael-tok-str">&quot;sleeper&quot;</span>&gt; &amp; { <span class="vael-tok-kw">readonly</span> sleeper?: <span class="vael-tok-kw">undefined</span> } | <a class="vael-type-link" href="#retryconfig">RetryConfig</a>&lt;InE&gt;</code></td><td>Retry attempt limit, delay strategy, and <code>AsyncSleeper</code>.<br><br>Retry attempt limit, delay strategy, and optional budget/hooks.<br><br>Retry configuration.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><ul class="vael-api-throws"><li><code class="vael-type-inline"><a class="vael-type-link" href="#policyspec">PolicySpec</a>&lt;<span class="vael-tok-kw">unknown</span>, InE, <span class="vael-tok-kw">never</span>, <span class="vael-tok-kw">never</span>, <span class="vael-tok-str">&quot;async&quot;</span>&gt;</code> — Frozen async-mode <code>PolicySpec</code>.</li><li><code class="vael-type-inline"><a class="vael-type-link" href="#policyspec">PolicySpec</a>&lt;<span class="vael-tok-kw">unknown</span>, InE, <span class="vael-tok-kw">never</span>, <span class="vael-tok-kw">never</span>, <span class="vael-tok-str">&quot;sync&quot;</span>&gt;</code> — Frozen sync-compatible <code>PolicySpec</code>.</li></ul></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>ResilienceError</code> — (<code>VAEL_RESILIENCE_INVALID_POLICY</code>) when <code>config</code> is invalid.</li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { fail, ok } from "vael:results";
import { Delay, Pipeline, Policy } from "vael:resilience";

let calls = 0;
const pipeline = new Pipeline([
  Policy.retry({
    maxAttempts: 3,
    delay: Delay.exponential({ baseMs: 10, maxMs: 100 }),
  }),
]);
const out = await pipeline.execute(async () => (++calls < 2 ? fail("E_TMP") : ok("ok")), {
  idempotent: true,
});
console.log(out.kind); // "success"
```

```ts
import { fail, ok } from "vael:results";
import { Delay, ManualClock, Pipeline, Policy } from "vael:resilience";

const clock = new ManualClock();
const pipeline = new Pipeline([
  Policy.retry<string>({
    maxAttempts: 3,
    delay: Delay.fixed(50),
    shouldRetry: (err) => err === "RETRYABLE",
    clock,
    sleeper: (ms) => clock.advance(ms),
  }),
]);
const out = await pipeline.execute(async () => ok("done"), { idempotent: true });
console.log(out.kind); // "success"
```

#### Policy.timeout

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span></div>
<pre class="vael-sig"><code>timeout(timeoutMs: <span class="vael-tok-kw">number</span>): <a class="vael-type-link" href="#policyspec">PolicySpec</a>&lt;<span class="vael-tok-kw">unknown</span>, <span class="vael-tok-kw">unknown</span>, <span class="vael-tok-kw">never</span>, <span class="vael-tok-kw">never</span>, <span class="vael-tok-str">&quot;sync&quot;</span>&gt;;</code></pre>

Create a timeout policy bounding downstream execution to `timeoutMs` ms.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>timeoutMs</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Finite non-negative timeout duration in milliseconds.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#policyspec">PolicySpec</a>&lt;<span class="vael-tok-kw">unknown</span>, <span class="vael-tok-kw">unknown</span>, <span class="vael-tok-kw">never</span>, <span class="vael-tok-kw">never</span>, <span class="vael-tok-str">&quot;sync&quot;</span>&gt;</code> — Frozen <code>PolicySpec</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>ResilienceError</code> — (<code>VAEL_RESILIENCE_INVALID_POLICY</code>) when <code>timeoutMs</code> is invalid.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { ok } from "vael:results";
import { Pipeline, Policy } from "vael:resilience";

const pipeline = new Pipeline([Policy.timeout(250)]);
const outcome = await pipeline.execute(async () => ok("fast"));
console.log(outcome.kind); // "success"
```

#### Policy.breaker

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span></div>
<pre class="vael-sig"><code>breaker(breaker: <a class="vael-type-link" href="#circuitbreaker">CircuitBreaker</a>): <a class="vael-type-link" href="#policyspec">PolicySpec</a>&lt;<span class="vael-tok-kw">unknown</span>, <span class="vael-tok-kw">unknown</span>, <span class="vael-tok-kw">never</span>, <span class="vael-tok-kw">never</span>, <span class="vael-tok-str">&quot;sync&quot;</span>&gt;;</code></pre>

Create a circuit-breaker policy wrapping an existing `CircuitBreaker` instance.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>breaker</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#circuitbreaker">CircuitBreaker</a></code></td><td>Shared isolate-local <code>CircuitBreaker</code>.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#policyspec">PolicySpec</a>&lt;<span class="vael-tok-kw">unknown</span>, <span class="vael-tok-kw">unknown</span>, <span class="vael-tok-kw">never</span>, <span class="vael-tok-kw">never</span>, <span class="vael-tok-str">&quot;sync&quot;</span>&gt;</code> — Frozen <code>PolicySpec</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>ResilienceError</code> — (<code>VAEL_RESILIENCE_INVALID_POLICY</code>) when <code>breaker</code> is not a <code>CircuitBreaker</code>.</li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { ok } from "vael:results";
import { CircuitBreaker, Pipeline, Policy } from "vael:resilience";

const breaker = new CircuitBreaker({ threshold: 3, breakForMs: 5000 });
const pipeline = new Pipeline([Policy.breaker(breaker)]);
const outcome = await pipeline.execute(async () => ok("connected"));
console.log(outcome.kind); // "success"
```

```ts
import { fail } from "vael:results";
import { CircuitBreaker, Pipeline, Policy, outcomeToResult } from "vael:resilience";

const breaker = new CircuitBreaker({ threshold: 1, breakForMs: 5000 });
const pipeline = new Pipeline([Policy.breaker(breaker)]);
pipeline.executeSync(() => fail("E_DOWN"));
const second = pipeline.executeSync(() => fail("E_DOWN"));
console.log(outcomeToResult(second).error);
```

#### Policy.bulkhead

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span></div>
<pre class="vael-sig"><code>bulkhead(bulkhead: <a class="vael-type-link" href="#bulkhead">Bulkhead</a>): <a class="vael-type-link" href="#policyspec">PolicySpec</a>&lt;<span class="vael-tok-kw">unknown</span>, <span class="vael-tok-kw">unknown</span>, <span class="vael-tok-kw">never</span>, <span class="vael-tok-kw">never</span>, <span class="vael-tok-str">&quot;sync&quot;</span>&gt;;</code></pre>

Create a concurrency-limiting bulkhead policy wrapping a `Bulkhead` instance.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>bulkhead</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#bulkhead">Bulkhead</a></code></td><td>Shared <code>Bulkhead</code> instance.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#policyspec">PolicySpec</a>&lt;<span class="vael-tok-kw">unknown</span>, <span class="vael-tok-kw">unknown</span>, <span class="vael-tok-kw">never</span>, <span class="vael-tok-kw">never</span>, <span class="vael-tok-str">&quot;sync&quot;</span>&gt;</code> — Frozen <code>PolicySpec</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>ResilienceError</code> — (<code>VAEL_RESILIENCE_INVALID_POLICY</code>) when <code>bulkhead</code> is not a <code>Bulkhead</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { ok } from "vael:results";
import { Bulkhead, Pipeline, Policy } from "vael:resilience";

const bulkhead = new Bulkhead({ maxInFlight: 4, maxQueue: 8 });
const pipeline = new Pipeline([Policy.bulkhead(bulkhead)]);
const outcome = await pipeline.execute(async () => ok("admitted"));
console.log(outcome.kind); // "success"
```

#### Policy.rateLimit

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span></div>
<pre class="vael-sig"><code>rateLimit(
  limiter: <a class="vael-type-link" href="#ratelimiter">RateLimiter</a>,
  options?: {
    <span class="vael-tok-kw">readonly</span> cost?: <span class="vael-tok-kw">number</span>;
    <span class="vael-tok-kw">readonly</span> mode?: <span class="vael-tok-str">&quot;fail&quot;</span> | <span class="vael-tok-str">&quot;delay&quot;</span>;
  },
): <a class="vael-type-link" href="#policyspec">PolicySpec</a>&lt;<span class="vael-tok-kw">unknown</span>, <span class="vael-tok-kw">unknown</span>, <span class="vael-tok-kw">never</span>, <span class="vael-tok-kw">never</span>, <span class="vael-tok-str">&quot;sync&quot;</span>&gt;;</code></pre>

Create a rate-limit policy calling `limiter.tryAcquire(cost)` (mode
`"fail"`) or awaiting `limiter.acquire({ cost, signal })` (mode `"delay"`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>limiter</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#ratelimiter">RateLimiter</a></code></td><td>Shared <code>RateLimiter</code> instance.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">{
        <span class="vael-tok-kw">readonly</span> cost?: <span class="vael-tok-kw">number</span>;
        <span class="vael-tok-kw">readonly</span> mode?: <span class="vael-tok-str">&quot;fail&quot;</span> | <span class="vael-tok-str">&quot;delay&quot;</span>;
      }</code></td><td>Optional <code>{ cost, mode }</code> (<code>cost</code> defaults to <code>1</code>, <code>mode</code> to <code>&quot;fail&quot;</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#policyspec">PolicySpec</a>&lt;<span class="vael-tok-kw">unknown</span>, <span class="vael-tok-kw">unknown</span>, <span class="vael-tok-kw">never</span>, <span class="vael-tok-kw">never</span>, <span class="vael-tok-str">&quot;sync&quot;</span>&gt;</code> — Frozen <code>PolicySpec</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>ResilienceError</code> — (<code>VAEL_RESILIENCE_INVALID_POLICY</code>) when <code>limiter</code> is not a <code>RateLimiter</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { ok } from "vael:results";
import { Pipeline, Policy, RateLimiter } from "vael:resilience";

const limiter = RateLimiter.fixedWindow({ limit: 5, windowMs: 1000 });
const pipeline = new Pipeline([Policy.rateLimit(limiter)]);
const outcome = pipeline.executeSync(() => ok("ok"));
console.log(outcome.kind); // "success"
```

#### Policy.hedge

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span></div>
<pre class="vael-sig"><code>hedge(options: {
  <span class="vael-tok-kw">readonly</span> maxHedges?: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> maxAttempts?: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> delayMs: <span class="vael-tok-kw">number</span>;
}): <a class="vael-type-link" href="#policyspec">PolicySpec</a>&lt;<span class="vael-tok-kw">unknown</span>, <span class="vael-tok-kw">unknown</span>, <span class="vael-tok-kw">never</span>, <span class="vael-tok-kw">never</span>, <span class="vael-tok-str">&quot;async&quot;</span>&gt;;</code></pre>

Create a hedging policy (async `Pipeline.execute` only; requires `{ idempotent: true }`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code></td><td><code class="vael-type-inline">{
      <span class="vael-tok-kw">readonly</span> maxHedges?: <span class="vael-tok-kw">number</span>;
      <span class="vael-tok-kw">readonly</span> maxAttempts?: <span class="vael-tok-kw">number</span>;
      <span class="vael-tok-kw">readonly</span> delayMs: <span class="vael-tok-kw">number</span>;
    }</code></td><td><code>{ maxHedges, delayMs }</code> configuration.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#policyspec">PolicySpec</a>&lt;<span class="vael-tok-kw">unknown</span>, <span class="vael-tok-kw">unknown</span>, <span class="vael-tok-kw">never</span>, <span class="vael-tok-kw">never</span>, <span class="vael-tok-str">&quot;async&quot;</span>&gt;</code> — Frozen async-mode <code>PolicySpec</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>ResilienceError</code> — (<code>VAEL_RESILIENCE_INVALID_POLICY</code>) when options are invalid.</li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { ok } from "vael:results";
import { Pipeline, Policy } from "vael:resilience";

const pipeline = new Pipeline([Policy.hedge({ maxHedges: 2, delayMs: 25 })]);
const outcome = await pipeline.execute(async () => ok("fast-replica"), {
  idempotent: true,
});
console.log(outcome.kind); // "success"
```

```ts
import { ok } from "vael:results";
import { sleep } from "vael:concurrency";
import { Pipeline, Policy } from "vael:resilience";

let attempt = 0;
const pipeline = new Pipeline([
  Policy.timeout(500),
  Policy.hedge({ maxHedges: 2, delayMs: 10 }),
]);
const out = await pipeline.execute(async (signal) => {
  if (++attempt === 1) await sleep(200, { signal });
  return ok(`attempt-${attempt}`);
}, { idempotent: true });
console.log(out.kind); // "success"
```

#### Policy.fallback

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span></div>
<pre class="vael-sig"><code>fallback&lt;InT = <span class="vael-tok-kw">unknown</span>, InE = <span class="vael-tok-kw">unknown</span>, R = <span class="vael-tok-kw">never</span>&gt;(
  create: (outcome: <a class="vael-type-link" href="#outcome">Outcome</a>&lt;InT, InE&gt;) =&gt; <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">PromiseLike</a>&lt;R&gt;,
): <a class="vael-type-link" href="#policyspec">PolicySpec</a>&lt;InT, InE, <a class="vael-type-link" href="#fallbackvalue">FallbackValue</a>&lt;R&gt;, <a class="vael-type-link" href="#fallbackerror">FallbackError</a>&lt;R&gt;, <span class="vael-tok-str">&quot;async&quot;</span>&gt;;
fallback&lt;InT = <span class="vael-tok-kw">unknown</span>, InE = <span class="vael-tok-kw">unknown</span>, R = <span class="vael-tok-kw">never</span>&gt;(
  create: (outcome: <a class="vael-type-link" href="#outcome">Outcome</a>&lt;InT, InE&gt;) =&gt; R <span class="vael-tok-kw">extends</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">PromiseLike</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; ? <span class="vael-tok-kw">never</span> : R,
): <a class="vael-type-link" href="#policyspec">PolicySpec</a>&lt;InT, InE, <a class="vael-type-link" href="#fallbackvalue">FallbackValue</a>&lt;R&gt;, <a class="vael-type-link" href="#fallbackerror">FallbackError</a>&lt;R&gt;, <span class="vael-tok-str">&quot;sync&quot;</span>&gt;;</code></pre>

Create an async fallback policy invoked when a downstream outcome is a
handled failure, handled timeout, or handled rejection.

Returning a `Result` preserves `Ok`/`Fail` semantics; returning any other
value produces a `"success"` outcome.

Create a synchronous fallback policy invoked when a downstream outcome is
a handled failure, handled timeout, or handled rejection.

Returning a `Result` preserves `Ok`/`Fail` semantics; returning any other
value produces a `"success"` outcome.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>create</code></td><td><code class="vael-type-inline">(outcome: <a class="vael-type-link" href="#outcome">Outcome</a>&lt;InT, InE&gt;) =&gt; <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">PromiseLike</a>&lt;R&gt; | (outcome: <a class="vael-type-link" href="#outcome">Outcome</a>&lt;InT, InE&gt;) =&gt; R <span class="vael-tok-kw">extends</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">PromiseLike</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; ? <span class="vael-tok-kw">never</span> : R</code></td><td>Async fallback producer receiving the handled <code>Outcome</code>.<br><br>Synchronous fallback producer receiving the handled <code>Outcome</code>.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><ul class="vael-api-throws"><li><code class="vael-type-inline"><a class="vael-type-link" href="#policyspec">PolicySpec</a>&lt;InT, InE, <a class="vael-type-link" href="#fallbackvalue">FallbackValue</a>&lt;R&gt;, <a class="vael-type-link" href="#fallbackerror">FallbackError</a>&lt;R&gt;, <span class="vael-tok-str">&quot;async&quot;</span>&gt;</code> — Frozen async-mode <code>PolicySpec</code>.</li><li><code class="vael-type-inline"><a class="vael-type-link" href="#policyspec">PolicySpec</a>&lt;InT, InE, <a class="vael-type-link" href="#fallbackvalue">FallbackValue</a>&lt;R&gt;, <a class="vael-type-link" href="#fallbackerror">FallbackError</a>&lt;R&gt;, <span class="vael-tok-str">&quot;sync&quot;</span>&gt;</code> — Frozen sync-mode <code>PolicySpec</code>.</li></ul></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>ResilienceError</code> — (<code>VAEL_RESILIENCE_INVALID_POLICY</code>) when <code>create</code> is not a function.</li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { fail, ok } from "vael:results";
import { Pipeline, Policy, outcomeToResult } from "vael:resilience";

const pipeline = new Pipeline([
  Policy.fallback(async () => ok("cached-value")),
]);
const outcome = await pipeline.execute(async () => fail("E_DOWN"));
console.log(outcomeToResult(outcome).valueOr("")); // "cached-value"
```

```ts
import { fail } from "vael:results";
import { Pipeline, Policy, outcomeToResult } from "vael:resilience";

const pipeline = new Pipeline([
  Policy.fallback(() => "degraded-default"),
]);
const outcome = pipeline.executeSync(() => fail("E_CACHE"));
console.log(outcomeToResult(outcome).valueOr("")); // "degraded-default"
```
