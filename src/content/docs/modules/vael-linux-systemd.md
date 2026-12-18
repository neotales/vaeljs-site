---
title: "vael:linux/systemd"
description: "Pure-Rust systemd `sd_notify` datagram client (`$NOTIFY_SOCKET`) and fail-closed argv-only `systemctl` unit management."
---

Pure-Rust systemd `sd_notify` datagram client (`$NOTIFY_SOCKET`) and
fail-closed argv-only `systemctl` unit management.

Available on native `vjs` (`vaeljs`) and `vjs-lite` (`vaeljs-lite`) runtimes
on Linux hosts. On non-Linux platforms, `isAvailable()` returns `false` and
OS-bound operations reject/throw with `.code` `"VAEL_UNSUPPORTED_PLATFORM"`.
Installs no globals.

<div class="vael-api-header-card">
  <div class="vael-api-header-row">
    <span class="vael-api-spec"><code>import ... from "vael:linux/systemd"</code></span>
    <div class="vael-api-pills"><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span> <span class="vael-pill vael-pill-v8">vjs (V8)</span> <span class="vael-pill vael-pill-lite">vjs-lite (QuickJS)</span></div>
  </div>
  <div class="vael-api-feature"><strong>Cargo feature:</strong> <code>vael-linux</code> (enabled by default in <code>vaeljs-core</code> and <code>vaeljs-lite-core</code>)</div>
  <div class="vael-api-note">Importable on all native OSes (<code>isAvailable()</code> returns <code>false</code> off Linux); not available on <code>wasm32</code>.</div>
</div>

## Example

```ts
import { isAvailable, list, ready, unitStatus } from "vael:linux/systemd";

await ready();
if (isAvailable()) {
  const units = await list("system");
  console.log("Units:", units.length);
  console.log(await unitStatus("system", "systemd-journald.service"));
}
```

<div class="vael-api-toc">
<div class="vael-api-toc-title">API Symbols</div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Functions (40)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#isavailable"><div class="vael-api-toc-name"><code>isAvailable</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Return <code>true</code> when systemd (<code>systemctl</code> and <code>/run/systemd/system</code>) is active on this Linux host.</div></a>
<a class="vael-api-toc-item" href="#notify"><div class="vael-api-toc-name"><code>notify</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Asynchronously send an <code>sd_notify</code> state payload over <code>$NOTIFY_SOCKET</code> (supporting both filesystem paths and Linux <code>@abstract</code> sockets).</div></a>
<a class="vael-api-toc-item" href="#notifysync"><div class="vael-api-toc-name"><code>notifySync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Synchronously send an <code>sd_notify</code> state payload over <code>$NOTIFY_SOCKET</code>.</div></a>
<a class="vael-api-toc-item" href="#notifyraw"><div class="vael-api-toc-name"><code>notifyRaw</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Asynchronously send a raw <code>sd_notify</code> payload without <code>KEY=VALUE</code> validation (only NUL/length checks apply). Prefer <code>notify</code> unless the c...</div></a>
<a class="vael-api-toc-item" href="#notifyrawsync"><div class="vael-api-toc-name"><code>notifyRawSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Synchronously send a raw <code>sd_notify</code> payload without <code>KEY=VALUE</code> validation. See <code>notifyRaw</code>.</div></a>
<a class="vael-api-toc-item" href="#ready"><div class="vael-api-toc-name"><code>ready</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Asynchronously send <code>&quot;READY=1&quot;</code> over <code>$NOTIFY_SOCKET</code>.</div></a>
<a class="vael-api-toc-item" href="#readysync"><div class="vael-api-toc-name"><code>readySync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Synchronously send <code>&quot;READY=1&quot;</code> over <code>$NOTIFY_SOCKET</code>.</div></a>
<a class="vael-api-toc-item" href="#reloading"><div class="vael-api-toc-name"><code>reloading</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Asynchronously send <code>&quot;RELOADING=1&quot;</code> over <code>$NOTIFY_SOCKET</code>.</div></a>
<a class="vael-api-toc-item" href="#reloadingsync"><div class="vael-api-toc-name"><code>reloadingSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Synchronously send <code>&quot;RELOADING=1&quot;</code> over <code>$NOTIFY_SOCKET</code>.</div></a>
<a class="vael-api-toc-item" href="#stopping"><div class="vael-api-toc-name"><code>stopping</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Asynchronously send <code>&quot;STOPPING=1&quot;</code> over <code>$NOTIFY_SOCKET</code>.</div></a>
<a class="vael-api-toc-item" href="#stoppingsync"><div class="vael-api-toc-name"><code>stoppingSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Synchronously send <code>&quot;STOPPING=1&quot;</code> over <code>$NOTIFY_SOCKET</code>.</div></a>
<a class="vael-api-toc-item" href="#notifystatus"><div class="vael-api-toc-name"><code>notifyStatus</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Asynchronously send <code>&quot;STATUS=&lt;message&gt;&quot;</code> over <code>$NOTIFY_SOCKET</code>.</div></a>
<a class="vael-api-toc-item" href="#notifystatussync"><div class="vael-api-toc-name"><code>notifyStatusSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Synchronously send <code>&quot;STATUS=&lt;message&gt;&quot;</code> over <code>$NOTIFY_SOCKET</code>.</div></a>
<a class="vael-api-toc-item" href="#watchdog"><div class="vael-api-toc-name"><code>watchdog</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Asynchronously send <code>&quot;WATCHDOG=1&quot;</code> over <code>$NOTIFY_SOCKET</code>.</div></a>
<a class="vael-api-toc-item" href="#watchdogsync"><div class="vael-api-toc-name"><code>watchdogSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Synchronously send <code>&quot;WATCHDOG=1&quot;</code> over <code>$NOTIFY_SOCKET</code>.</div></a>
<a class="vael-api-toc-item" href="#watchdogusec"><div class="vael-api-toc-name"><code>watchdogUsec</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Return the configured systemd watchdog interval in microseconds from <code>$WATCHDOG_USEC</code> (verifying <code>$WATCHDOG_PID</code> when set), or <code>null</code> if...</div></a>
<a class="vael-api-toc-item" href="#list"><div class="vael-api-toc-name"><code>list</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Asynchronously list systemd units in <code>scope</code> (<code>systemctl list-units</code>).</div></a>
<a class="vael-api-toc-item" href="#listsync"><div class="vael-api-toc-name"><code>listSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Synchronously list systemd units in <code>scope</code> (<code>systemctl list-units</code>).</div></a>
<a class="vael-api-toc-item" href="#unitstatus"><div class="vael-api-toc-name"><code>unitStatus</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Asynchronously query detailed unit properties (<code>systemctl show</code>).</div></a>
<a class="vael-api-toc-item" href="#unitstatussync"><div class="vael-api-toc-name"><code>unitStatusSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Synchronously query detailed unit properties (<code>systemctl show</code>).</div></a>
<a class="vael-api-toc-item" href="#isactive"><div class="vael-api-toc-name"><code>isActive</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Asynchronously check whether <code>unit</code> is active (<code>systemctl is-active</code>).</div></a>
<a class="vael-api-toc-item" href="#isactivesync"><div class="vael-api-toc-name"><code>isActiveSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Synchronously check whether <code>unit</code> is active (<code>systemctl is-active</code>).</div></a>
<a class="vael-api-toc-item" href="#isenabled"><div class="vael-api-toc-name"><code>isEnabled</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Asynchronously check whether <code>unit</code> is enabled (<code>systemctl is-enabled</code>).</div></a>
<a class="vael-api-toc-item" href="#isenabledsync"><div class="vael-api-toc-name"><code>isEnabledSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Synchronously check whether <code>unit</code> is enabled (<code>systemctl is-enabled</code>).</div></a>
<a class="vael-api-toc-item" href="#start"><div class="vael-api-toc-name"><code>start</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Asynchronously start <code>unit</code> (<code>systemctl start</code>).</div></a>
<a class="vael-api-toc-item" href="#startsync"><div class="vael-api-toc-name"><code>startSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Synchronously start <code>unit</code> (<code>systemctl start</code>).</div></a>
<a class="vael-api-toc-item" href="#stop"><div class="vael-api-toc-name"><code>stop</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Asynchronously stop <code>unit</code> (<code>systemctl stop</code>).</div></a>
<a class="vael-api-toc-item" href="#stopsync"><div class="vael-api-toc-name"><code>stopSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Synchronously stop <code>unit</code> (<code>systemctl stop</code>).</div></a>
<a class="vael-api-toc-item" href="#restart"><div class="vael-api-toc-name"><code>restart</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Asynchronously restart <code>unit</code> (<code>systemctl restart</code>).</div></a>
<a class="vael-api-toc-item" href="#restartsync"><div class="vael-api-toc-name"><code>restartSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Synchronously restart <code>unit</code> (<code>systemctl restart</code>).</div></a>
<a class="vael-api-toc-item" href="#reload"><div class="vael-api-toc-name"><code>reload</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Asynchronously reload <code>unit</code> (<code>systemctl reload</code>).</div></a>
<a class="vael-api-toc-item" href="#reloadsync"><div class="vael-api-toc-name"><code>reloadSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Synchronously reload <code>unit</code> (<code>systemctl reload</code>).</div></a>
<a class="vael-api-toc-item" href="#enable"><div class="vael-api-toc-name"><code>enable</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Asynchronously enable <code>unit</code> (<code>systemctl enable</code>).</div></a>
<a class="vael-api-toc-item" href="#enablesync"><div class="vael-api-toc-name"><code>enableSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Synchronously enable <code>unit</code> (<code>systemctl enable</code>).</div></a>
<a class="vael-api-toc-item" href="#disable"><div class="vael-api-toc-name"><code>disable</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Asynchronously disable <code>unit</code> (<code>systemctl disable</code>).</div></a>
<a class="vael-api-toc-item" href="#disablesync"><div class="vael-api-toc-name"><code>disableSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Synchronously disable <code>unit</code> (<code>systemctl disable</code>).</div></a>
<a class="vael-api-toc-item" href="#daemonreload"><div class="vael-api-toc-name"><code>daemonReload</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Asynchronously reload the systemd manager unit definitions (<code>systemctl daemon-reload</code>).</div></a>
<a class="vael-api-toc-item" href="#daemonreloadsync"><div class="vael-api-toc-name"><code>daemonReloadSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Synchronously reload the systemd manager unit definitions (<code>systemctl daemon-reload</code>).</div></a>
<a class="vael-api-toc-item" href="#parsesystemctlshow"><div class="vael-api-toc-name"><code>parseSystemctlShow</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Pure parser for <code>systemctl show</code> <code>Key=Value</code> output.</div></a>
<a class="vael-api-toc-item" href="#parsesystemctllist"><div class="vael-api-toc-name"><code>parseSystemctlList</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Pure parser for <code>systemctl list-units --plain --no-legend --all</code> output.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Interfaces (3)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#systemctloptions"><div class="vael-api-toc-name"><code>SystemctlOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Per-call options for <code>systemctl</code> invocations.</div></a>
<a class="vael-api-toc-item" href="#systemdunitsummary"><div class="vael-api-toc-name"><code>SystemdUnitSummary</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Unit summary row parsed from <code>systemctl list-units</code>.</div></a>
<a class="vael-api-toc-item" href="#systemdunitstatus"><div class="vael-api-toc-name"><code>SystemdUnitStatus</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Detailed unit status parsed from <code>systemctl show</code>.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Type Aliases (1)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#systemdscope"><div class="vael-api-toc-name"><code>SystemdScope</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Systemd manager scope.</div></a>
</div></div>
</div>

## Functions

### isAvailable

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> isAvailable(): <span class="vael-tok-kw">boolean</span>;</code></pre>

Return `true` when systemd (`systemctl` and `/run/systemd/system`) is
active on this Linux host.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code> — <code>true</code> on active systemd Linux hosts, <code>false</code> otherwise.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { isAvailable } from "vael:linux/systemd";

console.log("systemd available:", isAvailable());
```

### notify

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> notify(state: <span class="vael-tok-kw">string</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;;</code></pre>

Asynchronously send an `sd_notify` state payload over `$NOTIFY_SOCKET`
(supporting both filesystem paths and Linux `@abstract` sockets).

Resolves to `false` when `$NOTIFY_SOCKET` is unset, or `true` when sent.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>state</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>A single <code>KEY=VALUE</code> assignment (<code>KEY</code> matches <code>[A-Z][A-Z0-9_]*</code>), e.g. <code>&quot;READY=1&quot;</code>. Non-assignment lines, empty lines, embedded newlines, and control characters are rejected with <code>&quot;VAEL_LINUX_INVALID_INPUT&quot;</code> so untrusted text cannot forge extra keys (<code>READY</code>, <code>WATCHDOG</code>, <code>MAINPID</code>, ...). Use <code>notifyRaw</code> for caller-controlled multi-line payloads.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;</code> — Promise resolving to <code>true</code> if sent, <code>false</code> if <code>$NOTIFY_SOCKET</code> is unset.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>state</code> is not a string.</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code>, <code>&quot;VAEL_LINUX_INVALID_INPUT&quot;</code> (empty/oversized <code>state</code>, NUL bytes, or invalid/oversized <code>$NOTIFY_SOCKET</code> address), <code>&quot;VAEL_LINUX_NOT_FOUND&quot;</code>, <code>&quot;VAEL_LINUX_PERMISSION_DENIED&quot;</code>, or <code>&quot;VAEL_LINUX_SYSTEM&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { notify } from "vael:linux/systemd";

const sent = await notify("READY=1\nSTATUS=Listening");
console.log("Notified:", sent);
```

### notifySync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> notifySync(state: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">boolean</span>;</code></pre>

Synchronously send an `sd_notify` state payload over `$NOTIFY_SOCKET`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>state</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><code>KEY=VALUE</code> lines (see <code>notify</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code> — <code>true</code> if sent, <code>false</code> if <code>$NOTIFY_SOCKET</code> is unset.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>state</code> is not a string.</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code>, <code>&quot;VAEL_LINUX_INVALID_INPUT&quot;</code> (empty/oversized <code>state</code>, NUL bytes, or invalid/oversized <code>$NOTIFY_SOCKET</code> address), <code>&quot;VAEL_LINUX_NOT_FOUND&quot;</code>, <code>&quot;VAEL_LINUX_PERMISSION_DENIED&quot;</code>, or <code>&quot;VAEL_LINUX_SYSTEM&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { notifySync } from "vael:linux/systemd";

console.log(notifySync("READY=1"));
```

### notifyRaw

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> notifyRaw(state: <span class="vael-tok-kw">string</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;;</code></pre>

Asynchronously send a raw `sd_notify` payload without
`KEY=VALUE` validation (only NUL/length checks apply). Prefer
`notify` unless the caller intentionally needs arbitrary
multi-line state.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>state</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Raw notify payload.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;</code> — Promise resolving to <code>true</code> if sent, <code>false</code> if <code>$NOTIFY_SOCKET</code> is unset.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>state</code> is not a string.</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code>, <code>&quot;VAEL_LINUX_INVALID_INPUT&quot;</code>, <code>&quot;VAEL_LINUX_NOT_FOUND&quot;</code>, <code>&quot;VAEL_LINUX_PERMISSION_DENIED&quot;</code>, or <code>&quot;VAEL_LINUX_SYSTEM&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { notifyRaw } from "vael:linux/systemd";

console.log(await notifyRaw("READY=1\nSTATUS=Listening"));
```

### notifyRawSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> notifyRawSync(state: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">boolean</span>;</code></pre>

Synchronously send a raw `sd_notify` payload without
`KEY=VALUE` validation. See `notifyRaw`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>state</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Raw notify payload.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code> — <code>true</code> if sent, <code>false</code> if <code>$NOTIFY_SOCKET</code> is unset.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>state</code> is not a string.</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code>, <code>&quot;VAEL_LINUX_INVALID_INPUT&quot;</code>, <code>&quot;VAEL_LINUX_NOT_FOUND&quot;</code>, <code>&quot;VAEL_LINUX_PERMISSION_DENIED&quot;</code>, or <code>&quot;VAEL_LINUX_SYSTEM&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { notifyRawSync } from "vael:linux/systemd";

console.log(notifyRawSync("READY=1"));
```

### ready

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> ready(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;;</code></pre>

Asynchronously send `"READY=1"` over `$NOTIFY_SOCKET`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;</code> — Promise resolving to <code>true</code> if sent, <code>false</code> if <code>$NOTIFY_SOCKET</code> is unset.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when any argument is supplied.</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code>, <code>&quot;VAEL_LINUX_INVALID_INPUT&quot;</code> (invalid or oversized <code>$NOTIFY_SOCKET</code>), <code>&quot;VAEL_LINUX_NOT_FOUND&quot;</code>, <code>&quot;VAEL_LINUX_PERMISSION_DENIED&quot;</code>, or <code>&quot;VAEL_LINUX_SYSTEM&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { ready } from "vael:linux/systemd";

await ready();
```

### readySync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> readySync(): <span class="vael-tok-kw">boolean</span>;</code></pre>

Synchronously send `"READY=1"` over `$NOTIFY_SOCKET`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code> — <code>true</code> if sent, <code>false</code> if <code>$NOTIFY_SOCKET</code> is unset.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when any argument is supplied.</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code>, <code>&quot;VAEL_LINUX_INVALID_INPUT&quot;</code> (invalid or oversized <code>$NOTIFY_SOCKET</code>), <code>&quot;VAEL_LINUX_NOT_FOUND&quot;</code>, <code>&quot;VAEL_LINUX_PERMISSION_DENIED&quot;</code>, or <code>&quot;VAEL_LINUX_SYSTEM&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { readySync } from "vael:linux/systemd";

readySync();
```

### reloading

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> reloading(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;;</code></pre>

Asynchronously send `"RELOADING=1"` over `$NOTIFY_SOCKET`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;</code> — Promise resolving to <code>true</code> if sent, <code>false</code> if <code>$NOTIFY_SOCKET</code> is unset.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when any argument is supplied.</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code>, <code>&quot;VAEL_LINUX_INVALID_INPUT&quot;</code> (invalid or oversized <code>$NOTIFY_SOCKET</code>), <code>&quot;VAEL_LINUX_NOT_FOUND&quot;</code>, <code>&quot;VAEL_LINUX_PERMISSION_DENIED&quot;</code>, or <code>&quot;VAEL_LINUX_SYSTEM&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { reloading } from "vael:linux/systemd";

await reloading();
```

### reloadingSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> reloadingSync(): <span class="vael-tok-kw">boolean</span>;</code></pre>

Synchronously send `"RELOADING=1"` over `$NOTIFY_SOCKET`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code> — <code>true</code> if sent, <code>false</code> if <code>$NOTIFY_SOCKET</code> is unset.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when any argument is supplied.</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code>, <code>&quot;VAEL_LINUX_INVALID_INPUT&quot;</code> (invalid or oversized <code>$NOTIFY_SOCKET</code>), <code>&quot;VAEL_LINUX_NOT_FOUND&quot;</code>, <code>&quot;VAEL_LINUX_PERMISSION_DENIED&quot;</code>, or <code>&quot;VAEL_LINUX_SYSTEM&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { reloadingSync } from "vael:linux/systemd";

reloadingSync();
```

### stopping

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> stopping(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;;</code></pre>

Asynchronously send `"STOPPING=1"` over `$NOTIFY_SOCKET`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;</code> — Promise resolving to <code>true</code> if sent, <code>false</code> if <code>$NOTIFY_SOCKET</code> is unset.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when any argument is supplied.</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code>, <code>&quot;VAEL_LINUX_INVALID_INPUT&quot;</code> (invalid or oversized <code>$NOTIFY_SOCKET</code>), <code>&quot;VAEL_LINUX_NOT_FOUND&quot;</code>, <code>&quot;VAEL_LINUX_PERMISSION_DENIED&quot;</code>, or <code>&quot;VAEL_LINUX_SYSTEM&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { stopping } from "vael:linux/systemd";

await stopping();
```

### stoppingSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> stoppingSync(): <span class="vael-tok-kw">boolean</span>;</code></pre>

Synchronously send `"STOPPING=1"` over `$NOTIFY_SOCKET`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code> — <code>true</code> if sent, <code>false</code> if <code>$NOTIFY_SOCKET</code> is unset.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when any argument is supplied.</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code>, <code>&quot;VAEL_LINUX_INVALID_INPUT&quot;</code> (invalid or oversized <code>$NOTIFY_SOCKET</code>), <code>&quot;VAEL_LINUX_NOT_FOUND&quot;</code>, <code>&quot;VAEL_LINUX_PERMISSION_DENIED&quot;</code>, or <code>&quot;VAEL_LINUX_SYSTEM&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { stoppingSync } from "vael:linux/systemd";

stoppingSync();
```

### notifyStatus

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> notifyStatus(message: <span class="vael-tok-kw">string</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;;</code></pre>

Asynchronously send `"STATUS=<message>"` over `$NOTIFY_SOCKET`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>message</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Single-line status message.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;</code> — Promise resolving to <code>true</code> if sent, <code>false</code> if <code>$NOTIFY_SOCKET</code> is unset.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>message</code> is not a string.</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code>, <code>&quot;VAEL_LINUX_INVALID_INPUT&quot;</code> (newline/NUL in <code>message</code> or invalid/oversized <code>$NOTIFY_SOCKET</code>), <code>&quot;VAEL_LINUX_NOT_FOUND&quot;</code>, <code>&quot;VAEL_LINUX_PERMISSION_DENIED&quot;</code>, or <code>&quot;VAEL_LINUX_SYSTEM&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { notifyStatus } from "vael:linux/systemd";

await notifyStatus("Accepting connections");
```

### notifyStatusSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> notifyStatusSync(message: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">boolean</span>;</code></pre>

Synchronously send `"STATUS=<message>"` over `$NOTIFY_SOCKET`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>message</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Single-line status message.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code> — <code>true</code> if sent, <code>false</code> if <code>$NOTIFY_SOCKET</code> is unset.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>message</code> is not a string.</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code>, <code>&quot;VAEL_LINUX_INVALID_INPUT&quot;</code> (newline/NUL in <code>message</code> or invalid/oversized <code>$NOTIFY_SOCKET</code>), <code>&quot;VAEL_LINUX_NOT_FOUND&quot;</code>, <code>&quot;VAEL_LINUX_PERMISSION_DENIED&quot;</code>, or <code>&quot;VAEL_LINUX_SYSTEM&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { notifyStatusSync } from "vael:linux/systemd";

notifyStatusSync("Accepting connections");
```

### watchdog

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> watchdog(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;;</code></pre>

Asynchronously send `"WATCHDOG=1"` over `$NOTIFY_SOCKET`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;</code> — Promise resolving to <code>true</code> if sent, <code>false</code> if <code>$NOTIFY_SOCKET</code> is unset.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when any argument is supplied.</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code>, <code>&quot;VAEL_LINUX_INVALID_INPUT&quot;</code> (invalid or oversized <code>$NOTIFY_SOCKET</code>), <code>&quot;VAEL_LINUX_NOT_FOUND&quot;</code>, <code>&quot;VAEL_LINUX_PERMISSION_DENIED&quot;</code>, or <code>&quot;VAEL_LINUX_SYSTEM&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { watchdog } from "vael:linux/systemd";

await watchdog();
```

### watchdogSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> watchdogSync(): <span class="vael-tok-kw">boolean</span>;</code></pre>

Synchronously send `"WATCHDOG=1"` over `$NOTIFY_SOCKET`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code> — <code>true</code> if sent, <code>false</code> if <code>$NOTIFY_SOCKET</code> is unset.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when any argument is supplied.</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code>, <code>&quot;VAEL_LINUX_INVALID_INPUT&quot;</code> (invalid or oversized <code>$NOTIFY_SOCKET</code>), <code>&quot;VAEL_LINUX_NOT_FOUND&quot;</code>, <code>&quot;VAEL_LINUX_PERMISSION_DENIED&quot;</code>, or <code>&quot;VAEL_LINUX_SYSTEM&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { watchdogSync } from "vael:linux/systemd";

watchdogSync();
```

### watchdogUsec

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> watchdogUsec(): <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span>;</code></pre>

Return the configured systemd watchdog interval in microseconds from
`$WATCHDOG_USEC` (verifying `$WATCHDOG_PID` when set), or `null` if not
configured.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span></code> — Watchdog interval in microseconds, or <code>null</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when any argument is supplied.</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code> on non-Linux hosts.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { watchdogUsec } from "vael:linux/systemd";

const usec = watchdogUsec();
console.log("Watchdog usec:", usec);
```

### list

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> list(scope: <a class="vael-type-link" href="#systemdscope">SystemdScope</a>, options?: <a class="vael-type-link" href="#systemctloptions">SystemctlOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#systemdunitsummary">SystemdUnitSummary</a>[]&gt;;</code></pre>

Asynchronously list systemd units in `scope` (`systemctl list-units`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>scope</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#systemdscope">SystemdScope</a></code></td><td><code>&quot;system&quot;</code> or <code>&quot;user&quot;</code>.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#systemctloptions">SystemctlOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#systemdunitsummary">SystemdUnitSummary</a>[]&gt;</code> — Promise resolving to an array of <code>SystemdUnitSummary</code> records.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>scope</code> is not <code>&quot;system&quot;</code> or <code>&quot;user&quot;</code>.</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code>, <code>&quot;VAEL_LINUX_UNAVAILABLE&quot;</code>, <code>&quot;VAEL_LINUX_LIMIT_EXCEEDED&quot;</code>, <code>&quot;VAEL_LINUX_COMMAND_FAILED&quot;</code>, <code>&quot;VAEL_LINUX_TIMEOUT&quot;</code>, or <code>&quot;VAEL_LINUX_SYSTEM&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { isAvailable, list } from "vael:linux/systemd";

if (isAvailable()) {
  console.log((await list("system")).slice(0, 5));
}
```

### listSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> listSync(scope: <a class="vael-type-link" href="#systemdscope">SystemdScope</a>, options?: <a class="vael-type-link" href="#systemctloptions">SystemctlOptions</a>): <span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#systemdunitsummary">SystemdUnitSummary</a>[];</code></pre>

Synchronously list systemd units in `scope` (`systemctl list-units`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>scope</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#systemdscope">SystemdScope</a></code></td><td><code>&quot;system&quot;</code> or <code>&quot;user&quot;</code>.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#systemctloptions">SystemctlOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#systemdunitsummary">SystemdUnitSummary</a>[]</code> — Frozen array of <code>SystemdUnitSummary</code> records.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>scope</code> is not <code>&quot;system&quot;</code> or <code>&quot;user&quot;</code>.</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code>, <code>&quot;VAEL_LINUX_UNAVAILABLE&quot;</code>, <code>&quot;VAEL_LINUX_LIMIT_EXCEEDED&quot;</code>, <code>&quot;VAEL_LINUX_COMMAND_FAILED&quot;</code>, <code>&quot;VAEL_LINUX_TIMEOUT&quot;</code>, or <code>&quot;VAEL_LINUX_SYSTEM&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { isAvailable, listSync } from "vael:linux/systemd";

if (isAvailable()) {
  console.log(listSync("system").length);
}
```

### unitStatus

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> unitStatus(scope: <a class="vael-type-link" href="#systemdscope">SystemdScope</a>, unit: <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#systemctloptions">SystemctlOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#systemdunitstatus">SystemdUnitStatus</a>&gt;;</code></pre>

Asynchronously query detailed unit properties (`systemctl show`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>scope</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#systemdscope">SystemdScope</a></code></td><td><code>&quot;system&quot;</code> or <code>&quot;user&quot;</code>.</td></tr><tr><td><code>unit</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Validated systemd unit name.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#systemctloptions">SystemctlOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#systemdunitstatus">SystemdUnitStatus</a>&gt;</code> — Promise resolving to a <code>SystemdUnitStatus</code> descriptor.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>scope</code> is not <code>&quot;system&quot;</code> or <code>&quot;user&quot;</code>, or <code>unit</code> is not a string.</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code>, <code>&quot;VAEL_LINUX_UNAVAILABLE&quot;</code>, <code>&quot;VAEL_LINUX_INVALID_INPUT&quot;</code>, <code>&quot;VAEL_LINUX_NOT_FOUND&quot;</code>, <code>&quot;VAEL_LINUX_LIMIT_EXCEEDED&quot;</code>, <code>&quot;VAEL_LINUX_COMMAND_FAILED&quot;</code>, <code>&quot;VAEL_LINUX_TIMEOUT&quot;</code>, or <code>&quot;VAEL_LINUX_SYSTEM&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { isAvailable, unitStatus } from "vael:linux/systemd";

if (isAvailable()) {
  console.log(await unitStatus("system", "systemd-journald.service"));
}
```

### unitStatusSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> unitStatusSync(scope: <a class="vael-type-link" href="#systemdscope">SystemdScope</a>, unit: <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#systemctloptions">SystemctlOptions</a>): <a class="vael-type-link" href="#systemdunitstatus">SystemdUnitStatus</a>;</code></pre>

Synchronously query detailed unit properties (`systemctl show`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>scope</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#systemdscope">SystemdScope</a></code></td><td><code>&quot;system&quot;</code> or <code>&quot;user&quot;</code>.</td></tr><tr><td><code>unit</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Validated systemd unit name.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#systemctloptions">SystemctlOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#systemdunitstatus">SystemdUnitStatus</a></code> — <code>SystemdUnitStatus</code> descriptor.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>scope</code> is not <code>&quot;system&quot;</code> or <code>&quot;user&quot;</code>, or <code>unit</code> is not a string.</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code>, <code>&quot;VAEL_LINUX_UNAVAILABLE&quot;</code>, <code>&quot;VAEL_LINUX_INVALID_INPUT&quot;</code>, <code>&quot;VAEL_LINUX_NOT_FOUND&quot;</code>, <code>&quot;VAEL_LINUX_LIMIT_EXCEEDED&quot;</code>, <code>&quot;VAEL_LINUX_COMMAND_FAILED&quot;</code>, <code>&quot;VAEL_LINUX_TIMEOUT&quot;</code>, or <code>&quot;VAEL_LINUX_SYSTEM&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { isAvailable, unitStatusSync } from "vael:linux/systemd";

if (isAvailable()) {
  console.log(unitStatusSync("system", "systemd-journald.service").activeState);
}
```

### isActive

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> isActive(scope: <a class="vael-type-link" href="#systemdscope">SystemdScope</a>, unit: <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#systemctloptions">SystemctlOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;;</code></pre>

Asynchronously check whether `unit` is active (`systemctl is-active`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>scope</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#systemdscope">SystemdScope</a></code></td><td><code>&quot;system&quot;</code> or <code>&quot;user&quot;</code>.</td></tr><tr><td><code>unit</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Validated systemd unit name.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#systemctloptions">SystemctlOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;</code> — Promise resolving to <code>true</code> if active, <code>false</code> only for a genuinely inactive unit (exit code 3). Bus/auth failures reject with <code>&quot;VAEL_LINUX_PERMISSION_DENIED&quot;</code> / <code>&quot;VAEL_LINUX_UNAVAILABLE&quot;</code> instead of reporting <code>false</code>; unknown units reject with <code>&quot;VAEL_LINUX_NOT_FOUND&quot;</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>scope</code> is not <code>&quot;system&quot;</code> or <code>&quot;user&quot;</code>, or <code>unit</code> is not a string.</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code>, <code>&quot;VAEL_LINUX_UNAVAILABLE&quot;</code>, <code>&quot;VAEL_LINUX_INVALID_INPUT&quot;</code>, <code>&quot;VAEL_LINUX_LIMIT_EXCEEDED&quot;</code>, <code>&quot;VAEL_LINUX_TIMEOUT&quot;</code>, or <code>&quot;VAEL_LINUX_SYSTEM&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { isActive, isAvailable } from "vael:linux/systemd";

if (isAvailable()) {
  console.log(await isActive("system", "systemd-journald.service"));
}
```

### isActiveSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> isActiveSync(scope: <a class="vael-type-link" href="#systemdscope">SystemdScope</a>, unit: <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#systemctloptions">SystemctlOptions</a>): <span class="vael-tok-kw">boolean</span>;</code></pre>

Synchronously check whether `unit` is active (`systemctl is-active`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>scope</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#systemdscope">SystemdScope</a></code></td><td><code>&quot;system&quot;</code> or <code>&quot;user&quot;</code>.</td></tr><tr><td><code>unit</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Validated systemd unit name.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#systemctloptions">SystemctlOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code> — <code>true</code> if active, <code>false</code> otherwise.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>scope</code> is not <code>&quot;system&quot;</code> or <code>&quot;user&quot;</code>, or <code>unit</code> is not a string.</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code>, <code>&quot;VAEL_LINUX_UNAVAILABLE&quot;</code>, <code>&quot;VAEL_LINUX_INVALID_INPUT&quot;</code>, <code>&quot;VAEL_LINUX_LIMIT_EXCEEDED&quot;</code>, <code>&quot;VAEL_LINUX_TIMEOUT&quot;</code>, or <code>&quot;VAEL_LINUX_SYSTEM&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { isActiveSync, isAvailable } from "vael:linux/systemd";

if (isAvailable()) {
  console.log(isActiveSync("system", "systemd-journald.service"));
}
```

### isEnabled

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> isEnabled(scope: <a class="vael-type-link" href="#systemdscope">SystemdScope</a>, unit: <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#systemctloptions">SystemctlOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;;</code></pre>

Asynchronously check whether `unit` is enabled (`systemctl is-enabled`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>scope</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#systemdscope">SystemdScope</a></code></td><td><code>&quot;system&quot;</code> or <code>&quot;user&quot;</code>.</td></tr><tr><td><code>unit</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Validated systemd unit name.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#systemctloptions">SystemctlOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;</code> — Promise resolving to <code>true</code> if enabled, <code>false</code> otherwise.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>scope</code> is not <code>&quot;system&quot;</code> or <code>&quot;user&quot;</code>, or <code>unit</code> is not a string.</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code>, <code>&quot;VAEL_LINUX_UNAVAILABLE&quot;</code>, <code>&quot;VAEL_LINUX_INVALID_INPUT&quot;</code>, <code>&quot;VAEL_LINUX_NOT_FOUND&quot;</code>, <code>&quot;VAEL_LINUX_LIMIT_EXCEEDED&quot;</code>, <code>&quot;VAEL_LINUX_TIMEOUT&quot;</code>, or <code>&quot;VAEL_LINUX_SYSTEM&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { isAvailable, isEnabled } from "vael:linux/systemd";

if (isAvailable()) {
  console.log(await isEnabled("system", "systemd-journald.service"));
}
```

### isEnabledSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> isEnabledSync(scope: <a class="vael-type-link" href="#systemdscope">SystemdScope</a>, unit: <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#systemctloptions">SystemctlOptions</a>): <span class="vael-tok-kw">boolean</span>;</code></pre>

Synchronously check whether `unit` is enabled (`systemctl is-enabled`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>scope</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#systemdscope">SystemdScope</a></code></td><td><code>&quot;system&quot;</code> or <code>&quot;user&quot;</code>.</td></tr><tr><td><code>unit</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Validated systemd unit name.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#systemctloptions">SystemctlOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code> — <code>true</code> if enabled, <code>false</code> otherwise.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>scope</code> is not <code>&quot;system&quot;</code> or <code>&quot;user&quot;</code>, or <code>unit</code> is not a string.</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code>, <code>&quot;VAEL_LINUX_UNAVAILABLE&quot;</code>, <code>&quot;VAEL_LINUX_INVALID_INPUT&quot;</code>, <code>&quot;VAEL_LINUX_NOT_FOUND&quot;</code>, <code>&quot;VAEL_LINUX_LIMIT_EXCEEDED&quot;</code>, <code>&quot;VAEL_LINUX_TIMEOUT&quot;</code>, or <code>&quot;VAEL_LINUX_SYSTEM&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { isAvailable, isEnabledSync } from "vael:linux/systemd";

if (isAvailable()) {
  console.log(isEnabledSync("system", "systemd-journald.service"));
}
```

### start

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> start(scope: <a class="vael-type-link" href="#systemdscope">SystemdScope</a>, unit: <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#systemctloptions">SystemctlOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Asynchronously start `unit` (`systemctl start`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>scope</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#systemdscope">SystemdScope</a></code></td><td><code>&quot;system&quot;</code> or <code>&quot;user&quot;</code>.</td></tr><tr><td><code>unit</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Validated systemd unit name.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#systemctloptions">SystemctlOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>scope</code> is not <code>&quot;system&quot;</code> or <code>&quot;user&quot;</code>, or <code>unit</code> is not a string.</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code>, <code>&quot;VAEL_LINUX_UNAVAILABLE&quot;</code>, <code>&quot;VAEL_LINUX_INVALID_INPUT&quot;</code>, <code>&quot;VAEL_LINUX_NOT_FOUND&quot;</code>, <code>&quot;VAEL_LINUX_PERMISSION_DENIED&quot;</code>, <code>&quot;VAEL_LINUX_LIMIT_EXCEEDED&quot;</code>, <code>&quot;VAEL_LINUX_COMMAND_FAILED&quot;</code>, <code>&quot;VAEL_LINUX_TIMEOUT&quot;</code>, or <code>&quot;VAEL_LINUX_SYSTEM&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { isAvailable, start } from "vael:linux/systemd";

if (isAvailable()) {
  await start("user", "my-worker.service");
}
```

### startSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> startSync(scope: <a class="vael-type-link" href="#systemdscope">SystemdScope</a>, unit: <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#systemctloptions">SystemctlOptions</a>): <span class="vael-tok-kw">void</span>;</code></pre>

Synchronously start `unit` (`systemctl start`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>scope</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#systemdscope">SystemdScope</a></code></td><td><code>&quot;system&quot;</code> or <code>&quot;user&quot;</code>.</td></tr><tr><td><code>unit</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Validated systemd unit name.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#systemctloptions">SystemctlOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>scope</code> is not <code>&quot;system&quot;</code> or <code>&quot;user&quot;</code>, or <code>unit</code> is not a string.</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code>, <code>&quot;VAEL_LINUX_UNAVAILABLE&quot;</code>, <code>&quot;VAEL_LINUX_INVALID_INPUT&quot;</code>, <code>&quot;VAEL_LINUX_NOT_FOUND&quot;</code>, <code>&quot;VAEL_LINUX_PERMISSION_DENIED&quot;</code>, <code>&quot;VAEL_LINUX_LIMIT_EXCEEDED&quot;</code>, <code>&quot;VAEL_LINUX_COMMAND_FAILED&quot;</code>, <code>&quot;VAEL_LINUX_TIMEOUT&quot;</code>, or <code>&quot;VAEL_LINUX_SYSTEM&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { isAvailable, startSync } from "vael:linux/systemd";

if (isAvailable()) {
  startSync("user", "my-worker.service");
}
```

### stop

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> stop(scope: <a class="vael-type-link" href="#systemdscope">SystemdScope</a>, unit: <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#systemctloptions">SystemctlOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Asynchronously stop `unit` (`systemctl stop`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>scope</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#systemdscope">SystemdScope</a></code></td><td><code>&quot;system&quot;</code> or <code>&quot;user&quot;</code>.</td></tr><tr><td><code>unit</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Validated systemd unit name.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#systemctloptions">SystemctlOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>scope</code> is not <code>&quot;system&quot;</code> or <code>&quot;user&quot;</code>, or <code>unit</code> is not a string.</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code>, <code>&quot;VAEL_LINUX_UNAVAILABLE&quot;</code>, <code>&quot;VAEL_LINUX_INVALID_INPUT&quot;</code>, <code>&quot;VAEL_LINUX_NOT_FOUND&quot;</code>, <code>&quot;VAEL_LINUX_PERMISSION_DENIED&quot;</code>, <code>&quot;VAEL_LINUX_LIMIT_EXCEEDED&quot;</code>, <code>&quot;VAEL_LINUX_COMMAND_FAILED&quot;</code>, <code>&quot;VAEL_LINUX_TIMEOUT&quot;</code>, or <code>&quot;VAEL_LINUX_SYSTEM&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { isAvailable, stop } from "vael:linux/systemd";

if (isAvailable()) {
  await stop("user", "my-worker.service");
}
```

### stopSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> stopSync(scope: <a class="vael-type-link" href="#systemdscope">SystemdScope</a>, unit: <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#systemctloptions">SystemctlOptions</a>): <span class="vael-tok-kw">void</span>;</code></pre>

Synchronously stop `unit` (`systemctl stop`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>scope</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#systemdscope">SystemdScope</a></code></td><td><code>&quot;system&quot;</code> or <code>&quot;user&quot;</code>.</td></tr><tr><td><code>unit</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Validated systemd unit name.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#systemctloptions">SystemctlOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>scope</code> is not <code>&quot;system&quot;</code> or <code>&quot;user&quot;</code>, or <code>unit</code> is not a string.</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code>, <code>&quot;VAEL_LINUX_UNAVAILABLE&quot;</code>, <code>&quot;VAEL_LINUX_INVALID_INPUT&quot;</code>, <code>&quot;VAEL_LINUX_NOT_FOUND&quot;</code>, <code>&quot;VAEL_LINUX_PERMISSION_DENIED&quot;</code>, <code>&quot;VAEL_LINUX_LIMIT_EXCEEDED&quot;</code>, <code>&quot;VAEL_LINUX_COMMAND_FAILED&quot;</code>, <code>&quot;VAEL_LINUX_TIMEOUT&quot;</code>, or <code>&quot;VAEL_LINUX_SYSTEM&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { isAvailable, stopSync } from "vael:linux/systemd";

if (isAvailable()) {
  stopSync("user", "my-worker.service");
}
```

### restart

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> restart(scope: <a class="vael-type-link" href="#systemdscope">SystemdScope</a>, unit: <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#systemctloptions">SystemctlOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Asynchronously restart `unit` (`systemctl restart`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>scope</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#systemdscope">SystemdScope</a></code></td><td><code>&quot;system&quot;</code> or <code>&quot;user&quot;</code>.</td></tr><tr><td><code>unit</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Validated systemd unit name.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#systemctloptions">SystemctlOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>scope</code> is not <code>&quot;system&quot;</code> or <code>&quot;user&quot;</code>, or <code>unit</code> is not a string.</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code>, <code>&quot;VAEL_LINUX_UNAVAILABLE&quot;</code>, <code>&quot;VAEL_LINUX_INVALID_INPUT&quot;</code>, <code>&quot;VAEL_LINUX_NOT_FOUND&quot;</code>, <code>&quot;VAEL_LINUX_PERMISSION_DENIED&quot;</code>, <code>&quot;VAEL_LINUX_LIMIT_EXCEEDED&quot;</code>, <code>&quot;VAEL_LINUX_COMMAND_FAILED&quot;</code>, <code>&quot;VAEL_LINUX_TIMEOUT&quot;</code>, or <code>&quot;VAEL_LINUX_SYSTEM&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { isAvailable, restart } from "vael:linux/systemd";

if (isAvailable()) {
  await restart("user", "my-worker.service");
}
```

### restartSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> restartSync(scope: <a class="vael-type-link" href="#systemdscope">SystemdScope</a>, unit: <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#systemctloptions">SystemctlOptions</a>): <span class="vael-tok-kw">void</span>;</code></pre>

Synchronously restart `unit` (`systemctl restart`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>scope</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#systemdscope">SystemdScope</a></code></td><td><code>&quot;system&quot;</code> or <code>&quot;user&quot;</code>.</td></tr><tr><td><code>unit</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Validated systemd unit name.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#systemctloptions">SystemctlOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>scope</code> is not <code>&quot;system&quot;</code> or <code>&quot;user&quot;</code>, or <code>unit</code> is not a string.</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code>, <code>&quot;VAEL_LINUX_UNAVAILABLE&quot;</code>, <code>&quot;VAEL_LINUX_INVALID_INPUT&quot;</code>, <code>&quot;VAEL_LINUX_NOT_FOUND&quot;</code>, <code>&quot;VAEL_LINUX_PERMISSION_DENIED&quot;</code>, <code>&quot;VAEL_LINUX_LIMIT_EXCEEDED&quot;</code>, <code>&quot;VAEL_LINUX_COMMAND_FAILED&quot;</code>, <code>&quot;VAEL_LINUX_TIMEOUT&quot;</code>, or <code>&quot;VAEL_LINUX_SYSTEM&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { isAvailable, restartSync } from "vael:linux/systemd";

if (isAvailable()) {
  restartSync("user", "my-worker.service");
}
```

### reload

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> reload(scope: <a class="vael-type-link" href="#systemdscope">SystemdScope</a>, unit: <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#systemctloptions">SystemctlOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Asynchronously reload `unit` (`systemctl reload`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>scope</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#systemdscope">SystemdScope</a></code></td><td><code>&quot;system&quot;</code> or <code>&quot;user&quot;</code>.</td></tr><tr><td><code>unit</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Validated systemd unit name.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#systemctloptions">SystemctlOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>scope</code> is not <code>&quot;system&quot;</code> or <code>&quot;user&quot;</code>, or <code>unit</code> is not a string.</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code>, <code>&quot;VAEL_LINUX_UNAVAILABLE&quot;</code>, <code>&quot;VAEL_LINUX_INVALID_INPUT&quot;</code>, <code>&quot;VAEL_LINUX_NOT_FOUND&quot;</code>, <code>&quot;VAEL_LINUX_PERMISSION_DENIED&quot;</code>, <code>&quot;VAEL_LINUX_LIMIT_EXCEEDED&quot;</code>, <code>&quot;VAEL_LINUX_COMMAND_FAILED&quot;</code>, <code>&quot;VAEL_LINUX_TIMEOUT&quot;</code>, or <code>&quot;VAEL_LINUX_SYSTEM&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { isAvailable, reload } from "vael:linux/systemd";

if (isAvailable()) {
  await reload("user", "my-worker.service");
}
```

### reloadSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> reloadSync(scope: <a class="vael-type-link" href="#systemdscope">SystemdScope</a>, unit: <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#systemctloptions">SystemctlOptions</a>): <span class="vael-tok-kw">void</span>;</code></pre>

Synchronously reload `unit` (`systemctl reload`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>scope</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#systemdscope">SystemdScope</a></code></td><td><code>&quot;system&quot;</code> or <code>&quot;user&quot;</code>.</td></tr><tr><td><code>unit</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Validated systemd unit name.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#systemctloptions">SystemctlOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>scope</code> is not <code>&quot;system&quot;</code> or <code>&quot;user&quot;</code>, or <code>unit</code> is not a string.</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code>, <code>&quot;VAEL_LINUX_UNAVAILABLE&quot;</code>, <code>&quot;VAEL_LINUX_INVALID_INPUT&quot;</code>, <code>&quot;VAEL_LINUX_NOT_FOUND&quot;</code>, <code>&quot;VAEL_LINUX_PERMISSION_DENIED&quot;</code>, <code>&quot;VAEL_LINUX_LIMIT_EXCEEDED&quot;</code>, <code>&quot;VAEL_LINUX_COMMAND_FAILED&quot;</code>, <code>&quot;VAEL_LINUX_TIMEOUT&quot;</code>, or <code>&quot;VAEL_LINUX_SYSTEM&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { isAvailable, reloadSync } from "vael:linux/systemd";

if (isAvailable()) {
  reloadSync("user", "my-worker.service");
}
```

### enable

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> enable(scope: <a class="vael-type-link" href="#systemdscope">SystemdScope</a>, unit: <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#systemctloptions">SystemctlOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Asynchronously enable `unit` (`systemctl enable`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>scope</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#systemdscope">SystemdScope</a></code></td><td><code>&quot;system&quot;</code> or <code>&quot;user&quot;</code>.</td></tr><tr><td><code>unit</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Validated systemd unit name.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#systemctloptions">SystemctlOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>scope</code> is not <code>&quot;system&quot;</code> or <code>&quot;user&quot;</code>, or <code>unit</code> is not a string.</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code>, <code>&quot;VAEL_LINUX_UNAVAILABLE&quot;</code>, <code>&quot;VAEL_LINUX_INVALID_INPUT&quot;</code>, <code>&quot;VAEL_LINUX_NOT_FOUND&quot;</code>, <code>&quot;VAEL_LINUX_PERMISSION_DENIED&quot;</code>, <code>&quot;VAEL_LINUX_LIMIT_EXCEEDED&quot;</code>, <code>&quot;VAEL_LINUX_COMMAND_FAILED&quot;</code>, <code>&quot;VAEL_LINUX_TIMEOUT&quot;</code>, or <code>&quot;VAEL_LINUX_SYSTEM&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { enable, isAvailable } from "vael:linux/systemd";

if (isAvailable()) {
  await enable("user", "my-worker.service");
}
```

### enableSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> enableSync(scope: <a class="vael-type-link" href="#systemdscope">SystemdScope</a>, unit: <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#systemctloptions">SystemctlOptions</a>): <span class="vael-tok-kw">void</span>;</code></pre>

Synchronously enable `unit` (`systemctl enable`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>scope</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#systemdscope">SystemdScope</a></code></td><td><code>&quot;system&quot;</code> or <code>&quot;user&quot;</code>.</td></tr><tr><td><code>unit</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Validated systemd unit name.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#systemctloptions">SystemctlOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>scope</code> is not <code>&quot;system&quot;</code> or <code>&quot;user&quot;</code>, or <code>unit</code> is not a string.</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code>, <code>&quot;VAEL_LINUX_UNAVAILABLE&quot;</code>, <code>&quot;VAEL_LINUX_INVALID_INPUT&quot;</code>, <code>&quot;VAEL_LINUX_NOT_FOUND&quot;</code>, <code>&quot;VAEL_LINUX_PERMISSION_DENIED&quot;</code>, <code>&quot;VAEL_LINUX_LIMIT_EXCEEDED&quot;</code>, <code>&quot;VAEL_LINUX_COMMAND_FAILED&quot;</code>, <code>&quot;VAEL_LINUX_TIMEOUT&quot;</code>, or <code>&quot;VAEL_LINUX_SYSTEM&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { enableSync, isAvailable } from "vael:linux/systemd";

if (isAvailable()) {
  enableSync("user", "my-worker.service");
}
```

### disable

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> disable(scope: <a class="vael-type-link" href="#systemdscope">SystemdScope</a>, unit: <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#systemctloptions">SystemctlOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Asynchronously disable `unit` (`systemctl disable`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>scope</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#systemdscope">SystemdScope</a></code></td><td><code>&quot;system&quot;</code> or <code>&quot;user&quot;</code>.</td></tr><tr><td><code>unit</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Validated systemd unit name.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#systemctloptions">SystemctlOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>scope</code> is not <code>&quot;system&quot;</code> or <code>&quot;user&quot;</code>, or <code>unit</code> is not a string.</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code>, <code>&quot;VAEL_LINUX_UNAVAILABLE&quot;</code>, <code>&quot;VAEL_LINUX_INVALID_INPUT&quot;</code>, <code>&quot;VAEL_LINUX_NOT_FOUND&quot;</code>, <code>&quot;VAEL_LINUX_PERMISSION_DENIED&quot;</code>, <code>&quot;VAEL_LINUX_LIMIT_EXCEEDED&quot;</code>, <code>&quot;VAEL_LINUX_COMMAND_FAILED&quot;</code>, <code>&quot;VAEL_LINUX_TIMEOUT&quot;</code>, or <code>&quot;VAEL_LINUX_SYSTEM&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { disable, isAvailable } from "vael:linux/systemd";

if (isAvailable()) {
  await disable("user", "my-worker.service");
}
```

### disableSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> disableSync(scope: <a class="vael-type-link" href="#systemdscope">SystemdScope</a>, unit: <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#systemctloptions">SystemctlOptions</a>): <span class="vael-tok-kw">void</span>;</code></pre>

Synchronously disable `unit` (`systemctl disable`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>scope</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#systemdscope">SystemdScope</a></code></td><td><code>&quot;system&quot;</code> or <code>&quot;user&quot;</code>.</td></tr><tr><td><code>unit</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Validated systemd unit name.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#systemctloptions">SystemctlOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>scope</code> is not <code>&quot;system&quot;</code> or <code>&quot;user&quot;</code>, or <code>unit</code> is not a string.</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code>, <code>&quot;VAEL_LINUX_UNAVAILABLE&quot;</code>, <code>&quot;VAEL_LINUX_INVALID_INPUT&quot;</code>, <code>&quot;VAEL_LINUX_NOT_FOUND&quot;</code>, <code>&quot;VAEL_LINUX_PERMISSION_DENIED&quot;</code>, <code>&quot;VAEL_LINUX_LIMIT_EXCEEDED&quot;</code>, <code>&quot;VAEL_LINUX_COMMAND_FAILED&quot;</code>, <code>&quot;VAEL_LINUX_TIMEOUT&quot;</code>, or <code>&quot;VAEL_LINUX_SYSTEM&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { disableSync, isAvailable } from "vael:linux/systemd";

if (isAvailable()) {
  disableSync("user", "my-worker.service");
}
```

### daemonReload

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> daemonReload(scope: <a class="vael-type-link" href="#systemdscope">SystemdScope</a>, options?: <a class="vael-type-link" href="#systemctloptions">SystemctlOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Asynchronously reload the systemd manager unit definitions
(`systemctl daemon-reload`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>scope</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#systemdscope">SystemdScope</a></code></td><td><code>&quot;system&quot;</code> or <code>&quot;user&quot;</code>.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#systemctloptions">SystemctlOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>scope</code> is not <code>&quot;system&quot;</code> or <code>&quot;user&quot;</code>.</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code>, <code>&quot;VAEL_LINUX_UNAVAILABLE&quot;</code>, <code>&quot;VAEL_LINUX_PERMISSION_DENIED&quot;</code>, <code>&quot;VAEL_LINUX_LIMIT_EXCEEDED&quot;</code>, <code>&quot;VAEL_LINUX_COMMAND_FAILED&quot;</code>, <code>&quot;VAEL_LINUX_TIMEOUT&quot;</code>, or <code>&quot;VAEL_LINUX_SYSTEM&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { daemonReload, isAvailable } from "vael:linux/systemd";

if (isAvailable()) {
  await daemonReload("user");
}
```

### daemonReloadSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> daemonReloadSync(scope: <a class="vael-type-link" href="#systemdscope">SystemdScope</a>, options?: <a class="vael-type-link" href="#systemctloptions">SystemctlOptions</a>): <span class="vael-tok-kw">void</span>;</code></pre>

Synchronously reload the systemd manager unit definitions
(`systemctl daemon-reload`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>scope</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#systemdscope">SystemdScope</a></code></td><td><code>&quot;system&quot;</code> or <code>&quot;user&quot;</code>.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#systemctloptions">SystemctlOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>scope</code> is not <code>&quot;system&quot;</code> or <code>&quot;user&quot;</code>.</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code>, <code>&quot;VAEL_LINUX_UNAVAILABLE&quot;</code>, <code>&quot;VAEL_LINUX_PERMISSION_DENIED&quot;</code>, <code>&quot;VAEL_LINUX_LIMIT_EXCEEDED&quot;</code>, <code>&quot;VAEL_LINUX_COMMAND_FAILED&quot;</code>, <code>&quot;VAEL_LINUX_TIMEOUT&quot;</code>, or <code>&quot;VAEL_LINUX_SYSTEM&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { daemonReloadSync, isAvailable } from "vael:linux/systemd";

if (isAvailable()) {
  daemonReloadSync("user");
}
```

### parseSystemctlShow

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> parseSystemctlShow(text: <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#systemdunitstatus">SystemdUnitStatus</a>;</code></pre>

Pure parser for `systemctl show` `Key=Value` output.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>text</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Raw <code>systemctl show</code> stdout text.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#systemdunitstatus">SystemdUnitStatus</a></code> — Parsed <code>SystemdUnitStatus</code> descriptor.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>text</code> is not a string.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { parseSystemctlShow } from "vael:linux/systemd";

const st = parseSystemctlShow("Id=app.service\nActiveState=active\nMainPID=42\n");
console.log(st.id, st.mainPid);
```

### parseSystemctlList

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> parseSystemctlList(text: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#systemdunitsummary">SystemdUnitSummary</a>[];</code></pre>

Pure parser for `systemctl list-units --plain --no-legend --all` output.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>text</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Raw <code>systemctl list-units</code> stdout text.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#systemdunitsummary">SystemdUnitSummary</a>[]</code> — Frozen array of <code>SystemdUnitSummary</code> records.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>text</code> is not a string.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { parseSystemctlList } from "vael:linux/systemd";

const rows = parseSystemctlList("sshd.service loaded active running OpenSSH Daemon\n");
console.log(rows[0].unit, rows[0].sub);
```

## Interfaces

### SystemctlOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> SystemctlOptions {
  timeoutMs?: <span class="vael-tok-kw">number</span>;
}</code></pre>

Per-call options for `systemctl` invocations.

Note on timeouts: on expiry the `systemctl` client program is
killed, which does **not** cancel a job already queued in PID 1.
Lifecycle verbs (`start`, `restart`, ...) may therefore still
converge after a `"VAEL_LINUX_TIMEOUT"` error; re-check unit
state instead of assuming failure.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>timeoutMs</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Deadline in milliseconds (default 30000; <code>0</code> disables).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr></tbody></table></div>

### SystemdUnitSummary

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> SystemdUnitSummary {
  <span class="vael-tok-kw">readonly</span> unit: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> load: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> active: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> sub: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> description: <span class="vael-tok-kw">string</span>;
}</code></pre>

Unit summary row parsed from `systemctl list-units`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>unit</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Unit name (for example <code>&quot;sshd.service&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>load</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Load state (<code>&quot;loaded&quot;</code>, <code>&quot;not-found&quot;</code>, <code>&quot;masked&quot;</code>, etc.).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>active</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Active state (<code>&quot;active&quot;</code>, <code>&quot;inactive&quot;</code>, <code>&quot;failed&quot;</code>, etc.).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>sub</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Sub-state (<code>&quot;running&quot;</code>, <code>&quot;dead&quot;</code>, <code>&quot;exited&quot;</code>, etc.).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>description</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Human-readable unit description.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr></tbody></table></div>

### SystemdUnitStatus

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> SystemdUnitStatus {
  <span class="vael-tok-kw">readonly</span> id: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> loadState: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> activeState: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> subState: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> unitFileState: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;
  <span class="vael-tok-kw">readonly</span> description: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> mainPid: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span>;
  <span class="vael-tok-kw">readonly</span> result: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;
  <span class="vael-tok-kw">readonly</span> properties: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#readonlytype" target="_blank" rel="noopener">Readonly</a>&lt;<a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span>&gt;&gt;;
}</code></pre>

Detailed unit status parsed from `systemctl show`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>id</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Canonical unit identifier (<code>Id</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>loadState</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Load state (<code>LoadState</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>activeState</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Active state (<code>ActiveState</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>subState</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Sub-state (<code>SubState</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>unitFileState</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span></code></td><td>Unit file enablement state (<code>UnitFileState</code>), or <code>null</code> when unavailable.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>description</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Unit description (<code>Description</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>mainPid</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span></code></td><td>Main service PID (<code>MainPID</code>), or <code>null</code> when not running.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>result</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span></code></td><td>Last unit result (<code>Result</code>), or <code>null</code> when unavailable.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>properties</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#readonlytype" target="_blank" rel="noopener">Readonly</a>&lt;<a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span>&gt;&gt;</code></td><td>Frozen key/value map of all properties reported by <code>systemctl show</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr></tbody></table></div>

## Type Aliases

### SystemdScope

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> SystemdScope = <span class="vael-tok-str">&quot;system&quot;</span> | <span class="vael-tok-str">&quot;user&quot;</span>;</code></pre>

Systemd manager scope.
