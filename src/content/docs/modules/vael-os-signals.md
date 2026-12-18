---
title: "vael:os/signals"
description: "Operating system signal handling, async signal waiting, and PID signaling."
---

Operating system signal handling, async signal waiting, and PID signaling.

Available on native `vjs` (`vaeljs`) and `vjs-lite` (`vaeljs-lite`) runtimes
(not exposed in `wasm32` or `virtual-fs` sandboxes). Backed by an
async-signal-safe self-pipe + `sigaction` dispatcher on Unix and a
refcounted `SetConsoleCtrlHandler` + Win32 handle dispatcher on Windows.
Installs no globals.

<div class="vael-api-header-card">
  <div class="vael-api-header-row">
    <span class="vael-api-spec"><code>import ... from "vael:os/signals"</code></span>
    <div class="vael-api-pills"><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span> <span class="vael-pill vael-pill-v8">vjs (V8)</span> <span class="vael-pill vael-pill-lite">vjs-lite (QuickJS)</span></div>
  </div>
  <div class="vael-api-feature"><strong>Cargo feature:</strong> Always enabled in <code>vaeljs-core</code>; <code>vael-os</code> (default) in <code>vaeljs-lite-core</code></div>
  <div class="vael-api-note">Native <code>vjs</code> and <code>vjs-lite</code> only (<code>HostReactor</code> on Lite); not available on <code>wasm32</code> / <code>virtual-fs</code>.</div>
</div>

## Example

```ts
import { SIGNALS, on, send } from "vael:os/signals";
import { current } from "vael:os/proc";

console.log(SIGNALS.SIGINT);
const sub = on("SIGUSR1", (sig) => {
  console.log("received", sig);
  sub.dispose();
});
send(current().pid, "SIGUSR1");
```

<div class="vael-api-toc">
<div class="vael-api-toc-title">API Symbols</div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Functions (6)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#on"><div class="vael-api-toc-name"><code>on</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Register a persistent listener invoked whenever <code>signal</code> is delivered to the current OS task.</div></a>
<a class="vael-api-toc-item" href="#once"><div class="vael-api-toc-name"><code>once</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Register a one-shot listener invoked at most once when <code>signal</code> is next delivered to the current OS task.</div></a>
<a class="vael-api-toc-item" href="#off"><div class="vael-api-toc-name"><code>off</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Remove the first active listener registered for <code>(signal, handler)</code>.</div></a>
<a class="vael-api-toc-item" href="#waitfor"><div class="vael-api-toc-name"><code>waitFor</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Asynchronously wait for the next delivery of <code>signal</code>, optionally bounded by <code>options.timeout</code> milliseconds.</div></a>
<a class="vael-api-toc-item" href="#send"><div class="vael-api-toc-name"><code>send</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Send a signal to a single target PID (<code>pid &gt;= 1</code>).</div></a>
<a class="vael-api-toc-item" href="#raise"><div class="vael-api-toc-name"><code>raise</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Deliver <code>signal</code> to the caller.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Interfaces (2)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#waitforoptions"><div class="vael-api-toc-name"><code>WaitForOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Options accepted by waitFor.</div></a>
<a class="vael-api-toc-item" href="#signalsubscription"><div class="vael-api-toc-name"><code>SignalSubscription</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Frozen handle representing an active signal listener registered via on or once.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Type Aliases (1)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#signalname"><div class="vael-api-toc-name"><code>SignalName</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Canonical OS signal name supported across <code>vael:os/signals</code> APIs.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Constants (1)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#signals"><div class="vael-api-toc-name"><code>SIGNALS</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Frozen map of signal names supported on the current host platform to their numeric OS signal values.</div></a>
</div></div>
</div>

## Functions

### on

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> on(
  signal: <a class="vael-type-link" href="#signalname">SignalName</a>,
  handler: (signal: <a class="vael-type-link" href="#signalname">SignalName</a>) =&gt; <span class="vael-tok-kw">void</span>,
): <a class="vael-type-link" href="#signalsubscription">SignalSubscription</a>;</code></pre>

Register a persistent listener invoked whenever `signal` is delivered to
the current OS task.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>signal</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#signalname">SignalName</a></code></td><td>Signal name to listen for (must be catchable on this host).</td></tr><tr><td><code>handler</code></td><td><code class="vael-type-inline">(signal: <a class="vael-type-link" href="#signalname">SignalName</a>) =&gt; <span class="vael-tok-kw">void</span></code></td><td>Callback invoked with the delivered signal name.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#signalsubscription">SignalSubscription</a></code> — Frozen SignalSubscription handle.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>signal</code> is unsupported or <code>handler</code> is not a function.</li><li><code>RangeError</code> — when <code>signal</code> cannot be caught (such as <code>&quot;SIGKILL&quot;</code>).</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { on } from "vael:os/signals";

const sub = on("SIGUSR1", (sig) => console.log(sig));
sub.dispose();
```

### once

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> once(
  signal: <a class="vael-type-link" href="#signalname">SignalName</a>,
  handler: (signal: <a class="vael-type-link" href="#signalname">SignalName</a>) =&gt; <span class="vael-tok-kw">void</span>,
): <a class="vael-type-link" href="#signalsubscription">SignalSubscription</a>;</code></pre>

Register a one-shot listener invoked at most once when `signal` is next
delivered to the current OS task.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>signal</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#signalname">SignalName</a></code></td><td>Signal name to listen for (must be catchable on this host).</td></tr><tr><td><code>handler</code></td><td><code class="vael-type-inline">(signal: <a class="vael-type-link" href="#signalname">SignalName</a>) =&gt; <span class="vael-tok-kw">void</span></code></td><td>Callback invoked with the delivered signal name.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#signalsubscription">SignalSubscription</a></code> — Frozen SignalSubscription handle.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>signal</code> is unsupported or <code>handler</code> is not a function.</li><li><code>RangeError</code> — when <code>signal</code> cannot be caught (such as <code>&quot;SIGKILL&quot;</code>).</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { once } from "vael:os/signals";

const sub = once("SIGUSR1", (sig) => console.log("once", sig));
sub.dispose();
```

### off

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> off(
  signal: <a class="vael-type-link" href="#signalname">SignalName</a>,
  handler: (signal: <a class="vael-type-link" href="#signalname">SignalName</a>) =&gt; <span class="vael-tok-kw">void</span>,
): <span class="vael-tok-kw">boolean</span>;</code></pre>

Remove the first active listener registered for `(signal, handler)`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>signal</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#signalname">SignalName</a></code></td><td>Signal name.</td></tr><tr><td><code>handler</code></td><td><code class="vael-type-inline">(signal: <a class="vael-type-link" href="#signalname">SignalName</a>) =&gt; <span class="vael-tok-kw">void</span></code></td><td>Callback function previously passed to on or once.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code> — <code>true</code> if a matching active listener was found and disposed, <code>false</code> otherwise.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>signal</code> is unsupported or <code>handler</code> is not a function.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { on, off } from "vael:os/signals";

const handler = () => {};
on("SIGUSR1", handler);
console.log(off("SIGUSR1", handler));
```

### waitFor

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> waitFor(
  signal: <a class="vael-type-link" href="#signalname">SignalName</a>,
  options?: <a class="vael-type-link" href="#waitforoptions">WaitForOptions</a>,
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#signalname">SignalName</a>&gt;;</code></pre>

Asynchronously wait for the next delivery of `signal`, optionally bounded
by `options.timeout` milliseconds.

Rejects with an `Error` having `code === "VAEL_OS_SIGNAL_TIMEOUT"` if the
timeout expires first.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>signal</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#signalname">SignalName</a></code></td><td>Catchable signal name to wait for.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#waitforoptions">WaitForOptions</a></code></td><td>Optional timeout settings (<code>timeout</code> in <code>1..=86_400_000</code> ms).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#signalname">SignalName</a>&gt;</code> — Promise resolving to the delivered SignalName.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>signal</code> or <code>options</code> has an invalid type.</li><li><code>RangeError</code> — when <code>signal</code> is uncatchable or <code>options.timeout</code> is out of range.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { waitFor } from "vael:os/signals";

try {
  await waitFor("SIGALRM", { timeout: 25 });
} catch (err) {
  console.log((err as Error & { code?: string }).code);
}
```

### send

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> send(pid: <span class="vael-tok-kw">number</span>, signal?: <a class="vael-type-link" href="#signalname">SignalName</a> | <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Send a signal to a single target PID (`pid >= 1`).

This is not limited to the caller or its children. Any task of the same
UID can be signaled. `raise` delivers a signal to the caller.

Defaults to `"SIGTERM"`. Signal `0` performs a liveness/permission probe.
On Windows, supports `0`, `"SIGTERM"`, and `"SIGKILL"` via `OpenProcess`
and `TerminateProcess`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>pid</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Target PID (safe positive integer <code>&gt;= 1</code>).</td></tr><tr><td><code>signal</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#signalname">SignalName</a> | <span class="vael-tok-kw">number</span></code></td><td>Signal name or numeric signal (defaults to <code>&quot;SIGTERM&quot;</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>pid</code> or <code>signal</code> has an invalid type.</li><li><code>RangeError</code> — when <code>pid</code> is not a safe positive integer or <code>signal</code> number is out of range.</li><li><code>Error</code> — when the OS signal call fails.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { send } from "vael:os/signals";
import { current } from "vael:os/proc";

send(current().pid, 0);
```

### raise

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> raise(signal: <a class="vael-type-link" href="#signalname">SignalName</a> | <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Deliver `signal` to the caller.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>signal</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#signalname">SignalName</a> | <span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { raise } from "vael:os/signals";
raise("SIGCONT");
```

## Interfaces

### WaitForOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> WaitForOptions {
  <span class="vael-tok-kw">readonly</span> timeout?: <span class="vael-tok-kw">number</span>;
}</code></pre>

Options accepted by waitFor.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>timeout</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Maximum time to wait in milliseconds (<code>1..=86_400_000</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr></tbody></table></div>

### SignalSubscription

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> SignalSubscription {
  <span class="vael-tok-kw">readonly</span> signal: <a class="vael-type-link" href="#signalname">SignalName</a>;
  dispose(): <span class="vael-tok-kw">void</span>;
  [Symbol.dispose](): <span class="vael-tok-kw">void</span>;
}</code></pre>

Frozen handle representing an active signal listener registered via
on or once.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>signal</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#signalname">SignalName</a></code></td><td>Signal name this subscription listens for.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### SignalSubscription.dispose

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span></div>
<pre class="vael-sig"><code>dispose(): <span class="vael-tok-kw">void</span>;</code></pre>

Idempotently unregister this signal listener and release the underlying
host signal watcher.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { on } from "vael:os/signals";

const sub = on("SIGUSR1", () => {});
sub.dispose();
```

#### SignalSubscription.[Symbol.dispose]

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span></div>
<pre class="vael-sig"><code>[Symbol.dispose](): <span class="vael-tok-kw">void</span>;</code></pre>

Explicit resource management disposal alias for dispose.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { on } from "vael:os/signals";

using _sub = on("SIGUSR1", () => {});
```

## Type Aliases

### SignalName

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> SignalName =
  | <span class="vael-tok-str">&quot;SIGINT&quot;</span>
  | <span class="vael-tok-str">&quot;SIGTERM&quot;</span>
  | <span class="vael-tok-str">&quot;SIGHUP&quot;</span>
  | <span class="vael-tok-str">&quot;SIGQUIT&quot;</span>
  | <span class="vael-tok-str">&quot;SIGUSR1&quot;</span>
  | <span class="vael-tok-str">&quot;SIGUSR2&quot;</span>
  | <span class="vael-tok-str">&quot;SIGKILL&quot;</span>
  | <span class="vael-tok-str">&quot;SIGSTOP&quot;</span>
  | <span class="vael-tok-str">&quot;SIGPIPE&quot;</span>
  | <span class="vael-tok-str">&quot;SIGCHLD&quot;</span>
  | <span class="vael-tok-str">&quot;SIGALRM&quot;</span>
  | <span class="vael-tok-str">&quot;SIGBREAK&quot;</span>;</code></pre>

Canonical OS signal name supported across `vael:os/signals` APIs.

## Constants

### SIGNALS

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> SIGNALS: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#readonlytype" target="_blank" rel="noopener">Readonly</a>&lt;<a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#partialtype" target="_blank" rel="noopener">Partial</a>&lt;<a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<a class="vael-type-link" href="#signalname">SignalName</a>, <span class="vael-tok-kw">number</span>&gt;&gt;&gt;;</code></pre>

Frozen map of signal names supported on the current host platform to their
numeric OS signal values.
