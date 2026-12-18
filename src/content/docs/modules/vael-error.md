---
title: "vael:error"
description: "Structured error modeling, unforgeable `TaggedError` and `Panic` branding, exhaustive `_tag` matching, and bounded cycle-safe cause chain..."
---

Structured error modeling, unforgeable `TaggedError` and `Panic` branding,
exhaustive `_tag` matching, and bounded cycle-safe cause chain inspection.

Available in both `vjs` (`vaeljs`) and `vjs-lite` (`vaeljs-lite`) runtimes.
Distinguishes typed recoverable domain failures (`TaggedError`, `VaelError`)
from unrecoverable defects (`Panic` / `panic()`), so `vael:results`
boundaries catch expected failures without swallowing programmer bugs.

<div class="vael-api-header-card">
  <div class="vael-api-header-row">
    <span class="vael-api-spec"><code>import ... from "vael:error"</code></span>
    <div class="vael-api-pills"><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span> <span class="vael-pill vael-pill-v8">vjs (V8)</span> <span class="vael-pill vael-pill-lite">vjs-lite (QuickJS)</span></div>
  </div>
  <div class="vael-api-feature"><strong>Cargo feature:</strong> <code>vael-error</code> (enabled by default in <code>vaeljs-core</code> and <code>vaeljs-lite-core</code>)</div>

</div>

## Example

```ts
import {
  TaggedError,
  findCause,
  formatError,
  matchError,
} from "vael:error";

class NotFoundError extends TaggedError("NotFound", { code: "NOT_FOUND" }) {}
class PermissionError extends TaggedError("Permission", { code: "EACCES" }) {}

type AppError = NotFoundError | PermissionError;

function handle(err: AppError): string {
  return matchError(err, {
    NotFound: (e) => `Missing resource (${e.code}): ${e.message}`,
    Permission: (e) => `Access denied: ${e.message}`,
  });
}

const err = new NotFoundError({ message: "Record missing" });
console.log(handle(err));
console.log(findCause(err, NotFoundError)?.code);
console.log(formatError(err));
```

<div class="vael-api-toc">
<div class="vael-api-toc-title">API Symbols</div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Functions (10)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#taggederror"><div class="vael-api-toc-name"><code>TaggedError</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></span></div><div class="vael-api-toc-desc">Create a base class for discriminated tagged errors with an unforgeable runtime brand, readonly <code>_tag</code>, stable <code>code</code>, and cause propagat...</div></a>
<a class="vael-api-toc-item" href="#panic"><div class="vael-api-toc-name"><code>panic</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></span></div><div class="vael-api-toc-desc">Throw an unrecoverable <code>Panic</code> defect with <code>message</code> and optional <code>cause</code>.</div></a>
<a class="vael-api-toc-item" href="#ispanic"><div class="vael-api-toc-name"><code>isPanic</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></span></div><div class="vael-api-toc-desc">Check whether <code>value</code> is an unforgeable <code>Panic</code> instance.</div></a>
<a class="vael-api-toc-item" href="#istaggederror"><div class="vael-api-toc-name"><code>isTaggedError</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></span></div><div class="vael-api-toc-desc">Check whether <code>value</code> is an unforgeable branded <code>TaggedError</code> instance.</div></a>
<a class="vael-api-toc-item" href="#hascode"><div class="vael-api-toc-name"><code>hasCode</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></span></div><div class="vael-api-toc-desc">Check whether <code>value</code> is a non-null object carrying a string <code>code</code> property.</div></a>
<a class="vael-api-toc-item" href="#matcherror"><div class="vael-api-toc-name"><code>matchError</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></span></div><div class="vael-api-toc-desc">Exhaustively match a branded <code>TaggedError</code> union by <code>_tag</code>.</div></a>
<a class="vael-api-toc-item" href="#matcherrorpartial"><div class="vael-api-toc-name"><code>matchErrorPartial</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></span></div><div class="vael-api-toc-desc">Partially match a branded <code>TaggedError</code> union by <code>_tag</code>, invoking <code>onFallback</code> when no handler is provided for <code>error._tag</code>.</div></a>
<a class="vael-api-toc-item" href="#causechain"><div class="vael-api-toc-name"><code>causeChain</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></span></div><div class="vael-api-toc-desc">Collect the breadth-first, depth-bounded, cycle-safe cause chain starting at <code>error</code>.</div></a>
<a class="vael-api-toc-item" href="#findcause"><div class="vael-api-toc-name"><code>findCause</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></span></div><div class="vael-api-toc-desc">Walk <code>causeChain(error)</code> and return the first entry matching an <code>Error</code> or <code>TaggedError</code> constructor.</div></a>
<a class="vael-api-toc-item" href="#formaterror"><div class="vael-api-toc-name"><code>formatError</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></span></div><div class="vael-api-toc-desc">Format an error and its bounded cause chain into human-readable multi-line text with <code>Caused by</code>/<code>Suppressed</code>/<code>Parallel</code>/<code>Reason</code> edge la...</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Classes (5)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#vaelerror"><div class="vael-api-toc-name"><code>VaelError</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></span></div><div class="vael-api-toc-desc">Base error class for Vael error types with non-enumerable <code>name</code>, enumerable <code>code</code>, optional <code>helpUrl</code>, cause chaining, and cycle-safe...</div></a>
<a class="vael-api-toc-item" href="#panic-1"><div class="vael-api-toc-name"><code>Panic</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></span></div><div class="vael-api-toc-desc">Unrecoverable defect class representing programming bugs and invariant violations.</div></a>
<a class="vael-api-toc-item" href="#unhandlederror"><div class="vael-api-toc-name"><code>UnhandledError</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></span></div><div class="vael-api-toc-desc">Branded <code>TaggedError</code> wrapping an unknown thrown value captured by <code>tryCatch</code>, <code>tryCatchSync</code>, or <code>failFrom</code>.</div></a>
<a class="vael-api-toc-item" href="#timeouterror"><div class="vael-api-toc-name"><code>TimeoutError</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></span></div><div class="vael-api-toc-desc">Branded <code>TaggedError</code> raised when an operation exceeds its timeout.</div></a>
<a class="vael-api-toc-item" href="#cancellederror"><div class="vael-api-toc-name"><code>CancelledError</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></span></div><div class="vael-api-toc-desc">Branded <code>TaggedError</code> raised when a cancellable operation is aborted.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Interfaces (9)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#vaelerroroptions"><div class="vael-api-toc-name"><code>VaelErrorOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></span></div><div class="vael-api-toc-desc">Options accepted by <code>new VaelError(message, options)</code>.</div></a>
<a class="vael-api-toc-item" href="#errorserializeoptions"><div class="vael-api-toc-name"><code>ErrorSerializeOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></span></div><div class="vael-api-toc-desc">Options accepted by <code>VaelError.toJSON()</code> and <code>Panic.toJSON()</code>.</div></a>
<a class="vael-api-toc-item" href="#taggederrorbrand"><div class="vael-api-toc-name"><code>TaggedErrorBrand</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></span></div><div class="vael-api-toc-desc">Phantom type-level brand for branded <code>TaggedError</code> instances. The runtime brand is a private <code>WeakSet</code>, not an exported symbol property.</div></a>
<a class="vael-api-toc-item" href="#taggederrormeta"><div class="vael-api-toc-name"><code>TaggedErrorMeta</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></span></div><div class="vael-api-toc-desc">Unforgeable metadata shape carried by every branded <code>TaggedError</code> instance (<code>TaggedError(...)</code>, <code>UnhandledError</code>, <code>TimeoutError</code>, and...</div></a>
<a class="vael-api-toc-item" href="#taggederrorconstructor"><div class="vael-api-toc-name"><code>TaggedErrorConstructor</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></span></div><div class="vael-api-toc-desc">Constructor returned by <code>TaggedError(tag, defaults)</code>.</div></a>
<a class="vael-api-toc-item" href="#panicoptions"><div class="vael-api-toc-name"><code>PanicOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></span></div><div class="vael-api-toc-desc">Options accepted by <code>new Panic(message, options)</code>.</div></a>
<a class="vael-api-toc-item" href="#timeouterroroptions"><div class="vael-api-toc-name"><code>TimeoutErrorOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></span></div><div class="vael-api-toc-desc">Options accepted by <code>new TimeoutError(options)</code>.</div></a>
<a class="vael-api-toc-item" href="#cancellederroroptions"><div class="vael-api-toc-name"><code>CancelledErrorOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></span></div><div class="vael-api-toc-desc">Options accepted by <code>new CancelledError(options)</code>.</div></a>
<a class="vael-api-toc-item" href="#formaterroroptions"><div class="vael-api-toc-name"><code>FormatErrorOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></span></div><div class="vael-api-toc-desc">Options accepted by <code>formatError(error, options)</code>.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Type Aliases (5)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#coreerrorcode"><div class="vael-api-toc-name"><code>CoreErrorCode</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></span></div><div class="vael-api-toc-desc">Built-in error codes raised by <code>vael:error</code> and <code>vael:concurrency</code> core error classes.</div></a>
<a class="vael-api-toc-item" href="#taggederrorinstance"><div class="vael-api-toc-name"><code>TaggedErrorInstance</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></span></div><div class="vael-api-toc-desc">Common instance type satisfied by all branded <code>TaggedError</code> instances with discriminant tag <code>Tag</code>.</div></a>
<a class="vael-api-toc-item" href="#taggederrorprops"><div class="vael-api-toc-name"><code>TaggedErrorProps</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></span></div><div class="vael-api-toc-desc">Constructor property payload accepted by a <code>TaggedError</code> subclass (<code>Props</code> merged with optional <code>message</code>, <code>code</code>, <code>cause</code>, and <code>helpUrl</code>).</div></a>
<a class="vael-api-toc-item" href="#definedhandlerkeys"><div class="vael-api-toc-name"><code>DefinedHandlerKeys</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></span></div><div class="vael-api-toc-desc">Extract keys of a partial handler map <code>H</code> whose value type does not include <code>undefined</code>, so <code>matchErrorPartial</code> excludes only genuinely h...</div></a>
<a class="vael-api-toc-item" href="#handlerreturn"><div class="vael-api-toc-name"><code>HandlerReturn</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></span></div><div class="vael-api-toc-desc">Extract the return type of a handler function <code>F</code> (or <code>never</code> when <code>F</code> is <code>undefined</code>).</div></a>
</div></div>
</div>

## Functions

### TaggedError

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> TaggedError&lt;Tag <span class="vael-tok-kw">extends</span> <span class="vael-tok-kw">string</span>&gt;(
  tag: Tag,
  defaults?: { <span class="vael-tok-kw">readonly</span> code?: <span class="vael-tok-kw">string</span>; <span class="vael-tok-kw">readonly</span> helpUrl?: <span class="vael-tok-kw">string</span> },
): <a class="vael-type-link" href="#taggederrorconstructor">TaggedErrorConstructor</a>&lt;Tag&gt;;</code></pre>

Create a base class for discriminated tagged errors with an unforgeable
runtime brand, readonly `_tag`, stable `code`, and cause propagation.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>tag</code></td><td><code class="vael-type-inline">Tag</code></td><td>Non-empty discriminant <code>_tag</code> and default class <code>name</code>.</td></tr><tr><td><code>defaults</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">{ <span class="vael-tok-kw">readonly</span> code?: <span class="vael-tok-kw">string</span>; <span class="vael-tok-kw">readonly</span> helpUrl?: <span class="vael-tok-kw">string</span> }</code></td><td>Optional default <code>code</code> and <code>helpUrl</code>.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#taggederrorconstructor">TaggedErrorConstructor</a>&lt;Tag&gt;</code> — Base constructor class with static <code>tag</code> and <code>is(value)</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>tag</code> is not a non-empty string or <code>defaults</code> is invalid.</li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { TaggedError } from "vael:error";

class ConfigError extends TaggedError("ConfigError", { code: "VAEL_CONFIG_INVALID" })<{
  readonly path: string;
}> {}

const err = new ConfigError({ path: "/etc/app.toml", message: "Bad TOML" });
console.log(ConfigError.is(err), err._tag, err.path);
```

```ts
import { TaggedError } from "vael:error";

class DbError extends TaggedError("DbError", {
  code: "E_DB",
  helpUrl: "https://vaeljs.com/docs/db",
}) {}

const wrapped = new DbError({ message: "Query failed", cause: new Error("ECONNREFUSED") });
console.log(wrapped.code, wrapped.cause);
```

### panic

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> panic(message?: <span class="vael-tok-kw">string</span>, cause?: <span class="vael-tok-kw">unknown</span>): <span class="vael-tok-kw">never</span>;</code></pre>

Throw an unrecoverable `Panic` defect with `message` and optional `cause`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>message</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Defect description (defaults to <code>&quot;Panic&quot;</code>).</td></tr><tr><td><code>cause</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td>Optional underlying cause stored on <code>panic.cause</code>.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">never</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>Panic</code> — unconditionally.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { panic } from "vael:error";

function assertPositive(n: number): number {
  if (n <= 0) panic("expected positive integer");
  return n;
}
```

### isPanic

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> isPanic(value: <span class="vael-tok-kw">unknown</span>): value <span class="vael-tok-kw">is</span> <a class="vael-type-link" href="#panic-1">Panic</a>;</code></pre>

Check whether `value` is an unforgeable `Panic` instance.

Plain objects spoofing `{ _tag: "Panic" }` return `false`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td>Candidate value to test.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">value <span class="vael-tok-kw">is</span> <a class="vael-type-link" href="#panic-1">Panic</a></code> — <code>true</code> if <code>value</code> is a genuine <code>Panic</code> instance.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Panic, isPanic } from "vael:error";

console.log(isPanic(new Panic("bug"))); // true
console.log(isPanic(new Error("normal"))); // false
```

### isTaggedError

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> isTaggedError(value: <span class="vael-tok-kw">unknown</span>): value <span class="vael-tok-kw">is</span> <a class="vael-type-link" href="#taggederrorinstance">TaggedErrorInstance</a>&lt;<span class="vael-tok-kw">string</span>&gt;;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> isTaggedError&lt;Tag <span class="vael-tok-kw">extends</span> <span class="vael-tok-kw">string</span>&gt;(
  value: <span class="vael-tok-kw">unknown</span>,
  tag: Tag,
): value <span class="vael-tok-kw">is</span> <a class="vael-type-link" href="#taggederrorinstance">TaggedErrorInstance</a>&lt;Tag&gt;;</code></pre>

Check whether `value` is an unforgeable branded `TaggedError` instance.

Check whether `value` is an unforgeable branded `TaggedError` instance
matching `tag`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td>Candidate value to test.</td></tr><tr><td><code>tag</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">Tag</code></td><td>Expected <code>_tag</code> discriminant string.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><ul class="vael-api-throws"><li><code class="vael-type-inline">value <span class="vael-tok-kw">is</span> <a class="vael-type-link" href="#taggederrorinstance">TaggedErrorInstance</a>&lt;<span class="vael-tok-kw">string</span>&gt;</code> — <code>true</code> if <code>value</code> is a branded <code>TaggedError</code>.</li><li><code class="vael-type-inline">value <span class="vael-tok-kw">is</span> <a class="vael-type-link" href="#taggederrorinstance">TaggedErrorInstance</a>&lt;Tag&gt;</code> — <code>true</code> if <code>value</code> is a branded <code>TaggedError</code> with <code>_tag === tag</code>.</li></ul></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>tag</code> is provided and not a string.</li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { TimeoutError, isTaggedError } from "vael:error";

const err: unknown = new TimeoutError({ timeoutMs: 100 });
if (isTaggedError(err)) {
  console.log(err._tag, err.code);
}
```

```ts
import { TimeoutError, isTaggedError } from "vael:error";

const err: unknown = new TimeoutError({ timeoutMs: 100 });
console.log(isTaggedError(err, "TimeoutError")); // true
console.log(isTaggedError({ _tag: "TimeoutError" })); // false
```

### hasCode

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> hasCode(value: <span class="vael-tok-kw">unknown</span>): value <span class="vael-tok-kw">is</span> { <span class="vael-tok-kw">readonly</span> code: <span class="vael-tok-kw">string</span> };
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> hasCode&lt;Code <span class="vael-tok-kw">extends</span> <span class="vael-tok-kw">string</span>&gt;(
  value: <span class="vael-tok-kw">unknown</span>,
  code: Code,
): value <span class="vael-tok-kw">is</span> { <span class="vael-tok-kw">readonly</span> code: Code };</code></pre>

Check whether `value` is a non-null object carrying a string `code` property.

Check whether `value` is a non-null object whose `code` equals `code`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td>Candidate error or object to test.</td></tr><tr><td><code>code</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">Code</code></td><td>Exact string <code>code</code> to match.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><ul class="vael-api-throws"><li><code class="vael-type-inline">value <span class="vael-tok-kw">is</span> { <span class="vael-tok-kw">readonly</span> code: <span class="vael-tok-kw">string</span> }</code> — <code>true</code> if <code>value</code> is an object with <code>typeof value.code === &quot;string&quot;</code>.</li><li><code class="vael-type-inline">value <span class="vael-tok-kw">is</span> { <span class="vael-tok-kw">readonly</span> code: Code }</code> — <code>true</code> if <code>value.code === code</code>.</li></ul></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>code</code> is provided and not a string.</li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { VaelError, hasCode } from "vael:error";

const err: unknown = new VaelError("denied", { code: "EACCES" });
if (hasCode(err)) {
  console.log(err.code); // "EACCES"
}
```

```ts
import { VaelError, hasCode } from "vael:error";

const err: unknown = new VaelError("denied", { code: "EACCES" });
console.log(hasCode(err, "EACCES")); // true
```

### matchError

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> matchError&lt;E <span class="vael-tok-kw">extends</span> { <span class="vael-tok-kw">readonly</span> _tag: <span class="vael-tok-kw">string</span> }, R&gt;(
  error: E,
  handlers: { <span class="vael-tok-kw">readonly</span> [K in E[<span class="vael-tok-str">&quot;_tag&quot;</span>]]: (err: Extract&lt;E, { <span class="vael-tok-kw">readonly</span> _tag: K }&gt;) =&gt; R },
): R;</code></pre>

Exhaustively match a branded `TaggedError` union by `_tag`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>error</code></td><td><code class="vael-type-inline">E</code></td><td>Branded <code>TaggedError</code> instance to dispatch on.</td></tr><tr><td><code>handlers</code></td><td><code class="vael-type-inline">{ <span class="vael-tok-kw">readonly</span> [K in E[<span class="vael-tok-str">&quot;_tag&quot;</span>]]: (err: Extract&lt;E, { <span class="vael-tok-kw">readonly</span> _tag: K }&gt;) =&gt; R }</code></td><td>Exhaustive map from each <code>_tag</code> variant to its handler.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">R</code> — Value returned by the matching handler.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>handlers</code> is not an object.</li><li><code>Panic</code> — when <code>error</code> is unbranded or <code>handlers[error._tag]</code> is missing.</li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { TaggedError, matchError } from "vael:error";

class NotFound extends TaggedError("NotFound") {}
class Forbidden extends TaggedError("Forbidden") {}
type ApiError = NotFound | Forbidden;

function toHttpStatus(err: ApiError): number {
  return matchError(err, {
    NotFound: () => 404,
    Forbidden: () => 403,
  });
}
```

```ts
import { CancelledError, TimeoutError, matchError } from "vael:error";

const err = new TimeoutError({ timeoutMs: 200 }) as TimeoutError | CancelledError;
const summary = matchError(err, {
  TimeoutError: (e) => `timed out at ${e.timeoutMs}ms`,
  CancelledError: (e) => `cancelled: ${String(e.reason ?? "none")}`,
});
console.log(summary);
```

### matchErrorPartial

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> matchErrorPartial&lt;
  E <span class="vael-tok-kw">extends</span> { <span class="vael-tok-kw">readonly</span> _tag: <span class="vael-tok-kw">string</span> },
  <span class="vael-tok-kw">const</span> H <span class="vael-tok-kw">extends</span> {
    <span class="vael-tok-kw">readonly</span> [K in E[<span class="vael-tok-str">&quot;_tag&quot;</span>]]?: (err: Extract&lt;E, { <span class="vael-tok-kw">readonly</span> _tag: K }&gt;) =&gt; <span class="vael-tok-kw">unknown</span>;
  },
  FallbackResult,
&gt;(
  error: E,
  handlers: H,
  onFallback: (err: Exclude&lt;E, { <span class="vael-tok-kw">readonly</span> _tag: <a class="vael-type-link" href="#definedhandlerkeys">DefinedHandlerKeys</a>&lt;H&gt; }&gt;) =&gt; FallbackResult,
): { [K in <span class="vael-tok-kw">keyof</span> H]-?: <a class="vael-type-link" href="#handlerreturn">HandlerReturn</a>&lt;H[K]&gt; }[<span class="vael-tok-kw">keyof</span> H] | FallbackResult;</code></pre>

Partially match a branded `TaggedError` union by `_tag`, invoking
`onFallback` when no handler is provided for `error._tag`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>error</code></td><td><code class="vael-type-inline">E</code></td><td>Branded <code>TaggedError</code> instance to dispatch on.</td></tr><tr><td><code>handlers</code></td><td><code class="vael-type-inline">H</code></td><td>Partial map from <code>_tag</code> variants to handlers.</td></tr><tr><td><code>onFallback</code></td><td><code class="vael-type-inline">(err: Exclude&lt;E, { <span class="vael-tok-kw">readonly</span> _tag: <a class="vael-type-link" href="#definedhandlerkeys">DefinedHandlerKeys</a>&lt;H&gt; }&gt;) =&gt; FallbackResult</code></td><td>Fallback handler invoked for unhandled variants.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">{ [K in <span class="vael-tok-kw">keyof</span> H]-?: <a class="vael-type-link" href="#handlerreturn">HandlerReturn</a>&lt;H[K]&gt; }[<span class="vael-tok-kw">keyof</span> H] | FallbackResult</code> — Value returned by the matching handler or <code>onFallback</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>handlers</code> is not an object, <code>onFallback</code> is not a function, or a defined handler is not a function.</li><li><code>Panic</code> — when <code>error</code> is not a branded <code>TaggedError</code> instance.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { CancelledError, TimeoutError, UnhandledError, matchErrorPartial } from "vael:error";

type OpError = TimeoutError | CancelledError | UnhandledError;
const err = new CancelledError({ reason: "abort" }) as OpError;
const msg = matchErrorPartial(
  err,
  { TimeoutError: (e) => `timeout ${e.timeoutMs}ms` },
  (other) => `other: ${other._tag}`,
);
console.log(msg);
```

### causeChain

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> causeChain(error: <span class="vael-tok-kw">unknown</span>, maxDepth?: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">unknown</span>[];</code></pre>

Collect the breadth-first, depth-bounded, cycle-safe cause chain starting
at `error`.

Traverses `.cause`, `CancelledError.reason`, `SuppressedError` (`.error`
and `.suppressed`), `Panic.suppressed`, and `AggregateError.errors`, capped
at 256 nodes. `null`/`undefined` return `[]` before validating `maxDepth`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>error</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td>Root error or value (returns <code>[]</code> for <code>null</code> or <code>undefined</code>).</td></tr><tr><td><code>maxDepth</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Maximum traversal depth (non-negative integer, defaults to <code>32</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">unknown</span>[]</code> — Readonly array of unique reachable error/cause nodes in breadth-first order.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>maxDepth</code> is not a number (or is <code>NaN</code>).</li><li><code>RangeError</code> — when <code>maxDepth</code> is negative or not an integer.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { causeChain } from "vael:error";

const root = new Error("disk full");
const top = new Error("write failed", { cause: root });
console.log(causeChain(top).length); // 2
```

### findCause

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> findCause&lt;T&gt;(
  error: <span class="vael-tok-kw">unknown</span>,
  matcher: abstract <span class="vael-tok-kw">new</span> (...args: <span class="vael-tok-kw">any</span>[]) =&gt; T,
): T | <span class="vael-tok-kw">undefined</span>;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> findCause&lt;T&gt;(
  error: <span class="vael-tok-kw">unknown</span>,
  matcher: (err: <span class="vael-tok-kw">unknown</span>) =&gt; err <span class="vael-tok-kw">is</span> T,
): T | <span class="vael-tok-kw">undefined</span>;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> findCause(
  error: <span class="vael-tok-kw">unknown</span>,
  matcher: (err: <span class="vael-tok-kw">unknown</span>) =&gt; <span class="vael-tok-kw">boolean</span>,
): <span class="vael-tok-kw">unknown</span>;</code></pre>

Walk `causeChain(error)` and return the first entry matching an `Error` or
`TaggedError` constructor.

Uses unforgeable `.is()` matching for `Panic` and `VaelError`/`TaggedError`
constructors, and `instanceof` for other `Error` constructors.

Walk `causeChain(error)` and return the first entry satisfying a type-guard
predicate.

Walk `causeChain(error)` and return the first entry matching a boolean
predicate.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>error</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td>Root error or value to inspect.</td></tr><tr><td><code>matcher</code></td><td><code class="vael-type-inline">(abstract <span class="vael-tok-kw">new</span> (...args: <span class="vael-tok-kw">any</span>[]) =&gt; T) | (err: <span class="vael-tok-kw">unknown</span>) =&gt; err <span class="vael-tok-kw">is</span> T | (err: <span class="vael-tok-kw">unknown</span>) =&gt; <span class="vael-tok-kw">boolean</span></code></td><td>Error or <code>TaggedError</code> constructor to match.<br><br>Type-guard predicate tested against each cause node.<br><br>Predicate function tested against each cause node.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><ul class="vael-api-throws"><li><code class="vael-type-inline">T | <span class="vael-tok-kw">undefined</span></code> — First matching cause node, or <code>undefined</code> if none match.<br><br>First matching cause node narrowed to <code>T</code>, or <code>undefined</code>.</li><li><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code> — First matching cause node, or <code>undefined</code> if none match.</li></ul></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>matcher</code> is not a function.</li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { TimeoutError, VaelError, findCause } from "vael:error";

const inner = new TimeoutError({ timeoutMs: 500 });
const outer = new VaelError("request failed", { cause: inner });
console.log(findCause(outer, TimeoutError)?.timeoutMs); // 500
```

```ts
import { findCause, hasCode } from "vael:error";

const err = new Error("wrapper", { cause: Object.assign(new Error("io"), { code: "EIO" }) });
const found = findCause(err, (node) => hasCode(node, "EIO"));
console.log(found?.code); // "EIO"
```

### formatError

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> formatError(error: <span class="vael-tok-kw">unknown</span>, options?: <a class="vael-type-link" href="#formaterroroptions">FormatErrorOptions</a>): <span class="vael-tok-kw">string</span>;</code></pre>

Format an error and its bounded cause chain into human-readable multi-line
text with `Caused by`/`Suppressed`/`Parallel`/`Reason` edge labels and any
`helpUrl` line.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>error</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td>Error or arbitrary value to format.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#formaterroroptions">FormatErrorOptions</a></code></td><td>Optional formatting configuration (<code>includeStack</code>, <code>maxDepth</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Formatted diagnostic string.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>options</code> is invalid or <code>maxDepth</code> is not a number.</li><li><code>RangeError</code> — when <code>maxDepth</code> is negative or not an integer.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { VaelError, formatError } from "vael:error";

const root = new VaelError("ECONNRESET", { code: "E_NET" });
const outer = new VaelError("request failed", { cause: root });
console.log(formatError(outer, { includeStack: false }));
```

## Classes

### VaelError

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> VaelError <span class="vael-tok-kw">extends</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> {
  <span class="vael-tok-kw">constructor</span>(message?: <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#vaelerroroptions">VaelErrorOptions</a>);
  <span class="vael-tok-kw">override</span> <span class="vael-tok-kw">readonly</span> name: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> code: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> helpUrl?: <span class="vael-tok-kw">string</span>;
  toJSON(options?: <a class="vael-type-link" href="#errorserializeoptions">ErrorSerializeOptions</a>): <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;;
  toString(): <span class="vael-tok-kw">string</span>;
}</code></pre>

Base error class for Vael error types with non-enumerable `name`,
enumerable `code`, optional `helpUrl`, cause chaining, and cycle-safe
`toJSON()`.

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code><span class="vael-tok-kw">constructor</span>(message?: <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#vaelerroroptions">VaelErrorOptions</a>);</code></pre>

Construct a `VaelError` with optional message and metadata.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>message</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Human-readable error description (defaults to <code>&quot;&quot;</code>).</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#vaelerroroptions">VaelErrorOptions</a></code></td><td>Optional <code>code</code>, <code>cause</code>, and <code>helpUrl</code> metadata.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>options</code> is provided and not an object.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { VaelError } from "vael:error";

const err = new VaelError("failed to load config", {
  code: "VAEL_CONFIG",
  helpUrl: "https://vaeljs.com/docs/config",
});
console.log(err.code, err.helpUrl);
```

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>name</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Non-enumerable error class name (<code>&quot;VaelError&quot;</code> or subclass tag).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr><tr><td><code>code</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Enumerable machine-readable error code (defaults to <code>&quot;VAEL_ERROR&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr><tr><td><code>helpUrl</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Optional documentation URL associated with this error.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### VaelError.toJSON

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span></div>
<pre class="vael-sig"><code>toJSON(options?: <a class="vael-type-link" href="#errorserializeoptions">ErrorSerializeOptions</a>): <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;;</code></pre>

Serialize the error into a plain cycle-safe JSON-compatible object
bounded to depth 8.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#errorserializeoptions">ErrorSerializeOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;</code> — Plain object containing <code>name</code>, <code>code</code>, <code>message</code>, optional <code>_tag</code>, <code>helpUrl</code>, extra own fields, and serialized <code>cause</code>.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { VaelError } from "vael:error";

const err = new VaelError("boom", { code: "E_BOOM" });
console.log(JSON.stringify(err));
```

#### VaelError.toString

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span></div>
<pre class="vael-sig"><code>toString(): <span class="vael-tok-kw">string</span>;</code></pre>

Format the error as `"Name [CODE]: message"` (omitting `[CODE]` when
`code === name`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Formatted single-line error summary.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { VaelError } from "vael:error";

const err = new VaelError("connection lost", { code: "E_CONN" });
console.log(err.toString()); // "VaelError [E_CONN]: connection lost"
```

### Panic

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> Panic <span class="vael-tok-kw">extends</span> <a class="vael-type-link" href="#vaelerror">VaelError</a> {
  <span class="vael-tok-kw">constructor</span>(message?: <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#panicoptions">PanicOptions</a>);
  <span class="vael-tok-kw">static</span> <span class="vael-tok-kw">is</span>(value: <span class="vael-tok-kw">unknown</span>): value <span class="vael-tok-kw">is</span> <a class="vael-type-link" href="#panic-1">Panic</a>;
  <span class="vael-tok-kw">override</span> <span class="vael-tok-kw">readonly</span> name: <span class="vael-tok-str">&quot;Panic&quot;</span>;
  <span class="vael-tok-kw">readonly</span> _tag: <span class="vael-tok-str">&quot;Panic&quot;</span>;
  <span class="vael-tok-kw">readonly</span> code: <span class="vael-tok-str">&quot;VAEL_ERROR_PANIC&quot;</span>;
  <span class="vael-tok-kw">readonly</span> suppressed?: <span class="vael-tok-kw">unknown</span>;
  toJSON(options?: <a class="vael-type-link" href="#errorserializeoptions">ErrorSerializeOptions</a>): <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;;
  toString(): <span class="vael-tok-kw">string</span>;
}</code></pre>

Unrecoverable defect class representing programming bugs and invariant
violations.

Deliberately not branded as a `TaggedError`, so typed `Result` error
boundaries (`gen`, `step`, `tryCatch`, `tryCatchSync`) propagate `Panic`
rather than converting it into `Fail`.

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code><span class="vael-tok-kw">constructor</span>(message?: <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#panicoptions">PanicOptions</a>);</code></pre>

Construct a `Panic` defect with optional message and cause metadata.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>message</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Human-readable defect description (defaults to <code>&quot;Panic&quot;</code>).</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#panicoptions">PanicOptions</a></code></td><td>Optional <code>cause</code> and <code>suppressed</code> fields.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>options</code> is provided and not an object.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Panic } from "vael:error";

const defect = new Panic("unreachable state", { cause: new Error("invariant") });
console.log(defect.code, defect._tag); // "VAEL_ERROR_PANIC" "Panic"
```

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>name</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;Panic&quot;</span></code></td><td>Error class name (<code>&quot;Panic&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr><tr><td><code>_tag</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;Panic&quot;</span></code></td><td>Discriminant tag (<code>&quot;Panic&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr><tr><td><code>code</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;VAEL_ERROR_PANIC&quot;</span></code></td><td>Machine-readable error code (<code>&quot;VAEL_ERROR_PANIC&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr><tr><td><code>suppressed</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td>Secondary value or cleanup error suppressed during unwinding, if any.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### Panic.is

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-kind">static</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">static</span> <span class="vael-tok-kw">is</span>(value: <span class="vael-tok-kw">unknown</span>): value <span class="vael-tok-kw">is</span> <a class="vael-type-link" href="#panic-1">Panic</a>;</code></pre>

Unforgeable runtime brand check for `Panic` instances.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td>Candidate value to test.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">value <span class="vael-tok-kw">is</span> <a class="vael-type-link" href="#panic-1">Panic</a></code> — <code>true</code> if <code>value</code> is a genuine <code>Panic</code> instance.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Panic } from "vael:error";

console.log(Panic.is(new Panic("bug"))); // true
console.log(Panic.is({ _tag: "Panic" })); // false
```

#### Panic.toJSON

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span></div>
<pre class="vael-sig"><code>toJSON(options?: <a class="vael-type-link" href="#errorserializeoptions">ErrorSerializeOptions</a>): <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;;</code></pre>

Serialize the panic into a plain cycle-safe JSON-compatible object.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#errorserializeoptions">ErrorSerializeOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;</code> — Plain object containing <code>name</code>, <code>_tag</code>, <code>code</code>, <code>message</code>, and optional <code>suppressed</code>/<code>cause</code>.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Panic } from "vael:error";

const defect = new Panic("bad invariant");
console.log(defect.toJSON().code); // "VAEL_ERROR_PANIC"
```

#### Panic.toString

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span></div>
<pre class="vael-sig"><code>toString(): <span class="vael-tok-kw">string</span>;</code></pre>

Format the panic as `"Panic [VAEL_ERROR_PANIC]: message"`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Formatted panic summary.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Panic } from "vael:error";

console.log(new Panic("corrupt state").toString());
```

### UnhandledError

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> UnhandledError <span class="vael-tok-kw">extends</span> <a class="vael-type-link" href="#vaelerror">VaelError</a> {
  <span class="vael-tok-kw">readonly</span> __brand: <a class="vael-type-link" href="#taggederrorbrand">TaggedErrorBrand</a>&lt;<span class="vael-tok-str">&quot;UnhandledError&quot;</span>&gt;;
  <span class="vael-tok-kw">static</span> <span class="vael-tok-kw">readonly</span> tag: <span class="vael-tok-str">&quot;UnhandledError&quot;</span>;
  <span class="vael-tok-kw">static</span> <span class="vael-tok-kw">is</span>(value: <span class="vael-tok-kw">unknown</span>): value <span class="vael-tok-kw">is</span> <a class="vael-type-link" href="#unhandlederror">UnhandledError</a>;
  <span class="vael-tok-kw">constructor</span>(cause: <span class="vael-tok-kw">unknown</span>, message?: <span class="vael-tok-kw">string</span>);
  <span class="vael-tok-kw">override</span> <span class="vael-tok-kw">readonly</span> name: <span class="vael-tok-str">&quot;UnhandledError&quot;</span>;
  <span class="vael-tok-kw">readonly</span> _tag: <span class="vael-tok-str">&quot;UnhandledError&quot;</span>;
  <span class="vael-tok-kw">override</span> <span class="vael-tok-kw">readonly</span> code: <span class="vael-tok-str">&quot;VAEL_ERROR_UNHANDLED&quot;</span>;
  <span class="vael-tok-kw">override</span> <span class="vael-tok-kw">readonly</span> cause: <span class="vael-tok-kw">unknown</span>;
}</code></pre>

Branded `TaggedError` wrapping an unknown thrown value captured by
`tryCatch`, `tryCatchSync`, or `failFrom`.

Carries `_tag = "UnhandledError"`, `name = "UnhandledError"`, and
`code = "VAEL_ERROR_UNHANDLED"`.

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code><span class="vael-tok-kw">constructor</span>(cause: <span class="vael-tok-kw">unknown</span>, message?: <span class="vael-tok-kw">string</span>);</code></pre>

Wrap an unknown thrown `cause` with an optional message override.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>cause</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td>Unknown thrown value stored on <code>error.cause</code>.</td></tr><tr><td><code>message</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Optional custom message (defaults to <code>cause.message</code> or summary).</td></tr></tbody></table></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { UnhandledError } from "vael:error";

const err = new UnhandledError({ reason: "boom" }, "Task crashed");
console.log(err.code, err.cause); // "VAEL_ERROR_UNHANDLED" { reason: "boom" }
```

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>__brand</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#taggederrorbrand">TaggedErrorBrand</a>&lt;<span class="vael-tok-str">&quot;UnhandledError&quot;</span>&gt;</code></td><td>Phantom type-level brand marking <code>UnhandledError</code> as a <code>TaggedError</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr><tr><td><code>tag</code> <span class="vael-pill vael-pill-kind">static</span> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;UnhandledError&quot;</span></code></td><td>Discriminant tag string (<code>&quot;UnhandledError&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr><tr><td><code>name</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;UnhandledError&quot;</span></code></td><td>Error class name (<code>&quot;UnhandledError&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr><tr><td><code>_tag</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;UnhandledError&quot;</span></code></td><td>Discriminant tag (<code>&quot;UnhandledError&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr><tr><td><code>code</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;VAEL_ERROR_UNHANDLED&quot;</span></code></td><td>Machine-readable error code (<code>&quot;VAEL_ERROR_UNHANDLED&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr><tr><td><code>cause</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td>Underlying thrown value captured by this <code>UnhandledError</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### UnhandledError.is

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-kind">static</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">static</span> <span class="vael-tok-kw">is</span>(value: <span class="vael-tok-kw">unknown</span>): value <span class="vael-tok-kw">is</span> <a class="vael-type-link" href="#unhandlederror">UnhandledError</a>;</code></pre>

Unforgeable runtime brand guard for `UnhandledError`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td>Candidate value to test.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">value <span class="vael-tok-kw">is</span> <a class="vael-type-link" href="#unhandlederror">UnhandledError</a></code> — <code>true</code> if <code>value</code> is a genuine <code>UnhandledError</code> instance.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { UnhandledError } from "vael:error";

const err = new UnhandledError("unexpected string throw");
console.log(UnhandledError.is(err)); // true
```

### TimeoutError

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> TimeoutError <span class="vael-tok-kw">extends</span> <a class="vael-type-link" href="#vaelerror">VaelError</a> {
  <span class="vael-tok-kw">readonly</span> __brand: <a class="vael-type-link" href="#taggederrorbrand">TaggedErrorBrand</a>&lt;<span class="vael-tok-str">&quot;TimeoutError&quot;</span>&gt;;
  <span class="vael-tok-kw">static</span> <span class="vael-tok-kw">readonly</span> tag: <span class="vael-tok-str">&quot;TimeoutError&quot;</span>;
  <span class="vael-tok-kw">static</span> <span class="vael-tok-kw">is</span>(value: <span class="vael-tok-kw">unknown</span>): value <span class="vael-tok-kw">is</span> <a class="vael-type-link" href="#timeouterror">TimeoutError</a>;
  <span class="vael-tok-kw">constructor</span>(options: <a class="vael-type-link" href="#timeouterroroptions">TimeoutErrorOptions</a>);
  <span class="vael-tok-kw">override</span> <span class="vael-tok-kw">readonly</span> name: <span class="vael-tok-str">&quot;TimeoutError&quot;</span>;
  <span class="vael-tok-kw">readonly</span> _tag: <span class="vael-tok-str">&quot;TimeoutError&quot;</span>;
  <span class="vael-tok-kw">override</span> <span class="vael-tok-kw">readonly</span> code: <span class="vael-tok-str">&quot;VAEL_TIMEOUT&quot;</span>;
  <span class="vael-tok-kw">readonly</span> timeoutMs: <span class="vael-tok-kw">number</span>;
}</code></pre>

Branded `TaggedError` raised when an operation exceeds its timeout.

Carries `_tag = "TimeoutError"`, `name = "TimeoutError"`, and
`code = "VAEL_TIMEOUT"`.

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code><span class="vael-tok-kw">constructor</span>(options: <a class="vael-type-link" href="#timeouterroroptions">TimeoutErrorOptions</a>);</code></pre>

Construct a `TimeoutError` with `timeoutMs` and optional message/cause.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#timeouterroroptions">TimeoutErrorOptions</a></code></td><td>Required timeout configuration containing <code>timeoutMs</code>.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>options</code> is not an object or <code>timeoutMs</code> is not a number.</li><li><code>RangeError</code> — when <code>timeoutMs</code> is negative or non-finite.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { TimeoutError } from "vael:error";

const err = new TimeoutError({ timeoutMs: 250, message: "RPC timed out" });
console.log(err.code, err.timeoutMs); // "VAEL_TIMEOUT" 250
```

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>__brand</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#taggederrorbrand">TaggedErrorBrand</a>&lt;<span class="vael-tok-str">&quot;TimeoutError&quot;</span>&gt;</code></td><td>Phantom type-level brand marking <code>TimeoutError</code> as a <code>TaggedError</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr><tr><td><code>tag</code> <span class="vael-pill vael-pill-kind">static</span> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;TimeoutError&quot;</span></code></td><td>Discriminant tag string (<code>&quot;TimeoutError&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr><tr><td><code>name</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;TimeoutError&quot;</span></code></td><td>Error class name (<code>&quot;TimeoutError&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr><tr><td><code>_tag</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;TimeoutError&quot;</span></code></td><td>Discriminant tag (<code>&quot;TimeoutError&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr><tr><td><code>code</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;VAEL_TIMEOUT&quot;</span></code></td><td>Machine-readable error code (<code>&quot;VAEL_TIMEOUT&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr><tr><td><code>timeoutMs</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Timeout duration in milliseconds.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### TimeoutError.is

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-kind">static</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">static</span> <span class="vael-tok-kw">is</span>(value: <span class="vael-tok-kw">unknown</span>): value <span class="vael-tok-kw">is</span> <a class="vael-type-link" href="#timeouterror">TimeoutError</a>;</code></pre>

Unforgeable runtime brand guard for `TimeoutError`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td>Candidate value to test.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">value <span class="vael-tok-kw">is</span> <a class="vael-type-link" href="#timeouterror">TimeoutError</a></code> — <code>true</code> if <code>value</code> is a genuine <code>TimeoutError</code> instance.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { TimeoutError } from "vael:error";

const err = new TimeoutError({ timeoutMs: 500 });
console.log(TimeoutError.is(err)); // true
```

### CancelledError

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> CancelledError <span class="vael-tok-kw">extends</span> <a class="vael-type-link" href="#vaelerror">VaelError</a> {
  <span class="vael-tok-kw">readonly</span> __brand: <a class="vael-type-link" href="#taggederrorbrand">TaggedErrorBrand</a>&lt;<span class="vael-tok-str">&quot;CancelledError&quot;</span>&gt;;
  <span class="vael-tok-kw">static</span> <span class="vael-tok-kw">readonly</span> tag: <span class="vael-tok-str">&quot;CancelledError&quot;</span>;
  <span class="vael-tok-kw">static</span> <span class="vael-tok-kw">is</span>(value: <span class="vael-tok-kw">unknown</span>): value <span class="vael-tok-kw">is</span> <a class="vael-type-link" href="#cancellederror">CancelledError</a>;
  <span class="vael-tok-kw">constructor</span>(options?: <a class="vael-type-link" href="#cancellederroroptions">CancelledErrorOptions</a>);
  <span class="vael-tok-kw">override</span> <span class="vael-tok-kw">readonly</span> name: <span class="vael-tok-str">&quot;CancelledError&quot;</span>;
  <span class="vael-tok-kw">readonly</span> _tag: <span class="vael-tok-str">&quot;CancelledError&quot;</span>;
  <span class="vael-tok-kw">override</span> <span class="vael-tok-kw">readonly</span> code: <span class="vael-tok-str">&quot;VAEL_CANCELLED&quot;</span>;
  <span class="vael-tok-kw">readonly</span> reason?: <span class="vael-tok-kw">unknown</span>;
}</code></pre>

Branded `TaggedError` raised when a cancellable operation is aborted.

Carries `_tag = "CancelledError"`, `name = "CancelledError"`, and
`code = "VAEL_CANCELLED"`.

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code><span class="vael-tok-kw">constructor</span>(options?: <a class="vael-type-link" href="#cancellederroroptions">CancelledErrorOptions</a>);</code></pre>

Construct a `CancelledError` with optional `reason`, `message`, and `cause`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#cancellederroroptions">CancelledErrorOptions</a></code></td><td>Optional cancellation metadata.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>options</code> is provided and not an object.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { CancelledError } from "vael:error";

const err = new CancelledError({ reason: "user_aborted" });
console.log(err.code, err.reason); // "VAEL_CANCELLED" "user_aborted"
```

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>__brand</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#taggederrorbrand">TaggedErrorBrand</a>&lt;<span class="vael-tok-str">&quot;CancelledError&quot;</span>&gt;</code></td><td>Phantom type-level brand marking <code>CancelledError</code> as a <code>TaggedError</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr><tr><td><code>tag</code> <span class="vael-pill vael-pill-kind">static</span> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;CancelledError&quot;</span></code></td><td>Discriminant tag string (<code>&quot;CancelledError&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr><tr><td><code>name</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;CancelledError&quot;</span></code></td><td>Error class name (<code>&quot;CancelledError&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr><tr><td><code>_tag</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;CancelledError&quot;</span></code></td><td>Discriminant tag (<code>&quot;CancelledError&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr><tr><td><code>code</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;VAEL_CANCELLED&quot;</span></code></td><td>Machine-readable error code (<code>&quot;VAEL_CANCELLED&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr><tr><td><code>reason</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td>Cancellation reason attached at construction, if provided.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### CancelledError.is

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-kind">static</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">static</span> <span class="vael-tok-kw">is</span>(value: <span class="vael-tok-kw">unknown</span>): value <span class="vael-tok-kw">is</span> <a class="vael-type-link" href="#cancellederror">CancelledError</a>;</code></pre>

Unforgeable runtime brand guard for `CancelledError`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td>Candidate value to test.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">value <span class="vael-tok-kw">is</span> <a class="vael-type-link" href="#cancellederror">CancelledError</a></code> — <code>true</code> if <code>value</code> is a genuine <code>CancelledError</code> instance.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { CancelledError } from "vael:error";

const err = new CancelledError({ reason: "shutdown" });
console.log(CancelledError.is(err)); // true
```

## Interfaces

### VaelErrorOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> VaelErrorOptions {
  <span class="vael-tok-kw">readonly</span> code?: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> cause?: <span class="vael-tok-kw">unknown</span>;
  <span class="vael-tok-kw">readonly</span> helpUrl?: <span class="vael-tok-kw">string</span>;
}</code></pre>

Options accepted by `new VaelError(message, options)`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>code</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Machine-readable error code (defaults to <code>&quot;VAEL_ERROR&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr><tr><td><code>cause</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td>Underlying error or thrown value stored on <code>error.cause</code> and appended to <code>error.stack</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr><tr><td><code>helpUrl</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Optional documentation or troubleshooting URL attached to the error.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr></tbody></table></div>

### ErrorSerializeOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> ErrorSerializeOptions {
  <span class="vael-tok-kw">readonly</span> redact?: <span class="vael-tok-kw">boolean</span> | <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[];
  <span class="vael-tok-kw">readonly</span> maxStringLength?: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> includeCauseData?: <span class="vael-tok-kw">boolean</span>;
}</code></pre>

Options accepted by `VaelError.toJSON()` and `Panic.toJSON()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>redact</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span> | <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[]</code></td><td>Redact common credential keys by default, opt out with <code>false</code>, or add extra key names with an array (defaults to <code>true</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr><tr><td><code>maxStringLength</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Maximum serialized string length before truncation (defaults to 4096).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr><tr><td><code>includeCauseData</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Include serialized <code>cause</code>/<code>suppressed</code> payloads (defaults to <code>true</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr></tbody></table></div>

### TaggedErrorBrand

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> TaggedErrorBrand&lt;Tag <span class="vael-tok-kw">extends</span> <span class="vael-tok-kw">string</span>&gt; {
  <span class="vael-tok-kw">readonly</span> __taggedErrorBrand: Tag;
}</code></pre>

Phantom type-level brand for branded `TaggedError` instances. The runtime
brand is a private `WeakSet`, not an exported symbol property.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>__taggedErrorBrand</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline">Tag</code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr></tbody></table></div>

### TaggedErrorMeta

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> TaggedErrorMeta&lt;Tag <span class="vael-tok-kw">extends</span> <span class="vael-tok-kw">string</span>&gt; {
  <span class="vael-tok-kw">readonly</span> __brand: <a class="vael-type-link" href="#taggederrorbrand">TaggedErrorBrand</a>&lt;Tag&gt;;
  <span class="vael-tok-kw">readonly</span> _tag: Tag;
  <span class="vael-tok-kw">readonly</span> code: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> helpUrl?: <span class="vael-tok-kw">string</span>;
}</code></pre>

Unforgeable metadata shape carried by every branded `TaggedError`
instance (`TaggedError(...)`, `UnhandledError`, `TimeoutError`, and
`CancelledError`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>__brand</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#taggederrorbrand">TaggedErrorBrand</a>&lt;Tag&gt;</code></td><td>Phantom type-level brand distinguishing genuine <code>TaggedError</code> instances from plain objects spoofing <code>_tag</code> (runtime brand is a private <code>WeakSet</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr><tr><td><code>_tag</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline">Tag</code></td><td>Non-writable, non-configurable discriminant tag identifying the error variant.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr><tr><td><code>code</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Machine-readable error code assigned by <code>defaults.code</code> or per-instance <code>props.code</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr><tr><td><code>helpUrl</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Optional documentation or troubleshooting URL attached to the error.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr></tbody></table></div>

### TaggedErrorConstructor

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> TaggedErrorConstructor&lt;Tag <span class="vael-tok-kw">extends</span> <span class="vael-tok-kw">string</span>&gt; {
  <span class="vael-tok-kw">new</span> &lt;Props <span class="vael-tok-kw">extends</span> object = object&gt;(
      ...args: {} <span class="vael-tok-kw">extends</span> <a class="vael-type-link" href="#taggederrorprops">TaggedErrorProps</a>&lt;Props&gt;
        ? [props?: <a class="vael-type-link" href="#taggederrorprops">TaggedErrorProps</a>&lt;Props&gt;]
        : [props: <a class="vael-type-link" href="#taggederrorprops">TaggedErrorProps</a>&lt;Props&gt;]
    ): <a class="vael-type-link" href="#vaelerror">VaelError</a> &amp; <a class="vael-type-link" href="#taggederrormeta">TaggedErrorMeta</a>&lt;Tag&gt; &amp; <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#readonlytype" target="_blank" rel="noopener">Readonly</a>&lt;Props&gt;;
  <span class="vael-tok-kw">readonly</span> tag: Tag;
  <span class="vael-tok-kw">is</span>&lt;T <span class="vael-tok-kw">extends</span> <a class="vael-type-link" href="#taggederrorinstance">TaggedErrorInstance</a>&lt;Tag&gt;&gt;(
      <span class="vael-tok-kw">this</span>: abstract <span class="vael-tok-kw">new</span> (...args: <span class="vael-tok-kw">any</span>[]) =&gt; T,
      value: <span class="vael-tok-kw">unknown</span>,
    ): value <span class="vael-tok-kw">is</span> T;
}</code></pre>

Constructor returned by `TaggedError(tag, defaults)`.

Supports subclassing with typed extra fields via
`class MyError extends TaggedError("MyError")<{ readonly field: string }> {}`.

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code><span class="vael-tok-kw">new</span> &lt;Props <span class="vael-tok-kw">extends</span> object = object&gt;(
  ...args: {} <span class="vael-tok-kw">extends</span> <a class="vael-type-link" href="#taggederrorprops">TaggedErrorProps</a>&lt;Props&gt;
    ? [props?: <a class="vael-type-link" href="#taggederrorprops">TaggedErrorProps</a>&lt;Props&gt;]
    : [props: <a class="vael-type-link" href="#taggederrorprops">TaggedErrorProps</a>&lt;Props&gt;]
): <a class="vael-type-link" href="#vaelerror">VaelError</a> &amp; <a class="vael-type-link" href="#taggederrormeta">TaggedErrorMeta</a>&lt;Tag&gt; &amp; <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#readonlytype" target="_blank" rel="noopener">Readonly</a>&lt;Props&gt;;</code></pre>

Instantiate the tagged error with optional custom fields and metadata.

Reserved keys (`_tag`, `name`, `code`, `message`, `cause`, `helpUrl`,
`stack`, `__proto__`) are handled or ignored so internal invariants
cannot be overwritten.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>...args</code></td><td><code class="vael-type-inline">{} <span class="vael-tok-kw">extends</span> <a class="vael-type-link" href="#taggederrorprops">TaggedErrorProps</a>&lt;Props&gt;
        ? [props?: <a class="vael-type-link" href="#taggederrorprops">TaggedErrorProps</a>&lt;Props&gt;]
        : [props: <a class="vael-type-link" href="#taggederrorprops">TaggedErrorProps</a>&lt;Props&gt;]</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>props</code> is provided and not an object.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { TaggedError } from "vael:error";

class NotFoundError extends TaggedError("NotFoundError")<{
  readonly id: string;
}> {}

const err = new NotFoundError({ id: "user_1", message: "User not found" });
console.log(err._tag, err.id);
```

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>tag</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline">Tag</code></td><td>Discriminant tag string bound to this constructor.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### TaggedErrorConstructor.is

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">is</span>&lt;T <span class="vael-tok-kw">extends</span> <a class="vael-type-link" href="#taggederrorinstance">TaggedErrorInstance</a>&lt;Tag&gt;&gt;(
  <span class="vael-tok-kw">this</span>: abstract <span class="vael-tok-kw">new</span> (...args: <span class="vael-tok-kw">any</span>[]) =&gt; T,
  value: <span class="vael-tok-kw">unknown</span>,
): value <span class="vael-tok-kw">is</span> T;</code></pre>

Unforgeable runtime brand and `instanceof` guard for this error class.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>this</code></td><td><code class="vael-type-inline">abstract <span class="vael-tok-kw">new</span> (...args: <span class="vael-tok-kw">any</span>[]) =&gt; T</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td>Candidate value to test.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">value <span class="vael-tok-kw">is</span> T</code> — <code>true</code> if <code>value</code> was constructed by this class (or subclass) and branded.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { TaggedError } from "vael:error";

class AuthError extends TaggedError("AuthError") {}
const err = new AuthError({ message: "Unauthorized" });
console.log(AuthError.is(err)); // true
console.log(AuthError.is({ _tag: "AuthError" })); // false
```

### PanicOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> PanicOptions {
  <span class="vael-tok-kw">readonly</span> cause?: <span class="vael-tok-kw">unknown</span>;
  <span class="vael-tok-kw">readonly</span> suppressed?: <span class="vael-tok-kw">unknown</span>;
}</code></pre>

Options accepted by `new Panic(message, options)`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>cause</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td>Underlying error or thrown value that caused the defect.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr><tr><td><code>suppressed</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td>Secondary value or cleanup error suppressed during unwinding.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr></tbody></table></div>

### TimeoutErrorOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> TimeoutErrorOptions {
  <span class="vael-tok-kw">readonly</span> timeoutMs: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> message?: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> cause?: <span class="vael-tok-kw">unknown</span>;
}</code></pre>

Options accepted by `new TimeoutError(options)`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>timeoutMs</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Elapsed timeout duration in milliseconds (must be finite and <code>&gt;= 0</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr><tr><td><code>message</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Optional custom error message (defaults to <code>&quot;Operation timed out after &lt;timeoutMs&gt;ms&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr><tr><td><code>cause</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td>Optional underlying cause stored on <code>error.cause</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr></tbody></table></div>

### CancelledErrorOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> CancelledErrorOptions {
  <span class="vael-tok-kw">readonly</span> reason?: <span class="vael-tok-kw">unknown</span>;
  <span class="vael-tok-kw">readonly</span> message?: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> cause?: <span class="vael-tok-kw">unknown</span>;
}</code></pre>

Options accepted by `new CancelledError(options)`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>reason</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td>Cancellation reason propagated from a signal or caller.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr><tr><td><code>message</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Optional custom error message (defaults to <code>reason.message</code>, string <code>reason</code>, or <code>&quot;Operation cancelled&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr><tr><td><code>cause</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td>Optional underlying cause stored on <code>error.cause</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr></tbody></table></div>

### FormatErrorOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> FormatErrorOptions {
  <span class="vael-tok-kw">readonly</span> includeStack?: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">readonly</span> cleanStack?: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">readonly</span> maxDepth?: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> redact?: <span class="vael-tok-kw">boolean</span> | <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[];
  <span class="vael-tok-kw">readonly</span> maxStringLength?: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> includeCauseData?: <span class="vael-tok-kw">boolean</span>;
}</code></pre>

Options accepted by `formatError(error, options)`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>includeStack</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Include <code>.stack</code> traces for each node in the cause chain (defaults to <code>false</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr><tr><td><code>cleanStack</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Strip internal runtime frames from included stacks (defaults to <code>false</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr><tr><td><code>maxDepth</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Maximum cause-chain depth to format (defaults to <code>32</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr><tr><td><code>redact</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span> | <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[]</code></td><td>Redact common credential keys by default, opt out with <code>false</code>, or add extra key names with an array (defaults to <code>true</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr><tr><td><code>maxStringLength</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Maximum string length to render before truncation (defaults to 4096).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr><tr><td><code>includeCauseData</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Include serialized <code>cause</code> payload summaries (defaults to <code>true</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.5</span></td></tr></tbody></table></div>

## Type Aliases

### CoreErrorCode

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> CoreErrorCode =
  | <span class="vael-tok-str">&quot;VAEL_ERROR_PANIC&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_ERROR_UNHANDLED&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_TIMEOUT&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_CANCELLED&quot;</span>;</code></pre>

Built-in error codes raised by `vael:error` and `vael:concurrency`
core error classes.

### TaggedErrorInstance

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> TaggedErrorInstance&lt;Tag <span class="vael-tok-kw">extends</span> <span class="vael-tok-kw">string</span> = <span class="vael-tok-kw">string</span>&gt; = <a class="vael-type-link" href="#vaelerror">VaelError</a> &amp; <a class="vael-type-link" href="#taggederrormeta">TaggedErrorMeta</a>&lt;Tag&gt;;</code></pre>

Common instance type satisfied by all branded `TaggedError` instances
with discriminant tag `Tag`.

### TaggedErrorProps

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> TaggedErrorProps&lt;Props <span class="vael-tok-kw">extends</span> object&gt; = Props &amp; {
  <span class="vael-tok-cmt">/**
   * Human-readable error message (defaults to `tag`).
   *
   * @since 0.0.0-alpha.5
   */</span>
  <span class="vael-tok-kw">readonly</span> message?: <span class="vael-tok-kw">string</span>;

  <span class="vael-tok-cmt">/**
   * Per-instance machine-readable error code override.
   *
   * @since 0.0.0-alpha.5
   */</span>
  <span class="vael-tok-kw">readonly</span> code?: <span class="vael-tok-kw">string</span>;

  <span class="vael-tok-cmt">/**
   * Underlying error or thrown value stored on `error.cause`.
   *
   * @since 0.0.0-alpha.5
   */</span>
  <span class="vael-tok-kw">readonly</span> cause?: <span class="vael-tok-kw">unknown</span>;

  <span class="vael-tok-cmt">/**
   * Per-instance documentation URL override.
   *
   * @since 0.0.0-alpha.5
   */</span>
  <span class="vael-tok-kw">readonly</span> helpUrl?: <span class="vael-tok-kw">string</span>;
};</code></pre>

Constructor property payload accepted by a `TaggedError` subclass
(`Props` merged with optional `message`, `code`, `cause`, and `helpUrl`).

### DefinedHandlerKeys

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> DefinedHandlerKeys&lt;H&gt; = {
  [K in <span class="vael-tok-kw">keyof</span> H]-?: <span class="vael-tok-kw">undefined</span> <span class="vael-tok-kw">extends</span> H[K] ? <span class="vael-tok-kw">never</span> : K;
}[<span class="vael-tok-kw">keyof</span> H];</code></pre>

Extract keys of a partial handler map `H` whose value type does not include
`undefined`, so `matchErrorPartial` excludes only genuinely handled tags
from its fallback parameter.

### HandlerReturn

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.5</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> HandlerReturn&lt;F&gt; = F <span class="vael-tok-kw">extends</span> (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">infer</span> R ? R : <span class="vael-tok-kw">never</span>;</code></pre>

Extract the return type of a handler function `F` (or `never` when `F` is
`undefined`).
