---
title: "vael:unix/signals"
description: "Full POSIX signal table and PID / pgid signaling (`kill`, `raise`)."
---

Full POSIX signal table and PID / pgid signaling (`kill`, `raise`).

Available on native `vjs` (`vaeljs`) and `vjs-lite` (`vaeljs-lite`) runtimes
on Unix hosts. On non-Unix platforms, `isAvailable()` returns `false` and
OS-bound calls throw with `.code` `"VAEL_UNSUPPORTED_PLATFORM"`. Installs no
globals.

<div class="vael-api-header-card">
  <div class="vael-api-header-row">
    <span class="vael-api-spec"><code>import ... from "vael:unix/signals"</code></span>
    <div class="vael-api-pills"><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span> <span class="vael-pill vael-pill-v8">vjs (V8)</span> <span class="vael-pill vael-pill-lite">vjs-lite (QuickJS)</span></div>
  </div>
  <div class="vael-api-feature"><strong>Cargo feature:</strong> <code>vael-unix</code> (enabled by default in <code>vaeljs-core</code> and <code>vaeljs-lite-core</code>)</div>
  <div class="vael-api-note">Importable on all native OSes (<code>isAvailable()</code> returns <code>false</code> on Windows); not available on <code>wasm32</code>.</div>
</div>

## Example

```ts
import { isAvailable, kill, signalNumber, UnixSignal } from "vael:unix/signals";

if (isAvailable()) {
  console.log("SIGTERM =", signalNumber("SIGTERM"));
  console.log("All signals:", Object.keys(UnixSignal).length);
}
```

<div class="vael-api-toc">
<div class="vael-api-toc-title">API Symbols</div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Functions (6)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#isavailable"><div class="vael-api-toc-name"><code>isAvailable</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Return <code>true</code> when POSIX signaling is supported on the host platform.</div></a>
<a class="vael-api-toc-item" href="#listsignals"><div class="vael-api-toc-name"><code>listSignals</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Return the list of all 27 standard POSIX signal names in the table.</div></a>
<a class="vael-api-toc-item" href="#signalnumber"><div class="vael-api-toc-name"><code>signalNumber</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Return the platform numeric value for a POSIX signal name.</div></a>
<a class="vael-api-toc-item" href="#signalname"><div class="vael-api-toc-name"><code>signalName</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Reverse of signalNumber. Returns <code>null</code> when <code>num</code> is not one of the named signals. <code>kill</code> and <code>raise</code> also accept a numeric signal in...</div></a>
<a class="vael-api-toc-item" href="#kill"><div class="vael-api-toc-name"><code>kill</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Send <code>signal</code> to a target PID (<code>&gt; 0</code>), caller's pgid (<code>0</code>), or negative pgid (<code>-pgid &lt;= -2</code>) via <code>kill(2)</code>.</div></a>
<a class="vael-api-toc-item" href="#raise"><div class="vael-api-toc-name"><code>raise</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Send <code>signal</code> to the caller via <code>raise(3)</code>.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Interfaces (1)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#killoptions"><div class="vael-api-toc-name"><code>KillOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Options controlling <code>kill()</code>.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Type Aliases (1)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#unixsignalname"><div class="vael-api-toc-name"><code>UnixSignalName</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Canonical POSIX signal names in the standard Unix signal table.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Constants (1)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#unixsignal"><div class="vael-api-toc-name"><code>UnixSignal</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Frozen map of POSIX signal names to canonical signal name strings.</div></a>
</div></div>
</div>

## Functions

### isAvailable

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> isAvailable(): <span class="vael-tok-kw">boolean</span>;</code></pre>

Return `true` when POSIX signaling is supported on the host platform.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code> — <code>true</code> on Unix hosts, <code>false</code> otherwise.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { isAvailable } from "vael:unix/signals";

console.log(isAvailable());
```

### listSignals

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> listSignals(): <span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#unixsignalname">UnixSignalName</a>[];</code></pre>

Return the list of all 27 standard POSIX signal names in the table.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#unixsignalname">UnixSignalName</a>[]</code> — Frozen array of canonical <code>UnixSignalName</code> values.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { listSignals } from "vael:unix/signals";

console.log(listSignals().includes("SIGWINCH"));
```

### signalNumber

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> signalNumber(signal: <a class="vael-type-link" href="#unixsignalname">UnixSignalName</a> | <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">number</span>;</code></pre>

Return the platform numeric value for a POSIX signal name.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>signal</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#unixsignalname">UnixSignalName</a> | <span class="vael-tok-kw">string</span></code></td><td>Canonical signal name (for example <code>&quot;SIGTERM&quot;</code> or <code>&quot;TERM&quot;</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code> — Platform numeric signal constant.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>signal</code> is not a string.</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code> (non-Unix) or <code>&quot;VAEL_UNIX_INVALID_INPUT&quot;</code> (unrecognized signal name).</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { isAvailable, signalNumber } from "vael:unix/signals";

if (isAvailable()) {
  console.log(signalNumber("SIGTERM"));
}
```

### signalName

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> signalName(num: <span class="vael-tok-kw">number</span>): <a class="vael-type-link" href="#unixsignalname">UnixSignalName</a> | <span class="vael-tok-kw">null</span>;</code></pre>

Reverse of signalNumber. Returns `null` when `num` is not one of
the named signals. `kill` and `raise` also accept a numeric signal in
`0..=64`, including names outside this table such as `SIGSYS`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>num</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#unixsignalname">UnixSignalName</a> | <span class="vael-tok-kw">null</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { signalName, signalNumber } from "vael:unix/signals";
console.log(signalName(signalNumber("SIGTERM")));
```

### kill

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> kill(
  pidOrPgid: <span class="vael-tok-kw">number</span>,
  signal: <a class="vael-type-link" href="#unixsignalname">UnixSignalName</a> | <span class="vael-tok-kw">string</span>,
  options?: <a class="vael-type-link" href="#killoptions">KillOptions</a>,
): <span class="vael-tok-kw">void</span>;</code></pre>

Send `signal` to a target PID (`> 0`), caller's pgid (`0`), or negative
pgid (`-pgid <= -2`) via `kill(2)`.

Rejects `-1` (broadcast) unless `{ allowBroadcast: true }` is explicitly
passed, and always rejects `INT32_MIN`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>pidOrPgid</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Positive PID, <code>0</code>, or negative <code>-pgid</code>.</td></tr><tr><td><code>signal</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#unixsignalname">UnixSignalName</a> | <span class="vael-tok-kw">string</span></code></td><td>POSIX signal name (for example <code>&quot;SIGTERM&quot;</code>).</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#killoptions">KillOptions</a></code></td><td>Optional safety flags.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>pidOrPgid</code> is not a number, <code>signal</code> is not a string, or <code>options</code> has invalid field types.</li><li><code>RangeError</code> — when <code>pidOrPgid</code> is non-integer, non-finite, or outside signed 32-bit integer bounds (<code>-2147483648..=2147483647</code>).</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code>, <code>&quot;VAEL_UNIX_INVALID_INPUT&quot;</code> (<code>INT32_MIN</code>, <code>-1</code> without <code>allowBroadcast: true</code>, or unrecognized signal name), <code>&quot;VAEL_UNIX_NOT_FOUND&quot;</code> (<code>ESRCH</code>), <code>&quot;VAEL_UNIX_PERMISSION_DENIED&quot;</code> (<code>EPERM</code>), or <code>&quot;VAEL_UNIX_SYSTEM&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { isAvailable, kill } from "vael:unix/signals";

if (isAvailable()) {
  // Signal a pgid (`-pgid`) cleanly:
  // kill(-12345, "SIGTERM");
}
```

### raise

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> raise(signal: <a class="vael-type-link" href="#unixsignalname">UnixSignalName</a> | <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Send `signal` to the caller via `raise(3)`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>signal</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#unixsignalname">UnixSignalName</a> | <span class="vael-tok-kw">string</span></code></td><td>POSIX signal name (for example <code>&quot;SIGUSR1&quot;</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>signal</code> is not a string.</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code>, <code>&quot;VAEL_UNIX_INVALID_INPUT&quot;</code> (unrecognized signal name), <code>&quot;VAEL_UNIX_NOT_FOUND&quot;</code>, <code>&quot;VAEL_UNIX_PERMISSION_DENIED&quot;</code>, or <code>&quot;VAEL_UNIX_SYSTEM&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { isAvailable, raise } from "vael:unix/signals";

if (isAvailable()) {
  raise("SIGCONT");
}
```

## Interfaces

### KillOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> KillOptions {
  allowBroadcast?: <span class="vael-tok-kw">boolean</span>;
}</code></pre>

Options controlling `kill()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>allowBroadcast</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Permit <code>pidOrPgid === -1</code> (broadcast signal to every signalable target). Defaults to <code>false</code> to prevent accidental system-wide signaling.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr></tbody></table></div>

## Type Aliases

### UnixSignalName

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> UnixSignalName =
  | <span class="vael-tok-str">&quot;SIGHUP&quot;</span>
  | <span class="vael-tok-str">&quot;SIGINT&quot;</span>
  | <span class="vael-tok-str">&quot;SIGQUIT&quot;</span>
  | <span class="vael-tok-str">&quot;SIGILL&quot;</span>
  | <span class="vael-tok-str">&quot;SIGTRAP&quot;</span>
  | <span class="vael-tok-str">&quot;SIGABRT&quot;</span>
  | <span class="vael-tok-str">&quot;SIGBUS&quot;</span>
  | <span class="vael-tok-str">&quot;SIGFPE&quot;</span>
  | <span class="vael-tok-str">&quot;SIGKILL&quot;</span>
  | <span class="vael-tok-str">&quot;SIGUSR1&quot;</span>
  | <span class="vael-tok-str">&quot;SIGSEGV&quot;</span>
  | <span class="vael-tok-str">&quot;SIGUSR2&quot;</span>
  | <span class="vael-tok-str">&quot;SIGPIPE&quot;</span>
  | <span class="vael-tok-str">&quot;SIGALRM&quot;</span>
  | <span class="vael-tok-str">&quot;SIGTERM&quot;</span>
  | <span class="vael-tok-str">&quot;SIGCHLD&quot;</span>
  | <span class="vael-tok-str">&quot;SIGCONT&quot;</span>
  | <span class="vael-tok-str">&quot;SIGSTOP&quot;</span>
  | <span class="vael-tok-str">&quot;SIGTSTP&quot;</span>
  | <span class="vael-tok-str">&quot;SIGTTIN&quot;</span>
  | <span class="vael-tok-str">&quot;SIGTTOU&quot;</span>
  | <span class="vael-tok-str">&quot;SIGURG&quot;</span>
  | <span class="vael-tok-str">&quot;SIGXCPU&quot;</span>
  | <span class="vael-tok-str">&quot;SIGXFSZ&quot;</span>
  | <span class="vael-tok-str">&quot;SIGVTALRM&quot;</span>
  | <span class="vael-tok-str">&quot;SIGPROF&quot;</span>
  | <span class="vael-tok-str">&quot;SIGWINCH&quot;</span>;</code></pre>

Canonical POSIX signal names in the standard Unix signal table.

## Constants

### UnixSignal

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> UnixSignal: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#readonlytype" target="_blank" rel="noopener">Readonly</a>&lt;<a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<a class="vael-type-link" href="#unixsignalname">UnixSignalName</a>, <a class="vael-type-link" href="#unixsignalname">UnixSignalName</a>&gt;&gt;;</code></pre>

Frozen map of POSIX signal names to canonical signal name strings.

Canonical signal-name strings, not numbers.

`UnixSignal.SIGTERM === "SIGTERM"`. Use signalNumber for the
platform number, and `vael:os/signals.SIGNALS` when you want a
name-to-number map. This identity is intentional and kept for compatibility.
