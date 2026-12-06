---
title: "vael:results"
description: "Typed `Result` (`Ok | Fail`) values, error boundaries (`tryCatch`, `tryCatchSync`), deterministic generator short-circuiting (`gen`..."
---

Typed `Result` (`Ok | Fail`) values, error boundaries (`tryCatch`,
`tryCatchSync`), deterministic generator short-circuiting (`gen`, `step`),
and sync/async combinators (`all`, `allSettled`, `partition`).

Available in both `vjs` (`vaeljs`) and `vjs-lite` (`vaeljs-lite`) runtimes.
`Result` deliberately defines no `.then` property (`"then" in result === false`)
so `async`/`await` never unwraps or conflates a `Result` with a `Promise`.
Programmer defects (`Panic`) and unexpected throws inside mapping/generator
callbacks propagate rather than being captured as `Fail`.

<div class="vael-api-header-card">
  <div class="vael-api-header-row">
    <span class="vael-api-spec"><code>import ... from "vael:results"</code></span>
    <div class="vael-api-pills"><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span> <span class="vael-pill vael-pill-v8">vjs (V8)</span> <span class="vael-pill vael-pill-lite">vjs-lite (QuickJS)</span></div>
  </div>
  <div class="vael-api-feature"><strong>Cargo feature:</strong> <code>vael-results</code> (enabled by default in <code>vaeljs-core</code> and <code>vaeljs-lite-core</code>; requires <code>vael-error</code>)</div>

</div>

## Example

```ts
import { fail, gen, ok, tryCatchSync } from "vael:results";
import { TaggedError } from "vael:error";

class ParseError extends TaggedError("ParseError") {}

function parsePort(raw: string) {
  return tryCatchSync(() => {
    const n = Number(raw);
    if (!Number.isInteger(n) || n < 1 || n > 65535) {
      throw new ParseError({ message: `Invalid port: ${raw}` });
    }
    return n;
  });
}

const res = gen(function* ($) {
  const port = yield* $(parsePort("8080"));
  return port === 0 ? fail(new ParseError()) : ok(port);
});
console.log(res.valueOr(3000));
```

<div class="vael-api-toc">
<div class="vael-api-toc-title">API Symbols</div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Functions (18)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#ok"><div class="vael-api-toc-name"><code>ok</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></span></div><div class="vael-api-toc-desc">Construct a successful <code>Ok&lt;void, never&gt;</code> wrapping <code>undefined</code>.</div></a>
<a class="vael-api-toc-item" href="#fail"><div class="vael-api-toc-name"><code>fail</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></span></div><div class="vael-api-toc-desc">Construct a failed <code>Fail&lt;never, NonNullable&lt;E&gt;&gt;</code> carrying a non-nullish <code>error</code>.</div></a>
<a class="vael-api-toc-item" href="#failfrom"><div class="vael-api-toc-name"><code>failFrom</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></span></div><div class="vael-api-toc-desc">Normalize an unknown thrown value into <code>Fail&lt;never, Error&gt;</code>, keeping <code>Error</code> instances intact and wrapping non-<code>Error</code> values (including...</div></a>
<a class="vael-api-toc-item" href="#fromnullable"><div class="vael-api-toc-name"><code>fromNullable</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></span></div><div class="vael-api-toc-desc">Convert a nullable value into <code>Ok&lt;T, never&gt;</code> if non-nullish, or <code>Fail&lt;never, NonNullable&lt;E&gt;&gt;</code> by calling <code>onNull()</code>.</div></a>
<a class="vael-api-toc-item" href="#frompredicate"><div class="vael-api-toc-name"><code>fromPredicate</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></span></div><div class="vael-api-toc-desc">Convert <code>value</code> into <code>Ok&lt;S, never&gt;</code> if type-guard <code>predicate(value)</code> holds, otherwise <code>Fail&lt;never, NonNullable&lt;E&gt;&gt;</code> via <code>onFalse(value)</code>.</div></a>
<a class="vael-api-toc-item" href="#isresult"><div class="vael-api-toc-name"><code>isResult</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></span></div><div class="vael-api-toc-desc">Check whether <code>value</code> is an unforgeable <code>Ok</code> or <code>Fail</code> <code>Result</code> instance.</div></a>
<a class="vael-api-toc-item" href="#isok"><div class="vael-api-toc-name"><code>isOk</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></span></div><div class="vael-api-toc-desc">Narrow a <code>Result&lt;T, E&gt;</code> to <code>Ok&lt;T, E&gt;</code>.</div></a>
<a class="vael-api-toc-item" href="#isfail"><div class="vael-api-toc-name"><code>isFail</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></span></div><div class="vael-api-toc-desc">Narrow a <code>Result&lt;T, E&gt;</code> to <code>Fail&lt;T, E&gt;</code>.</div></a>
<a class="vael-api-toc-item" href="#match"><div class="vael-api-toc-name"><code>match</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></span></div><div class="vael-api-toc-desc">Exhaustively pattern-match a <code>Result</code> with <code>{ ok, fail }</code> handlers.</div></a>
<a class="vael-api-toc-item" href="#trycatch"><div class="vael-api-toc-name"><code>tryCatch</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></span></div><div class="vael-api-toc-desc">Async-first error boundary: execute <code>fn()</code>, await any returned <code>PromiseLike</code>, and convert thrown/rejected values into...</div></a>
<a class="vael-api-toc-item" href="#trycatchsync"><div class="vael-api-toc-name"><code>tryCatchSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></span></div><div class="vael-api-toc-desc">Synchronous error boundary: execute <code>fn()</code> synchronously and convert thrown values into <code>Fail&lt;never, UnhandledError&gt;</code>.</div></a>
<a class="vael-api-toc-item" href="#gen"><div class="vael-api-toc-name"><code>gen</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></span></div><div class="vael-api-toc-desc">Run a synchronous generator (<code>function* ($)</code>) with deterministic short-circuiting and resource cleanup (<code>finally</code>, <code>using</code>).</div></a>
<a class="vael-api-toc-item" href="#all"><div class="vael-api-toc-name"><code>all</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></span></div><div class="vael-api-toc-desc">Run a tuple of lazy <code>Result</code> task functions concurrently and combine results, short-circuiting and cancelling siblings on the first <code>Fail</code>.</div></a>
<a class="vael-api-toc-item" href="#allsync"><div class="vael-api-toc-name"><code>allSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></span></div><div class="vael-api-toc-desc">Synchronously combine a tuple or array of <code>Result</code> values, short-circuiting on the first <code>Fail</code>.</div></a>
<a class="vael-api-toc-item" href="#allsettled"><div class="vael-api-toc-name"><code>allSettled</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></span></div><div class="vael-api-toc-desc">Run an iterable of lazy <code>Result</code> task functions concurrently without short-circuiting on <code>Fail</code>.</div></a>
<a class="vael-api-toc-item" href="#allsettledsync"><div class="vael-api-toc-name"><code>allSettledSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></span></div><div class="vael-api-toc-desc">Synchronously collect all <code>Result</code> entries from an iterable without short-circuiting.</div></a>
<a class="vael-api-toc-item" href="#partition"><div class="vael-api-toc-name"><code>partition</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></span></div><div class="vael-api-toc-desc">Run an iterable of lazy <code>Result</code> task functions concurrently and partition their settled outcomes into <code>{ ok, errors }</code>.</div></a>
<a class="vael-api-toc-item" href="#partitionsync"><div class="vael-api-toc-name"><code>partitionSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></span></div><div class="vael-api-toc-desc">Synchronously partition an iterable of <code>Result</code> values into <code>{ ok, errors }</code>.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Classes (3)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#resulterror"><div class="vael-api-toc-name"><code>ResultError</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></span></div><div class="vael-api-toc-desc">Error thrown when unwrapping a failed <code>Result</code> carrying a non-<code>Error</code> payload (<code>.value</code> or <code>.valueOrThrow()</code>) or when...</div></a>
<a class="vael-api-toc-item" href="#ok-1"><div class="vael-api-toc-name"><code>Ok</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></span></div><div class="vael-api-toc-desc">Successful <code>Result</code> variant wrapping a value of type <code>T</code>.</div></a>
<a class="vael-api-toc-item" href="#fail-1"><div class="vael-api-toc-name"><code>Fail</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></span></div><div class="vael-api-toc-desc">Failed <code>Result</code> variant wrapping a non-nullish error of type <code>E</code>.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Interfaces (3)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#matchhandlers"><div class="vael-api-toc-name"><code>MatchHandlers</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></span></div><div class="vael-api-toc-desc">Exhaustive <code>{ ok, fail }</code> handler pair accepted by <code>Result.match</code> and <code>match()</code>.</div></a>
<a class="vael-api-toc-item" href="#genyield"><div class="vael-api-toc-name"><code>GenYield</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></span></div><div class="vael-api-toc-desc">Unforgeable short-circuit token yielded internally by <code>yield* $(result)</code> inside <code>gen()</code>.</div></a>
<a class="vael-api-toc-item" href="#stephelper"><div class="vael-api-toc-name"><code>StepHelper</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></span></div><div class="vael-api-toc-desc">Callable <code>$</code> adapter passed to <code>gen()</code> bodies (and exported as <code>step</code>).</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Type Aliases (9)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#resulttuple"><div class="vael-api-toc-name"><code>ResultTuple</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></span></div><div class="vael-api-toc-desc">Go-style tuple representation of a <code>Result&lt;T, E&gt;</code>: <code>[null, T]</code> on <code>Ok</code> or <code>[E, undefined]</code> on <code>Fail</code>.</div></a>
<a class="vael-api-toc-item" href="#result"><div class="vael-api-toc-name"><code>Result</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></span></div><div class="vael-api-toc-desc">Discriminated union representing either success (<code>Ok&lt;T, E&gt;</code>) or failure (<code>Fail&lt;T, E&gt;</code>).</div></a>
<a class="vael-api-toc-item" href="#alloktuple"><div class="vael-api-toc-name"><code>AllOkTuple</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></span></div><div class="vael-api-toc-desc">Mapped tuple of success values extracted from a tuple of <code>Result</code> values.</div></a>
<a class="vael-api-toc-item" href="#allerrunion"><div class="vael-api-toc-name"><code>AllErrUnion</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></span></div><div class="vael-api-toc-desc">Union of error types extracted from a tuple of <code>Result</code> values.</div></a>
<a class="vael-api-toc-item" href="#asyncresulttaskfn"><div class="vael-api-toc-name"><code>AsyncResultTaskFn</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></span></div><div class="vael-api-toc-desc">Lazy async task function accepted by <code>all</code>, <code>allSettled</code>, and <code>partition</code>.</div></a>
<a class="vael-api-toc-item" href="#allfnoktuple"><div class="vael-api-toc-name"><code>AllFnOkTuple</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></span></div><div class="vael-api-toc-desc">Mapped tuple of success values extracted from a tuple of <code>AsyncResultTaskFn</code>s.</div></a>
<a class="vael-api-toc-item" href="#allfnerrunion"><div class="vael-api-toc-name"><code>AllFnErrUnion</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></span></div><div class="vael-api-toc-desc">Union of error types extracted from a tuple of <code>AsyncResultTaskFn</code>s.</div></a>
<a class="vael-api-toc-item" href="#allpromiseoktuple"><div class="vael-api-toc-name"><code>AllPromiseOkTuple</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></span></div><div class="vael-api-toc-desc">Mapped tuple of success values extracted from a tuple of <code>PromiseLike&lt;Result&gt;</code>s.</div></a>
<a class="vael-api-toc-item" href="#allpromiseerrunion"><div class="vael-api-toc-name"><code>AllPromiseErrUnion</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></span></div><div class="vael-api-toc-desc">Union of error types extracted from a tuple of <code>PromiseLike&lt;Result&gt;</code>s.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Constants (2)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#result"><div class="vael-api-toc-name"><code>Result</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></span></div><div class="vael-api-toc-desc">Runtime <code>Result</code> base identity supporting <code>x instanceof Result</code> via <code>[Symbol.hasInstance]</code> and <code>Result.isResult(x)</code>.</div></a>
<a class="vael-api-toc-item" href="#step"><div class="vael-api-toc-name"><code>step</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></span></div><div class="vael-api-toc-desc">Standalone <code>StepHelper</code> adapter for helper generators delegated with <code>yield*</code> inside <code>gen()</code>.</div></a>
</div></div>
</div>

## Functions

### ok

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> ok(): <a class="vael-type-link" href="#ok-1">Ok</a>&lt;<span class="vael-tok-kw">void</span>, <span class="vael-tok-kw">never</span>&gt;;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> ok&lt;T&gt;(value: T): <a class="vael-type-link" href="#ok-1">Ok</a>&lt;T, <span class="vael-tok-kw">never</span>&gt;;</code></pre>

Construct a successful `Ok<void, never>` wrapping `undefined`.

Construct a successful `Ok<T, never>` wrapping `value`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">T</code></td><td>Success value to wrap.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><ul class="vael-api-throws"><li><code class="vael-type-inline"><a class="vael-type-link" href="#ok-1">Ok</a>&lt;<span class="vael-tok-kw">void</span>, <span class="vael-tok-kw">never</span>&gt;</code> — Frozen <code>Ok&lt;void, never&gt;</code> instance.</li><li><code class="vael-type-inline"><a class="vael-type-link" href="#ok-1">Ok</a>&lt;T, <span class="vael-tok-kw">never</span>&gt;</code> — Frozen <code>Ok&lt;T, never&gt;</code> instance.</li></ul></div>

### fail

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> fail&lt;E&gt;(error: NonNullable&lt;E&gt;): <a class="vael-type-link" href="#fail-1">Fail</a>&lt;<span class="vael-tok-kw">never</span>, NonNullable&lt;E&gt;&gt;;</code></pre>

Construct a failed `Fail<never, NonNullable<E>>` carrying a non-nullish `error`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>error</code></td><td><code class="vael-type-inline">NonNullable&lt;E&gt;</code></td><td>Non-nullish error payload.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#fail-1">Fail</a>&lt;<span class="vael-tok-kw">never</span>, NonNullable&lt;E&gt;&gt;</code> — Frozen <code>Fail&lt;never, NonNullable&lt;E&gt;&gt;</code> instance.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>error</code> is <code>null</code> or <code>undefined</code>.</li></ul></div>

### failFrom

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> failFrom(thrown: <span class="vael-tok-kw">unknown</span>): <a class="vael-type-link" href="#fail-1">Fail</a>&lt;<span class="vael-tok-kw">never</span>, <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a>&gt;;</code></pre>

Normalize an unknown thrown value into `Fail<never, Error>`, keeping
`Error` instances intact and wrapping non-`Error` values (including
`null`/`undefined`) in `UnhandledError`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>thrown</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td>Arbitrary thrown or rejected value.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#fail-1">Fail</a>&lt;<span class="vael-tok-kw">never</span>, <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a>&gt;</code> — Frozen <code>Fail</code> carrying an <code>Error</code> instance.</div></div>

### fromNullable

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> fromNullable&lt;T, E&gt;(
  value: T | <span class="vael-tok-kw">null</span> | <span class="vael-tok-kw">undefined</span>,
  onNull: () =&gt; NonNullable&lt;E&gt;,
): <a class="vael-type-link" href="#result">Result</a>&lt;T, NonNullable&lt;E&gt;&gt;;</code></pre>

Convert a nullable value into `Ok<T, never>` if non-nullish, or
`Fail<never, NonNullable<E>>` by calling `onNull()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline">T | <span class="vael-tok-kw">null</span> | <span class="vael-tok-kw">undefined</span></code></td><td>Value that may be <code>null</code> or <code>undefined</code>.</td></tr><tr><td><code>onNull</code></td><td><code class="vael-type-inline">() =&gt; NonNullable&lt;E&gt;</code></td><td>Factory producing the non-nullish error when <code>value == null</code>.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#result">Result</a>&lt;T, NonNullable&lt;E&gt;&gt;</code> — <code>Ok&lt;T, never&gt;</code> or <code>Fail&lt;never, NonNullable&lt;E&gt;&gt;</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>onNull</code> is not a function or returns <code>null</code>/<code>undefined</code>.</li></ul></div>

### fromPredicate

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> fromPredicate&lt;T, S <span class="vael-tok-kw">extends</span> T, E&gt;(
  value: T,
  predicate: (value: T) =&gt; value <span class="vael-tok-kw">is</span> S,
  onFalse: (value: T) =&gt; NonNullable&lt;E&gt;,
): <a class="vael-type-link" href="#result">Result</a>&lt;S, NonNullable&lt;E&gt;&gt;;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> fromPredicate&lt;T, E&gt;(
  value: T,
  predicate: (value: T) =&gt; <span class="vael-tok-kw">boolean</span>,
  onFalse: (value: T) =&gt; NonNullable&lt;E&gt;,
): <a class="vael-type-link" href="#result">Result</a>&lt;T, NonNullable&lt;E&gt;&gt;;</code></pre>

Convert `value` into `Ok<S, never>` if type-guard `predicate(value)` holds,
otherwise `Fail<never, NonNullable<E>>` via `onFalse(value)`.

Convert `value` into `Ok<T, never>` if `predicate(value)` holds, otherwise
`Fail<never, NonNullable<E>>` via `onFalse(value)`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline">T</code></td><td>Candidate value to validate.</td></tr><tr><td><code>predicate</code></td><td><code class="vael-type-inline">(value: T) =&gt; value <span class="vael-tok-kw">is</span> S | (value: T) =&gt; <span class="vael-tok-kw">boolean</span></code></td><td>Type-guard predicate function; Boolean predicate function.</td></tr><tr><td><code>onFalse</code></td><td><code class="vael-type-inline">(value: T) =&gt; NonNullable&lt;E&gt;</code></td><td>Factory producing the error when <code>predicate</code> returns <code>false</code>; Factory producing the error when <code>predicate</code> returns falsy.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><ul class="vael-api-throws"><li><code class="vael-type-inline"><a class="vael-type-link" href="#result">Result</a>&lt;S, NonNullable&lt;E&gt;&gt;</code> — Narrowed <code>Result&lt;S, NonNullable&lt;E&gt;&gt;</code>.</li><li><code class="vael-type-inline"><a class="vael-type-link" href="#result">Result</a>&lt;T, NonNullable&lt;E&gt;&gt;</code> — <code>Result&lt;T, NonNullable&lt;E&gt;&gt;</code>.</li></ul></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>predicate</code> or <code>onFalse</code> is not a function or <code>onFalse</code> returns nullish.</li></ul></div>

### isResult

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> isResult(value: <span class="vael-tok-kw">unknown</span>): value <span class="vael-tok-kw">is</span> <a class="vael-type-link" href="#result">Result</a>&lt;<span class="vael-tok-kw">unknown</span>, <span class="vael-tok-kw">unknown</span>&gt;;</code></pre>

Check whether `value` is an unforgeable `Ok` or `Fail` `Result` instance.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td>Candidate value to test.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">value <span class="vael-tok-kw">is</span> <a class="vael-type-link" href="#result">Result</a>&lt;<span class="vael-tok-kw">unknown</span>, <span class="vael-tok-kw">unknown</span>&gt;</code> — <code>true</code> if <code>value</code> is a genuine <code>Result</code>.</div></div>

### isOk

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> isOk&lt;T, E&gt;(result: <a class="vael-type-link" href="#result">Result</a>&lt;T, E&gt;): result <span class="vael-tok-kw">is</span> <a class="vael-type-link" href="#ok-1">Ok</a>&lt;T, E&gt;;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> isOk(value: <span class="vael-tok-kw">unknown</span>): value <span class="vael-tok-kw">is</span> <a class="vael-type-link" href="#ok-1">Ok</a>&lt;<span class="vael-tok-kw">unknown</span>, <span class="vael-tok-kw">unknown</span>&gt;;</code></pre>

Narrow a `Result<T, E>` to `Ok<T, E>`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>isOk(result)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>result</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#result">Result</a>&lt;T, E&gt;</code></td><td>Result to test.</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline">result <span class="vael-tok-kw">is</span> <a class="vael-type-link" href="#ok-1">Ok</a>&lt;T, E&gt;</code> — <code>true</code> if <code>result</code> is <code>Ok</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>isOk(value)</code></div><p>Check whether an unknown value is an unforgeable <code>Ok</code> instance.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td>Candidate value to test.</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline">value <span class="vael-tok-kw">is</span> <a class="vael-type-link" href="#ok-1">Ok</a>&lt;<span class="vael-tok-kw">unknown</span>, <span class="vael-tok-kw">unknown</span>&gt;</code> — <code>true</code> if <code>value</code> is <code>Ok</code>.</div></div>

### isFail

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> isFail&lt;T, E&gt;(result: <a class="vael-type-link" href="#result">Result</a>&lt;T, E&gt;): result <span class="vael-tok-kw">is</span> <a class="vael-type-link" href="#fail-1">Fail</a>&lt;T, E&gt;;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> isFail(value: <span class="vael-tok-kw">unknown</span>): value <span class="vael-tok-kw">is</span> <a class="vael-type-link" href="#fail-1">Fail</a>&lt;<span class="vael-tok-kw">unknown</span>, <span class="vael-tok-kw">unknown</span>&gt;;</code></pre>

Narrow a `Result<T, E>` to `Fail<T, E>`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>isFail(result)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>result</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#result">Result</a>&lt;T, E&gt;</code></td><td>Result to test.</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline">result <span class="vael-tok-kw">is</span> <a class="vael-type-link" href="#fail-1">Fail</a>&lt;T, E&gt;</code> — <code>true</code> if <code>result</code> is <code>Fail</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>isFail(value)</code></div><p>Check whether an unknown value is an unforgeable <code>Fail</code> instance.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td>Candidate value to test.</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline">value <span class="vael-tok-kw">is</span> <a class="vael-type-link" href="#fail-1">Fail</a>&lt;<span class="vael-tok-kw">unknown</span>, <span class="vael-tok-kw">unknown</span>&gt;</code> — <code>true</code> if <code>value</code> is <code>Fail</code>.</div></div>

### match

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> match&lt;T, E, R1, R2 = R1&gt;(
  result: <a class="vael-type-link" href="#result">Result</a>&lt;T, E&gt;,
  handlers: <a class="vael-type-link" href="#matchhandlers">MatchHandlers</a>&lt;T, E, R1, R2&gt;,
): R1 | R2;</code></pre>

Exhaustively pattern-match a `Result` with `{ ok, fail }` handlers.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>result</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#result">Result</a>&lt;T, E&gt;</code></td><td>Branded <code>Result</code> instance to match.</td></tr><tr><td><code>handlers</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#matchhandlers">MatchHandlers</a>&lt;T, E, R1, R2&gt;</code></td><td>Exhaustive <code>{ ok, fail }</code> callbacks.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">R1 | R2</code> — Value returned by the matching handler.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>result</code> is not a <code>Result</code> or <code>handlers</code> is invalid.</li><li><code>Panic</code> — when the invoked handler throws.</li></ul></div>

### tryCatch

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> tryCatch&lt;R&gt;(
  fn: () =&gt; R,
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#result">Result</a>&lt;Awaited&lt;R&gt;, import(<span class="vael-tok-str">&quot;vael:error&quot;</span>).UnhandledError&gt;&gt;;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> tryCatch&lt;R, E&gt;(
  fn: () =&gt; R,
  mapError: (thrown: <span class="vael-tok-kw">unknown</span>) =&gt; NonNullable&lt;E&gt;,
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#result">Result</a>&lt;Awaited&lt;R&gt;, NonNullable&lt;E&gt;&gt;&gt;;</code></pre>

Async-first error boundary: execute `fn()`, await any returned `PromiseLike`,
and convert thrown/rejected values into `Fail<never, UnhandledError>`.

`Panic` defects are never caught and always reject through unchanged.

Async-first error boundary with custom `mapError` error mapping.

`Panic` defects and throws inside `mapError` propagate as rejected `Panic`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>fn</code></td><td><code class="vael-type-inline">() =&gt; R</code></td><td>Sync or async operation to execute.</td></tr><tr><td><code>mapError</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">(thrown: <span class="vael-tok-kw">unknown</span>) =&gt; NonNullable&lt;E&gt;</code></td><td>Mapper converting thrown/rejected values to non-nullish typed error <code>NonNullable&lt;E&gt;</code>.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><ul class="vael-api-throws"><li><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#result">Result</a>&lt;Awaited&lt;R&gt;, import(<span class="vael-tok-str">&quot;vael:error&quot;</span>).UnhandledError&gt;&gt;</code> — Promise resolving to <code>Ok&lt;Awaited&lt;R&gt;&gt;</code> or <code>Fail&lt;never, UnhandledError&gt;</code>.</li><li><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#result">Result</a>&lt;Awaited&lt;R&gt;, NonNullable&lt;E&gt;&gt;&gt;</code> — Promise resolving to <code>Ok&lt;Awaited&lt;R&gt;&gt;</code> or <code>Fail&lt;never, NonNullable&lt;E&gt;&gt;</code>.</li></ul></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>fn</code> is not a function; when <code>fn</code> or <code>mapError</code> is not a function, or <code>mapError</code> returns nullish.</li><li><code>Panic</code> — when <code>fn</code> throws or rejects with a <code>Panic</code>; when <code>fn</code> throws a <code>Panic</code> or <code>mapError</code> throws.</li></ul></div>

### tryCatchSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> tryCatchSync&lt;T&gt;(
  fn: () =&gt; T <span class="vael-tok-kw">extends</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">PromiseLike</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; ? <span class="vael-tok-kw">never</span> : T,
): <a class="vael-type-link" href="#result">Result</a>&lt;T, import(<span class="vael-tok-str">&quot;vael:error&quot;</span>).UnhandledError&gt;;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> tryCatchSync&lt;T, E&gt;(
  fn: () =&gt; T <span class="vael-tok-kw">extends</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">PromiseLike</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; ? <span class="vael-tok-kw">never</span> : T,
  mapError: (thrown: <span class="vael-tok-kw">unknown</span>) =&gt; NonNullable&lt;E&gt;,
): <a class="vael-type-link" href="#result">Result</a>&lt;T, NonNullable&lt;E&gt;&gt;;</code></pre>

Synchronous error boundary: execute `fn()` synchronously and convert thrown
values into `Fail<never, UnhandledError>`.

Rejects `Promise`/`PromiseLike` return values at both compile time and
runtime, and propagates `Panic` defects by throwing `Panic`.

Synchronous error boundary with custom `mapError` error mapping.

Rejects `Promise`/`PromiseLike` return values at both compile time and
runtime, and propagates `Panic` defects and `mapError` throws as `Panic`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>fn</code></td><td><code class="vael-type-inline">() =&gt; T <span class="vael-tok-kw">extends</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">PromiseLike</a>&lt;<span class="vael-tok-kw">unknown</span>&gt; ? <span class="vael-tok-kw">never</span> : T</code></td><td>Synchronous operation to execute (must not return a <code>PromiseLike</code>).</td></tr><tr><td><code>mapError</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">(thrown: <span class="vael-tok-kw">unknown</span>) =&gt; NonNullable&lt;E&gt;</code></td><td>Mapper converting thrown values to non-nullish typed error <code>NonNullable&lt;E&gt;</code>.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><ul class="vael-api-throws"><li><code class="vael-type-inline"><a class="vael-type-link" href="#result">Result</a>&lt;T, import(<span class="vael-tok-str">&quot;vael:error&quot;</span>).UnhandledError&gt;</code> — <code>Ok&lt;T&gt;</code> or <code>Fail&lt;never, UnhandledError&gt;</code>.</li><li><code class="vael-type-inline"><a class="vael-type-link" href="#result">Result</a>&lt;T, NonNullable&lt;E&gt;&gt;</code> — <code>Ok&lt;T&gt;</code> or <code>Fail&lt;never, NonNullable&lt;E&gt;&gt;</code>.</li></ul></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>fn</code> is not a function; when <code>fn</code> or <code>mapError</code> is not a function, or <code>mapError</code> returns nullish.</li><li><code>Panic</code> — when <code>fn</code> returns a <code>PromiseLike</code> or throws a <code>Panic</code>; when <code>fn</code> returns a <code>PromiseLike</code>, throws <code>Panic</code>, or <code>mapError</code> throws.</li></ul></div>

### gen

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> gen&lt;Yield <span class="vael-tok-kw">extends</span> <a class="vael-type-link" href="#genyield">GenYield</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;, Return <span class="vael-tok-kw">extends</span> <a class="vael-type-link" href="#result">Result</a>&lt;<span class="vael-tok-kw">unknown</span>, <span class="vael-tok-kw">unknown</span>&gt;&gt;(
  body: ($: <a class="vael-type-link" href="#stephelper">StepHelper</a>) =&gt; Generator&lt;Yield, Return, <span class="vael-tok-kw">unknown</span>&gt;,
): <a class="vael-type-link" href="#result">Result</a>&lt;
  Return <span class="vael-tok-kw">extends</span> <a class="vael-type-link" href="#result">Result</a>&lt;<span class="vael-tok-kw">infer</span> T, <span class="vael-tok-kw">unknown</span>&gt; ? T : <span class="vael-tok-kw">never</span>,
  (Yield <span class="vael-tok-kw">extends</span> <a class="vael-type-link" href="#genyield">GenYield</a>&lt;<span class="vael-tok-kw">infer</span> YE&gt; ? YE : <span class="vael-tok-kw">never</span>) | (Return <span class="vael-tok-kw">extends</span> <a class="vael-type-link" href="#result">Result</a>&lt;<span class="vael-tok-kw">unknown</span>, <span class="vael-tok-kw">infer</span> RE&gt; ? RE : <span class="vael-tok-kw">never</span>)
&gt;;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> gen&lt;Yield <span class="vael-tok-kw">extends</span> <a class="vael-type-link" href="#genyield">GenYield</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;, Return <span class="vael-tok-kw">extends</span> <a class="vael-type-link" href="#result">Result</a>&lt;<span class="vael-tok-kw">unknown</span>, <span class="vael-tok-kw">unknown</span>&gt;&gt;(
  body: ($: <a class="vael-type-link" href="#stephelper">StepHelper</a>) =&gt; AsyncGenerator&lt;Yield, Return, <span class="vael-tok-kw">unknown</span>&gt;,
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;
  <a class="vael-type-link" href="#result">Result</a>&lt;
    Return <span class="vael-tok-kw">extends</span> <a class="vael-type-link" href="#result">Result</a>&lt;<span class="vael-tok-kw">infer</span> T, <span class="vael-tok-kw">unknown</span>&gt; ? T : <span class="vael-tok-kw">never</span>,
    (Yield <span class="vael-tok-kw">extends</span> <a class="vael-type-link" href="#genyield">GenYield</a>&lt;<span class="vael-tok-kw">infer</span> YE&gt; ? YE : <span class="vael-tok-kw">never</span>) | (Return <span class="vael-tok-kw">extends</span> <a class="vael-type-link" href="#result">Result</a>&lt;<span class="vael-tok-kw">unknown</span>, <span class="vael-tok-kw">infer</span> RE&gt; ? RE : <span class="vael-tok-kw">never</span>)
  &gt;
&gt;;</code></pre>

Run a synchronous generator (`function* ($)`) with deterministic
short-circuiting and resource cleanup (`finally`, `using`).

Unhandled throws and non-`step($)` yields trigger `iter.return()` cleanup
and throw `Panic`.

Run an async generator (`async function* ($)`) with deterministic
short-circuiting and resource cleanup (`finally`, `using`, `await using`).

Unhandled throws/rejections and non-`step($)` yields trigger
`await iter.return()` cleanup and reject with `Panic`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>body</code></td><td><code class="vael-type-inline">($: <a class="vael-type-link" href="#stephelper">StepHelper</a>) =&gt; Generator&lt;Yield, Return, <span class="vael-tok-kw">unknown</span>&gt; | ($: <a class="vael-type-link" href="#stephelper">StepHelper</a>) =&gt; AsyncGenerator&lt;Yield, Return, <span class="vael-tok-kw">unknown</span>&gt;</code></td><td>Async generator function receiving the <code>step</code> (<code>$</code>) adapter and returning a <code>Result</code>.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><ul class="vael-api-throws"><li><code class="vael-type-inline"><a class="vael-type-link" href="#result">Result</a>&lt;
    Return <span class="vael-tok-kw">extends</span> <a class="vael-type-link" href="#result">Result</a>&lt;<span class="vael-tok-kw">infer</span> T, <span class="vael-tok-kw">unknown</span>&gt; ? T : <span class="vael-tok-kw">never</span>,
    (Yield <span class="vael-tok-kw">extends</span> <a class="vael-type-link" href="#genyield">GenYield</a>&lt;<span class="vael-tok-kw">infer</span> YE&gt; ? YE : <span class="vael-tok-kw">never</span>) | (Return <span class="vael-tok-kw">extends</span> <a class="vael-type-link" href="#result">Result</a>&lt;<span class="vael-tok-kw">unknown</span>, <span class="vael-tok-kw">infer</span> RE&gt; ? RE : <span class="vael-tok-kw">never</span>)
  &gt;</code> — Final <code>Result</code> combining yielded and returned error types.</li><li><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;
    <a class="vael-type-link" href="#result">Result</a>&lt;
      Return <span class="vael-tok-kw">extends</span> <a class="vael-type-link" href="#result">Result</a>&lt;<span class="vael-tok-kw">infer</span> T, <span class="vael-tok-kw">unknown</span>&gt; ? T : <span class="vael-tok-kw">never</span>,
      (Yield <span class="vael-tok-kw">extends</span> <a class="vael-type-link" href="#genyield">GenYield</a>&lt;<span class="vael-tok-kw">infer</span> YE&gt; ? YE : <span class="vael-tok-kw">never</span>) | (Return <span class="vael-tok-kw">extends</span> <a class="vael-type-link" href="#result">Result</a>&lt;<span class="vael-tok-kw">unknown</span>, <span class="vael-tok-kw">infer</span> RE&gt; ? RE : <span class="vael-tok-kw">never</span>)
    &gt;
  &gt;</code> — Promise resolving to the final <code>Result</code> combining yielded and returned error types.</li></ul></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>body</code> is not a function.</li><li><code>Panic</code> — when <code>body</code> does not return a generator, yields outside <code>$</code>, throws, or returns a non-<code>Result</code>; when <code>body</code> fails to return an async generator or violates generator invariants.</li></ul></div>

### all

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> all&lt;<span class="vael-tok-kw">const</span> T <span class="vael-tok-kw">extends</span> <span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#asyncresulttaskfn">AsyncResultTaskFn</a>&lt;<span class="vael-tok-kw">unknown</span>, <span class="vael-tok-kw">unknown</span>&gt;[]&gt;(
  tasks: T,
  options?: {
    <span class="vael-tok-kw">readonly</span> concurrency?: <span class="vael-tok-kw">number</span>;
    <span class="vael-tok-kw">readonly</span> signal?: import(<span class="vael-tok-str">&quot;vael:concurrency&quot;</span>).AbortSignalLike;
  },
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#result">Result</a>&lt;<a class="vael-type-link" href="#allfnoktuple">AllFnOkTuple</a>&lt;T&gt;, <a class="vael-type-link" href="#allfnerrunion">AllFnErrUnion</a>&lt;T&gt;&gt;&gt;;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> all&lt;<span class="vael-tok-kw">const</span> T <span class="vael-tok-kw">extends</span> <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <a class="vael-type-link" href="#asyncresulttaskfn">AsyncResultTaskFn</a>&lt;<span class="vael-tok-kw">unknown</span>, <span class="vael-tok-kw">unknown</span>&gt;&gt;&gt;(
  tasks: T,
  options?: {
    <span class="vael-tok-kw">readonly</span> concurrency?: <span class="vael-tok-kw">number</span>;
    <span class="vael-tok-kw">readonly</span> signal?: import(<span class="vael-tok-str">&quot;vael:concurrency&quot;</span>).AbortSignalLike;
  },
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;
  <a class="vael-type-link" href="#result">Result</a>&lt;
    { -<span class="vael-tok-kw">readonly</span> [K in <span class="vael-tok-kw">keyof</span> T]: T[K] <span class="vael-tok-kw">extends</span> <a class="vael-type-link" href="#asyncresulttaskfn">AsyncResultTaskFn</a>&lt;<span class="vael-tok-kw">infer</span> V, <span class="vael-tok-kw">unknown</span>&gt; ? V : <span class="vael-tok-kw">never</span> },
    { [K in <span class="vael-tok-kw">keyof</span> T]: T[K] <span class="vael-tok-kw">extends</span> <a class="vael-type-link" href="#asyncresulttaskfn">AsyncResultTaskFn</a>&lt;<span class="vael-tok-kw">unknown</span>, <span class="vael-tok-kw">infer</span> E&gt; ? E : <span class="vael-tok-kw">never</span> }[<span class="vael-tok-kw">keyof</span> T]
  &gt;
&gt;;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> all&lt;T, E&gt;(
  tasks: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Iteration_protocols" target="_blank" rel="noopener">Iterable</a>&lt;<a class="vael-type-link" href="#asyncresulttaskfn">AsyncResultTaskFn</a>&lt;T, E&gt;&gt;,
  options?: {
    <span class="vael-tok-kw">readonly</span> concurrency?: <span class="vael-tok-kw">number</span>;
    <span class="vael-tok-kw">readonly</span> signal?: import(<span class="vael-tok-str">&quot;vael:concurrency&quot;</span>).AbortSignalLike;
  },
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#result">Result</a>&lt;T[], E&gt;&gt;;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> all&lt;<span class="vael-tok-kw">const</span> T <span class="vael-tok-kw">extends</span> <span class="vael-tok-kw">readonly</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">PromiseLike</a>&lt;<a class="vael-type-link" href="#result">Result</a>&lt;<span class="vael-tok-kw">unknown</span>, <span class="vael-tok-kw">unknown</span>&gt;&gt;[]&gt;(
  promises: T,
  options?: {
    <span class="vael-tok-kw">readonly</span> signal?: import(<span class="vael-tok-str">&quot;vael:concurrency&quot;</span>).AbortSignalLike;
    <span class="vael-tok-kw">readonly</span> concurrency?: <span class="vael-tok-kw">never</span>;
  },
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#result">Result</a>&lt;<a class="vael-type-link" href="#allpromiseoktuple">AllPromiseOkTuple</a>&lt;T&gt;, <a class="vael-type-link" href="#allpromiseerrunion">AllPromiseErrUnion</a>&lt;T&gt;&gt;&gt;;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> all&lt;<span class="vael-tok-kw">const</span> T <span class="vael-tok-kw">extends</span> <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">PromiseLike</a>&lt;<a class="vael-type-link" href="#result">Result</a>&lt;<span class="vael-tok-kw">unknown</span>, <span class="vael-tok-kw">unknown</span>&gt;&gt;&gt;&gt;(
  promises: T,
  options?: {
    <span class="vael-tok-kw">readonly</span> signal?: import(<span class="vael-tok-str">&quot;vael:concurrency&quot;</span>).AbortSignalLike;
    <span class="vael-tok-kw">readonly</span> concurrency?: <span class="vael-tok-kw">never</span>;
  },
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;
  <a class="vael-type-link" href="#result">Result</a>&lt;
    { -<span class="vael-tok-kw">readonly</span> [K in <span class="vael-tok-kw">keyof</span> T]: T[K] <span class="vael-tok-kw">extends</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">PromiseLike</a>&lt;<a class="vael-type-link" href="#result">Result</a>&lt;<span class="vael-tok-kw">infer</span> V, <span class="vael-tok-kw">unknown</span>&gt;&gt; ? V : <span class="vael-tok-kw">never</span> },
    { [K in <span class="vael-tok-kw">keyof</span> T]: T[K] <span class="vael-tok-kw">extends</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">PromiseLike</a>&lt;<a class="vael-type-link" href="#result">Result</a>&lt;<span class="vael-tok-kw">unknown</span>, <span class="vael-tok-kw">infer</span> E&gt;&gt; ? E : <span class="vael-tok-kw">never</span> }[<span class="vael-tok-kw">keyof</span> T]
  &gt;
&gt;;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> all&lt;T, E&gt;(
  promises: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Iteration_protocols" target="_blank" rel="noopener">Iterable</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">PromiseLike</a>&lt;<a class="vael-type-link" href="#result">Result</a>&lt;T, E&gt;&gt;&gt;,
  options?: {
    <span class="vael-tok-kw">readonly</span> signal?: import(<span class="vael-tok-str">&quot;vael:concurrency&quot;</span>).AbortSignalLike;
    <span class="vael-tok-kw">readonly</span> concurrency?: <span class="vael-tok-kw">never</span>;
  },
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#result">Result</a>&lt;T[], E&gt;&gt;;</code></pre>

Run a tuple of lazy `Result` task functions concurrently and combine results,
short-circuiting and cancelling siblings on the first `Fail`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>all(tasks, options?)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>tasks</code></td><td><code class="vael-type-inline">T</code></td><td>Tuple of lazy task functions returning <code>Result</code> or <code>PromiseLike&lt;Result&gt;</code>.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">{
      <span class="vael-tok-kw">readonly</span> concurrency?: <span class="vael-tok-kw">number</span>;
      <span class="vael-tok-kw">readonly</span> signal?: import(<span class="vael-tok-str">&quot;vael:concurrency&quot;</span>).AbortSignalLike;
    }</code></td><td>Optional <code>concurrency</code> cap and <code>signal</code>.</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#result">Result</a>&lt;<a class="vael-type-link" href="#allfnoktuple">AllFnOkTuple</a>&lt;T&gt;, <a class="vael-type-link" href="#allfnerrunion">AllFnErrUnion</a>&lt;T&gt;&gt;&gt;</code> — Promise resolving to <code>Ok</code> of tuple values or the first <code>Fail</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>all(tasks, options?)</code></div><p>Run a plain record of lazy <code>Result</code> task functions concurrently and combine results, short-circuiting and cancelling siblings on the first <code>Fail</code>.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>tasks</code></td><td><code class="vael-type-inline">T</code></td><td>Plain object mapping keys to lazy task functions.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">{
      <span class="vael-tok-kw">readonly</span> concurrency?: <span class="vael-tok-kw">number</span>;
      <span class="vael-tok-kw">readonly</span> signal?: import(<span class="vael-tok-str">&quot;vael:concurrency&quot;</span>).AbortSignalLike;
    }</code></td><td>Optional <code>concurrency</code> cap and <code>signal</code>.</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;
    <a class="vael-type-link" href="#result">Result</a>&lt;
      { -<span class="vael-tok-kw">readonly</span> [K in <span class="vael-tok-kw">keyof</span> T]: T[K] <span class="vael-tok-kw">extends</span> <a class="vael-type-link" href="#asyncresulttaskfn">AsyncResultTaskFn</a>&lt;<span class="vael-tok-kw">infer</span> V, <span class="vael-tok-kw">unknown</span>&gt; ? V : <span class="vael-tok-kw">never</span> },
      { [K in <span class="vael-tok-kw">keyof</span> T]: T[K] <span class="vael-tok-kw">extends</span> <a class="vael-type-link" href="#asyncresulttaskfn">AsyncResultTaskFn</a>&lt;<span class="vael-tok-kw">unknown</span>, <span class="vael-tok-kw">infer</span> E&gt; ? E : <span class="vael-tok-kw">never</span> }[<span class="vael-tok-kw">keyof</span> T]
    &gt;
  &gt;</code> — Promise resolving to <code>Ok</code> of mapped record values or the first <code>Fail</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 3 — <code>all(tasks, options?)</code></div><p>Run an iterable of lazy <code>Result</code> task functions concurrently and combine results, short-circuiting and cancelling siblings on the first <code>Fail</code>.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>tasks</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Iteration_protocols" target="_blank" rel="noopener">Iterable</a>&lt;<a class="vael-type-link" href="#asyncresulttaskfn">AsyncResultTaskFn</a>&lt;T, E&gt;&gt;</code></td><td>Iterable of lazy task functions.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">{
      <span class="vael-tok-kw">readonly</span> concurrency?: <span class="vael-tok-kw">number</span>;
      <span class="vael-tok-kw">readonly</span> signal?: import(<span class="vael-tok-str">&quot;vael:concurrency&quot;</span>).AbortSignalLike;
    }</code></td><td>Optional <code>concurrency</code> cap and <code>signal</code>.</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#result">Result</a>&lt;T[], E&gt;&gt;</code> — Promise resolving to <code>Ok&lt;T[]&gt;</code> or the first <code>Fail&lt;never, E&gt;</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 4 — <code>all(promises, options?)</code></div><p>Await a tuple of pre-started <code>PromiseLike&lt;Result&gt;</code> values, short-circuiting on the first <code>Fail</code>.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>promises</code></td><td><code class="vael-type-inline">T</code></td><td>Tuple of <code>PromiseLike&lt;Result&gt;</code> values.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">{
      <span class="vael-tok-kw">readonly</span> signal?: import(<span class="vael-tok-str">&quot;vael:concurrency&quot;</span>).AbortSignalLike;
      <span class="vael-tok-kw">readonly</span> concurrency?: <span class="vael-tok-kw">never</span>;
    }</code></td><td>Optional cancellation <code>signal</code> (<code>concurrency</code> is disallowed).</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#result">Result</a>&lt;<a class="vael-type-link" href="#allpromiseoktuple">AllPromiseOkTuple</a>&lt;T&gt;, <a class="vael-type-link" href="#allpromiseerrunion">AllPromiseErrUnion</a>&lt;T&gt;&gt;&gt;</code> — Promise resolving to <code>Ok</code> of tuple values or the first <code>Fail</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 5 — <code>all(promises, options?)</code></div><p>Await a plain record of pre-started <code>PromiseLike&lt;Result&gt;</code> values, short-circuiting on the first <code>Fail</code>.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>promises</code></td><td><code class="vael-type-inline">T</code></td><td>Plain object mapping keys to <code>PromiseLike&lt;Result&gt;</code> values.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">{
      <span class="vael-tok-kw">readonly</span> signal?: import(<span class="vael-tok-str">&quot;vael:concurrency&quot;</span>).AbortSignalLike;
      <span class="vael-tok-kw">readonly</span> concurrency?: <span class="vael-tok-kw">never</span>;
    }</code></td><td>Optional cancellation <code>signal</code> (<code>concurrency</code> is disallowed).</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;
    <a class="vael-type-link" href="#result">Result</a>&lt;
      { -<span class="vael-tok-kw">readonly</span> [K in <span class="vael-tok-kw">keyof</span> T]: T[K] <span class="vael-tok-kw">extends</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">PromiseLike</a>&lt;<a class="vael-type-link" href="#result">Result</a>&lt;<span class="vael-tok-kw">infer</span> V, <span class="vael-tok-kw">unknown</span>&gt;&gt; ? V : <span class="vael-tok-kw">never</span> },
      { [K in <span class="vael-tok-kw">keyof</span> T]: T[K] <span class="vael-tok-kw">extends</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">PromiseLike</a>&lt;<a class="vael-type-link" href="#result">Result</a>&lt;<span class="vael-tok-kw">unknown</span>, <span class="vael-tok-kw">infer</span> E&gt;&gt; ? E : <span class="vael-tok-kw">never</span> }[<span class="vael-tok-kw">keyof</span> T]
    &gt;
  &gt;</code> — Promise resolving to <code>Ok</code> of mapped record values or the first <code>Fail</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 6 — <code>all(promises, options?)</code></div><p>Await an iterable of pre-started <code>PromiseLike&lt;Result&gt;</code> values, short-circuiting on the first <code>Fail</code>.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>promises</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Iteration_protocols" target="_blank" rel="noopener">Iterable</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">PromiseLike</a>&lt;<a class="vael-type-link" href="#result">Result</a>&lt;T, E&gt;&gt;&gt;</code></td><td>Iterable of <code>PromiseLike&lt;Result&gt;</code> values.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">{
      <span class="vael-tok-kw">readonly</span> signal?: import(<span class="vael-tok-str">&quot;vael:concurrency&quot;</span>).AbortSignalLike;
      <span class="vael-tok-kw">readonly</span> concurrency?: <span class="vael-tok-kw">never</span>;
    }</code></td><td>Optional cancellation <code>signal</code> (<code>concurrency</code> is disallowed).</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#result">Result</a>&lt;T[], E&gt;&gt;</code> — Promise resolving to <code>Ok&lt;T[]&gt;</code> or the first <code>Fail&lt;never, E&gt;</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when inputs mix tasks and promises or options are invalid.</li><li><code>RangeError</code> — when <code>concurrency</code> is not a positive integer or <code>Infinity</code>.</li><li><code>Panic</code> — when a task throws/rejects or resolves to a non-<code>Result</code>.</li></ul></div>

### allSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> allSync&lt;<span class="vael-tok-kw">const</span> T <span class="vael-tok-kw">extends</span> <span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#result">Result</a>&lt;<span class="vael-tok-kw">unknown</span>, <span class="vael-tok-kw">unknown</span>&gt;[]&gt;(
  results: T,
): <a class="vael-type-link" href="#result">Result</a>&lt;<a class="vael-type-link" href="#alloktuple">AllOkTuple</a>&lt;T&gt;, <a class="vael-type-link" href="#allerrunion">AllErrUnion</a>&lt;T&gt;&gt;;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> allSync&lt;<span class="vael-tok-kw">const</span> T <span class="vael-tok-kw">extends</span> <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <a class="vael-type-link" href="#result">Result</a>&lt;<span class="vael-tok-kw">unknown</span>, <span class="vael-tok-kw">unknown</span>&gt;&gt;&gt;(
  results: T,
): <a class="vael-type-link" href="#result">Result</a>&lt;
  { -<span class="vael-tok-kw">readonly</span> [K in <span class="vael-tok-kw">keyof</span> T]: T[K] <span class="vael-tok-kw">extends</span> <a class="vael-type-link" href="#result">Result</a>&lt;<span class="vael-tok-kw">infer</span> V, <span class="vael-tok-kw">unknown</span>&gt; ? V : <span class="vael-tok-kw">never</span> },
  { [K in <span class="vael-tok-kw">keyof</span> T]: T[K] <span class="vael-tok-kw">extends</span> <a class="vael-type-link" href="#result">Result</a>&lt;<span class="vael-tok-kw">unknown</span>, <span class="vael-tok-kw">infer</span> E&gt; ? E : <span class="vael-tok-kw">never</span> }[<span class="vael-tok-kw">keyof</span> T]
&gt;;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> allSync&lt;T, E&gt;(results: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Iteration_protocols" target="_blank" rel="noopener">Iterable</a>&lt;<a class="vael-type-link" href="#result">Result</a>&lt;T, E&gt;&gt;): <a class="vael-type-link" href="#result">Result</a>&lt;T[], E&gt;;</code></pre>

Synchronously combine a tuple or array of `Result` values, short-circuiting
on the first `Fail`.

Synchronously combine a plain record of `Result` values, short-circuiting
on the first `Fail`.

Synchronously combine an iterable of `Result` values, short-circuiting on
the first `Fail`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>results</code></td><td><code class="vael-type-inline">T | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Iteration_protocols" target="_blank" rel="noopener">Iterable</a>&lt;<a class="vael-type-link" href="#result">Result</a>&lt;T, E&gt;&gt;</code></td><td>Tuple or array of <code>Result</code> instances; Plain object mapping keys to <code>Result</code> instances; Iterable of <code>Result</code> instances.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><ul class="vael-api-throws"><li><code class="vael-type-inline"><a class="vael-type-link" href="#result">Result</a>&lt;<a class="vael-type-link" href="#alloktuple">AllOkTuple</a>&lt;T&gt;, <a class="vael-type-link" href="#allerrunion">AllErrUnion</a>&lt;T&gt;&gt;</code> — <code>Ok</code> containing the mapped tuple/array of values, or the first <code>Fail</code>.</li><li><code class="vael-type-inline"><a class="vael-type-link" href="#result">Result</a>&lt;
    { -<span class="vael-tok-kw">readonly</span> [K in <span class="vael-tok-kw">keyof</span> T]: T[K] <span class="vael-tok-kw">extends</span> <a class="vael-type-link" href="#result">Result</a>&lt;<span class="vael-tok-kw">infer</span> V, <span class="vael-tok-kw">unknown</span>&gt; ? V : <span class="vael-tok-kw">never</span> },
    { [K in <span class="vael-tok-kw">keyof</span> T]: T[K] <span class="vael-tok-kw">extends</span> <a class="vael-type-link" href="#result">Result</a>&lt;<span class="vael-tok-kw">unknown</span>, <span class="vael-tok-kw">infer</span> E&gt; ? E : <span class="vael-tok-kw">never</span> }[<span class="vael-tok-kw">keyof</span> T]
  &gt;</code> — <code>Ok</code> containing the mapped record of values, or the first <code>Fail</code>.</li><li><code class="vael-type-inline"><a class="vael-type-link" href="#result">Result</a>&lt;T[], E&gt;</code> — <code>Ok&lt;T[]&gt;</code> or the first <code>Fail&lt;never, E&gt;</code>.</li></ul></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>results</code> is invalid or contains a non-<code>Result</code>; when <code>results</code> is not a plain record or a property is not a <code>Result</code>; when <code>results</code> is not iterable or contains a non-<code>Result</code>.</li></ul></div>

### allSettled

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> allSettled&lt;T, E&gt;(
  tasks: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Iteration_protocols" target="_blank" rel="noopener">Iterable</a>&lt;<a class="vael-type-link" href="#asyncresulttaskfn">AsyncResultTaskFn</a>&lt;T, E&gt;&gt;,
  options?: {
    <span class="vael-tok-kw">readonly</span> concurrency?: <span class="vael-tok-kw">number</span>;
    <span class="vael-tok-kw">readonly</span> signal?: import(<span class="vael-tok-str">&quot;vael:concurrency&quot;</span>).AbortSignalLike;
  },
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#result">Result</a>&lt;T, E&gt;[]&gt;;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> allSettled&lt;T, E&gt;(
  promises: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Iteration_protocols" target="_blank" rel="noopener">Iterable</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">PromiseLike</a>&lt;<a class="vael-type-link" href="#result">Result</a>&lt;T, E&gt;&gt;&gt;,
  options?: {
    <span class="vael-tok-kw">readonly</span> signal?: import(<span class="vael-tok-str">&quot;vael:concurrency&quot;</span>).AbortSignalLike;
    <span class="vael-tok-kw">readonly</span> concurrency?: <span class="vael-tok-kw">never</span>;
  },
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#result">Result</a>&lt;T, E&gt;[]&gt;;</code></pre>

Run an iterable of lazy `Result` task functions concurrently without
short-circuiting on `Fail`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>allSettled(tasks, options?)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>tasks</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Iteration_protocols" target="_blank" rel="noopener">Iterable</a>&lt;<a class="vael-type-link" href="#asyncresulttaskfn">AsyncResultTaskFn</a>&lt;T, E&gt;&gt;</code></td><td>Iterable of lazy task functions.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">{
      <span class="vael-tok-kw">readonly</span> concurrency?: <span class="vael-tok-kw">number</span>;
      <span class="vael-tok-kw">readonly</span> signal?: import(<span class="vael-tok-str">&quot;vael:concurrency&quot;</span>).AbortSignalLike;
    }</code></td><td>Optional <code>concurrency</code> cap and <code>signal</code>.</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#result">Result</a>&lt;T, E&gt;[]&gt;</code> — Promise resolving to an array of <code>Result&lt;T, E&gt;</code> in input order.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>allSettled(promises, options?)</code></div><p>Await an iterable of pre-started <code>PromiseLike&lt;Result&gt;</code> values without short-circuiting on <code>Fail</code>.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>promises</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Iteration_protocols" target="_blank" rel="noopener">Iterable</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">PromiseLike</a>&lt;<a class="vael-type-link" href="#result">Result</a>&lt;T, E&gt;&gt;&gt;</code></td><td>Iterable of <code>PromiseLike&lt;Result&gt;</code> values.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">{
      <span class="vael-tok-kw">readonly</span> signal?: import(<span class="vael-tok-str">&quot;vael:concurrency&quot;</span>).AbortSignalLike;
      <span class="vael-tok-kw">readonly</span> concurrency?: <span class="vael-tok-kw">never</span>;
    }</code></td><td>Optional cancellation <code>signal</code> (<code>concurrency</code> is disallowed).</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#result">Result</a>&lt;T, E&gt;[]&gt;</code> — Promise resolving to an array of <code>Result&lt;T, E&gt;</code> in input order.</div></div>

### allSettledSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> allSettledSync&lt;T, E&gt;(results: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Iteration_protocols" target="_blank" rel="noopener">Iterable</a>&lt;<a class="vael-type-link" href="#result">Result</a>&lt;T, E&gt;&gt;): <a class="vael-type-link" href="#result">Result</a>&lt;T, E&gt;[];</code></pre>

Synchronously collect all `Result` entries from an iterable without
short-circuiting.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>results</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Iteration_protocols" target="_blank" rel="noopener">Iterable</a>&lt;<a class="vael-type-link" href="#result">Result</a>&lt;T, E&gt;&gt;</code></td><td>Iterable of <code>Result</code> instances.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#result">Result</a>&lt;T, E&gt;[]</code> — Array of <code>Result&lt;T, E&gt;</code> entries in input order.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>results</code> is not iterable or contains a non-<code>Result</code>.</li></ul></div>

### partition

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> partition&lt;T, E&gt;(
  tasks: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Iteration_protocols" target="_blank" rel="noopener">Iterable</a>&lt;<a class="vael-type-link" href="#asyncresulttaskfn">AsyncResultTaskFn</a>&lt;T, E&gt;&gt;,
  options?: {
    <span class="vael-tok-kw">readonly</span> concurrency?: <span class="vael-tok-kw">number</span>;
    <span class="vael-tok-kw">readonly</span> signal?: import(<span class="vael-tok-str">&quot;vael:concurrency&quot;</span>).AbortSignalLike;
  },
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;{ <span class="vael-tok-kw">readonly</span> ok: T[]; <span class="vael-tok-kw">readonly</span> errors: E[] }&gt;;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> partition&lt;T, E&gt;(
  promises: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Iteration_protocols" target="_blank" rel="noopener">Iterable</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">PromiseLike</a>&lt;<a class="vael-type-link" href="#result">Result</a>&lt;T, E&gt;&gt;&gt;,
  options?: {
    <span class="vael-tok-kw">readonly</span> signal?: import(<span class="vael-tok-str">&quot;vael:concurrency&quot;</span>).AbortSignalLike;
    <span class="vael-tok-kw">readonly</span> concurrency?: <span class="vael-tok-kw">never</span>;
  },
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;{ <span class="vael-tok-kw">readonly</span> ok: T[]; <span class="vael-tok-kw">readonly</span> errors: E[] }&gt;;</code></pre>

Run an iterable of lazy `Result` task functions concurrently and partition
their settled outcomes into `{ ok, errors }`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>partition(tasks, options?)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>tasks</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Iteration_protocols" target="_blank" rel="noopener">Iterable</a>&lt;<a class="vael-type-link" href="#asyncresulttaskfn">AsyncResultTaskFn</a>&lt;T, E&gt;&gt;</code></td><td>Iterable of lazy task functions.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">{
      <span class="vael-tok-kw">readonly</span> concurrency?: <span class="vael-tok-kw">number</span>;
      <span class="vael-tok-kw">readonly</span> signal?: import(<span class="vael-tok-str">&quot;vael:concurrency&quot;</span>).AbortSignalLike;
    }</code></td><td>Optional <code>concurrency</code> cap and <code>signal</code>.</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;{ <span class="vael-tok-kw">readonly</span> ok: T[]; <span class="vael-tok-kw">readonly</span> errors: E[] }&gt;</code> — Promise resolving to <code>{ readonly ok: T[]; readonly errors: E[] }</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>partition(promises, options?)</code></div><p>Await an iterable of pre-started <code>PromiseLike&lt;Result&gt;</code> values and partition their settled outcomes into <code>{ ok, errors }</code>.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>promises</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Iteration_protocols" target="_blank" rel="noopener">Iterable</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">PromiseLike</a>&lt;<a class="vael-type-link" href="#result">Result</a>&lt;T, E&gt;&gt;&gt;</code></td><td>Iterable of <code>PromiseLike&lt;Result&gt;</code> values.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">{
      <span class="vael-tok-kw">readonly</span> signal?: import(<span class="vael-tok-str">&quot;vael:concurrency&quot;</span>).AbortSignalLike;
      <span class="vael-tok-kw">readonly</span> concurrency?: <span class="vael-tok-kw">never</span>;
    }</code></td><td>Optional cancellation <code>signal</code> (<code>concurrency</code> is disallowed).</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;{ <span class="vael-tok-kw">readonly</span> ok: T[]; <span class="vael-tok-kw">readonly</span> errors: E[] }&gt;</code> — Promise resolving to <code>{ readonly ok: T[]; readonly errors: E[] }</code>.</div></div>

### partitionSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> partitionSync&lt;T, E&gt;(
  results: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Iteration_protocols" target="_blank" rel="noopener">Iterable</a>&lt;<a class="vael-type-link" href="#result">Result</a>&lt;T, E&gt;&gt;,
): { <span class="vael-tok-kw">readonly</span> ok: T[]; <span class="vael-tok-kw">readonly</span> errors: E[] };</code></pre>

Synchronously partition an iterable of `Result` values into `{ ok, errors }`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>results</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Iteration_protocols" target="_blank" rel="noopener">Iterable</a>&lt;<a class="vael-type-link" href="#result">Result</a>&lt;T, E&gt;&gt;</code></td><td>Iterable of <code>Result</code> instances.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">{ <span class="vael-tok-kw">readonly</span> ok: T[]; <span class="vael-tok-kw">readonly</span> errors: E[] }</code> — Object containing <code>ok</code> values and <code>errors</code> in input order.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>results</code> is not iterable or contains a non-<code>Result</code>.</li></ul></div>

## Classes

### ResultError

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> ResultError <span class="vael-tok-kw">extends</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> {
  <span class="vael-tok-kw">constructor</span>(message?: <span class="vael-tok-kw">string</span>, options?: ErrorOptions);
  <span class="vael-tok-kw">override</span> <span class="vael-tok-kw">readonly</span> name: <span class="vael-tok-str">&quot;ResultError&quot;</span>;
  <span class="vael-tok-kw">readonly</span> code: <span class="vael-tok-str">&quot;VAEL_RESULTS_FAILED&quot;</span>;
}</code></pre>

Error thrown when unwrapping a failed `Result` carrying a non-`Error`
payload (`.value` or `.valueOrThrow()`) or when `.valueOrThrow(message)`
fails.

Carries `name = "ResultError"` and `code = "VAEL_RESULTS_FAILED"`.
<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code><span class="vael-tok-kw">constructor</span>(message?: <span class="vael-tok-kw">string</span>, options?: ErrorOptions);</code></pre>

Construct a `ResultError` with optional message and `cause`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>message</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Error message (defaults to <code>&quot;Result failed&quot;</code>).</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">ErrorOptions</code></td><td>Standard <code>ErrorOptions</code> (for example <code>{ cause }</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>options</code> is provided and not an object.</li></ul></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>name</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;ResultError&quot;</span></code></td><td>Error class name (<code>&quot;ResultError&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr><tr><td><code>code</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;VAEL_RESULTS_FAILED&quot;</span></code></td><td>Machine-readable error code (<code>&quot;VAEL_RESULTS_FAILED&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr></tbody></table></div>

### Ok

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> Ok&lt;T, E = <span class="vael-tok-kw">never</span>&gt; {
  <span class="vael-tok-kw">constructor</span>(value: T);
  <span class="vael-tok-kw">readonly</span> ok: <span class="vael-tok-kw">true</span>;
  <span class="vael-tok-kw">readonly</span> failed: <span class="vael-tok-kw">false</span>;
  <span class="vael-tok-kw">readonly</span> status: <span class="vael-tok-str">&quot;ok&quot;</span>;
  <span class="vael-tok-kw">readonly</span> value: T;
  <span class="vael-tok-kw">readonly</span> error: <span class="vael-tok-kw">undefined</span>;
  <span class="vael-tok-kw">readonly</span> tuple: <span class="vael-tok-kw">readonly</span> [<span class="vael-tok-kw">null</span>, T];
  [Symbol.iterator](): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator" target="_blank" rel="noopener">IterableIterator</a>&lt;<span class="vael-tok-kw">null</span> | T&gt;;
  valueOr&lt;U&gt;(
      fallback: ((error: E) =&gt; U) | (U <span class="vael-tok-kw">extends</span> (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">unknown</span> ? <span class="vael-tok-kw">never</span> : U),
    ): T;
  valueOrThrow(messageOrMapError?: <span class="vael-tok-kw">string</span> | ((error: E) =&gt; <span class="vael-tok-kw">unknown</span>)): T;
  map&lt;U&gt;(fn: (value: T) =&gt; U): <a class="vael-type-link" href="#result">Result</a>&lt;U, E&gt;;
  flatMap&lt;U, F&gt;(fn: (value: T) =&gt; <a class="vael-type-link" href="#result">Result</a>&lt;U, F&gt;): <a class="vael-type-link" href="#result">Result</a>&lt;U, E | F&gt;;
  flatMapAsync&lt;U, F&gt;(
      fn: (value: T) =&gt; <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">PromiseLike</a>&lt;<a class="vael-type-link" href="#result">Result</a>&lt;U, F&gt;&gt; | <a class="vael-type-link" href="#result">Result</a>&lt;U, F&gt;,
    ): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#result">Result</a>&lt;U, E | F&gt;&gt;;
  mapError&lt;F&gt;(fn: (error: E) =&gt; NonNullable&lt;F&gt;): <a class="vael-type-link" href="#result">Result</a>&lt;T, NonNullable&lt;F&gt;&gt;;
  recover&lt;U, F = <span class="vael-tok-kw">never</span>&gt;(fn: (error: E) =&gt; <a class="vael-type-link" href="#result">Result</a>&lt;U, F&gt;): <a class="vael-type-link" href="#result">Result</a>&lt;T | U, F&gt;;
  recoverAsync&lt;U, F = <span class="vael-tok-kw">never</span>&gt;(
      fn: (error: E) =&gt; <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">PromiseLike</a>&lt;<a class="vael-type-link" href="#result">Result</a>&lt;U, F&gt;&gt; | <a class="vael-type-link" href="#result">Result</a>&lt;U, F&gt;,
    ): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#result">Result</a>&lt;T | U, F&gt;&gt;;
  match&lt;R1, R2 = R1&gt;(handlers: <a class="vael-type-link" href="#matchhandlers">MatchHandlers</a>&lt;T, E, R1, R2&gt;): R1;
  onOk(fn: (value: T) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
  onError(fn: (error: E) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
  toPromise(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;T&gt;;
  toJSON(): { <span class="vael-tok-kw">readonly</span> ok: <span class="vael-tok-kw">true</span>; <span class="vael-tok-kw">readonly</span> value: T };
}</code></pre>

Successful `Result` variant wrapping a value of type `T`.

Frozen on construction and unforgeable via internal `WeakSet` branding.
<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code><span class="vael-tok-kw">constructor</span>(value: T);</code></pre>

Construct a frozen `Ok` wrapping `value`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline">T</code></td><td>Success payload.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>ok</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">true</span></code></td><td>Discriminant boolean (<code>true</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr><tr><td><code>failed</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">false</span></code></td><td>Negated discriminant boolean (<code>false</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr><tr><td><code>status</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;ok&quot;</span></code></td><td>String status discriminant (<code>&quot;ok&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr><tr><td><code>value</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline">T</code></td><td>Contained success value.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr><tr><td><code>error</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">undefined</span></code></td><td>Always <code>undefined</code> on <code>Ok</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr><tr><td><code>tuple</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> [<span class="vael-tok-kw">null</span>, T]</code></td><td>Go-style <code>[null, value]</code> tuple.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### Ok.[Symbol.iterator]

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span></div>
<pre class="vael-sig"><code>[Symbol.iterator](): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator" target="_blank" rel="noopener">IterableIterator</a>&lt;<span class="vael-tok-kw">null</span> | T&gt;;</code></pre>

Iterate `[null, value]` for array destructuring (`const [err, val] = res`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator" target="_blank" rel="noopener">IterableIterator</a>&lt;<span class="vael-tok-kw">null</span> | T&gt;</code> — Two-element iterator yielding <code>null</code> then <code>value</code>.</div></div>

#### Ok.valueOr

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span></div>
<pre class="vael-sig"><code>valueOr&lt;U&gt;(
  fallback: ((error: E) =&gt; U) | (U <span class="vael-tok-kw">extends</span> (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">unknown</span> ? <span class="vael-tok-kw">never</span> : U),
): T;</code></pre>

Return the contained `value` (`fallback` is ignored on `Ok`).

Functions passed to `valueOr` are invoked as `(error) => fallback` on
`Fail`; when `T` itself is a function, wrap it in a thunk
`res.valueOr(() => defaultFn)`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>fallback</code></td><td><code class="vael-type-inline">((error: E) =&gt; U) | (U <span class="vael-tok-kw">extends</span> (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">unknown</span> ? <span class="vael-tok-kw">never</span> : U)</code></td><td>Fallback value or lazy <code>(error) =&gt; U</code> factory.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">T</code> — The contained <code>value</code>.</div></div>

#### Ok.valueOrThrow

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span></div>
<pre class="vael-sig"><code>valueOrThrow(messageOrMapError?: <span class="vael-tok-kw">string</span> | ((error: E) =&gt; <span class="vael-tok-kw">unknown</span>)): T;</code></pre>

Return the contained `value` without throwing.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>messageOrMapError</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | ((error: E) =&gt; <span class="vael-tok-kw">unknown</span>)</code></td><td>Optional custom <code>ResultError</code> message or error mapper invoked if <code>Fail</code>.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">T</code> — The contained <code>value</code>.</div></div>

#### Ok.map

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span></div>
<pre class="vael-sig"><code>map&lt;U&gt;(fn: (value: T) =&gt; U): <a class="vael-type-link" href="#result">Result</a>&lt;U, E&gt;;</code></pre>

Transform the contained `value` with `fn` and wrap the result in `Ok`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>fn</code></td><td><code class="vael-type-inline">(value: T) =&gt; U</code></td><td>Mapping function invoked with <code>value</code>.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#result">Result</a>&lt;U, E&gt;</code> — New <code>Result</code> carrying <code>fn(value)</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>fn</code> is not a function.</li><li><code>Panic</code> — when <code>fn</code> throws.</li></ul></div>

#### Ok.flatMap

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span></div>
<pre class="vael-sig"><code>flatMap&lt;U, F&gt;(fn: (value: T) =&gt; <a class="vael-type-link" href="#result">Result</a>&lt;U, F&gt;): <a class="vael-type-link" href="#result">Result</a>&lt;U, E | F&gt;;</code></pre>

Chain a `Result`-returning transformation `fn(value)`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>fn</code></td><td><code class="vael-type-inline">(value: T) =&gt; <a class="vael-type-link" href="#result">Result</a>&lt;U, F&gt;</code></td><td>Mapping function returning a <code>Result</code>.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#result">Result</a>&lt;U, E | F&gt;</code> — The <code>Result</code> returned by <code>fn</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>fn</code> is not a function.</li><li><code>Panic</code> — when <code>fn</code> throws or returns a non-<code>Result</code>.</li></ul></div>

#### Ok.flatMapAsync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span></div>
<pre class="vael-sig"><code>flatMapAsync&lt;U, F&gt;(
  fn: (value: T) =&gt; <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">PromiseLike</a>&lt;<a class="vael-type-link" href="#result">Result</a>&lt;U, F&gt;&gt; | <a class="vael-type-link" href="#result">Result</a>&lt;U, F&gt;,
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#result">Result</a>&lt;U, E | F&gt;&gt;;</code></pre>

Chain an async `Result`-returning transformation `fn(value)`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>fn</code></td><td><code class="vael-type-inline">(value: T) =&gt; <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">PromiseLike</a>&lt;<a class="vael-type-link" href="#result">Result</a>&lt;U, F&gt;&gt; | <a class="vael-type-link" href="#result">Result</a>&lt;U, F&gt;</code></td><td>Async or sync mapping function returning a <code>Result</code>.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#result">Result</a>&lt;U, E | F&gt;&gt;</code> — Promise resolving to the <code>Result</code> returned by <code>fn</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>fn</code> is not a function.</li><li><code>Panic</code> — when <code>fn</code> throws/rejects or resolves to a non-<code>Result</code>.</li></ul></div>

#### Ok.mapError

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span></div>
<pre class="vael-sig"><code>mapError&lt;F&gt;(fn: (error: E) =&gt; NonNullable&lt;F&gt;): <a class="vael-type-link" href="#result">Result</a>&lt;T, NonNullable&lt;F&gt;&gt;;</code></pre>

No-op on `Ok`; validates that `fn` is a function and returns `this`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>fn</code></td><td><code class="vael-type-inline">(error: E) =&gt; NonNullable&lt;F&gt;</code></td><td>Error mapping function (invoked only on <code>Fail</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#result">Result</a>&lt;T, NonNullable&lt;F&gt;&gt;</code> — This <code>Ok</code> instance.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>fn</code> is not a function.</li></ul></div>

#### Ok.recover

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span></div>
<pre class="vael-sig"><code>recover&lt;U, F = <span class="vael-tok-kw">never</span>&gt;(fn: (error: E) =&gt; <a class="vael-type-link" href="#result">Result</a>&lt;U, F&gt;): <a class="vael-type-link" href="#result">Result</a>&lt;T | U, F&gt;;</code></pre>

No-op on `Ok`; validates that `fn` is a function and returns `this`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>fn</code></td><td><code class="vael-type-inline">(error: E) =&gt; <a class="vael-type-link" href="#result">Result</a>&lt;U, F&gt;</code></td><td>Recovery function (invoked only on <code>Fail</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#result">Result</a>&lt;T | U, F&gt;</code> — This <code>Ok</code> instance.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>fn</code> is not a function.</li></ul></div>

#### Ok.recoverAsync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span></div>
<pre class="vael-sig"><code>recoverAsync&lt;U, F = <span class="vael-tok-kw">never</span>&gt;(
  fn: (error: E) =&gt; <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">PromiseLike</a>&lt;<a class="vael-type-link" href="#result">Result</a>&lt;U, F&gt;&gt; | <a class="vael-type-link" href="#result">Result</a>&lt;U, F&gt;,
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#result">Result</a>&lt;T | U, F&gt;&gt;;</code></pre>

Async no-op on `Ok`; validates that `fn` is a function and resolves to `this`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>fn</code></td><td><code class="vael-type-inline">(error: E) =&gt; <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">PromiseLike</a>&lt;<a class="vael-type-link" href="#result">Result</a>&lt;U, F&gt;&gt; | <a class="vael-type-link" href="#result">Result</a>&lt;U, F&gt;</code></td><td>Async recovery function (invoked only on <code>Fail</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#result">Result</a>&lt;T | U, F&gt;&gt;</code> — Promise resolving to this <code>Ok</code> instance.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>fn</code> is not a function.</li></ul></div>

#### Ok.match

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span></div>
<pre class="vael-sig"><code>match&lt;R1, R2 = R1&gt;(handlers: <a class="vael-type-link" href="#matchhandlers">MatchHandlers</a>&lt;T, E, R1, R2&gt;): R1;</code></pre>

Invoke `handlers.ok(value)` and return its result.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>handlers</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#matchhandlers">MatchHandlers</a>&lt;T, E, R1, R2&gt;</code></td><td>Exhaustive <code>{ ok, fail }</code> handler functions.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">R1</code> — Return value of <code>handlers.ok</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>handlers</code> is missing <code>ok</code> or <code>fail</code> functions.</li><li><code>Panic</code> — when <code>handlers.ok</code> throws.</li></ul></div>

#### Ok.onOk

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span></div>
<pre class="vael-sig"><code>onOk(fn: (value: T) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;</code></pre>

Invoke side-effect `fn(value)` and return `this`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>fn</code></td><td><code class="vael-type-inline">(value: T) =&gt; <span class="vael-tok-kw">void</span></code></td><td>Side-effect callback invoked with <code>value</code>.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code> — This <code>Ok</code> instance.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>fn</code> is not a function.</li><li><code>Panic</code> — when <code>fn</code> throws.</li></ul></div>

#### Ok.onError

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span></div>
<pre class="vael-sig"><code>onError(fn: (error: E) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;</code></pre>

No-op on `Ok`; validates that `fn` is a function and returns `this`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>fn</code></td><td><code class="vael-type-inline">(error: E) =&gt; <span class="vael-tok-kw">void</span></code></td><td>Side-effect callback (invoked only on <code>Fail</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code> — This <code>Ok</code> instance.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>fn</code> is not a function.</li></ul></div>

#### Ok.toPromise

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span></div>
<pre class="vael-sig"><code>toPromise(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;T&gt;;</code></pre>

Convert this `Ok` into a fulfilled `Promise` resolving to `value`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;T&gt;</code> — Fulfilled <code>Promise&lt;T&gt;</code>.</div></div>

#### Ok.toJSON

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span></div>
<pre class="vael-sig"><code>toJSON(): { <span class="vael-tok-kw">readonly</span> ok: <span class="vael-tok-kw">true</span>; <span class="vael-tok-kw">readonly</span> value: T };</code></pre>

Serialize this `Ok` as `{ ok: true, value }`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">{ <span class="vael-tok-kw">readonly</span> ok: <span class="vael-tok-kw">true</span>; <span class="vael-tok-kw">readonly</span> value: T }</code> — Plain JSON representation.</div></div>

### Fail

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> Fail&lt;T = <span class="vael-tok-kw">never</span>, E = <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a>&gt; {
  <span class="vael-tok-kw">constructor</span>(error: NonNullable&lt;E&gt;);
  <span class="vael-tok-kw">readonly</span> ok: <span class="vael-tok-kw">false</span>;
  <span class="vael-tok-kw">readonly</span> failed: <span class="vael-tok-kw">true</span>;
  <span class="vael-tok-kw">readonly</span> status: <span class="vael-tok-str">&quot;error&quot;</span>;
  <span class="vael-tok-kw">readonly</span> value: <span class="vael-tok-kw">never</span>;
  <span class="vael-tok-kw">readonly</span> error: E;
  <span class="vael-tok-kw">readonly</span> tuple: <span class="vael-tok-kw">readonly</span> [E, <span class="vael-tok-kw">undefined</span>];
  [Symbol.iterator](): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator" target="_blank" rel="noopener">IterableIterator</a>&lt;E | <span class="vael-tok-kw">undefined</span>&gt;;
  valueOr&lt;U&gt;(
      fallback: ((error: E) =&gt; U) | (U <span class="vael-tok-kw">extends</span> (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">unknown</span> ? <span class="vael-tok-kw">never</span> : U),
    ): U;
  valueOrThrow(messageOrMapError?: <span class="vael-tok-kw">string</span> | ((error: E) =&gt; <span class="vael-tok-kw">unknown</span>)): <span class="vael-tok-kw">never</span>;
  map&lt;U&gt;(fn: (value: T) =&gt; U): <a class="vael-type-link" href="#result">Result</a>&lt;U, E&gt;;
  flatMap&lt;U, F&gt;(fn: (value: T) =&gt; <a class="vael-type-link" href="#result">Result</a>&lt;U, F&gt;): <a class="vael-type-link" href="#result">Result</a>&lt;U, E | F&gt;;
  flatMapAsync&lt;U, F&gt;(
      fn: (value: T) =&gt; <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">PromiseLike</a>&lt;<a class="vael-type-link" href="#result">Result</a>&lt;U, F&gt;&gt; | <a class="vael-type-link" href="#result">Result</a>&lt;U, F&gt;,
    ): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#result">Result</a>&lt;U, E | F&gt;&gt;;
  mapError&lt;F&gt;(fn: (error: E) =&gt; NonNullable&lt;F&gt;): <a class="vael-type-link" href="#result">Result</a>&lt;T, NonNullable&lt;F&gt;&gt;;
  recover&lt;U, F = <span class="vael-tok-kw">never</span>&gt;(fn: (error: E) =&gt; <a class="vael-type-link" href="#result">Result</a>&lt;U, F&gt;): <a class="vael-type-link" href="#result">Result</a>&lt;T | U, F&gt;;
  recoverAsync&lt;U, F = <span class="vael-tok-kw">never</span>&gt;(
      fn: (error: E) =&gt; <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">PromiseLike</a>&lt;<a class="vael-type-link" href="#result">Result</a>&lt;U, F&gt;&gt; | <a class="vael-type-link" href="#result">Result</a>&lt;U, F&gt;,
    ): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#result">Result</a>&lt;T | U, F&gt;&gt;;
  match&lt;R1, R2 = R1&gt;(handlers: <a class="vael-type-link" href="#matchhandlers">MatchHandlers</a>&lt;T, E, R1, R2&gt;): R2;
  onOk(fn: (value: T) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
  onError(fn: (error: E) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
  toPromise(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">never</span>&gt;;
  toJSON(): { <span class="vael-tok-kw">readonly</span> ok: <span class="vael-tok-kw">false</span>; <span class="vael-tok-kw">readonly</span> error: E };
}</code></pre>

Failed `Result` variant wrapping a non-nullish error of type `E`.

Frozen on construction and unforgeable via internal `WeakSet` branding.
<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code><span class="vael-tok-kw">constructor</span>(error: NonNullable&lt;E&gt;);</code></pre>

Construct a frozen `Fail` wrapping a non-nullish `error`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>error</code></td><td><code class="vael-type-inline">NonNullable&lt;E&gt;</code></td><td>Non-nullish error payload.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>error</code> is <code>null</code> or <code>undefined</code>.</li></ul></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>ok</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">false</span></code></td><td>Discriminant boolean (<code>false</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr><tr><td><code>failed</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">true</span></code></td><td>Negated discriminant boolean (<code>true</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr><tr><td><code>status</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;error&quot;</span></code></td><td>String status discriminant (<code>&quot;error&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr><tr><td><code>value</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">never</span></code></td><td>Accessing <code>.value</code> on <code>Fail</code> throws the contained <code>Error</code> (or wraps non-<code>Error</code> payloads in <code>ResultError</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr><tr><td><code>error</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline">E</code></td><td>Contained non-nullish error value.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr><tr><td><code>tuple</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> [E, <span class="vael-tok-kw">undefined</span>]</code></td><td>Go-style <code>[error, undefined]</code> tuple.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### Fail.[Symbol.iterator]

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span></div>
<pre class="vael-sig"><code>[Symbol.iterator](): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator" target="_blank" rel="noopener">IterableIterator</a>&lt;E | <span class="vael-tok-kw">undefined</span>&gt;;</code></pre>

Iterate `[error, undefined]` for array destructuring (`const [err, val] = res`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator" target="_blank" rel="noopener">IterableIterator</a>&lt;E | <span class="vael-tok-kw">undefined</span>&gt;</code> — Two-element iterator yielding <code>error</code> then <code>undefined</code>.</div></div>

#### Fail.valueOr

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span></div>
<pre class="vael-sig"><code>valueOr&lt;U&gt;(
  fallback: ((error: E) =&gt; U) | (U <span class="vael-tok-kw">extends</span> (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">unknown</span> ? <span class="vael-tok-kw">never</span> : U),
): U;</code></pre>

Return `fallback` (invoking `fallback(error)` lazily if it is a function).

Functions passed to `valueOr` are always invoked as `(error) => fallback`.
When `T` itself is a function value, wrap it in a thunk:
`res.valueOr(() => defaultFn)`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>fallback</code></td><td><code class="vael-type-inline">((error: E) =&gt; U) | (U <span class="vael-tok-kw">extends</span> (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">unknown</span> ? <span class="vael-tok-kw">never</span> : U)</code></td><td>Fallback value or lazy <code>(error) =&gt; U</code> factory.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">U</code> — Fallback value.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>Panic</code> — when <code>fallback</code> is a function and throws.</li></ul></div>

#### Fail.valueOrThrow

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span></div>
<pre class="vael-sig"><code>valueOrThrow(messageOrMapError?: <span class="vael-tok-kw">string</span> | ((error: E) =&gt; <span class="vael-tok-kw">unknown</span>)): <span class="vael-tok-kw">never</span>;</code></pre>

Throw the contained error (wrapped in `ResultError` if not an `Error`),
a new `ResultError(message, { cause: error })` when a string `message`
is provided, or the mapped error returned by `mapError(error)`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>messageOrMapError</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | ((error: E) =&gt; <span class="vael-tok-kw">unknown</span>)</code></td><td>Optional custom <code>ResultError</code> message or error transformation callback.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">never</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>Error</code> — unconditionally.</li><li><code>Panic</code> — when <code>mapError</code> throws.</li></ul></div>

#### Fail.map

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span></div>
<pre class="vael-sig"><code>map&lt;U&gt;(fn: (value: T) =&gt; U): <a class="vael-type-link" href="#result">Result</a>&lt;U, E&gt;;</code></pre>

No-op on `Fail`; validates that `fn` is a function and returns `this`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>fn</code></td><td><code class="vael-type-inline">(value: T) =&gt; U</code></td><td>Value mapping function (invoked only on <code>Ok</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#result">Result</a>&lt;U, E&gt;</code> — This <code>Fail</code> instance.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>fn</code> is not a function.</li></ul></div>

#### Fail.flatMap

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span></div>
<pre class="vael-sig"><code>flatMap&lt;U, F&gt;(fn: (value: T) =&gt; <a class="vael-type-link" href="#result">Result</a>&lt;U, F&gt;): <a class="vael-type-link" href="#result">Result</a>&lt;U, E | F&gt;;</code></pre>

No-op on `Fail`; validates that `fn` is a function and returns `this`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>fn</code></td><td><code class="vael-type-inline">(value: T) =&gt; <a class="vael-type-link" href="#result">Result</a>&lt;U, F&gt;</code></td><td>Chained mapping function (invoked only on <code>Ok</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#result">Result</a>&lt;U, E | F&gt;</code> — This <code>Fail</code> instance.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>fn</code> is not a function.</li></ul></div>

#### Fail.flatMapAsync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span></div>
<pre class="vael-sig"><code>flatMapAsync&lt;U, F&gt;(
  fn: (value: T) =&gt; <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">PromiseLike</a>&lt;<a class="vael-type-link" href="#result">Result</a>&lt;U, F&gt;&gt; | <a class="vael-type-link" href="#result">Result</a>&lt;U, F&gt;,
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#result">Result</a>&lt;U, E | F&gt;&gt;;</code></pre>

Async no-op on `Fail`; validates that `fn` is a function and resolves to `this`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>fn</code></td><td><code class="vael-type-inline">(value: T) =&gt; <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">PromiseLike</a>&lt;<a class="vael-type-link" href="#result">Result</a>&lt;U, F&gt;&gt; | <a class="vael-type-link" href="#result">Result</a>&lt;U, F&gt;</code></td><td>Async chained mapping function (invoked only on <code>Ok</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#result">Result</a>&lt;U, E | F&gt;&gt;</code> — Promise resolving to this <code>Fail</code> instance.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>fn</code> is not a function.</li></ul></div>

#### Fail.mapError

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span></div>
<pre class="vael-sig"><code>mapError&lt;F&gt;(fn: (error: E) =&gt; NonNullable&lt;F&gt;): <a class="vael-type-link" href="#result">Result</a>&lt;T, NonNullable&lt;F&gt;&gt;;</code></pre>

Transform the contained `error` with `fn` and wrap it in a new `Fail`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>fn</code></td><td><code class="vael-type-inline">(error: E) =&gt; NonNullable&lt;F&gt;</code></td><td>Error mapping function invoked with <code>error</code>.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#result">Result</a>&lt;T, NonNullable&lt;F&gt;&gt;</code> — New <code>Result</code> carrying <code>fn(error)</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>fn</code> is not a function or <code>fn(error)</code> is nullish.</li><li><code>Panic</code> — when <code>fn</code> throws.</li></ul></div>

#### Fail.recover

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span></div>
<pre class="vael-sig"><code>recover&lt;U, F = <span class="vael-tok-kw">never</span>&gt;(fn: (error: E) =&gt; <a class="vael-type-link" href="#result">Result</a>&lt;U, F&gt;): <a class="vael-type-link" href="#result">Result</a>&lt;T | U, F&gt;;</code></pre>

Recover from this failure by calling `fn(error)` to produce a new `Result`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>fn</code></td><td><code class="vael-type-inline">(error: E) =&gt; <a class="vael-type-link" href="#result">Result</a>&lt;U, F&gt;</code></td><td>Recovery callback returning a <code>Result</code>.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#result">Result</a>&lt;T | U, F&gt;</code> — The <code>Result</code> returned by <code>fn</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>fn</code> is not a function.</li><li><code>Panic</code> — when <code>fn</code> throws or returns a non-<code>Result</code>.</li></ul></div>

#### Fail.recoverAsync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span></div>
<pre class="vael-sig"><code>recoverAsync&lt;U, F = <span class="vael-tok-kw">never</span>&gt;(
  fn: (error: E) =&gt; <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">PromiseLike</a>&lt;<a class="vael-type-link" href="#result">Result</a>&lt;U, F&gt;&gt; | <a class="vael-type-link" href="#result">Result</a>&lt;U, F&gt;,
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#result">Result</a>&lt;T | U, F&gt;&gt;;</code></pre>

Asynchronously recover from this failure by calling `fn(error)`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>fn</code></td><td><code class="vael-type-inline">(error: E) =&gt; <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">PromiseLike</a>&lt;<a class="vael-type-link" href="#result">Result</a>&lt;U, F&gt;&gt; | <a class="vael-type-link" href="#result">Result</a>&lt;U, F&gt;</code></td><td>Async or sync recovery callback returning a <code>Result</code>.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#result">Result</a>&lt;T | U, F&gt;&gt;</code> — Promise resolving to the <code>Result</code> returned by <code>fn</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>fn</code> is not a function.</li><li><code>Panic</code> — when <code>fn</code> throws/rejects or resolves to a non-<code>Result</code>.</li></ul></div>

#### Fail.match

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span></div>
<pre class="vael-sig"><code>match&lt;R1, R2 = R1&gt;(handlers: <a class="vael-type-link" href="#matchhandlers">MatchHandlers</a>&lt;T, E, R1, R2&gt;): R2;</code></pre>

Invoke `handlers.fail(error)` and return its result.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>handlers</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#matchhandlers">MatchHandlers</a>&lt;T, E, R1, R2&gt;</code></td><td>Exhaustive <code>{ ok, fail }</code> handler functions.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">R2</code> — Return value of <code>handlers.fail</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>handlers</code> is missing <code>ok</code> or <code>fail</code> functions.</li><li><code>Panic</code> — when <code>handlers.fail</code> throws.</li></ul></div>

#### Fail.onOk

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span></div>
<pre class="vael-sig"><code>onOk(fn: (value: T) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;</code></pre>

No-op on `Fail`; validates that `fn` is a function and returns `this`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>fn</code></td><td><code class="vael-type-inline">(value: T) =&gt; <span class="vael-tok-kw">void</span></code></td><td>Side-effect callback (invoked only on <code>Ok</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code> — This <code>Fail</code> instance.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>fn</code> is not a function.</li></ul></div>

#### Fail.onError

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span></div>
<pre class="vael-sig"><code>onError(fn: (error: E) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;</code></pre>

Invoke side-effect `fn(error)` and return `this`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>fn</code></td><td><code class="vael-type-inline">(error: E) =&gt; <span class="vael-tok-kw">void</span></code></td><td>Side-effect callback invoked with <code>error</code>.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code> — This <code>Fail</code> instance.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>fn</code> is not a function.</li><li><code>Panic</code> — when <code>fn</code> throws.</li></ul></div>

#### Fail.toPromise

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span></div>
<pre class="vael-sig"><code>toPromise(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">never</span>&gt;;</code></pre>

Convert this `Fail` into a rejected `Promise` carrying the `Error`
(or `ResultError` wrapping non-`Error` payloads).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">never</span>&gt;</code> — Rejected <code>Promise&lt;never&gt;</code>.</div></div>

#### Fail.toJSON

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span></div>
<pre class="vael-sig"><code>toJSON(): { <span class="vael-tok-kw">readonly</span> ok: <span class="vael-tok-kw">false</span>; <span class="vael-tok-kw">readonly</span> error: E };</code></pre>

Serialize this `Fail` as `{ ok: false, error }`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">{ <span class="vael-tok-kw">readonly</span> ok: <span class="vael-tok-kw">false</span>; <span class="vael-tok-kw">readonly</span> error: E }</code> — Plain JSON representation.</div></div>

## Interfaces

### MatchHandlers

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> MatchHandlers&lt;T, E, R1, R2 = R1&gt; {
  <span class="vael-tok-kw">readonly</span> ok: (value: T) =&gt; R1;
  <span class="vael-tok-kw">readonly</span> fail: (error: E) =&gt; R2;
}</code></pre>

Exhaustive `{ ok, fail }` handler pair accepted by `Result.match` and
`match()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>ok</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline">(value: T) =&gt; R1</code></td><td>Handler invoked when the <code>Result</code> is <code>Ok</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr><tr><td><code>fail</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline">(error: E) =&gt; R2</code></td><td>Handler invoked when the <code>Result</code> is <code>Fail</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr></tbody></table></div>

### GenYield

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> GenYield&lt;out E&gt; {
  <span class="vael-tok-kw">readonly</span> [GEN_YIELD_BRAND]: E;
}</code></pre>

Unforgeable short-circuit token yielded internally by `yield* $(result)`
inside `gen()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>[GEN_YIELD_BRAND]</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline">E</code></td><td>Unforgeable internal brand symbol carrying the yielded error type <code>E</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr></tbody></table></div>

### StepHelper

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> StepHelper {
  &lt;Input <span class="vael-tok-kw">extends</span> <a class="vael-type-link" href="#result">Result</a>&lt;<span class="vael-tok-kw">any</span>, <span class="vael-tok-kw">any</span>&gt; | import(<span class="vael-tok-str">&quot;vael:error&quot;</span>).TaggedErrorInstance&gt;(
      input: Input,
    ): Generator&lt;
      <a class="vael-type-link" href="#genyield">GenYield</a>&lt;
        | (Input <span class="vael-tok-kw">extends</span> <a class="vael-type-link" href="#result">Result</a>&lt;<span class="vael-tok-kw">unknown</span>, <span class="vael-tok-kw">infer</span> E&gt; ? E : <span class="vael-tok-kw">never</span>)
        | (Input <span class="vael-tok-kw">extends</span> import(<span class="vael-tok-str">&quot;vael:error&quot;</span>).TaggedErrorInstance ? Input : <span class="vael-tok-kw">never</span>)
      &gt;,
      Input <span class="vael-tok-kw">extends</span> <a class="vael-type-link" href="#result">Result</a>&lt;<span class="vael-tok-kw">infer</span> T, <span class="vael-tok-kw">unknown</span>&gt; ? T : <span class="vael-tok-kw">never</span>,
      <span class="vael-tok-kw">unknown</span>
    &gt;;
  &lt;T, E&gt;(promise: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">PromiseLike</a>&lt;<a class="vael-type-link" href="#result">Result</a>&lt;T, E&gt;&gt;): AsyncGenerator&lt;<a class="vael-type-link" href="#genyield">GenYield</a>&lt;E&gt;, T, <span class="vael-tok-kw">unknown</span>&gt;;
}</code></pre>

Callable `$` adapter passed to `gen()` bodies (and exported as `step`).

Supports `Result`, branded `TaggedErrorInstance`, and `PromiseLike<Result>`.

<div class="vael-api-sublabel">Call Signature</div>
<pre class="vael-sig"><code>&lt;Input <span class="vael-tok-kw">extends</span> <a class="vael-type-link" href="#result">Result</a>&lt;<span class="vael-tok-kw">any</span>, <span class="vael-tok-kw">any</span>&gt; | import(<span class="vael-tok-str">&quot;vael:error&quot;</span>).TaggedErrorInstance&gt;(
      input: Input,
    ): Generator&lt;
      <a class="vael-type-link" href="#genyield">GenYield</a>&lt;
        | (Input <span class="vael-tok-kw">extends</span> <a class="vael-type-link" href="#result">Result</a>&lt;<span class="vael-tok-kw">unknown</span>, <span class="vael-tok-kw">infer</span> E&gt; ? E : <span class="vael-tok-kw">never</span>)
        | (Input <span class="vael-tok-kw">extends</span> import(<span class="vael-tok-str">&quot;vael:error&quot;</span>).TaggedErrorInstance ? Input : <span class="vael-tok-kw">never</span>)
      &gt;,
      Input <span class="vael-tok-kw">extends</span> <a class="vael-type-link" href="#result">Result</a>&lt;<span class="vael-tok-kw">infer</span> T, <span class="vael-tok-kw">unknown</span>&gt; ? T : <span class="vael-tok-kw">never</span>,
      <span class="vael-tok-kw">unknown</span>
    &gt;;</code></pre>

Unwrap a synchronous `Result` or short-circuit directly with a branded
`TaggedErrorInstance` inside a `gen` generator.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>input</code></td><td><code class="vael-type-inline">Input</code></td><td><code>Result</code> value to unwrap or <code>TaggedErrorInstance</code> to fail with.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">Generator&lt;
      <a class="vael-type-link" href="#genyield">GenYield</a>&lt;
        | (Input <span class="vael-tok-kw">extends</span> <a class="vael-type-link" href="#result">Result</a>&lt;<span class="vael-tok-kw">unknown</span>, <span class="vael-tok-kw">infer</span> E&gt; ? E : <span class="vael-tok-kw">never</span>)
        | (Input <span class="vael-tok-kw">extends</span> import(<span class="vael-tok-str">&quot;vael:error&quot;</span>).TaggedErrorInstance ? Input : <span class="vael-tok-kw">never</span>)
      &gt;,
      Input <span class="vael-tok-kw">extends</span> <a class="vael-type-link" href="#result">Result</a>&lt;<span class="vael-tok-kw">infer</span> T, <span class="vael-tok-kw">unknown</span>&gt; ? T : <span class="vael-tok-kw">never</span>,
      <span class="vael-tok-kw">unknown</span>
    &gt;</code> — Generator yielding <code>GenYield</code> on failure or returning <code>T</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>Panic</code> — when <code>input</code> is not a <code>Result</code>, <code>TaggedErrorInstance</code>, or <code>PromiseLike</code>.</li></ul></div>

<div class="vael-api-sublabel">Call Signature</div>
<pre class="vael-sig"><code>&lt;T, E&gt;(promise: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">PromiseLike</a>&lt;<a class="vael-type-link" href="#result">Result</a>&lt;T, E&gt;&gt;): AsyncGenerator&lt;<a class="vael-type-link" href="#genyield">GenYield</a>&lt;E&gt;, T, <span class="vael-tok-kw">unknown</span>&gt;;</code></pre>

Await and unwrap a `PromiseLike<Result>`, short-circuiting on `Fail`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>promise</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">PromiseLike</a>&lt;<a class="vael-type-link" href="#result">Result</a>&lt;T, E&gt;&gt;</code></td><td>Promise resolving to a <code>Result</code>.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">AsyncGenerator&lt;<a class="vael-type-link" href="#genyield">GenYield</a>&lt;E&gt;, T, <span class="vael-tok-kw">unknown</span>&gt;</code> — Async generator yielding <code>GenYield&lt;E&gt;</code> on failure or returning <code>T</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>Panic</code> — when the promise rejects or resolves to a non-<code>Result</code>.</li></ul></div>

## Type Aliases

### ResultTuple

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> ResultTuple&lt;T, E&gt; = <span class="vael-tok-kw">readonly</span> [<span class="vael-tok-kw">null</span>, T] | <span class="vael-tok-kw">readonly</span> [E, <span class="vael-tok-kw">undefined</span>];</code></pre>

Go-style tuple representation of a `Result<T, E>`: `[null, T]` on `Ok` or
`[E, undefined]` on `Fail`.

### Result

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> Result&lt;T, E = <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a>&gt; = <a class="vael-type-link" href="#ok-1">Ok</a>&lt;T, E&gt; | <a class="vael-type-link" href="#fail-1">Fail</a>&lt;T, E&gt;;</code></pre>

Discriminated union representing either success (`Ok<T, E>`) or failure
(`Fail<T, E>`).

Never implements `.then`, so `await` leaves `Result` values intact.

### AllOkTuple

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> AllOkTuple&lt;T <span class="vael-tok-kw">extends</span> <span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#result">Result</a>&lt;<span class="vael-tok-kw">unknown</span>, <span class="vael-tok-kw">unknown</span>&gt;[]&gt; = {
  -<span class="vael-tok-kw">readonly</span> [K in <span class="vael-tok-kw">keyof</span> T]: T[K] <span class="vael-tok-kw">extends</span> <a class="vael-type-link" href="#result">Result</a>&lt;<span class="vael-tok-kw">infer</span> V, <span class="vael-tok-kw">unknown</span>&gt; ? V : <span class="vael-tok-kw">never</span>;
};</code></pre>

Mapped tuple of success values extracted from a tuple of `Result` values.

### AllErrUnion

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> AllErrUnion&lt;T <span class="vael-tok-kw">extends</span> <span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#result">Result</a>&lt;<span class="vael-tok-kw">unknown</span>, <span class="vael-tok-kw">unknown</span>&gt;[]&gt; = {
  [K in <span class="vael-tok-kw">keyof</span> T]: T[K] <span class="vael-tok-kw">extends</span> <a class="vael-type-link" href="#result">Result</a>&lt;<span class="vael-tok-kw">unknown</span>, <span class="vael-tok-kw">infer</span> E&gt; ? E : <span class="vael-tok-kw">never</span>;
}[<span class="vael-tok-kw">number</span>];</code></pre>

Union of error types extracted from a tuple of `Result` values.

### AsyncResultTaskFn

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> AsyncResultTaskFn&lt;T, E&gt; = (
  signal: import(<span class="vael-tok-str">&quot;vael:concurrency&quot;</span>).CancellationSignal,
) =&gt; <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">PromiseLike</a>&lt;<a class="vael-type-link" href="#result">Result</a>&lt;T, E&gt;&gt; | <a class="vael-type-link" href="#result">Result</a>&lt;T, E&gt;;</code></pre>

Lazy async task function accepted by `all`, `allSettled`, and `partition`.

### AllFnOkTuple

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> AllFnOkTuple&lt;T <span class="vael-tok-kw">extends</span> <span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#asyncresulttaskfn">AsyncResultTaskFn</a>&lt;<span class="vael-tok-kw">unknown</span>, <span class="vael-tok-kw">unknown</span>&gt;[]&gt; = {
  -<span class="vael-tok-kw">readonly</span> [K in <span class="vael-tok-kw">keyof</span> T]: T[K] <span class="vael-tok-kw">extends</span> <a class="vael-type-link" href="#asyncresulttaskfn">AsyncResultTaskFn</a>&lt;<span class="vael-tok-kw">infer</span> V, <span class="vael-tok-kw">unknown</span>&gt; ? V : <span class="vael-tok-kw">never</span>;
};</code></pre>

Mapped tuple of success values extracted from a tuple of `AsyncResultTaskFn`s.

### AllFnErrUnion

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> AllFnErrUnion&lt;T <span class="vael-tok-kw">extends</span> <span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#asyncresulttaskfn">AsyncResultTaskFn</a>&lt;<span class="vael-tok-kw">unknown</span>, <span class="vael-tok-kw">unknown</span>&gt;[]&gt; = {
  [K in <span class="vael-tok-kw">keyof</span> T]: T[K] <span class="vael-tok-kw">extends</span> <a class="vael-type-link" href="#asyncresulttaskfn">AsyncResultTaskFn</a>&lt;<span class="vael-tok-kw">unknown</span>, <span class="vael-tok-kw">infer</span> E&gt; ? E : <span class="vael-tok-kw">never</span>;
}[<span class="vael-tok-kw">number</span>];</code></pre>

Union of error types extracted from a tuple of `AsyncResultTaskFn`s.

### AllPromiseOkTuple

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> AllPromiseOkTuple&lt;T <span class="vael-tok-kw">extends</span> <span class="vael-tok-kw">readonly</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">PromiseLike</a>&lt;<a class="vael-type-link" href="#result">Result</a>&lt;<span class="vael-tok-kw">unknown</span>, <span class="vael-tok-kw">unknown</span>&gt;&gt;[]&gt; = {
  -<span class="vael-tok-kw">readonly</span> [K in <span class="vael-tok-kw">keyof</span> T]: T[K] <span class="vael-tok-kw">extends</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">PromiseLike</a>&lt;<a class="vael-type-link" href="#result">Result</a>&lt;<span class="vael-tok-kw">infer</span> V, <span class="vael-tok-kw">unknown</span>&gt;&gt; ? V : <span class="vael-tok-kw">never</span>;
};</code></pre>

Mapped tuple of success values extracted from a tuple of `PromiseLike<Result>`s.

### AllPromiseErrUnion

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> AllPromiseErrUnion&lt;T <span class="vael-tok-kw">extends</span> <span class="vael-tok-kw">readonly</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">PromiseLike</a>&lt;<a class="vael-type-link" href="#result">Result</a>&lt;<span class="vael-tok-kw">unknown</span>, <span class="vael-tok-kw">unknown</span>&gt;&gt;[]&gt; = {
  [K in <span class="vael-tok-kw">keyof</span> T]: T[K] <span class="vael-tok-kw">extends</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">PromiseLike</a>&lt;<a class="vael-type-link" href="#result">Result</a>&lt;<span class="vael-tok-kw">unknown</span>, <span class="vael-tok-kw">infer</span> E&gt;&gt; ? E : <span class="vael-tok-kw">never</span>;
}[<span class="vael-tok-kw">number</span>];</code></pre>

Union of error types extracted from a tuple of `PromiseLike<Result>`s.

## Constants

### Result

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> Result: {
  <span class="vael-tok-kw">readonly</span> prototype: object;

  <span class="vael-tok-cmt">/**
   * Check whether `value` is an unforgeable `Ok` or `Fail` instance.
   *
   * @param value Candidate value to test.
   * @returns `true` if `value` is a genuine `Result`.
   * @since 0.0.0-alpha.5
   */</span>
  isResult(value: <span class="vael-tok-kw">unknown</span>): value <span class="vael-tok-kw">is</span> <a class="vael-type-link" href="#result">Result</a>&lt;<span class="vael-tok-kw">unknown</span>, <span class="vael-tok-kw">unknown</span>&gt;;

  <span class="vael-tok-cmt">/**
   * Runtime `instanceof Result` brand check.
   *
   * @param value Candidate value to test.
   * @returns `true` if `value` is a genuine `Result`.
   * @since 0.0.0-alpha.5
   */</span>
  [Symbol.hasInstance](value: <span class="vael-tok-kw">unknown</span>): value <span class="vael-tok-kw">is</span> <a class="vael-type-link" href="#result">Result</a>&lt;<span class="vael-tok-kw">unknown</span>, <span class="vael-tok-kw">unknown</span>&gt;;
};</code></pre>

Runtime `Result` base identity supporting `x instanceof Result` via
`[Symbol.hasInstance]` and `Result.isResult(x)`.

Cannot be instantiated directly; construct variants with `ok()` or `fail()`.

### step

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> step: <a class="vael-type-link" href="#stephelper">StepHelper</a>;</code></pre>

Standalone `StepHelper` adapter for helper generators delegated with
`yield*` inside `gen()`.
