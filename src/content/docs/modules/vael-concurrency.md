---
title: "vael:concurrency"
description: "Structured concurrency, cancellation tokens, synchronization primitives, bounded async queues, parallel combinators, and timer utilities."
---

Structured concurrency, cancellation tokens, synchronization primitives,
bounded async queues, parallel combinators, and timer utilities.

Available in both `vjs` (`vaeljs`) and `vjs-lite` (`vaeljs-lite`) runtimes.
`Scope` and `scoped()` enforce structured task lifetimes: sibling tasks are
cancelled fail-fast on failure, unjoined task rejections never leak as
unhandled rejections, and registered `defer()` / `use()` cleanups always
await in LIFO order before `close()` settles.

<div class="vael-api-header-card">
  <div class="vael-api-header-row">
    <span class="vael-api-spec"><code>import ... from "vael:concurrency"</code></span>
    <div class="vael-api-pills"><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span> <span class="vael-pill vael-pill-v8">vjs (V8)</span> <span class="vael-pill vael-pill-lite">vjs-lite (QuickJS)</span></div>
  </div>
  <div class="vael-api-feature"><strong>Cargo feature:</strong> <code>vael-concurrency</code> (enabled by default in <code>vaeljs-core</code> and <code>vaeljs-lite-core</code>; requires <code>vael-error</code> and <code>vael-results</code>)</div>
  <div class="vael-api-note">Zero-Tokio native <code>TimerQueue</code> (<code>timers</code> feature, enabled by default on native <code>vaeljs-lite-core</code>) enables <code>sleep</code>, <code>timeout</code>, and <code>CancellationSignal.timeout</code> on native <code>vjs-lite</code> with <code>hasTimers === true</code>; <code>wasm32</code> and <code>--no-default-features</code> builds without <code>timers</code> expose <code>hasTimers === false</code> and reject timer calls with <code>VAEL_CONCURRENCY_NO_TIMER</code>.</div>
</div>

## Example

```ts
import { map, scoped, sleep } from "vael:concurrency";

const results = await scoped(async (scope) => {
  const task = scope.spawn(async (signal) => {
    await sleep(10, { signal });
    return "warm";
  });
  const items = await map([1, 2, 3], async (n, _idx, signal) => {
    signal.throwIfAborted();
    return n * 2;
  }, { concurrency: 2, signal: scope.signal });
  return { status: await task.join(), items };
});
console.log(results);
```

<div class="vael-api-toc">
<div class="vael-api-toc-title">API Symbols</div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Functions (9)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#linksignals"><div class="vael-api-toc-name"><code>linkSignals</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></span></div><div class="vael-api-toc-desc">Create a composite <code>CancellationSource</code> that cancels on the first aborted input signal and unlinks all parent listeners when cancelled or...</div></a>
<a class="vael-api-toc-item" href="#scoped"><div class="vael-api-toc-name"><code>scoped</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></span></div><div class="vael-api-toc-desc">Create a <code>Scope</code>, run <code>fn(scope)</code>, cancel siblings if <code>fn</code> throws, and deterministically await <code>scope.close()</code> in <code>finally</code> without maski...</div></a>
<a class="vael-api-toc-item" href="#all"><div class="vael-api-toc-name"><code>all</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></span></div><div class="vael-api-toc-desc">Run a tuple of task functions in parallel with optional <code>concurrency</code> cap and fail-fast sibling cancellation, preserving tuple output types.</div></a>
<a class="vael-api-toc-item" href="#map"><div class="vael-api-toc-name"><code>map</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></span></div><div class="vael-api-toc-desc">Map <code>items</code> through <code>fn(item, index, signal)</code> with bounded concurrency (default <code>16</code>) and fail-fast sibling cancellation, preserving inpu...</div></a>
<a class="vael-api-toc-item" href="#allsettled"><div class="vael-api-toc-name"><code>allSettled</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></span></div><div class="vael-api-toc-desc">Run a tuple of task functions with optional <code>concurrency</code> cap without short-circuiting on failures, returning <code>Result</code> values in input or...</div></a>
<a class="vael-api-toc-item" href="#race"><div class="vael-api-toc-name"><code>race</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></span></div><div class="vael-api-toc-desc">Race <code>tasks</code>, cancelling all remaining tasks when the first task settles (fulfills or rejects) and awaiting in-flight settlement before r...</div></a>
<a class="vael-api-toc-item" href="#raceok"><div class="vael-api-toc-name"><code>raceOk</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></span></div><div class="vael-api-toc-desc">Race <code>tasks</code> for the first fulfillment, cancelling remaining tasks once a winner fulfills and rejecting with <code>AggregateError</code> if every ta...</div></a>
<a class="vael-api-toc-item" href="#sleep"><div class="vael-api-toc-name"><code>sleep</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></span></div><div class="vael-api-toc-desc">Asynchronously sleep for <code>ms</code> milliseconds using the host timer hook, cancelling the timer immediately if <code>options.signal</code> aborts.</div></a>
<a class="vael-api-toc-item" href="#timeout"><div class="vael-api-toc-name"><code>timeout</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></span></div><div class="vael-api-toc-desc">Execute <code>task(signal)</code> with a <code>ms</code> deadline, cancelling <code>signal</code> and rejecting with <code>TimeoutError</code> if the deadline expires first.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Classes (9)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#concurrencyerror"><div class="vael-api-toc-name"><code>ConcurrencyError</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></span></div><div class="vael-api-toc-desc">Error raised by <code>vael:concurrency</code> primitives for invalid arguments, closed queues/scopes, or unavailable host timers.</div></a>
<a class="vael-api-toc-item" href="#cancellationsignal"><div class="vael-api-toc-name"><code>CancellationSignal</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></span></div><div class="vael-api-toc-desc">Read-only cancellation token implementing <code>AbortSignalLike</code> with <code>onCancel</code> subscriptions and <code>throwIfAborted()</code>.</div></a>
<a class="vael-api-toc-item" href="#cancellationsource"><div class="vael-api-toc-name"><code>CancellationSource</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></span></div><div class="vael-api-toc-desc">Disposable controller for a <code>CancellationSignal</code>, optionally linked to a parent <code>AbortSignalLike</code> whose listener is automatically unlinke...</div></a>
<a class="vael-api-toc-item" href="#deferred"><div class="vael-api-toc-name"><code>Deferred</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></span></div><div class="vael-api-toc-desc">Externally resolvable/rejectable <code>Promise</code> wrapper with idempotent <code>resolve()</code> and <code>reject()</code> methods returning whether this call settled...</div></a>
<a class="vael-api-toc-item" href="#semaphore"><div class="vael-api-toc-name"><code>Semaphore</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></span></div><div class="vael-api-toc-desc">Counting semaphore with strict head-of-line FIFO waiter scheduling and cancellable <code>acquire()</code>.</div></a>
<a class="vael-api-toc-item" href="#mutex"><div class="vael-api-toc-name"><code>Mutex</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></span></div><div class="vael-api-toc-desc">Mutual-exclusion lock backed by a 1-permit FIFO <code>Semaphore</code>.</div></a>
<a class="vael-api-toc-item" href="#latch"><div class="vael-api-toc-name"><code>Latch</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></span></div><div class="vael-api-toc-desc">Reusable async gate supporting <code>open()</code>, <code>close()</code>, <code>release()</code>, and <code>wait()</code>.</div></a>
<a class="vael-api-toc-item" href="#queue"><div class="vael-api-toc-name"><code>Queue</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></span></div><div class="vael-api-toc-desc">Bounded async FIFO queue supporting backpressure, overflow strategies, graceful <code>close()</code>, error propagation via <code>fail()</code>, and...</div></a>
<a class="vael-api-toc-item" href="#scope"><div class="vael-api-toc-name"><code>Scope</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></span></div><div class="vael-api-toc-desc">Structured concurrency scope tracking spawned <code>Task</code> handles and LIFO <code>defer()</code> / <code>use()</code> cleanups with fail-fast sibling cancellation an...</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Interfaces (15)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#aborteventlike"><div class="vael-api-toc-name"><code>AbortEventLike</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></span></div><div class="vael-api-toc-desc">Event object delivered to <code>&quot;abort&quot;</code> listeners.</div></a>
<a class="vael-api-toc-item" href="#abortsignallike"><div class="vael-api-toc-name"><code>AbortSignalLike</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></span></div><div class="vael-api-toc-desc">Minimal abort-signal contract interoperable with <code>CancellationSignal</code> and standard abort controllers.</div></a>
<a class="vael-api-toc-item" href="#disposablelike"><div class="vael-api-toc-name"><code>DisposableLike</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></span></div><div class="vael-api-toc-desc">Synchronous resource contract compatible with <code>using</code> and <code>Scope.use()</code>, independent of global <code>Disposable</code> lib settings.</div></a>
<a class="vael-api-toc-item" href="#asyncdisposablelike"><div class="vael-api-toc-name"><code>AsyncDisposableLike</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></span></div><div class="vael-api-toc-desc">Asynchronous resource contract compatible with <code>await using</code> and <code>Scope.use()</code>, independent of global <code>AsyncDisposable</code> lib settings.</div></a>
<a class="vael-api-toc-item" href="#cancellationsourceoptions"><div class="vael-api-toc-name"><code>CancellationSourceOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></span></div><div class="vael-api-toc-desc">Options accepted by <code>new CancellationSource(options)</code>.</div></a>
<a class="vael-api-toc-item" href="#permit"><div class="vael-api-toc-name"><code>Permit</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></span></div><div class="vael-api-toc-desc">Disposable permit handle returned by <code>Semaphore.acquire</code> / <code>tryAcquire</code> and <code>Mutex.acquire</code> / <code>tryAcquire</code>.</div></a>
<a class="vael-api-toc-item" href="#waitoptions"><div class="vael-api-toc-name"><code>WaitOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></span></div><div class="vael-api-toc-desc">Options accepted by <code>Mutex.acquire</code>, <code>Mutex.withLock</code>, <code>Latch.wait</code>, <code>Queue.push</code>, <code>Queue.take</code>, and <code>sleep</code>.</div></a>
<a class="vael-api-toc-item" href="#semaphoreoptions"><div class="vael-api-toc-name"><code>SemaphoreOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></span></div><div class="vael-api-toc-desc">Options accepted by <code>new Semaphore(...)</code>.</div></a>
<a class="vael-api-toc-item" href="#latchoptions"><div class="vael-api-toc-name"><code>LatchOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></span></div><div class="vael-api-toc-desc">Options accepted by <code>new Latch(...)</code>.</div></a>
<a class="vael-api-toc-item" href="#semaphoreacquireoptions"><div class="vael-api-toc-name"><code>SemaphoreAcquireOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></span></div><div class="vael-api-toc-desc">Options accepted by <code>Semaphore.acquire</code> and <code>Semaphore.withPermit</code>.</div></a>
<a class="vael-api-toc-item" href="#queueoptions"><div class="vael-api-toc-name"><code>QueueOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></span></div><div class="vael-api-toc-desc">Options accepted by <code>new Queue(options)</code>.</div></a>
<a class="vael-api-toc-item" href="#task"><div class="vael-api-toc-name"><code>Task</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></span></div><div class="vael-api-toc-desc">Anti-Thenable task handle returned by <code>Scope.spawn()</code>.</div></a>
<a class="vael-api-toc-item" href="#scopeoptions"><div class="vael-api-toc-name"><code>ScopeOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></span></div><div class="vael-api-toc-desc">Options accepted by <code>new Scope(options)</code> and <code>scoped(fn, options)</code>.</div></a>
<a class="vael-api-toc-item" href="#concurrencyoptions"><div class="vael-api-toc-name"><code>ConcurrencyOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></span></div><div class="vael-api-toc-desc">Options accepted by bounded parallel combinators (<code>all</code>, <code>map</code>, <code>allSettled</code>).</div></a>
<a class="vael-api-toc-item" href="#timeoutoptions"><div class="vael-api-toc-name"><code>TimeoutOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></span></div><div class="vael-api-toc-desc">Options accepted by <code>timeout(taskOrPromise, ms, options)</code>.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Type Aliases (5)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#concurrencyerrorcode"><div class="vael-api-toc-name"><code>ConcurrencyErrorCode</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></span></div><div class="vael-api-toc-desc">Machine-readable error codes raised on <code>ConcurrencyError.code</code>.</div></a>
<a class="vael-api-toc-item" href="#queueoverflow"><div class="vael-api-toc-name"><code>QueueOverflow</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></span></div><div class="vael-api-toc-desc">Overflow policy when pushing to a full <code>Queue</code>.</div></a>
<a class="vael-api-toc-item" href="#queuetakeresult"><div class="vael-api-toc-name"><code>QueueTakeResult</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></span></div><div class="vael-api-toc-desc">Non-blocking result returned by <code>Queue.tryTake()</code>.</div></a>
<a class="vael-api-toc-item" href="#taskstatus"><div class="vael-api-toc-name"><code>TaskStatus</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></span></div><div class="vael-api-toc-desc">Lifecycle state of a task spawned inside a <code>Scope</code>.</div></a>
<a class="vael-api-toc-item" href="#taskfn"><div class="vael-api-toc-name"><code>TaskFn</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></span></div><div class="vael-api-toc-desc">Cancellable task function accepted by <code>all</code>, <code>allSettled</code>, <code>race</code>, <code>raceOk</code>, and <code>timeout</code>.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Constants (1)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#hastimers"><div class="vael-api-toc-name"><code>hasTimers</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></span></div><div class="vael-api-toc-desc">Whether host timer hooks (<code>createTimer</code> / <code>cancelTimer</code>) are available in the current runtime for <code>sleep()</code>, <code>timeout()</code>, and...</div></a>
</div></div>
</div>

## Functions

### linkSignals

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> linkSignals(signals: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Iteration_protocols" target="_blank" rel="noopener">Iterable</a>&lt;<a class="vael-type-link" href="#abortsignallike">AbortSignalLike</a>&gt;): <a class="vael-type-link" href="#cancellationsource">CancellationSource</a>;</code></pre>

Create a composite `CancellationSource` that cancels on the first aborted
input signal and unlinks all parent listeners when cancelled or disposed.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>signals</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Iteration_protocols" target="_blank" rel="noopener">Iterable</a>&lt;<a class="vael-type-link" href="#abortsignallike">AbortSignalLike</a>&gt;</code></td><td>Iterable of parent <code>AbortSignalLike</code> instances.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#cancellationsource">CancellationSource</a></code> — Linked <code>CancellationSource</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>signals</code> is not iterable or contains an invalid signal.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { CancellationSource, linkSignals } from "vael:concurrency";

const s1 = new CancellationSource();
const s2 = new CancellationSource();
using linked = linkSignals([s1.signal, s2.signal]);
s1.cancel("first");
console.log(linked.signal.aborted); // true
```

### scoped

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> scoped&lt;T&gt;(
  fn: (scope: <a class="vael-type-link" href="#scope">Scope</a>) =&gt; <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">PromiseLike</a>&lt;T&gt; | T,
  options?: <a class="vael-type-link" href="#scopeoptions">ScopeOptions</a>,
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;T&gt;;</code></pre>

Create a `Scope`, run `fn(scope)`, cancel siblings if `fn` throws, and
deterministically await `scope.close()` in `finally` without masking the
primary body error.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>fn</code></td><td><code class="vael-type-inline">(scope: <a class="vael-type-link" href="#scope">Scope</a>) =&gt; <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">PromiseLike</a>&lt;T&gt; | T</code></td><td>Async or sync scope body receiving <code>scope</code>.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#scopeoptions">ScopeOptions</a></code></td><td>Optional <code>{ signal, concurrency }</code>.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;T&gt;</code> — Promise resolving to <code>Awaited&lt;T&gt;</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>fn</code> is not a function.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { scoped } from "vael:concurrency";

const sum = await scoped(async (scope) => {
  const a = scope.spawn(async () => 10);
  const b = scope.spawn(async () => 32);
  return (await a.join()) + (await b.join());
});
console.log(sum); // 42
```

### all

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> all&lt;<span class="vael-tok-kw">const</span> T <span class="vael-tok-kw">extends</span> <span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#taskfn">TaskFn</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;[]&gt;(
  tasks: T,
  options?: <a class="vael-type-link" href="#concurrencyoptions">ConcurrencyOptions</a>,
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;{ -<span class="vael-tok-kw">readonly</span> [K in <span class="vael-tok-kw">keyof</span> T]: Awaited&lt;ReturnType&lt;T[K]&gt;&gt; }&gt;;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> all&lt;T&gt;(
  tasks: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Iteration_protocols" target="_blank" rel="noopener">Iterable</a>&lt;<a class="vael-type-link" href="#taskfn">TaskFn</a>&lt;T&gt;&gt;,
  options?: <a class="vael-type-link" href="#concurrencyoptions">ConcurrencyOptions</a>,
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;T[]&gt;;</code></pre>

Run a tuple of task functions in parallel with optional `concurrency` cap
and fail-fast sibling cancellation, preserving tuple output types.

Run an iterable of task functions in parallel with optional `concurrency`
cap and fail-fast sibling cancellation, returning results in input order.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>tasks</code></td><td><code class="vael-type-inline">T | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Iteration_protocols" target="_blank" rel="noopener">Iterable</a>&lt;<a class="vael-type-link" href="#taskfn">TaskFn</a>&lt;T&gt;&gt;</code></td><td>Tuple of task functions receiving a <code>CancellationSignal</code>.<br><br>Iterable of task functions receiving a <code>CancellationSignal</code>.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#concurrencyoptions">ConcurrencyOptions</a></code></td><td>Optional <code>{ concurrency, signal }</code>.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><ul class="vael-api-throws"><li><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;{ -<span class="vael-tok-kw">readonly</span> [K in <span class="vael-tok-kw">keyof</span> T]: Awaited&lt;ReturnType&lt;T[K]&gt;&gt; }&gt;</code> — Promise resolving to the mapped tuple of values.</li><li><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;T[]&gt;</code> — Promise resolving to an array of task results in input order.</li></ul></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>ConcurrencyError</code> — (<code>VAEL_CONCURRENCY_INVALID_ARGUMENT</code>) when <code>tasks</code> or <code>concurrency</code> is invalid.</li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { all } from "vael:concurrency";

const [num, str] = await all([
  async () => 1,
  async () => "two",
]);
console.log(num, str); // 1 "two"
```

```ts
import { all } from "vael:concurrency";

const items = [10, 20, 30];
const doubled = await all(
  items.map((n) => async () => n * 2),
  { concurrency: 2 },
);
console.log(doubled); // [20, 40, 60]
```

### map

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> map&lt;T, U&gt;(
  items: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Iteration_protocols" target="_blank" rel="noopener">Iterable</a>&lt;T&gt;,
  fn: (item: T, index: <span class="vael-tok-kw">number</span>, signal: <a class="vael-type-link" href="#cancellationsignal">CancellationSignal</a>) =&gt; <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">PromiseLike</a>&lt;U&gt; | U,
  options?: <a class="vael-type-link" href="#concurrencyoptions">ConcurrencyOptions</a>,
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;U[]&gt;;</code></pre>

Map `items` through `fn(item, index, signal)` with bounded concurrency
(default `16`) and fail-fast sibling cancellation, preserving input order.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>items</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Iteration_protocols" target="_blank" rel="noopener">Iterable</a>&lt;T&gt;</code></td><td>Iterable of input items.</td></tr><tr><td><code>fn</code></td><td><code class="vael-type-inline">(item: T, index: <span class="vael-tok-kw">number</span>, signal: <a class="vael-type-link" href="#cancellationsignal">CancellationSignal</a>) =&gt; <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">PromiseLike</a>&lt;U&gt; | U</code></td><td>Async or sync mapper receiving <code>(item, index, signal)</code>.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#concurrencyoptions">ConcurrencyOptions</a></code></td><td>Optional <code>{ concurrency, signal }</code>.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;U[]&gt;</code> — Promise resolving to an array of mapped outputs in input order.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>ConcurrencyError</code> — (<code>VAEL_CONCURRENCY_INVALID_ARGUMENT</code>) when <code>items</code> or <code>concurrency</code> is invalid.</li><li><code>TypeError</code> — when <code>fn</code> is not a function.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { map } from "vael:concurrency";

const squares = await map([1, 2, 3], async (n) => n * n, { concurrency: 2 });
console.log(squares); // [1, 4, 9]
```

### allSettled

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> allSettled&lt;<span class="vael-tok-kw">const</span> T <span class="vael-tok-kw">extends</span> <span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#taskfn">TaskFn</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;[]&gt;(
  tasks: T,
  options?: <a class="vael-type-link" href="#concurrencyoptions">ConcurrencyOptions</a>,
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;{
  -<span class="vael-tok-kw">readonly</span> [K in <span class="vael-tok-kw">keyof</span> T]: import(<span class="vael-tok-str">&quot;vael:results&quot;</span>).Result&lt;Awaited&lt;ReturnType&lt;T[K]&gt;&gt;, <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a>&gt;;
}&gt;;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> allSettled&lt;T&gt;(
  tasks: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Iteration_protocols" target="_blank" rel="noopener">Iterable</a>&lt;<a class="vael-type-link" href="#taskfn">TaskFn</a>&lt;T&gt;&gt;,
  options?: <a class="vael-type-link" href="#concurrencyoptions">ConcurrencyOptions</a>,
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;import(<span class="vael-tok-str">&quot;vael:results&quot;</span>).Result&lt;T, <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a>&gt;[]&gt;;</code></pre>

Run a tuple of task functions with optional `concurrency` cap without
short-circuiting on failures, returning `Result` values in input order.

Run an iterable of task functions with optional `concurrency` cap without
short-circuiting on failures, returning `Result<T, Error>[]`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>tasks</code></td><td><code class="vael-type-inline">T | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Iteration_protocols" target="_blank" rel="noopener">Iterable</a>&lt;<a class="vael-type-link" href="#taskfn">TaskFn</a>&lt;T&gt;&gt;</code></td><td>Tuple of task functions receiving a <code>CancellationSignal</code>.<br><br>Iterable of task functions receiving a <code>CancellationSignal</code>.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#concurrencyoptions">ConcurrencyOptions</a></code></td><td>Optional <code>{ concurrency, signal }</code>.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><ul class="vael-api-throws"><li><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;{
    -<span class="vael-tok-kw">readonly</span> [K in <span class="vael-tok-kw">keyof</span> T]: import(<span class="vael-tok-str">&quot;vael:results&quot;</span>).Result&lt;Awaited&lt;ReturnType&lt;T[K]&gt;&gt;, <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a>&gt;;
  }&gt;</code> — Promise resolving to a tuple of <code>Result&lt;Awaited&lt;ReturnType&lt;T[K]&gt;&gt;, Error&gt;</code>.</li><li><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;import(<span class="vael-tok-str">&quot;vael:results&quot;</span>).Result&lt;T, <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a>&gt;[]&gt;</code> — Promise resolving to an array of <code>Result&lt;T, Error&gt;</code> in input order.</li></ul></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — if <code>vael:results</code> is unavailable on the host.</li><li><code>ConcurrencyError</code> — (<code>VAEL_CONCURRENCY_INVALID_ARGUMENT</code>) when <code>tasks</code> or <code>concurrency</code> is invalid.</li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { allSettled } from "vael:concurrency";

const settled = await allSettled([
  async () => 42,
  async () => {
    throw new Error("boom");
  },
]);
console.log(settled[0].valueOr(0), settled[1].failed); // 42 true
```

```ts
import { allSettled } from "vael:concurrency";

const tasks = [1, 2].map((n) => async () => n * 10);
const outcomes = await allSettled(tasks, { concurrency: 1 });
console.log(outcomes.map((r) => r.valueOr(0))); // [10, 20]
```

### race

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> race&lt;T&gt;(
  tasks: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Iteration_protocols" target="_blank" rel="noopener">Iterable</a>&lt;<a class="vael-type-link" href="#taskfn">TaskFn</a>&lt;T&gt;&gt;,
  options?: <a class="vael-type-link" href="#concurrencyoptions">ConcurrencyOptions</a>,
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;T&gt;;</code></pre>

Race `tasks`, cancelling all remaining tasks when the first task settles
(fulfills or rejects) and awaiting in-flight settlement before returning.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>tasks</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Iteration_protocols" target="_blank" rel="noopener">Iterable</a>&lt;<a class="vael-type-link" href="#taskfn">TaskFn</a>&lt;T&gt;&gt;</code></td><td>Non-empty iterable of task functions receiving a <code>CancellationSignal</code>.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#concurrencyoptions">ConcurrencyOptions</a></code></td><td>Optional <code>{ signal }</code>.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;T&gt;</code> — Promise resolving or rejecting with the first settled task's outcome.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>ConcurrencyError</code> — (<code>VAEL_CONCURRENCY_INVALID_ARGUMENT</code>) when <code>tasks</code> is empty or invalid.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { race, sleep } from "vael:concurrency";

const winner = await race([
  async (signal) => {
    await sleep(50, { signal });
    return "slow";
  },
  async () => "fast",
]);
console.log(winner); // "fast"
```

### raceOk

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> raceOk&lt;T&gt;(
  tasks: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Iteration_protocols" target="_blank" rel="noopener">Iterable</a>&lt;<a class="vael-type-link" href="#taskfn">TaskFn</a>&lt;T&gt;&gt;,
  options?: <a class="vael-type-link" href="#concurrencyoptions">ConcurrencyOptions</a>,
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;T&gt;;</code></pre>

Race `tasks` for the first fulfillment, cancelling remaining tasks once a
winner fulfills and rejecting with `AggregateError` if every task fails.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>tasks</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Iteration_protocols" target="_blank" rel="noopener">Iterable</a>&lt;<a class="vael-type-link" href="#taskfn">TaskFn</a>&lt;T&gt;&gt;</code></td><td>Non-empty iterable of task functions receiving a <code>CancellationSignal</code>.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#concurrencyoptions">ConcurrencyOptions</a></code></td><td>Optional <code>{ signal }</code>.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;T&gt;</code> — Promise resolving to the first fulfilled task value.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>ConcurrencyError</code> — (<code>VAEL_CONCURRENCY_INVALID_ARGUMENT</code>) when <code>tasks</code> is empty or invalid.</li><li><code>AggregateError</code> — when every task rejects.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { raceOk } from "vael:concurrency";

const value = await raceOk([
  async () => {
    throw new Error("primary down");
  },
  async () => "replica",
]);
console.log(value); // "replica"
```

### sleep

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> sleep(ms: <span class="vael-tok-kw">number</span>, options?: <a class="vael-type-link" href="#waitoptions">WaitOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Asynchronously sleep for `ms` milliseconds using the host timer hook,
cancelling the timer immediately if `options.signal` aborts.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>ms</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Non-negative finite duration in milliseconds (<code>0..=2_147_483_647</code>).</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#waitoptions">WaitOptions</a></code></td><td>Optional <code>{ signal }</code>.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code> — Promise resolving after <code>ms</code> milliseconds.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>RangeError</code> — when <code>ms</code> is outside <code>0..=2_147_483_647</code> or non-finite.</li><li><code>ConcurrencyError</code> — (<code>VAEL_CONCURRENCY_NO_TIMER</code>) when host timers are unavailable.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { sleep } from "vael:concurrency";

await sleep(10);
console.log("woke up");
```

### timeout

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> timeout&lt;T&gt;(
  task: <a class="vael-type-link" href="#taskfn">TaskFn</a>&lt;T&gt;,
  ms: <span class="vael-tok-kw">number</span>,
  options?: <a class="vael-type-link" href="#timeoutoptions">TimeoutOptions</a>,
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;T&gt;;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> timeout&lt;T&gt;(
  promise: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">PromiseLike</a>&lt;T&gt;,
  ms: <span class="vael-tok-kw">number</span>,
  options?: <a class="vael-type-link" href="#timeoutoptions">TimeoutOptions</a>,
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;T&gt;;</code></pre>

Execute `task(signal)` with a `ms` deadline, cancelling `signal` and
rejecting with `TimeoutError` if the deadline expires first.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>timeout(task, ms, options?)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>task</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#taskfn">TaskFn</a>&lt;T&gt;</code></td><td>Task function receiving a child <code>CancellationSignal</code>.</td></tr><tr><td><code>ms</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Deadline in milliseconds (<code>0..=2_147_483_647</code>).</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#timeoutoptions">TimeoutOptions</a></code></td><td>Optional <code>{ signal, message }</code>.</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;T&gt;</code> — Promise resolving to <code>Awaited&lt;T&gt;</code> or rejecting with <code>TimeoutError</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>timeout(promise, ms, options?)</code></div><p>Race a <code>PromiseLike&lt;T&gt;</code> against a <code>ms</code> deadline, rejecting with <code>TimeoutError</code> if <code>ms</code> elapses first.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>promise</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">PromiseLike</a>&lt;T&gt;</code></td><td>Promise or thenable to race against the deadline.</td></tr><tr><td><code>ms</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Deadline in milliseconds (<code>0..=2_147_483_647</code>).</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#timeoutoptions">TimeoutOptions</a></code></td><td>Optional <code>{ signal, message }</code>.</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;T&gt;</code> — Promise resolving to <code>T</code> or rejecting with <code>TimeoutError</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>ConcurrencyError</code> — (<code>VAEL_CONCURRENCY_INVALID_ARGUMENT</code> or <code>VAEL_CONCURRENCY_NO_TIMER</code>).</li><li><code>TimeoutError</code> — when <code>ms</code> elapses before <code>task</code> settles.<br><br>when <code>ms</code> elapses before <code>promise</code> settles.</li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { sleep, timeout } from "vael:concurrency";

const val = await timeout(async (signal) => {
  await sleep(5, { signal });
  return "done";
}, 100);
console.log(val); // "done"
```

```ts
import { timeout } from "vael:concurrency";

const val = await timeout(Promise.resolve(123), 50, { message: "request timed out" });
console.log(val); // 123
```

## Classes

### ConcurrencyError

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> ConcurrencyError <span class="vael-tok-kw">extends</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> {
  <span class="vael-tok-kw">constructor</span>(
      code: <a class="vael-type-link" href="#concurrencyerrorcode">ConcurrencyErrorCode</a>,
      message?: <span class="vael-tok-kw">string</span>,
      options?: { <span class="vael-tok-kw">readonly</span> cause?: <span class="vael-tok-kw">unknown</span> },
    );
  <span class="vael-tok-kw">override</span> <span class="vael-tok-kw">readonly</span> name: <span class="vael-tok-str">&quot;ConcurrencyError&quot;</span>;
  <span class="vael-tok-kw">readonly</span> code: <a class="vael-type-link" href="#concurrencyerrorcode">ConcurrencyErrorCode</a>;
  <span class="vael-tok-kw">readonly</span> _tag: <span class="vael-tok-str">&quot;ConcurrencyError&quot;</span>;
}</code></pre>

Error raised by `vael:concurrency` primitives for invalid arguments,
closed queues/scopes, or unavailable host timers.

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code><span class="vael-tok-kw">constructor</span>(
  code: <a class="vael-type-link" href="#concurrencyerrorcode">ConcurrencyErrorCode</a>,
  message?: <span class="vael-tok-kw">string</span>,
  options?: { <span class="vael-tok-kw">readonly</span> cause?: <span class="vael-tok-kw">unknown</span> },
);</code></pre>

Construct a `ConcurrencyError` with `code`, optional `message`, and
optional `ErrorOptions`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>code</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#concurrencyerrorcode">ConcurrencyErrorCode</a></code></td><td>Non-empty machine-readable error code.</td></tr><tr><td><code>message</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Human-readable description (defaults to <code>code</code>).</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">{ <span class="vael-tok-kw">readonly</span> cause?: <span class="vael-tok-kw">unknown</span> }</code></td><td>Optional <code>ErrorOptions</code> (for example <code>{ cause }</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>code</code> is not a non-empty string or <code>options</code> is invalid.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { ConcurrencyError } from "vael:concurrency";

const err = new ConcurrencyError("VAEL_CONCURRENCY_CLOSED", "queue closed");
console.log(err.code, err.name); // "VAEL_CONCURRENCY_CLOSED" "ConcurrencyError"
```

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>name</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;ConcurrencyError&quot;</span></code></td><td>Error class name (<code>&quot;ConcurrencyError&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr><tr><td><code>code</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#concurrencyerrorcode">ConcurrencyErrorCode</a></code></td><td>Machine-readable error code.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr><tr><td><code>_tag</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;ConcurrencyError&quot;</span></code></td><td>Discriminant tag (<code>&quot;ConcurrencyError&quot;</code>), branded as a <code>TaggedError</code> so <code>isTaggedError</code>, <code>matchError</code>, <code>findCause</code>, and <code>formatError</code> accept it.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr></tbody></table></div>

### CancellationSignal

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> CancellationSignal <span class="vael-tok-kw">implements</span> <a class="vael-type-link" href="#abortsignallike">AbortSignalLike</a> {
  private <span class="vael-tok-kw">constructor</span>();
  <span class="vael-tok-kw">readonly</span> aborted: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">readonly</span> reason: <span class="vael-tok-kw">unknown</span>;
  addEventListener(
      <span class="vael-tok-kw">type</span>: <span class="vael-tok-str">&quot;abort&quot;</span>,
      listener: ((event: <a class="vael-type-link" href="#aborteventlike">AbortEventLike</a>) =&gt; <span class="vael-tok-kw">void</span>) | { handleEvent(event: <a class="vael-type-link" href="#aborteventlike">AbortEventLike</a>): <span class="vael-tok-kw">void</span> },
      options?: { <span class="vael-tok-kw">readonly</span> once?: <span class="vael-tok-kw">boolean</span> },
    ): <span class="vael-tok-kw">void</span>;
  removeEventListener(
      <span class="vael-tok-kw">type</span>: <span class="vael-tok-str">&quot;abort&quot;</span>,
      listener: ((event: <a class="vael-type-link" href="#aborteventlike">AbortEventLike</a>) =&gt; <span class="vael-tok-kw">void</span>) | { handleEvent(event: <a class="vael-type-link" href="#aborteventlike">AbortEventLike</a>): <span class="vael-tok-kw">void</span> },
    ): <span class="vael-tok-kw">void</span>;
  dispose?(): <span class="vael-tok-kw">void</span>;
  onCancel(listener: (reason: <span class="vael-tok-kw">unknown</span>) =&gt; <span class="vael-tok-kw">void</span>): () =&gt; <span class="vael-tok-kw">void</span>;
  throwIfAborted(): <span class="vael-tok-kw">void</span>;
  <span class="vael-tok-kw">static</span> aborted(reason?: <span class="vael-tok-kw">unknown</span>): <a class="vael-type-link" href="#cancellationsignal">CancellationSignal</a>;
  <span class="vael-tok-kw">static</span> <span class="vael-tok-kw">any</span>(signals: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Iteration_protocols" target="_blank" rel="noopener">Iterable</a>&lt;<a class="vael-type-link" href="#abortsignallike">AbortSignalLike</a>&gt;): <a class="vael-type-link" href="#cancellationsignal">CancellationSignal</a>;
  <span class="vael-tok-kw">static</span> timeout(ms: <span class="vael-tok-kw">number</span>): <a class="vael-type-link" href="#cancellationsignal">CancellationSignal</a>;
}</code></pre>

Read-only cancellation token implementing `AbortSignalLike` with
`onCancel` subscriptions and `throwIfAborted()`.

Cannot be instantiated directly; create via `new CancellationSource()` or
static factories `aborted()`, `any()`, and `timeout()`.

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code>private <span class="vael-tok-kw">constructor</span>();</code></pre>

Private constructor; create instances via `new CancellationSource()`,
`CancellationSignal.aborted()`, `CancellationSignal.any()`, or
`CancellationSignal.timeout()`.

<div class="vael-api-sublabel">Example</div>

```ts
import { CancellationSource } from "vael:concurrency";

const source = new CancellationSource();
console.log(source.signal.aborted); // false
```

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>aborted</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether cancellation has been triggered.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr><tr><td><code>reason</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td>Cancellation reason (<code>undefined</code> until cancelled).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### CancellationSignal.addEventListener

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span></div>
<pre class="vael-sig"><code>addEventListener(
  <span class="vael-tok-kw">type</span>: <span class="vael-tok-str">&quot;abort&quot;</span>,
  listener: ((event: <a class="vael-type-link" href="#aborteventlike">AbortEventLike</a>) =&gt; <span class="vael-tok-kw">void</span>) | { handleEvent(event: <a class="vael-type-link" href="#aborteventlike">AbortEventLike</a>): <span class="vael-tok-kw">void</span> },
  options?: { <span class="vael-tok-kw">readonly</span> once?: <span class="vael-tok-kw">boolean</span> },
): <span class="vael-tok-kw">void</span>;</code></pre>

Register an `"abort"` listener (ignored if already aborted or `type !== "abort"`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>type</code></td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;abort&quot;</span></code></td><td>Event type (<code>&quot;abort&quot;</code>).</td></tr><tr><td><code>listener</code></td><td><code class="vael-type-inline">((event: <a class="vael-type-link" href="#aborteventlike">AbortEventLike</a>) =&gt; <span class="vael-tok-kw">void</span>) | { handleEvent(event: <a class="vael-type-link" href="#aborteventlike">AbortEventLike</a>): <span class="vael-tok-kw">void</span> }</code></td><td>Callback invoked on cancellation.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">{ <span class="vael-tok-kw">readonly</span> once?: <span class="vael-tok-kw">boolean</span> }</code></td><td>Optional listener flags (<code>{ once }</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { CancellationSource } from "vael:concurrency";

const source = new CancellationSource();
source.signal.addEventListener("abort", () => console.log("cancelled"), { once: true });
source.cancel("done");
```

#### CancellationSignal.removeEventListener

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span></div>
<pre class="vael-sig"><code>removeEventListener(
  <span class="vael-tok-kw">type</span>: <span class="vael-tok-str">&quot;abort&quot;</span>,
  listener: ((event: <a class="vael-type-link" href="#aborteventlike">AbortEventLike</a>) =&gt; <span class="vael-tok-kw">void</span>) | { handleEvent(event: <a class="vael-type-link" href="#aborteventlike">AbortEventLike</a>): <span class="vael-tok-kw">void</span> },
): <span class="vael-tok-kw">void</span>;</code></pre>

Unregister a previously registered `"abort"` listener.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>type</code></td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;abort&quot;</span></code></td><td>Event type (<code>&quot;abort&quot;</code>).</td></tr><tr><td><code>listener</code></td><td><code class="vael-type-inline">((event: <a class="vael-type-link" href="#aborteventlike">AbortEventLike</a>) =&gt; <span class="vael-tok-kw">void</span>) | { handleEvent(event: <a class="vael-type-link" href="#aborteventlike">AbortEventLike</a>): <span class="vael-tok-kw">void</span> }</code></td><td>Listener callback to remove.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { CancellationSource } from "vael:concurrency";

const source = new CancellationSource();
const onAbort = () => console.log("cancelled");
source.signal.addEventListener("abort", onAbort);
source.signal.removeEventListener("abort", onAbort);
```

#### CancellationSignal.dispose

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span></div>
<pre class="vael-sig"><code>dispose?(): <span class="vael-tok-kw">void</span>;</code></pre>

Dispose helper attached to `CancellationSignal.any()` and
`CancellationSignal.timeout()` signals; cancels the source and cleans up
parent listeners / timers.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { CancellationSignal } from "vael:concurrency";

const signal = CancellationSignal.timeout(60_000);
signal.dispose?.();
console.log(signal.aborted); // true
```

#### CancellationSignal.onCancel

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span></div>
<pre class="vael-sig"><code>onCancel(listener: (reason: <span class="vael-tok-kw">unknown</span>) =&gt; <span class="vael-tok-kw">void</span>): () =&gt; <span class="vael-tok-kw">void</span>;</code></pre>

Subscribe to cancellation and receive the cancellation `reason`,
returning an idempotent unsubscribe callback.

If the signal is already aborted, `listener(reason)` is invoked
synchronously before returning a no-op unsubscriber.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>listener</code></td><td><code class="vael-type-inline">(reason: <span class="vael-tok-kw">unknown</span>) =&gt; <span class="vael-tok-kw">void</span></code></td><td>Callback invoked with the cancellation reason.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">() =&gt; <span class="vael-tok-kw">void</span></code> — Unsubscribe function.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>listener</code> is not a function.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { CancellationSource } from "vael:concurrency";

const source = new CancellationSource();
const unsub = source.signal.onCancel((reason) => console.log("stopped:", reason));
source.cancel("timeout");
unsub();
```

#### CancellationSignal.throwIfAborted

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span></div>
<pre class="vael-sig"><code>throwIfAborted(): <span class="vael-tok-kw">void</span>;</code></pre>

Throw the cancellation `Error` reason (or `CancelledError` wrapping
non-`Error` reasons) if this signal is aborted.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>Error</code> — when <code>aborted</code> is <code>true</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { CancellationSignal } from "vael:concurrency";

const signal = CancellationSignal.aborted("stop");
// Throws CancelledError with reason "stop"
signal.throwIfAborted();
```

#### CancellationSignal.aborted

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-kind">static</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">static</span> aborted(reason?: <span class="vael-tok-kw">unknown</span>): <a class="vael-type-link" href="#cancellationsignal">CancellationSignal</a>;</code></pre>

Create an already-aborted `CancellationSignal`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>reason</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td>Optional abort reason (defaults to <code>new CancelledError()</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#cancellationsignal">CancellationSignal</a></code> — Aborted <code>CancellationSignal</code>.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { CancellationSignal } from "vael:concurrency";

const sig = CancellationSignal.aborted("shutdown");
console.log(sig.aborted, sig.reason); // true "shutdown"
```

#### CancellationSignal.any

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-kind">static</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">static</span> <span class="vael-tok-kw">any</span>(signals: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Iteration_protocols" target="_blank" rel="noopener">Iterable</a>&lt;<a class="vael-type-link" href="#abortsignallike">AbortSignalLike</a>&gt;): <a class="vael-type-link" href="#cancellationsignal">CancellationSignal</a>;</code></pre>

Create a `CancellationSignal` that aborts when any signal in `signals`
aborts. The returned signal exposes `dispose()` (and `[Symbol.dispose]`)
to unlink all parent listeners when no longer needed.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>signals</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Iteration_protocols" target="_blank" rel="noopener">Iterable</a>&lt;<a class="vael-type-link" href="#abortsignallike">AbortSignalLike</a>&gt;</code></td><td>Iterable of parent <code>AbortSignalLike</code> instances.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#cancellationsignal">CancellationSignal</a></code> — Composite <code>CancellationSignal</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>signals</code> is not iterable or contains an invalid signal.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { CancellationSignal, CancellationSource } from "vael:concurrency";

const a = new CancellationSource();
const b = new CancellationSource();
const merged = CancellationSignal.any([a.signal, b.signal]);
b.cancel("b_stopped");
console.log(merged.aborted); // true
```

#### CancellationSignal.timeout

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-kind">static</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">static</span> timeout(ms: <span class="vael-tok-kw">number</span>): <a class="vael-type-link" href="#cancellationsignal">CancellationSignal</a>;</code></pre>

Create a `CancellationSignal` that aborts with `TimeoutError` after
`ms` milliseconds.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>ms</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Delay in milliseconds (<code>0..=2_147_483_647</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#cancellationsignal">CancellationSignal</a></code> — Timer-backed <code>CancellationSignal</code> with <code>dispose()</code>/<code>[Symbol.dispose]</code> to cancel the pending host timer early.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>ConcurrencyError</code> — (<code>VAEL_CONCURRENCY_INVALID_ARGUMENT</code> or <code>VAEL_CONCURRENCY_NO_TIMER</code>).</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { CancellationSignal, sleep } from "vael:concurrency";

const signal = CancellationSignal.timeout(50);
await sleep(100, { signal }).catch((err) => console.log(err.name)); // "TimeoutError"
```

### CancellationSource

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> CancellationSource <span class="vael-tok-kw">implements</span> <a class="vael-type-link" href="#disposablelike">DisposableLike</a> {
  <span class="vael-tok-kw">constructor</span>(options?: <a class="vael-type-link" href="#cancellationsourceoptions">CancellationSourceOptions</a>);
  <span class="vael-tok-kw">readonly</span> signal: <a class="vael-type-link" href="#cancellationsignal">CancellationSignal</a>;
  cancel(reason?: <span class="vael-tok-kw">unknown</span>): <span class="vael-tok-kw">void</span>;
  [Symbol.dispose](): <span class="vael-tok-kw">void</span>;
}</code></pre>

Disposable controller for a `CancellationSignal`, optionally linked to a
parent `AbortSignalLike` whose listener is automatically unlinked on
cancellation or `[Symbol.dispose]()`.

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code><span class="vael-tok-kw">constructor</span>(options?: <a class="vael-type-link" href="#cancellationsourceoptions">CancellationSourceOptions</a>);</code></pre>

Construct a `CancellationSource`, optionally linked to `options.signal`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#cancellationsourceoptions">CancellationSourceOptions</a></code></td><td>Optional parent <code>signal</code>.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>options</code> or <code>options.signal</code> is invalid.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { CancellationSource } from "vael:concurrency";

const parent = new CancellationSource();
using child = new CancellationSource({ signal: parent.signal });
parent.cancel("parent_done");
console.log(child.signal.aborted); // true
```

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>signal</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#cancellationsignal">CancellationSignal</a></code></td><td>Read-only <code>CancellationSignal</code> controlled by this source.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### CancellationSource.cancel

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span></div>
<pre class="vael-sig"><code>cancel(reason?: <span class="vael-tok-kw">unknown</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Cancel the associated `signal` idempotently, unlinking any parent
signal listeners and invoking subscribers.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>reason</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td>Optional cancellation reason (defaults to <code>new CancelledError()</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>AggregateError</code> — when multiple cancellation listeners throw.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { CancellationSource } from "vael:concurrency";

const source = new CancellationSource();
source.cancel(new Error("user cancelled"));
console.log(source.signal.aborted); // true
```

#### CancellationSource.[Symbol.dispose]

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span></div>
<pre class="vael-sig"><code>[Symbol.dispose](): <span class="vael-tok-kw">void</span>;</code></pre>

Dispose this source by cancelling with `CancelledError("CancellationSource disposed")`
and detaching parent signal listeners.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { CancellationSource } from "vael:concurrency";

{
  using source = new CancellationSource();
  console.log(source.signal.aborted); // false
}
```

### Deferred

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> Deferred&lt;T = <span class="vael-tok-kw">void</span>&gt; {
  <span class="vael-tok-kw">constructor</span>();
  <span class="vael-tok-kw">readonly</span> promise: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;T&gt;;
  <span class="vael-tok-kw">readonly</span> settled: <span class="vael-tok-kw">boolean</span>;
  resolve(value?: T | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">PromiseLike</a>&lt;T&gt;): <span class="vael-tok-kw">boolean</span>;
  reject(reason?: <span class="vael-tok-kw">unknown</span>): <span class="vael-tok-kw">boolean</span>;
}</code></pre>

Externally resolvable/rejectable `Promise` wrapper with idempotent
`resolve()` and `reject()` methods returning whether this call settled
the deferred.

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code><span class="vael-tok-kw">constructor</span>();</code></pre>

Construct an unsettled `Deferred`.

<div class="vael-api-sublabel">Example</div>

```ts
import { Deferred } from "vael:concurrency";

const d = new Deferred<string>();
d.resolve("ready");
console.log(await d.promise); // "ready"
```

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>promise</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;T&gt;</code></td><td>Underlying <code>Promise&lt;T&gt;</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr><tr><td><code>settled</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether <code>resolve</code> or <code>reject</code> has already been called.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### Deferred.resolve

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span></div>
<pre class="vael-sig"><code>resolve(value?: T | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">PromiseLike</a>&lt;T&gt;): <span class="vael-tok-kw">boolean</span>;</code></pre>

Resolve `promise` if not already settled.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">T | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">PromiseLike</a>&lt;T&gt;</code></td><td>Fulfillment value or <code>PromiseLike&lt;T&gt;</code>.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code> — <code>true</code> if this call settled the deferred, <code>false</code> if already settled.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Deferred } from "vael:concurrency";

const d = new Deferred<number>();
console.log(d.resolve(1), d.resolve(2)); // true false
```

#### Deferred.reject

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span></div>
<pre class="vael-sig"><code>reject(reason?: <span class="vael-tok-kw">unknown</span>): <span class="vael-tok-kw">boolean</span>;</code></pre>

Reject `promise` if not already settled.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>reason</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td>Rejection reason.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code> — <code>true</code> if this call settled the deferred, <code>false</code> if already settled.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Deferred } from "vael:concurrency";

const d = new Deferred<number>();
d.reject(new Error("aborted"));
await d.promise.catch((err) => console.log(err.message));
```

### Semaphore

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> Semaphore {
  <span class="vael-tok-kw">constructor</span>(maxPermits: <span class="vael-tok-kw">number</span>, options?: { <span class="vael-tok-kw">readonly</span> maxWaiters?: <span class="vael-tok-kw">number</span> });
  <span class="vael-tok-kw">constructor</span>(options: <a class="vael-type-link" href="#semaphoreoptions">SemaphoreOptions</a>);
  <span class="vael-tok-kw">readonly</span> maxPermits: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> maxWaiters: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> available: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> waiting: <span class="vael-tok-kw">number</span>;
  tryAcquire(permits?: <span class="vael-tok-kw">number</span>): <a class="vael-type-link" href="#permit">Permit</a> | <span class="vael-tok-kw">null</span>;
  acquire(options?: <a class="vael-type-link" href="#semaphoreacquireoptions">SemaphoreAcquireOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#permit">Permit</a>&gt;;
  withPermit&lt;T&gt;(
      fn: () =&gt; <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">PromiseLike</a>&lt;T&gt; | T,
      options?: <a class="vael-type-link" href="#semaphoreacquireoptions">SemaphoreAcquireOptions</a>,
    ): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;T&gt;;
}</code></pre>

Counting semaphore with strict head-of-line FIFO waiter scheduling and
cancellable `acquire()`.

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code><span class="vael-tok-kw">constructor</span>(maxPermits: <span class="vael-tok-kw">number</span>, options?: { <span class="vael-tok-kw">readonly</span> maxWaiters?: <span class="vael-tok-kw">number</span> });
<span class="vael-tok-kw">constructor</span>(options: <a class="vael-type-link" href="#semaphoreoptions">SemaphoreOptions</a>);</code></pre>

Construct a `Semaphore` with `maxPermits` capacity.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>new Semaphore(maxPermits, options?)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>maxPermits</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Positive integer capacity (<code>&gt;= 1</code>).</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">{ <span class="vael-tok-kw">readonly</span> maxWaiters?: <span class="vael-tok-kw">number</span> }</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>new Semaphore(options)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#semaphoreoptions">SemaphoreOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>ConcurrencyError</code> — (<code>VAEL_CONCURRENCY_INVALID_ARGUMENT</code>) when <code>maxPermits</code> is not a positive integer.</li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { Semaphore } from "vael:concurrency";

const sem = new Semaphore(4);
const res = await sem.withPermit(async () => "work");
console.log(res, sem.available); // "work" 4
```

```ts
import { Semaphore } from "vael:concurrency";

const sem = new Semaphore(3);
{
  using _permit = await sem.acquire({ permits: 2 });
  console.log(sem.available); // 1
}
console.log(sem.available); // 3
```

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>maxPermits</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Configured maximum permit count.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr><tr><td><code>maxWaiters</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Maximum concurrent waiters (defaults to 65536).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr><tr><td><code>available</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Number of currently available permits.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr><tr><td><code>waiting</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Number of queued waiters awaiting permits.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### Semaphore.tryAcquire

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span></div>
<pre class="vael-sig"><code>tryAcquire(permits?: <span class="vael-tok-kw">number</span>): <a class="vael-type-link" href="#permit">Permit</a> | <span class="vael-tok-kw">null</span>;</code></pre>

Attempt to acquire `permits` immediately without queueing.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>permits</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Number of permits to acquire (defaults to <code>1</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#permit">Permit</a> | <span class="vael-tok-kw">null</span></code> — Disposable <code>Permit</code> on success, or <code>null</code> if insufficient permits or waiters are queued.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>ConcurrencyError</code> — (<code>VAEL_CONCURRENCY_INVALID_ARGUMENT</code>) when <code>permits</code> is invalid.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Semaphore } from "vael:concurrency";

const sem = new Semaphore(1);
using permit = sem.tryAcquire();
console.log(permit !== null, sem.tryAcquire()); // true null
```

#### Semaphore.acquire

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span></div>
<pre class="vael-sig"><code>acquire(options?: <a class="vael-type-link" href="#semaphoreacquireoptions">SemaphoreAcquireOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#permit">Permit</a>&gt;;</code></pre>

Asynchronously acquire `options.permits` (default `1`) in strict FIFO order.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#semaphoreacquireoptions">SemaphoreAcquireOptions</a></code></td><td>Optional <code>{ permits, signal }</code>.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#permit">Permit</a>&gt;</code> — Promise resolving to a disposable <code>Permit</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>ConcurrencyError</code> — (<code>VAEL_CONCURRENCY_INVALID_ARGUMENT</code>) when <code>permits</code> is invalid.</li><li><code>Error</code> — when <code>options.signal</code> aborts while waiting.</li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { Semaphore } from "vael:concurrency";

const sem = new Semaphore(2);
using permit = await sem.acquire();
console.log(sem.available); // 1
```

```ts
import { CancellationSignal, Semaphore } from "vael:concurrency";

const sem = new Semaphore(2);
using batch = await sem.acquire({ permits: 2, signal: CancellationSignal.timeout(100) });
console.log(sem.available); // 0
```

#### Semaphore.withPermit

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span></div>
<pre class="vael-sig"><code>withPermit&lt;T&gt;(
  fn: () =&gt; <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">PromiseLike</a>&lt;T&gt; | T,
  options?: <a class="vael-type-link" href="#semaphoreacquireoptions">SemaphoreAcquireOptions</a>,
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;T&gt;;</code></pre>

Acquire permit(s), execute `fn()`, and guarantee `permit.release()` in
`finally`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>fn</code></td><td><code class="vael-type-inline">() =&gt; <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">PromiseLike</a>&lt;T&gt; | T</code></td><td>Async or sync callback executed while holding the permit.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#semaphoreacquireoptions">SemaphoreAcquireOptions</a></code></td><td>Optional <code>{ permits, signal }</code>.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;T&gt;</code> — Promise resolving to <code>Awaited&lt;T&gt;</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>fn</code> is not a function.</li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { Semaphore } from "vael:concurrency";

const sem = new Semaphore(2);
const out = await sem.withPermit(async () => "fetched");
console.log(out); // "fetched"
```

```ts
import { Semaphore } from "vael:concurrency";

const sem = new Semaphore(4);
const result = await sem.withPermit(async () => "heavy-job", { permits: 2 });
console.log(result);
```

### Mutex

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> Mutex {
  <span class="vael-tok-kw">constructor</span>();
  <span class="vael-tok-kw">readonly</span> locked: <span class="vael-tok-kw">boolean</span>;
  tryAcquire(): <a class="vael-type-link" href="#permit">Permit</a> | <span class="vael-tok-kw">null</span>;
  acquire(options?: <a class="vael-type-link" href="#waitoptions">WaitOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#permit">Permit</a>&gt;;
  withLock&lt;T&gt;(fn: () =&gt; <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">PromiseLike</a>&lt;T&gt; | T, options?: <a class="vael-type-link" href="#waitoptions">WaitOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;T&gt;;
}</code></pre>

Mutual-exclusion lock backed by a 1-permit FIFO `Semaphore`.

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code><span class="vael-tok-kw">constructor</span>();</code></pre>

Construct an unlocked `Mutex`.

<div class="vael-api-sublabel">Example</div>

```ts
import { Mutex } from "vael:concurrency";

const mutex = new Mutex();
console.log(mutex.locked); // false
```

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>locked</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether the mutex is currently held.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### Mutex.tryAcquire

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span></div>
<pre class="vael-sig"><code>tryAcquire(): <a class="vael-type-link" href="#permit">Permit</a> | <span class="vael-tok-kw">null</span>;</code></pre>

Attempt to acquire the lock immediately without queueing.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#permit">Permit</a> | <span class="vael-tok-kw">null</span></code> — Disposable <code>Permit</code> on success, or <code>null</code> if locked.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Mutex } from "vael:concurrency";

const mutex = new Mutex();
using lock = mutex.tryAcquire();
console.log(lock !== null, mutex.locked); // true true
```

#### Mutex.acquire

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span></div>
<pre class="vael-sig"><code>acquire(options?: <a class="vael-type-link" href="#waitoptions">WaitOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#permit">Permit</a>&gt;;</code></pre>

Asynchronously acquire the mutex lock in FIFO order.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#waitoptions">WaitOptions</a></code></td><td>Optional <code>{ signal }</code>.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#permit">Permit</a>&gt;</code> — Promise resolving to a disposable <code>Permit</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>options</code> is provided and not an object.</li><li><code>Error</code> — (<code>CancelledError</code> / <code>TimeoutError</code> / signal reason) when <code>options.signal</code> aborts while waiting.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Mutex } from "vael:concurrency";

const mutex = new Mutex();
using _guard = await mutex.acquire();
console.log(mutex.locked); // true
```

#### Mutex.withLock

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span></div>
<pre class="vael-sig"><code>withLock&lt;T&gt;(fn: () =&gt; <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">PromiseLike</a>&lt;T&gt; | T, options?: <a class="vael-type-link" href="#waitoptions">WaitOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;T&gt;;</code></pre>

Acquire the lock, execute `fn()`, and release in `finally`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>fn</code></td><td><code class="vael-type-inline">() =&gt; <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">PromiseLike</a>&lt;T&gt; | T</code></td><td>Async or sync callback executed while holding the lock.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#waitoptions">WaitOptions</a></code></td><td>Optional <code>{ signal }</code>.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;T&gt;</code> — Promise resolving to <code>Awaited&lt;T&gt;</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>fn</code> is not a function.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Mutex } from "vael:concurrency";

const mutex = new Mutex();
let count = 0;
await mutex.withLock(async () => {
  count += 1;
});
console.log(count); // 1
```

### Latch

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> Latch {
  <span class="vael-tok-kw">constructor</span>(initialOpen?: <span class="vael-tok-kw">boolean</span>, options?: { <span class="vael-tok-kw">readonly</span> maxWaiters?: <span class="vael-tok-kw">number</span> });
  <span class="vael-tok-kw">constructor</span>(options: <a class="vael-type-link" href="#latchoptions">LatchOptions</a>);
  <span class="vael-tok-kw">readonly</span> isOpen: <span class="vael-tok-kw">boolean</span>;
  open(): <span class="vael-tok-kw">void</span>;
  close(): <span class="vael-tok-kw">void</span>;
  release(): <span class="vael-tok-kw">void</span>;
  wait(options?: <a class="vael-type-link" href="#waitoptions">WaitOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
}</code></pre>

Reusable async gate supporting `open()`, `close()`, `release()`, and `wait()`.

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code><span class="vael-tok-kw">constructor</span>(initialOpen?: <span class="vael-tok-kw">boolean</span>, options?: { <span class="vael-tok-kw">readonly</span> maxWaiters?: <span class="vael-tok-kw">number</span> });
<span class="vael-tok-kw">constructor</span>(options: <a class="vael-type-link" href="#latchoptions">LatchOptions</a>);</code></pre>

Construct a `Latch` initially closed (or open if `initialOpen` is `true`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>new Latch(initialOpen?, options?)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>initialOpen</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Initial open state (defaults to <code>false</code>).</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">{ <span class="vael-tok-kw">readonly</span> maxWaiters?: <span class="vael-tok-kw">number</span> }</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>new Latch(options)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#latchoptions">LatchOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>initialOpen</code> is provided and not a boolean.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Latch } from "vael:concurrency";

const ready = new Latch();
console.log(ready.isOpen); // false
```

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>isOpen</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether the latch is currently open (subsequent <code>wait()</code> resolves immediately).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### Latch.open

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span></div>
<pre class="vael-sig"><code>open(): <span class="vael-tok-kw">void</span>;</code></pre>

Open the latch and wake all currently waiting callers.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Latch } from "vael:concurrency";

const ready = new Latch();
ready.open();
await ready.wait();
```

#### Latch.close

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span></div>
<pre class="vael-sig"><code>close(): <span class="vael-tok-kw">void</span>;</code></pre>

Close the latch so future `wait()` calls suspend until `open()` or `release()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Latch } from "vael:concurrency";

const gate = new Latch(true);
gate.close();
console.log(gate.isOpen); // false
```

#### Latch.release

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span></div>
<pre class="vael-sig"><code>release(): <span class="vael-tok-kw">void</span>;</code></pre>

Wake all currently waiting callers without changing `isOpen`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Latch } from "vael:concurrency";

const pulse = new Latch();
const waiter = pulse.wait();
pulse.release();
await waiter;
```

#### Latch.wait

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span></div>
<pre class="vael-sig"><code>wait(options?: <a class="vael-type-link" href="#waitoptions">WaitOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Wait until the latch opens or `release()` is called.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#waitoptions">WaitOptions</a></code></td><td>Optional <code>{ signal }</code> to cancel waiting.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code> — Promise resolving when released or immediately if <code>isOpen</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>options</code> is provided and not an object.</li><li><code>Error</code> — (<code>CancelledError</code> / <code>TimeoutError</code> / signal reason) when <code>options.signal</code> aborts while waiting.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Latch } from "vael:concurrency";

const ready = new Latch();
queueMicrotask(() => ready.open());
await ready.wait();
```

### Queue

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> Queue&lt;T&gt; <span class="vael-tok-kw">implements</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Iteration_protocols" target="_blank" rel="noopener">AsyncIterable</a>&lt;T&gt; {
  <span class="vael-tok-kw">constructor</span>(options?: <a class="vael-type-link" href="#queueoptions">QueueOptions</a>);
  <span class="vael-tok-kw">readonly</span> capacity: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> maxWaiters: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> size: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> closed: <span class="vael-tok-kw">boolean</span>;
  tryPush(value: T): <span class="vael-tok-kw">boolean</span>;
  push(value: T, options?: <a class="vael-type-link" href="#waitoptions">WaitOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;;
  tryTake(): <a class="vael-type-link" href="#queuetakeresult">QueueTakeResult</a>&lt;T&gt;;
  take(options?: <a class="vael-type-link" href="#waitoptions">WaitOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;T&gt;;
  takeEnvelope(options?: <a class="vael-type-link" href="#waitoptions">WaitOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;{ <span class="vael-tok-kw">readonly</span> value: T }&gt;;
  close(): <span class="vael-tok-kw">void</span>;
  fail(error: <span class="vael-tok-kw">unknown</span>): <span class="vael-tok-kw">void</span>;
  [Symbol.asyncIterator](): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/AsyncIterator" target="_blank" rel="noopener">AsyncIterableIterator</a>&lt;T&gt;;
}</code></pre>

Bounded async FIFO queue supporting backpressure, overflow strategies,
graceful `close()`, error propagation via `fail()`, and `for await ... of`.

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code><span class="vael-tok-kw">constructor</span>(options?: <a class="vael-type-link" href="#queueoptions">QueueOptions</a>);</code></pre>

Construct a `Queue` with optional `capacity` and `overflow` policy.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#queueoptions">QueueOptions</a></code></td><td>Optional queue configuration.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>ConcurrencyError</code> — (<code>VAEL_CONCURRENCY_INVALID_ARGUMENT</code>) when <code>capacity</code> or <code>overflow</code> is invalid.</li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { Queue } from "vael:concurrency";

const queue = new Queue<number>({ capacity: 8 });
await queue.push(1);
queue.close();
for await (const item of queue) {
  console.log(item);
}
```

```ts
import { Queue } from "vael:concurrency";

const ring = new Queue<string>({ capacity: 2, overflow: "drop-oldest" });
await ring.push("a");
await ring.push("b");
await ring.push("c");
console.log(await ring.take()); // "b"
```

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>capacity</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Maximum buffered item count.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr><tr><td><code>maxWaiters</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Maximum concurrent blocked waiters (defaults to 65536).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr><tr><td><code>size</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Current number of buffered items.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr><tr><td><code>closed</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether <code>close()</code> or <code>fail()</code> has been called.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### Queue.tryPush

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span></div>
<pre class="vael-sig"><code>tryPush(value: T): <span class="vael-tok-kw">boolean</span>;</code></pre>

Attempt to enqueue `value` synchronously without blocking.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline">T</code></td><td>Item to enqueue.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code> — <code>true</code> if delivered/enqueued (or evicted oldest under <code>&quot;drop-oldest&quot;</code>), <code>false</code> if full.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>ConcurrencyError</code> — (<code>VAEL_CONCURRENCY_CLOSED</code>) when the queue is closed or failed.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Queue } from "vael:concurrency";

const q = new Queue<number>({ capacity: 1 });
console.log(q.tryPush(1), q.tryPush(2)); // true false
```

#### Queue.push

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span></div>
<pre class="vael-sig"><code>push(value: T, options?: <a class="vael-type-link" href="#waitoptions">WaitOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;;</code></pre>

Enqueue `value`, applying the configured `overflow` strategy when full.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline">T</code></td><td>Item to enqueue.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#waitoptions">WaitOptions</a></code></td><td>Optional <code>{ signal }</code> to abort blocked waiting.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;</code> — Promise resolving to <code>true</code> if enqueued/delivered or <code>false</code> under <code>&quot;drop-newest&quot;</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>ConcurrencyError</code> — (<code>VAEL_CONCURRENCY_CLOSED</code> or <code>VAEL_CONCURRENCY_FULL</code> under <code>&quot;reject&quot;</code>).</li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { Queue } from "vael:concurrency";

const q = new Queue<string>({ capacity: 4 });
await q.push("job-1");
console.log(await q.take()); // "job-1"
```

```ts
import { Queue } from "vael:concurrency";

const q = new Queue<string>({ capacity: 1, overflow: "drop-newest" });
console.log(await q.push("a"), await q.push("b")); // true false
```

#### Queue.tryTake

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span></div>
<pre class="vael-sig"><code>tryTake(): <a class="vael-type-link" href="#queuetakeresult">QueueTakeResult</a>&lt;T&gt;;</code></pre>

Attempt to dequeue an item synchronously without waiting.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#queuetakeresult">QueueTakeResult</a>&lt;T&gt;</code> — <code>{ ok: true, value }</code> or <code>{ ok: false }</code> if empty.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>unknown</code> — the error passed to <code>fail(error)</code> when empty and failed.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Queue } from "vael:concurrency";

const q = new Queue<number>();
q.tryPush(7);
console.log(q.tryTake()); // { ok: true, value: 7 }
```

#### Queue.take

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span></div>
<pre class="vael-sig"><code>take(options?: <a class="vael-type-link" href="#waitoptions">WaitOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;T&gt;;</code></pre>

Dequeue the next item, waiting until available or rejecting on close/fail/cancel.

Native Promise resolution is used, so a thenable payload is assimilated by
the returned Promise. Use Queue.takeEnvelope to retrieve the raw
payload without Promise assimilation.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#waitoptions">WaitOptions</a></code></td><td>Optional <code>{ signal }</code> to abort waiting.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;T&gt;</code> — Promise resolving to the next dequeued item.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>ConcurrencyError</code> — (<code>VAEL_CONCURRENCY_CLOSED</code>) when closed and empty.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Queue } from "vael:concurrency";

const q = new Queue<number>();
await q.push(42);
console.log(await q.take()); // 42
```

#### Queue.takeEnvelope

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span></div>
<pre class="vael-sig"><code>takeEnvelope(options?: <a class="vael-type-link" href="#waitoptions">WaitOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;{ <span class="vael-tok-kw">readonly</span> value: T }&gt;;</code></pre>

Dequeue the next item as a raw `{ value }` envelope, waiting until
available or rejecting on close/fail/cancel.

The returned Promise always resolves with a null-prototype envelope
object, so arbitrary payloads remain retrievable without native Promise
assimilation even when `Object.prototype.then` is poisoned.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#waitoptions">WaitOptions</a></code></td><td>Optional <code>{ signal }</code> to abort waiting.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;{ <span class="vael-tok-kw">readonly</span> value: T }&gt;</code> — Promise resolving to <code>{ value }</code> with the raw payload.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>ConcurrencyError</code> — (<code>VAEL_CONCURRENCY_CLOSED</code>) when closed and empty.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Queue } from "vael:concurrency";

const q = new Queue<Promise<number> | { id: string }>();
await q.push(payload);
const { value } = await q.takeEnvelope();
```

#### Queue.close

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span></div>
<pre class="vael-sig"><code>close(): <span class="vael-tok-kw">void</span>;</code></pre>

Close the queue gracefully: pending/future pushes reject with
`VAEL_CONCURRENCY_CLOSED`, while buffered items remain readable via
`take()` / `tryTake()` until drained.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Queue } from "vael:concurrency";

const q = new Queue<string>();
await q.push("last");
q.close();
console.log(q.closed, await q.take()); // true "last"
```

#### Queue.fail

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span></div>
<pre class="vael-sig"><code>fail(error: <span class="vael-tok-kw">unknown</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Fail the queue with `error`: pending pushes reject with
`VAEL_CONCURRENCY_CLOSED` (`cause: error`), empty reads reject/throw
`error`, and buffered items remain readable until drained (a later
`fail()` overrides `close()` so late failures are never discarded).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>error</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td>Failure value propagated to consumers.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Queue } from "vael:concurrency";

const q = new Queue<number>();
q.fail(new Error("upstream disconnected"));
await q.take().catch((err) => console.log(err.message));
```

#### Queue.[Symbol.asyncIterator]

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span></div>
<pre class="vael-sig"><code>[Symbol.asyncIterator](): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/AsyncIterator" target="_blank" rel="noopener">AsyncIterableIterator</a>&lt;T&gt;;</code></pre>

Iterate queued items asynchronously until the queue is closed and drained.

Terminates cleanly on `VAEL_CONCURRENCY_CLOSED` and rethrows `fail()` errors.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/AsyncIterator" target="_blank" rel="noopener">AsyncIterableIterator</a>&lt;T&gt;</code> — Async iterator yielding queued values.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Queue } from "vael:concurrency";

const q = new Queue<number>();
await q.push(1);
await q.push(2);
q.close();
for await (const item of q) {
  console.log(item);
}
```

### Scope

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> Scope <span class="vael-tok-kw">implements</span> <a class="vael-type-link" href="#asyncdisposablelike">AsyncDisposableLike</a> {
  <span class="vael-tok-kw">constructor</span>(options?: <a class="vael-type-link" href="#scopeoptions">ScopeOptions</a>);
  <span class="vael-tok-kw">readonly</span> signal: <a class="vael-type-link" href="#cancellationsignal">CancellationSignal</a>;
  <span class="vael-tok-kw">readonly</span> closed: <span class="vael-tok-kw">boolean</span>;
  spawn&lt;T&gt;(fn: (signal: <a class="vael-type-link" href="#cancellationsignal">CancellationSignal</a>) =&gt; <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">PromiseLike</a>&lt;T&gt; | T): <a class="vael-type-link" href="#task">Task</a>&lt;T&gt;;
  defer(cleanup: () =&gt; <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">PromiseLike</a>&lt;<span class="vael-tok-kw">void</span>&gt; | <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">void</span>;
  use&lt;R <span class="vael-tok-kw">extends</span> <a class="vael-type-link" href="#disposablelike">DisposableLike</a> | <a class="vael-type-link" href="#asyncdisposablelike">AsyncDisposableLike</a>&gt;(resource: R): R;
  close(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
  [Symbol.asyncDispose](): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
}</code></pre>

Structured concurrency scope tracking spawned `Task` handles and LIFO
`defer()` / `use()` cleanups with fail-fast sibling cancellation and
deterministic `close()`.

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code><span class="vael-tok-kw">constructor</span>(options?: <a class="vael-type-link" href="#scopeoptions">ScopeOptions</a>);</code></pre>

Construct a structured concurrency `Scope`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#scopeoptions">ScopeOptions</a></code></td><td>Optional <code>{ signal, concurrency }</code>.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>ConcurrencyError</code> — (<code>VAEL_CONCURRENCY_INVALID_ARGUMENT</code>) when <code>concurrency</code> is invalid.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Scope } from "vael:concurrency";

await using scope = new Scope({ concurrency: 4 });
const task = scope.spawn(async () => "done");
console.log(await task.join()); // "done"
```

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>signal</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#cancellationsignal">CancellationSignal</a></code></td><td>Scope cancellation signal propagated to all spawned tasks.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr><tr><td><code>closed</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether <code>close()</code> has been initiated on this scope.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### Scope.spawn

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span></div>
<pre class="vael-sig"><code>spawn&lt;T&gt;(fn: (signal: <a class="vael-type-link" href="#cancellationsignal">CancellationSignal</a>) =&gt; <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">PromiseLike</a>&lt;T&gt; | T): <a class="vael-type-link" href="#task">Task</a>&lt;T&gt;;</code></pre>

Spawn a supervised task bound to this scope's `CancellationSignal` and
optional `concurrency` semaphore.

Unobserved task failures cancel sibling tasks and are surfaced by `close()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>fn</code></td><td><code class="vael-type-inline">(signal: <a class="vael-type-link" href="#cancellationsignal">CancellationSignal</a>) =&gt; <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">PromiseLike</a>&lt;T&gt; | T</code></td><td>Task body receiving the task's <code>CancellationSignal</code>.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#task">Task</a>&lt;T&gt;</code> — Frozen anti-Thenable <code>Task&lt;T&gt;</code> handle.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>ConcurrencyError</code> — (<code>VAEL_CONCURRENCY_SCOPE_CLOSED</code>) when the scope is already closed.</li><li><code>TypeError</code> — when <code>fn</code> is not a function.</li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { scoped } from "vael:concurrency";

const pair = await scoped(async (scope) => {
  const left = scope.spawn(async () => "a");
  const right = scope.spawn(async () => "b");
  return [await left.join(), await right.join()];
});
console.log(pair); // ["a", "b"]
```

```ts
import { scoped } from "vael:concurrency";

const out = await scoped(async (scope) => {
  const task = scope.spawn(async () => {
    throw new Error("soft failure");
  });
  const res = await task.result();
  return res.valueOr("recovered");
});
console.log(out); // "recovered"
```

#### Scope.defer

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span></div>
<pre class="vael-sig"><code>defer(cleanup: () =&gt; <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">PromiseLike</a>&lt;<span class="vael-tok-kw">void</span>&gt; | <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Register a cleanup callback to be awaited in LIFO order during `close()`,
after all spawned tasks settle.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>cleanup</code></td><td><code class="vael-type-inline">() =&gt; <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">PromiseLike</a>&lt;<span class="vael-tok-kw">void</span>&gt; | <span class="vael-tok-kw">void</span></code></td><td>Sync or async cleanup callback.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>ConcurrencyError</code> — (<code>VAEL_CONCURRENCY_SCOPE_CLOSED</code>) when the scope is already closed.</li><li><code>TypeError</code> — when <code>cleanup</code> is not a function.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { scoped } from "vael:concurrency";

await scoped(async (scope) => {
  scope.defer(async () => console.log("cleanup runs last"));
});
```

#### Scope.use

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span></div>
<pre class="vael-sig"><code>use&lt;R <span class="vael-tok-kw">extends</span> <a class="vael-type-link" href="#disposablelike">DisposableLike</a> | <a class="vael-type-link" href="#asyncdisposablelike">AsyncDisposableLike</a>&gt;(resource: R): R;</code></pre>

Register a `DisposableLike` or `AsyncDisposableLike` resource with the
scope so it is disposed in LIFO order during `close()`, returning
`resource`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>resource</code></td><td><code class="vael-type-inline">R</code></td><td>Resource implementing <code>[Symbol.dispose]</code> or <code>[Symbol.asyncDispose]</code>.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">R</code> — The same <code>resource</code> instance.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>ConcurrencyError</code> — (<code>VAEL_CONCURRENCY_SCOPE_CLOSED</code>) when the scope is already closed.</li><li><code>TypeError</code> — when <code>resource</code> has neither dispose symbol method.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { CancellationSource, scoped } from "vael:concurrency";

await scoped(async (scope) => {
  const owned = scope.use(new CancellationSource());
  console.log(owned.signal.aborted); // false
});
```

#### Scope.close

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span></div>
<pre class="vael-sig"><code>close(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Idempotently close the scope: cancel any still-running tasks, await all
spawned tasks to settle, execute `defer`/`use` cleanups in LIFO order,
and rethrow any unobserved task failure or cleanup error (combining both
via `SuppressedError` when both occur).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code> — Promise resolving when all tasks and cleanups have completed.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>unknown</code> — rethrowing any unobserved task failure or cleanup error (or <code>SuppressedError</code> when both fail).</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Scope } from "vael:concurrency";

const scope = new Scope();
scope.spawn(async () => "ok");
await scope.close();
console.log(scope.closed); // true
```

#### Scope.[Symbol.asyncDispose]

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span></div>
<pre class="vael-sig"><code>[Symbol.asyncDispose](): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Alias for `close()` supporting `await using scope = new Scope()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code> — Promise resolving when the scope closes.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>unknown</code> — rethrowing any unobserved task failure or cleanup error (or <code>SuppressedError</code> when both fail).</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Scope } from "vael:concurrency";

{
  await using scope = new Scope();
  await scope.spawn(async () => 1).join();
}
```

## Interfaces

### AbortEventLike

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> AbortEventLike {
  <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">type</span>: <span class="vael-tok-str">&quot;abort&quot;</span>;
  <span class="vael-tok-kw">readonly</span> target: <span class="vael-tok-kw">unknown</span>;
  <span class="vael-tok-kw">readonly</span> currentTarget: <span class="vael-tok-kw">unknown</span>;
}</code></pre>

Event object delivered to `"abort"` listeners.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>type</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;abort&quot;</span></code></td><td>Event type (<code>&quot;abort&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr><tr><td><code>target</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td>Signal that dispatched the event.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr><tr><td><code>currentTarget</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td>Current target while dispatching.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr></tbody></table></div>

### AbortSignalLike

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> AbortSignalLike {
  <span class="vael-tok-kw">readonly</span> aborted: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">readonly</span> reason?: <span class="vael-tok-kw">unknown</span>;
  addEventListener(
      <span class="vael-tok-kw">type</span>: <span class="vael-tok-str">&quot;abort&quot;</span>,
      listener: ((event: <a class="vael-type-link" href="#aborteventlike">AbortEventLike</a>) =&gt; <span class="vael-tok-kw">void</span>) | { handleEvent(event: <a class="vael-type-link" href="#aborteventlike">AbortEventLike</a>): <span class="vael-tok-kw">void</span> },
      options?: { <span class="vael-tok-kw">readonly</span> once?: <span class="vael-tok-kw">boolean</span> },
    ): <span class="vael-tok-kw">void</span>;
  removeEventListener?(
      <span class="vael-tok-kw">type</span>: <span class="vael-tok-str">&quot;abort&quot;</span>,
      listener: ((event: <a class="vael-type-link" href="#aborteventlike">AbortEventLike</a>) =&gt; <span class="vael-tok-kw">void</span>) | { handleEvent(event: <a class="vael-type-link" href="#aborteventlike">AbortEventLike</a>): <span class="vael-tok-kw">void</span> },
    ): <span class="vael-tok-kw">void</span>;
}</code></pre>

Minimal abort-signal contract interoperable with `CancellationSignal` and
standard abort controllers.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>aborted</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether the signal has already been aborted.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr><tr><td><code>reason</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td>Optional abort reason value.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### AbortSignalLike.addEventListener

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span></div>
<pre class="vael-sig"><code>addEventListener(
  <span class="vael-tok-kw">type</span>: <span class="vael-tok-str">&quot;abort&quot;</span>,
  listener: ((event: <a class="vael-type-link" href="#aborteventlike">AbortEventLike</a>) =&gt; <span class="vael-tok-kw">void</span>) | { handleEvent(event: <a class="vael-type-link" href="#aborteventlike">AbortEventLike</a>): <span class="vael-tok-kw">void</span> },
  options?: { <span class="vael-tok-kw">readonly</span> once?: <span class="vael-tok-kw">boolean</span> },
): <span class="vael-tok-kw">void</span>;</code></pre>

Register an `"abort"` listener.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>type</code></td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;abort&quot;</span></code></td><td>Event type (<code>&quot;abort&quot;</code>).</td></tr><tr><td><code>listener</code></td><td><code class="vael-type-inline">((event: <a class="vael-type-link" href="#aborteventlike">AbortEventLike</a>) =&gt; <span class="vael-tok-kw">void</span>) | { handleEvent(event: <a class="vael-type-link" href="#aborteventlike">AbortEventLike</a>): <span class="vael-tok-kw">void</span> }</code></td><td>Callback invoked when the signal aborts.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">{ <span class="vael-tok-kw">readonly</span> once?: <span class="vael-tok-kw">boolean</span> }</code></td><td>Optional listener flags (<code>{ once }</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { CancellationSource, type AbortSignalLike } from "vael:concurrency";

const source = new CancellationSource();
const sig: AbortSignalLike = source.signal;
sig.addEventListener("abort", () => console.log("aborted"), { once: true });
source.cancel();
```

#### AbortSignalLike.removeEventListener

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span></div>
<pre class="vael-sig"><code>removeEventListener?(
  <span class="vael-tok-kw">type</span>: <span class="vael-tok-str">&quot;abort&quot;</span>,
  listener: ((event: <a class="vael-type-link" href="#aborteventlike">AbortEventLike</a>) =&gt; <span class="vael-tok-kw">void</span>) | { handleEvent(event: <a class="vael-type-link" href="#aborteventlike">AbortEventLike</a>): <span class="vael-tok-kw">void</span> },
): <span class="vael-tok-kw">void</span>;</code></pre>

Unregister a previously registered `"abort"` listener.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>type</code></td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;abort&quot;</span></code></td><td>Event type (<code>&quot;abort&quot;</code>).</td></tr><tr><td><code>listener</code></td><td><code class="vael-type-inline">((event: <a class="vael-type-link" href="#aborteventlike">AbortEventLike</a>) =&gt; <span class="vael-tok-kw">void</span>) | { handleEvent(event: <a class="vael-type-link" href="#aborteventlike">AbortEventLike</a>): <span class="vael-tok-kw">void</span> }</code></td><td>Listener callback to remove.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { CancellationSource, type AbortSignalLike } from "vael:concurrency";

const source = new CancellationSource();
const sig: AbortSignalLike = source.signal;
const onAbort = () => console.log("aborted");
sig.addEventListener("abort", onAbort);
sig.removeEventListener?.("abort", onAbort);
```

### DisposableLike

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> DisposableLike {
  [Symbol.dispose](): <span class="vael-tok-kw">void</span>;
}</code></pre>

Synchronous resource contract compatible with `using` and `Scope.use()`,
independent of global `Disposable` lib settings.

<div class="vael-api-sublabel">Methods</div>

#### DisposableLike.[Symbol.dispose]

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span></div>
<pre class="vael-sig"><code>[Symbol.dispose](): <span class="vael-tok-kw">void</span>;</code></pre>

Synchronously release the resource.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { CancellationSource, type DisposableLike } from "vael:concurrency";

const resource: DisposableLike = new CancellationSource();
resource[Symbol.dispose]();
```

### AsyncDisposableLike

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> AsyncDisposableLike {
  [Symbol.asyncDispose](): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
}</code></pre>

Asynchronous resource contract compatible with `await using` and
`Scope.use()`, independent of global `AsyncDisposable` lib settings.

<div class="vael-api-sublabel">Methods</div>

#### AsyncDisposableLike.[Symbol.asyncDispose]

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span></div>
<pre class="vael-sig"><code>[Symbol.asyncDispose](): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Asynchronously release the resource.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code> — Promise resolving once cleanup finishes.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Scope, type AsyncDisposableLike } from "vael:concurrency";

const scope: AsyncDisposableLike = new Scope();
await scope[Symbol.asyncDispose]();
```

### CancellationSourceOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> CancellationSourceOptions {
  <span class="vael-tok-kw">readonly</span> signal?: <a class="vael-type-link" href="#abortsignallike">AbortSignalLike</a>;
}</code></pre>

Options accepted by `new CancellationSource(options)`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>signal</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#abortsignallike">AbortSignalLike</a></code></td><td>Optional parent signal whose abort propagates to this source and is automatically unlinked on cancellation or disposal.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr></tbody></table></div>

### Permit

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> Permit <span class="vael-tok-kw">extends</span> <a class="vael-type-link" href="#disposablelike">DisposableLike</a> {
  <span class="vael-tok-kw">readonly</span> released: <span class="vael-tok-kw">boolean</span>;
  release(): <span class="vael-tok-kw">void</span>;
  [Symbol.dispose](): <span class="vael-tok-kw">void</span>;
}</code></pre>

Disposable permit handle returned by `Semaphore.acquire` / `tryAcquire`
and `Mutex.acquire` / `tryAcquire`.

Releasing is idempotent; both `release()` and `using` (`[Symbol.dispose]()`)
return the acquired permit(s).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>released</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether this permit has already been released.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### Permit.release

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span></div>
<pre class="vael-sig"><code>release(): <span class="vael-tok-kw">void</span>;</code></pre>

Release the permit(s) back to the owning `Semaphore` or `Mutex`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Semaphore } from "vael:concurrency";

const sem = new Semaphore(1);
const permit = await sem.acquire();
try {
  console.log(sem.available); // 0
} finally {
  permit.release();
}
```

#### Permit.[Symbol.dispose]

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span></div>
<pre class="vael-sig"><code>[Symbol.dispose](): <span class="vael-tok-kw">void</span>;</code></pre>

Release the permit(s) when leaving a `using` block.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Mutex } from "vael:concurrency";

const mutex = new Mutex();
{
  using _lock = await mutex.acquire();
  console.log(mutex.locked); // true
}
console.log(mutex.locked); // false
```

### WaitOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> WaitOptions {
  <span class="vael-tok-kw">readonly</span> signal?: <a class="vael-type-link" href="#abortsignallike">AbortSignalLike</a>;
  <span class="vael-tok-kw">readonly</span> timeoutMs?: <span class="vael-tok-kw">number</span>;
}</code></pre>

Options accepted by `Mutex.acquire`, `Mutex.withLock`, `Latch.wait`,
`Queue.push`, `Queue.take`, and `sleep`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>signal</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#abortsignallike">AbortSignalLike</a></code></td><td>Optional cancellation signal to abort waiting.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr><tr><td><code>timeoutMs</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Optional short-hand deadline in milliseconds; rejects with <code>TimeoutError</code> when the wait is not satisfied in time.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr></tbody></table></div>

### SemaphoreOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> SemaphoreOptions {
  <span class="vael-tok-kw">readonly</span> maxPermits: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> maxWaiters?: <span class="vael-tok-kw">number</span>;
}</code></pre>

Options accepted by `new Semaphore(...)`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>maxPermits</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Positive integer capacity (<code>&gt;= 1</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr><tr><td><code>maxWaiters</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Maximum concurrent waiters (positive integer, defaults to 65536).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr></tbody></table></div>

### LatchOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> LatchOptions {
  <span class="vael-tok-kw">readonly</span> initialOpen?: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">readonly</span> maxWaiters?: <span class="vael-tok-kw">number</span>;
}</code></pre>

Options accepted by `new Latch(...)`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>initialOpen</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Initial open state (defaults to <code>false</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr><tr><td><code>maxWaiters</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Maximum concurrent waiters (positive integer, defaults to 65536).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr></tbody></table></div>

### SemaphoreAcquireOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> SemaphoreAcquireOptions <span class="vael-tok-kw">extends</span> <a class="vael-type-link" href="#waitoptions">WaitOptions</a> {
  <span class="vael-tok-kw">readonly</span> permits?: <span class="vael-tok-kw">number</span>;
}</code></pre>

Options accepted by `Semaphore.acquire` and `Semaphore.withPermit`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>permits</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Number of permits to acquire (integer <code>1..=maxPermits</code>, defaults to <code>1</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr></tbody></table></div>

### QueueOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> QueueOptions {
  <span class="vael-tok-kw">readonly</span> capacity?: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> maxWaiters?: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> overflow?: <a class="vael-type-link" href="#queueoverflow">QueueOverflow</a>;
}</code></pre>

Options accepted by `new Queue(options)`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>capacity</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Maximum buffered item count (positive integer or <code>Infinity</code>, defaults to <code>64</code>). This bounds buffered items only, not blocked waiters.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr><tr><td><code>maxWaiters</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Maximum concurrent blocked push+take waiters (positive integer, defaults to <code>65536</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr><tr><td><code>overflow</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#queueoverflow">QueueOverflow</a></code></td><td>Strategy when the buffer is full (defaults to <code>&quot;block&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr></tbody></table></div>

### Task

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> Task&lt;T&gt; <span class="vael-tok-kw">extends</span> <a class="vael-type-link" href="#asyncdisposablelike">AsyncDisposableLike</a> {
  <span class="vael-tok-kw">readonly</span> status: <a class="vael-type-link" href="#taskstatus">TaskStatus</a>;
  join(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;T&gt;;
  result(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;import(<span class="vael-tok-str">&quot;vael:results&quot;</span>).Result&lt;T, <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a>&gt;&gt;;
  cancel(reason?: <span class="vael-tok-kw">unknown</span>): <span class="vael-tok-kw">void</span>;
  [Symbol.asyncDispose](): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
}</code></pre>

Anti-Thenable task handle returned by `Scope.spawn()`.

Never implements `.then`; inspect outcomes explicitly via `join()` or
`result()`, or dispose via `await using` (`[Symbol.asyncDispose]()`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>status</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#taskstatus">TaskStatus</a></code></td><td>Current task lifecycle status.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### Task.join

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span></div>
<pre class="vael-sig"><code>join(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;T&gt;;</code></pre>

Await task completion, returning `T` or rejecting with the task's error.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;T&gt;</code> — Promise resolving to the task return value.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>unknown</code> — rejecting with the task's thrown/rejected error (or <code>CancelledError</code> / <code>TimeoutError</code> if cancelled).</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { scoped } from "vael:concurrency";

const value = await scoped(async (scope) => {
  const task = scope.spawn(async () => 42);
  return await task.join();
});
console.log(value); // 42
```

#### Task.result

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span></div>
<pre class="vael-sig"><code>result(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;import(<span class="vael-tok-str">&quot;vael:results&quot;</span>).Result&lt;T, <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a>&gt;&gt;;</code></pre>

Await task completion as a `Result<T, Error>`, suppressing sibling
cascade cancellation for failures handled via `result()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;import(<span class="vael-tok-str">&quot;vael:results&quot;</span>).Result&lt;T, <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a>&gt;&gt;</code> — Promise resolving to <code>Ok&lt;T&gt;</code> or <code>Fail&lt;Error&gt;</code> (via <code>failFrom</code>).</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — if <code>vael:results</code> is unavailable on the host.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { scoped } from "vael:concurrency";

await scoped(async (scope) => {
  const risky = scope.spawn(async () => {
    throw new Error("optional step failed");
  });
  const res = await risky.result();
  console.log(res.valueOr("fallback")); // "fallback"
});
```

#### Task.cancel

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span></div>
<pre class="vael-sig"><code>cancel(reason?: <span class="vael-tok-kw">unknown</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Request cancellation of this individual task without cancelling sibling tasks.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>reason</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td>Optional cancellation reason.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { scoped, sleep } from "vael:concurrency";

await scoped(async (scope) => {
  const worker = scope.spawn(async (signal) => sleep(5000, { signal }));
  worker.cancel("no longer needed");
});
```

#### Task.[Symbol.asyncDispose]

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span></div>
<pre class="vael-sig"><code>[Symbol.asyncDispose](): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Cancel this task and await its settlement when leaving an `await using` block.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code> — Promise resolving once the task has settled.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { scoped, sleep } from "vael:concurrency";

await scoped(async (scope) => {
  await using bg = scope.spawn(async (signal) => sleep(1000, { signal }));
  console.log(bg.status); // "running"
});
```

### ScopeOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> ScopeOptions {
  <span class="vael-tok-kw">readonly</span> signal?: <a class="vael-type-link" href="#abortsignallike">AbortSignalLike</a>;
  <span class="vael-tok-kw">readonly</span> concurrency?: <span class="vael-tok-kw">number</span>;
}</code></pre>

Options accepted by `new Scope(options)` and `scoped(fn, options)`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>signal</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#abortsignallike">AbortSignalLike</a></code></td><td>Optional parent abort signal linked to the scope's cancellation source.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr><tr><td><code>concurrency</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Optional maximum number of concurrently executing tasks within the scope (positive integer or <code>Infinity</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr></tbody></table></div>

### ConcurrencyOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> ConcurrencyOptions {
  <span class="vael-tok-kw">readonly</span> concurrency?: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> signal?: <a class="vael-type-link" href="#abortsignallike">AbortSignalLike</a>;
  <span class="vael-tok-kw">readonly</span> awaitLosers?: <span class="vael-tok-kw">boolean</span>;
}</code></pre>

Options accepted by bounded parallel combinators (`all`, `map`, `allSettled`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>concurrency</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Maximum number of concurrent tasks (positive integer or <code>Infinity</code>). Defaults to <code>Infinity</code> for <code>all</code>/<code>allSettled</code>, and <code>16</code> for <code>map</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr><tr><td><code>signal</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#abortsignallike">AbortSignalLike</a></code></td><td>Optional parent cancellation signal.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr><tr><td><code>awaitLosers</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether combinators wait for cancelled/failed siblings to settle before returning (<code>true</code> for <code>all</code>/<code>map</code>/<code>allSettled</code>, <code>false</code> for <code>race</code>/<code>raceOk</code>). Ignored tasks still have rejection handlers.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr></tbody></table></div>

### TimeoutOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> TimeoutOptions <span class="vael-tok-kw">extends</span> <a class="vael-type-link" href="#waitoptions">WaitOptions</a> {
  <span class="vael-tok-kw">readonly</span> message?: <span class="vael-tok-kw">string</span>;
}</code></pre>

Options accepted by `timeout(taskOrPromise, ms, options)`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>message</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Optional custom error message on the thrown <code>TimeoutError</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr></tbody></table></div>

## Type Aliases

### ConcurrencyErrorCode

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> ConcurrencyErrorCode =
  | <span class="vael-tok-str">&quot;VAEL_CONCURRENCY_INVALID_ARGUMENT&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_CONCURRENCY_NO_TIMER&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_CONCURRENCY_CLOSED&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_CONCURRENCY_SCOPE_CLOSED&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_CONCURRENCY_DEADLOCK&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_CONCURRENCY_FULL&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_CONCURRENCY_TOO_MANY_WAITERS&quot;</span>;</code></pre>

Machine-readable error codes raised on `ConcurrencyError.code`.

### QueueOverflow

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> QueueOverflow = <span class="vael-tok-str">&quot;block&quot;</span> | <span class="vael-tok-str">&quot;drop-newest&quot;</span> | <span class="vael-tok-str">&quot;drop-oldest&quot;</span> | <span class="vael-tok-str">&quot;reject&quot;</span>;</code></pre>

Overflow policy when pushing to a full `Queue`.

### QueueTakeResult

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> QueueTakeResult&lt;T&gt; =
  | { <span class="vael-tok-kw">readonly</span> ok: <span class="vael-tok-kw">true</span>; <span class="vael-tok-kw">readonly</span> value: T }
  | { <span class="vael-tok-kw">readonly</span> ok: <span class="vael-tok-kw">false</span> };</code></pre>

Non-blocking result returned by `Queue.tryTake()`.

### TaskStatus

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> TaskStatus = <span class="vael-tok-str">&quot;running&quot;</span> | <span class="vael-tok-str">&quot;succeeded&quot;</span> | <span class="vael-tok-str">&quot;failed&quot;</span> | <span class="vael-tok-str">&quot;cancelled&quot;</span>;</code></pre>

Lifecycle state of a task spawned inside a `Scope`.

### TaskFn

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> TaskFn&lt;T&gt; = (signal: <a class="vael-type-link" href="#cancellationsignal">CancellationSignal</a>) =&gt; <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">PromiseLike</a>&lt;T&gt; | T;</code></pre>

Cancellable task function accepted by `all`, `allSettled`, `race`,
`raceOk`, and `timeout`.

## Constants

### hasTimers

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> hasTimers: <span class="vael-tok-kw">boolean</span>;</code></pre>

Whether host timer hooks (`createTimer` / `cancelTimer`) are available in
the current runtime for `sleep()`, `timeout()`, and
`CancellationSignal.timeout()`.
