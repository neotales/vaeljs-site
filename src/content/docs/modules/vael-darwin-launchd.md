---
title: "vael:darwin/launchd"
description: "macOS `launchd` LaunchAgent / LaunchDaemon management (`launchctl`) and plist generation."
---

macOS `launchd` LaunchAgent / LaunchDaemon management (`launchctl`) and
plist generation.

Available on native `vjs` (`vaeljs`) and `vjs-lite` (`vaeljs-lite`) runtimes
on macOS hosts (`renderPlist()`, `parseLaunchctlList()`, and
`parseLaunchctlPrint()` work on all platforms). `launchctl`
failures surface as `"VAEL_DARWIN_COMMAND_FAILED"` with a bounded,
sanitized stderr excerpt in the error message. On non-macOS platforms,
`isAvailable()` returns `false` and `launchctl` operations reject/throw with
`.code` `"VAEL_UNSUPPORTED_PLATFORM"`. Installs no globals.

<div class="vael-api-header-card">
  <div class="vael-api-header-row">
    <span class="vael-api-spec"><code>import ... from "vael:darwin/launchd"</code></span>
    <div class="vael-api-pills"><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span> <span class="vael-pill vael-pill-v8">vjs (V8)</span> <span class="vael-pill vael-pill-lite">vjs-lite (QuickJS)</span></div>
  </div>
  <div class="vael-api-feature"><strong>Cargo feature:</strong> <code>vael-darwin</code> (enabled by default in <code>vaeljs-core</code> and <code>vaeljs-lite-core</code>)</div>
  <div class="vael-api-note">Importable on all native OSes (<code>isAvailable()</code> returns <code>false</code> off macOS); not available on <code>wasm32</code>.</div>
</div>

## Example

```ts
import { isAvailable, list, renderPlist } from "vael:darwin/launchd";

const plist = renderPlist({
  label: "com.example.worker",
  programArguments: ["/usr/local/bin/vjs", "serve"],
  runAtLoad: true,
});
console.log(plist.byteLength);
if (isAvailable()) {
  console.log((await list()).length);
}
```

<div class="vael-api-toc">
<div class="vael-api-toc-title">API Symbols</div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Functions (18)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#isavailable"><div class="vael-api-toc-name"><code>isAvailable</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Return <code>true</code> when <code>/bin/launchctl</code> is available on this macOS host.</div></a>
<a class="vael-api-toc-item" href="#list"><div class="vael-api-toc-name"><code>list</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Asynchronously list loaded jobs (<code>launchctl print &lt;domain&gt;</code> when <code>domain</code> is provided, or <code>launchctl list</code> for the current session when o...</div></a>
<a class="vael-api-toc-item" href="#listsync"><div class="vael-api-toc-name"><code>listSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Synchronously list loaded jobs (<code>launchctl print &lt;domain&gt;</code> when <code>domain</code> is provided, or <code>launchctl list</code> for the current session when om...</div></a>
<a class="vael-api-toc-item" href="#status"><div class="vael-api-toc-name"><code>status</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Asynchronously inspect <code>label</code> in <code>domain</code> via <code>launchctl print</code>.</div></a>
<a class="vael-api-toc-item" href="#statussync"><div class="vael-api-toc-name"><code>statusSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Synchronously inspect <code>label</code> in <code>domain</code> via <code>launchctl print</code>.</div></a>
<a class="vael-api-toc-item" href="#bootstrap"><div class="vael-api-toc-name"><code>bootstrap</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Asynchronously bootstrap (load) a <code>.plist</code> file into <code>domain</code>.</div></a>
<a class="vael-api-toc-item" href="#bootstrapsync"><div class="vael-api-toc-name"><code>bootstrapSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Synchronously bootstrap (load) a <code>.plist</code> file into <code>domain</code>.</div></a>
<a class="vael-api-toc-item" href="#bootout"><div class="vael-api-toc-name"><code>bootout</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Asynchronously boot out (unload) <code>label</code> from <code>domain</code>.</div></a>
<a class="vael-api-toc-item" href="#bootoutsync"><div class="vael-api-toc-name"><code>bootoutSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Synchronously boot out (unload) <code>label</code> from <code>domain</code>.</div></a>
<a class="vael-api-toc-item" href="#kickstart"><div class="vael-api-toc-name"><code>kickstart</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Asynchronously kickstart (start or restart) <code>label</code> in <code>domain</code>.</div></a>
<a class="vael-api-toc-item" href="#kickstartsync"><div class="vael-api-toc-name"><code>kickstartSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Synchronously kickstart (start or restart) <code>label</code> in <code>domain</code>.</div></a>
<a class="vael-api-toc-item" href="#enable"><div class="vael-api-toc-name"><code>enable</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Asynchronously enable <code>label</code> in <code>domain</code> (<code>launchctl enable</code>).</div></a>
<a class="vael-api-toc-item" href="#enablesync"><div class="vael-api-toc-name"><code>enableSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Synchronously enable <code>label</code> in <code>domain</code> (<code>launchctl enable</code>).</div></a>
<a class="vael-api-toc-item" href="#disable"><div class="vael-api-toc-name"><code>disable</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Asynchronously disable <code>label</code> in <code>domain</code> (<code>launchctl disable</code>).</div></a>
<a class="vael-api-toc-item" href="#disablesync"><div class="vael-api-toc-name"><code>disableSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Synchronously disable <code>label</code> in <code>domain</code> (<code>launchctl disable</code>).</div></a>
<a class="vael-api-toc-item" href="#renderplist"><div class="vael-api-toc-name"><code>renderPlist</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Render a validated <code>LaunchdPlistSpec</code> into XML property list bytes (pure Rust, available on all platforms).</div></a>
<a class="vael-api-toc-item" href="#parselaunchctllist"><div class="vael-api-toc-name"><code>parseLaunchctlList</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Pure parser for <code>launchctl list</code> output.</div></a>
<a class="vael-api-toc-item" href="#parselaunchctlprint"><div class="vael-api-toc-name"><code>parseLaunchctlPrint</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Pure parser for <code>launchctl print</code> output.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Interfaces (3)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#launchdjob"><div class="vael-api-toc-name"><code>LaunchdJob</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Summary row parsed from <code>launchctl list</code>.</div></a>
<a class="vael-api-toc-item" href="#launchdstatus"><div class="vael-api-toc-name"><code>LaunchdStatus</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Detailed service status parsed from <code>launchctl print</code>.</div></a>
<a class="vael-api-toc-item" href="#launchdplistspec"><div class="vael-api-toc-name"><code>LaunchdPlistSpec</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Specification accepted by <code>renderPlist()</code>.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Type Aliases (1)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#launchddomain"><div class="vael-api-toc-name"><code>LaunchdDomain</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Target <code>launchd</code> service domain (<code>&quot;system&quot;</code>, <code>&quot;gui/&lt;uid&gt;&quot;</code>, or <code>&quot;user/&lt;uid&gt;&quot;</code>).</div></a>
</div></div>
</div>

## Functions

### isAvailable

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> isAvailable(): <span class="vael-tok-kw">boolean</span>;</code></pre>

Return `true` when `/bin/launchctl` is available on this macOS host.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code> — <code>true</code> on macOS hosts, <code>false</code> otherwise.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { isAvailable } from "vael:darwin/launchd";

console.log(isAvailable());
```

### list

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> list(domain?: <a class="vael-type-link" href="#launchddomain">LaunchdDomain</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#launchdjob">LaunchdJob</a>[]&gt;;</code></pre>

Asynchronously list loaded jobs (`launchctl print <domain>` when `domain`
is provided, or `launchctl list` for the current session when omitted).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>domain</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#launchddomain">LaunchdDomain</a></code></td><td>Optional <code>launchd</code> domain filter.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#launchdjob">LaunchdJob</a>[]&gt;</code> — Promise resolving to an array of <code>LaunchdJob</code> entries.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>domain</code> is provided and is not a string.</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_DARWIN_INVALID_INPUT&quot;</code> when <code>domain</code> is a malformed or overlong (&gt;64 bytes) string.<br><br>with <code>.code</code> <code>&quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code>, <code>&quot;VAEL_DARWIN_NOT_FOUND&quot;</code>, <code>&quot;VAEL_DARWIN_PERMISSION_DENIED&quot;</code>, <code>&quot;VAEL_DARWIN_LIMIT_EXCEEDED&quot;</code>, <code>&quot;VAEL_DARWIN_COMMAND_FAILED&quot;</code>, <code>&quot;VAEL_DARWIN_TIMEOUT&quot;</code>, or <code>&quot;VAEL_DARWIN_SYSTEM&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { isAvailable, list } from "vael:darwin/launchd";

if (isAvailable()) {
  console.log(await list());
}
```

### listSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> listSync(domain?: <a class="vael-type-link" href="#launchddomain">LaunchdDomain</a>): <span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#launchdjob">LaunchdJob</a>[];</code></pre>

Synchronously list loaded jobs (`launchctl print <domain>` when `domain`
is provided, or `launchctl list` for the current session when omitted).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>domain</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#launchddomain">LaunchdDomain</a></code></td><td>Optional <code>launchd</code> domain filter.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#launchdjob">LaunchdJob</a>[]</code> — Frozen array of <code>LaunchdJob</code> entries.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>domain</code> is provided and is not a string.</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_DARWIN_INVALID_INPUT&quot;</code> when <code>domain</code> is a malformed or overlong (&gt;64 bytes) string.<br><br>with <code>.code</code> <code>&quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code>, <code>&quot;VAEL_DARWIN_NOT_FOUND&quot;</code>, <code>&quot;VAEL_DARWIN_PERMISSION_DENIED&quot;</code>, <code>&quot;VAEL_DARWIN_LIMIT_EXCEEDED&quot;</code>, <code>&quot;VAEL_DARWIN_COMMAND_FAILED&quot;</code>, <code>&quot;VAEL_DARWIN_TIMEOUT&quot;</code>, or <code>&quot;VAEL_DARWIN_SYSTEM&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { isAvailable, listSync } from "vael:darwin/launchd";

if (isAvailable()) {
  console.log(listSync().length);
}
```

### status

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> status(domain: <a class="vael-type-link" href="#launchddomain">LaunchdDomain</a>, label: <span class="vael-tok-kw">string</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#launchdstatus">LaunchdStatus</a>&gt;;</code></pre>

Asynchronously inspect `label` in `domain` via `launchctl print`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>domain</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#launchddomain">LaunchdDomain</a></code></td><td>Target domain (for example <code>&quot;gui/501&quot;</code> or <code>&quot;system&quot;</code>).</td></tr><tr><td><code>label</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Validated reverse-DNS job label.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#launchdstatus">LaunchdStatus</a>&gt;</code> — Promise resolving to <code>LaunchdStatus</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>domain</code> or <code>label</code> is not a string.</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_DARWIN_INVALID_INPUT&quot;</code> when <code>domain</code> is a malformed or overlong (&gt;64 bytes) string.<br><br>with <code>.code</code> <code>&quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code>, <code>&quot;VAEL_DARWIN_INVALID_INPUT&quot;</code>, <code>&quot;VAEL_DARWIN_NOT_FOUND&quot;</code>, <code>&quot;VAEL_DARWIN_PERMISSION_DENIED&quot;</code>, <code>&quot;VAEL_DARWIN_LIMIT_EXCEEDED&quot;</code>, <code>&quot;VAEL_DARWIN_COMMAND_FAILED&quot;</code>, <code>&quot;VAEL_DARWIN_TIMEOUT&quot;</code>, or <code>&quot;VAEL_DARWIN_SYSTEM&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { isAvailable, status } from "vael:darwin/launchd";

if (isAvailable()) {
  console.log(await status("gui/501", "com.example.worker"));
}
```

### statusSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> statusSync(domain: <a class="vael-type-link" href="#launchddomain">LaunchdDomain</a>, label: <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#launchdstatus">LaunchdStatus</a>;</code></pre>

Synchronously inspect `label` in `domain` via `launchctl print`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>domain</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#launchddomain">LaunchdDomain</a></code></td><td>Target domain.</td></tr><tr><td><code>label</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Validated reverse-DNS job label.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#launchdstatus">LaunchdStatus</a></code> — <code>LaunchdStatus</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>domain</code> or <code>label</code> is not a string.</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_DARWIN_INVALID_INPUT&quot;</code> when <code>domain</code> is a malformed or overlong (&gt;64 bytes) string.<br><br>with <code>.code</code> <code>&quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code>, <code>&quot;VAEL_DARWIN_INVALID_INPUT&quot;</code>, <code>&quot;VAEL_DARWIN_NOT_FOUND&quot;</code>, <code>&quot;VAEL_DARWIN_PERMISSION_DENIED&quot;</code>, <code>&quot;VAEL_DARWIN_LIMIT_EXCEEDED&quot;</code>, <code>&quot;VAEL_DARWIN_COMMAND_FAILED&quot;</code>, <code>&quot;VAEL_DARWIN_TIMEOUT&quot;</code>, or <code>&quot;VAEL_DARWIN_SYSTEM&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { isAvailable, statusSync } from "vael:darwin/launchd";

if (isAvailable()) {
  console.log(statusSync("gui/501", "com.example.worker").state);
}
```

### bootstrap

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> bootstrap(domain: <a class="vael-type-link" href="#launchddomain">LaunchdDomain</a>, plistPath: <span class="vael-tok-kw">string</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Asynchronously bootstrap (load) a `.plist` file into `domain`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>domain</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#launchddomain">LaunchdDomain</a></code></td><td>Target domain.</td></tr><tr><td><code>plistPath</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Path to the job <code>.plist</code> file.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>domain</code> or <code>plistPath</code> is not a string.</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_DARWIN_INVALID_INPUT&quot;</code> when <code>domain</code> is a malformed or overlong (&gt;64 bytes) string.<br><br>with <code>.code</code> <code>&quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code>, <code>&quot;VAEL_DARWIN_INVALID_INPUT&quot;</code>, <code>&quot;VAEL_DARWIN_NOT_FOUND&quot;</code>, <code>&quot;VAEL_DARWIN_PERMISSION_DENIED&quot;</code>, <code>&quot;VAEL_DARWIN_LIMIT_EXCEEDED&quot;</code>, <code>&quot;VAEL_DARWIN_COMMAND_FAILED&quot;</code>, <code>&quot;VAEL_DARWIN_TIMEOUT&quot;</code>, or <code>&quot;VAEL_DARWIN_SYSTEM&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { bootstrap, isAvailable } from "vael:darwin/launchd";

if (isAvailable()) {
  await bootstrap("gui/501", "/Users/dev/Library/LaunchAgents/com.example.worker.plist");
}
```

### bootstrapSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> bootstrapSync(domain: <a class="vael-type-link" href="#launchddomain">LaunchdDomain</a>, plistPath: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Synchronously bootstrap (load) a `.plist` file into `domain`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>domain</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#launchddomain">LaunchdDomain</a></code></td><td>Target domain.</td></tr><tr><td><code>plistPath</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Path to the job <code>.plist</code> file.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>domain</code> or <code>plistPath</code> is not a string.</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_DARWIN_INVALID_INPUT&quot;</code> when <code>domain</code> is a malformed or overlong (&gt;64 bytes) string.<br><br>with <code>.code</code> <code>&quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code>, <code>&quot;VAEL_DARWIN_INVALID_INPUT&quot;</code>, <code>&quot;VAEL_DARWIN_NOT_FOUND&quot;</code>, <code>&quot;VAEL_DARWIN_PERMISSION_DENIED&quot;</code>, <code>&quot;VAEL_DARWIN_LIMIT_EXCEEDED&quot;</code>, <code>&quot;VAEL_DARWIN_COMMAND_FAILED&quot;</code>, <code>&quot;VAEL_DARWIN_TIMEOUT&quot;</code>, or <code>&quot;VAEL_DARWIN_SYSTEM&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { bootstrapSync, isAvailable } from "vael:darwin/launchd";

if (isAvailable()) {
  bootstrapSync("gui/501", "/Users/dev/Library/LaunchAgents/com.example.worker.plist");
}
```

### bootout

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> bootout(domain: <a class="vael-type-link" href="#launchddomain">LaunchdDomain</a>, label: <span class="vael-tok-kw">string</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Asynchronously boot out (unload) `label` from `domain`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>domain</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#launchddomain">LaunchdDomain</a></code></td><td>Target domain.</td></tr><tr><td><code>label</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Validated reverse-DNS job label.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>domain</code> or <code>label</code> is not a string.</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_DARWIN_INVALID_INPUT&quot;</code> when <code>domain</code> is a malformed or overlong (&gt;64 bytes) string.<br><br>with <code>.code</code> <code>&quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code>, <code>&quot;VAEL_DARWIN_INVALID_INPUT&quot;</code>, <code>&quot;VAEL_DARWIN_NOT_FOUND&quot;</code>, <code>&quot;VAEL_DARWIN_PERMISSION_DENIED&quot;</code>, <code>&quot;VAEL_DARWIN_LIMIT_EXCEEDED&quot;</code>, <code>&quot;VAEL_DARWIN_COMMAND_FAILED&quot;</code>, <code>&quot;VAEL_DARWIN_TIMEOUT&quot;</code>, or <code>&quot;VAEL_DARWIN_SYSTEM&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { bootout, isAvailable } from "vael:darwin/launchd";

if (isAvailable()) {
  await bootout("gui/501", "com.example.worker");
}
```

### bootoutSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> bootoutSync(domain: <a class="vael-type-link" href="#launchddomain">LaunchdDomain</a>, label: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Synchronously boot out (unload) `label` from `domain`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>domain</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#launchddomain">LaunchdDomain</a></code></td><td>Target domain.</td></tr><tr><td><code>label</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Validated reverse-DNS job label.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>domain</code> or <code>label</code> is not a string.</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_DARWIN_INVALID_INPUT&quot;</code> when <code>domain</code> is a malformed or overlong (&gt;64 bytes) string.<br><br>with <code>.code</code> <code>&quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code>, <code>&quot;VAEL_DARWIN_INVALID_INPUT&quot;</code>, <code>&quot;VAEL_DARWIN_NOT_FOUND&quot;</code>, <code>&quot;VAEL_DARWIN_PERMISSION_DENIED&quot;</code>, <code>&quot;VAEL_DARWIN_LIMIT_EXCEEDED&quot;</code>, <code>&quot;VAEL_DARWIN_COMMAND_FAILED&quot;</code>, <code>&quot;VAEL_DARWIN_TIMEOUT&quot;</code>, or <code>&quot;VAEL_DARWIN_SYSTEM&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { bootoutSync, isAvailable } from "vael:darwin/launchd";

if (isAvailable()) {
  bootoutSync("gui/501", "com.example.worker");
}
```

### kickstart

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> kickstart(
  domain: <a class="vael-type-link" href="#launchddomain">LaunchdDomain</a>,
  label: <span class="vael-tok-kw">string</span>,
  killExisting?: <span class="vael-tok-kw">boolean</span>,
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Asynchronously kickstart (start or restart) `label` in `domain`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>domain</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#launchddomain">LaunchdDomain</a></code></td><td>Target domain.</td></tr><tr><td><code>label</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Validated reverse-DNS job label.</td></tr><tr><td><code>killExisting</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Pass <code>-k</code> to terminate an existing running instance first.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>domain</code> or <code>label</code> is not a string, or <code>killExisting</code> is provided and not a boolean.</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code>, <code>&quot;VAEL_DARWIN_INVALID_INPUT&quot;</code>, <code>&quot;VAEL_DARWIN_NOT_FOUND&quot;</code>, <code>&quot;VAEL_DARWIN_PERMISSION_DENIED&quot;</code>, <code>&quot;VAEL_DARWIN_LIMIT_EXCEEDED&quot;</code>, <code>&quot;VAEL_DARWIN_COMMAND_FAILED&quot;</code>, <code>&quot;VAEL_DARWIN_TIMEOUT&quot;</code>, or <code>&quot;VAEL_DARWIN_SYSTEM&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { isAvailable, kickstart } from "vael:darwin/launchd";

if (isAvailable()) {
  await kickstart("gui/501", "com.example.worker", true);
}
```

### kickstartSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> kickstartSync(
  domain: <a class="vael-type-link" href="#launchddomain">LaunchdDomain</a>,
  label: <span class="vael-tok-kw">string</span>,
  killExisting?: <span class="vael-tok-kw">boolean</span>,
): <span class="vael-tok-kw">void</span>;</code></pre>

Synchronously kickstart (start or restart) `label` in `domain`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>domain</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#launchddomain">LaunchdDomain</a></code></td><td>Target domain.</td></tr><tr><td><code>label</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Validated reverse-DNS job label.</td></tr><tr><td><code>killExisting</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Pass <code>-k</code> to terminate an existing running instance first.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>domain</code> or <code>label</code> is not a string, or <code>killExisting</code> is provided and not a boolean.</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code>, <code>&quot;VAEL_DARWIN_INVALID_INPUT&quot;</code>, <code>&quot;VAEL_DARWIN_NOT_FOUND&quot;</code>, <code>&quot;VAEL_DARWIN_PERMISSION_DENIED&quot;</code>, <code>&quot;VAEL_DARWIN_LIMIT_EXCEEDED&quot;</code>, <code>&quot;VAEL_DARWIN_COMMAND_FAILED&quot;</code>, <code>&quot;VAEL_DARWIN_TIMEOUT&quot;</code>, or <code>&quot;VAEL_DARWIN_SYSTEM&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { isAvailable, kickstartSync } from "vael:darwin/launchd";

if (isAvailable()) {
  kickstartSync("gui/501", "com.example.worker", true);
}
```

### enable

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> enable(domain: <a class="vael-type-link" href="#launchddomain">LaunchdDomain</a>, label: <span class="vael-tok-kw">string</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Asynchronously enable `label` in `domain` (`launchctl enable`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>domain</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#launchddomain">LaunchdDomain</a></code></td><td>Target domain.</td></tr><tr><td><code>label</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Validated reverse-DNS job label.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>domain</code> or <code>label</code> is not a string.</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_DARWIN_INVALID_INPUT&quot;</code> when <code>domain</code> is a malformed or overlong (&gt;64 bytes) string.<br><br>with <code>.code</code> <code>&quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code>, <code>&quot;VAEL_DARWIN_INVALID_INPUT&quot;</code>, <code>&quot;VAEL_DARWIN_NOT_FOUND&quot;</code>, <code>&quot;VAEL_DARWIN_PERMISSION_DENIED&quot;</code>, <code>&quot;VAEL_DARWIN_LIMIT_EXCEEDED&quot;</code>, <code>&quot;VAEL_DARWIN_COMMAND_FAILED&quot;</code>, <code>&quot;VAEL_DARWIN_TIMEOUT&quot;</code>, or <code>&quot;VAEL_DARWIN_SYSTEM&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { enable, isAvailable } from "vael:darwin/launchd";

if (isAvailable()) {
  await enable("gui/501", "com.example.worker");
}
```

### enableSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> enableSync(domain: <a class="vael-type-link" href="#launchddomain">LaunchdDomain</a>, label: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Synchronously enable `label` in `domain` (`launchctl enable`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>domain</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#launchddomain">LaunchdDomain</a></code></td><td>Target domain.</td></tr><tr><td><code>label</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Validated reverse-DNS job label.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>domain</code> or <code>label</code> is not a string.</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_DARWIN_INVALID_INPUT&quot;</code> when <code>domain</code> is a malformed or overlong (&gt;64 bytes) string.<br><br>with <code>.code</code> <code>&quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code>, <code>&quot;VAEL_DARWIN_INVALID_INPUT&quot;</code>, <code>&quot;VAEL_DARWIN_NOT_FOUND&quot;</code>, <code>&quot;VAEL_DARWIN_PERMISSION_DENIED&quot;</code>, <code>&quot;VAEL_DARWIN_LIMIT_EXCEEDED&quot;</code>, <code>&quot;VAEL_DARWIN_COMMAND_FAILED&quot;</code>, <code>&quot;VAEL_DARWIN_TIMEOUT&quot;</code>, or <code>&quot;VAEL_DARWIN_SYSTEM&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { enableSync, isAvailable } from "vael:darwin/launchd";

if (isAvailable()) {
  enableSync("gui/501", "com.example.worker");
}
```

### disable

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> disable(domain: <a class="vael-type-link" href="#launchddomain">LaunchdDomain</a>, label: <span class="vael-tok-kw">string</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Asynchronously disable `label` in `domain` (`launchctl disable`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>domain</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#launchddomain">LaunchdDomain</a></code></td><td>Target domain.</td></tr><tr><td><code>label</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Validated reverse-DNS job label.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>domain</code> or <code>label</code> is not a string.</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_DARWIN_INVALID_INPUT&quot;</code> when <code>domain</code> is a malformed or overlong (&gt;64 bytes) string.<br><br>with <code>.code</code> <code>&quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code>, <code>&quot;VAEL_DARWIN_INVALID_INPUT&quot;</code>, <code>&quot;VAEL_DARWIN_NOT_FOUND&quot;</code>, <code>&quot;VAEL_DARWIN_PERMISSION_DENIED&quot;</code>, <code>&quot;VAEL_DARWIN_LIMIT_EXCEEDED&quot;</code>, <code>&quot;VAEL_DARWIN_COMMAND_FAILED&quot;</code>, <code>&quot;VAEL_DARWIN_TIMEOUT&quot;</code>, or <code>&quot;VAEL_DARWIN_SYSTEM&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { disable, isAvailable } from "vael:darwin/launchd";

if (isAvailable()) {
  await disable("gui/501", "com.example.worker");
}
```

### disableSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> disableSync(domain: <a class="vael-type-link" href="#launchddomain">LaunchdDomain</a>, label: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Synchronously disable `label` in `domain` (`launchctl disable`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>domain</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#launchddomain">LaunchdDomain</a></code></td><td>Target domain.</td></tr><tr><td><code>label</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Validated reverse-DNS job label.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>domain</code> or <code>label</code> is not a string.</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_DARWIN_INVALID_INPUT&quot;</code> when <code>domain</code> is a malformed or overlong (&gt;64 bytes) string.<br><br>with <code>.code</code> <code>&quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code>, <code>&quot;VAEL_DARWIN_INVALID_INPUT&quot;</code>, <code>&quot;VAEL_DARWIN_NOT_FOUND&quot;</code>, <code>&quot;VAEL_DARWIN_PERMISSION_DENIED&quot;</code>, <code>&quot;VAEL_DARWIN_LIMIT_EXCEEDED&quot;</code>, <code>&quot;VAEL_DARWIN_COMMAND_FAILED&quot;</code>, <code>&quot;VAEL_DARWIN_TIMEOUT&quot;</code>, or <code>&quot;VAEL_DARWIN_SYSTEM&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { disableSync, isAvailable } from "vael:darwin/launchd";

if (isAvailable()) {
  disableSync("gui/501", "com.example.worker");
}
```

### renderPlist

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> renderPlist(spec: <a class="vael-type-link" href="#launchdplistspec">LaunchdPlistSpec</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>;</code></pre>

Render a validated `LaunchdPlistSpec` into XML property list bytes
(pure Rust, available on all platforms).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>spec</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#launchdplistspec">LaunchdPlistSpec</a></code></td><td>Job specification.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code> — UTF-8 XML property list bytes (<code>Uint8Array</code>).</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>spec</code> is not an object or has invalid field types.</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_DARWIN_INVALID_INPUT&quot;</code> (invalid label, empty <code>programArguments</code>, or NUL bytes) or <code>&quot;VAEL_DARWIN_INVALID_FORMAT&quot;</code> (XML plist serialization failure).</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { renderPlist } from "vael:darwin/launchd";

const bytes = renderPlist({
  label: "com.example.worker",
  programArguments: ["/usr/local/bin/vjs", "run"],
  runAtLoad: true,
});
console.log(bytes.byteLength);
```

### parseLaunchctlList

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> parseLaunchctlList(text: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#launchdjob">LaunchdJob</a>[];</code></pre>

Pure parser for `launchctl list` output.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>text</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Raw <code>launchctl list</code> stdout text.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#launchdjob">LaunchdJob</a>[]</code> — Frozen array of <code>LaunchdJob</code> entries.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>text</code> is not a string.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { parseLaunchctlList } from "vael:darwin/launchd";

const jobs = parseLaunchctlList("PID\tStatus\tLabel\n123\t0\tcom.example.app\n");
console.log(jobs[0].pid, jobs[0].label);
```

### parseLaunchctlPrint

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> parseLaunchctlPrint(label: <span class="vael-tok-kw">string</span>, text: <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#launchdstatus">LaunchdStatus</a>;</code></pre>

Pure parser for `launchctl print` output.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>label</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Service label associated with the output.</td></tr><tr><td><code>text</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Raw <code>launchctl print</code> stdout text.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#launchdstatus">LaunchdStatus</a></code> — Parsed <code>LaunchdStatus</code> record.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>label</code> or <code>text</code> is not a string.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { parseLaunchctlPrint } from "vael:darwin/launchd";

const st = parseLaunchctlPrint("com.example.app", "\tstate = running\n\tpid = 42\n");
console.log(st.state, st.pid);
```

## Interfaces

### LaunchdJob

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> LaunchdJob {
  <span class="vael-tok-kw">readonly</span> pid: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span>;
  <span class="vael-tok-kw">readonly</span> status: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> label: <span class="vael-tok-kw">string</span>;
}</code></pre>

Summary row parsed from `launchctl list`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>pid</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span></code></td><td>Running PID, or <code>null</code> when <code>launchctl</code> reports <code>&quot;-&quot;</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>status</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Last exit status code.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>label</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Reverse-DNS job label.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr></tbody></table></div>

### LaunchdStatus

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> LaunchdStatus {
  <span class="vael-tok-kw">readonly</span> label: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> state: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> pid: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span>;
  <span class="vael-tok-kw">readonly</span> lastExitCode: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span>;
  <span class="vael-tok-kw">readonly</span> program: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;
  <span class="vael-tok-kw">readonly</span> path: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;
  <span class="vael-tok-kw">readonly</span> properties: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#readonlytype" target="_blank" rel="noopener">Readonly</a>&lt;<a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span>&gt;&gt;;
}</code></pre>

Detailed service status parsed from `launchctl print`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>label</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Service label.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>state</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Reported state (<code>&quot;running&quot;</code>, <code>&quot;waiting&quot;</code>, etc.).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>pid</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span></code></td><td>Active PID, or <code>null</code> when not running.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>lastExitCode</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span></code></td><td>Last exit code, or <code>null</code> when unavailable.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>program</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span></code></td><td>Executable program path, or <code>null</code> when unavailable.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>path</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span></code></td><td>Plist path, or <code>null</code> when unavailable.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>properties</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#readonlytype" target="_blank" rel="noopener">Readonly</a>&lt;<a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span>&gt;&gt;</code></td><td>Frozen map of parsed top-level <code>key = value</code> properties.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr></tbody></table></div>

### LaunchdPlistSpec

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> LaunchdPlistSpec {
  label: <span class="vael-tok-kw">string</span>;
  programArguments: <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[];
  workingDirectory?: <span class="vael-tok-kw">string</span>;
  environmentVariables?: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#readonlytype" target="_blank" rel="noopener">Readonly</a>&lt;<a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span>&gt;&gt;;
  runAtLoad?: <span class="vael-tok-kw">boolean</span>;
  keepAlive?: <span class="vael-tok-kw">boolean</span>;
  standardOutPath?: <span class="vael-tok-kw">string</span>;
  standardErrorPath?: <span class="vael-tok-kw">string</span>;
  userName?: <span class="vael-tok-kw">string</span>;
  groupName?: <span class="vael-tok-kw">string</span>;
}</code></pre>

Specification accepted by `renderPlist()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>label</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Validated reverse-DNS job label.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>programArguments</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[]</code></td><td>Non-empty executable and argument vector (<code>ProgramArguments</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>workingDirectory</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Optional working directory (<code>WorkingDirectory</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>environmentVariables</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#readonlytype" target="_blank" rel="noopener">Readonly</a>&lt;<a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span>&gt;&gt;</code></td><td>Optional environment variables (<code>EnvironmentVariables</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>runAtLoad</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether to launch immediately upon load (<code>RunAtLoad</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>keepAlive</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether <code>launchd</code> keeps the job alive (<code>KeepAlive</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>standardOutPath</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Optional stdout log file path (<code>StandardOutPath</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>standardErrorPath</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Optional stderr log file path (<code>StandardErrorPath</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>userName</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Optional user account (<code>UserName</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>groupName</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Optional group name (<code>GroupName</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr></tbody></table></div>

## Type Aliases

### LaunchdDomain

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> LaunchdDomain = <span class="vael-tok-str">&quot;system&quot;</span> | `gui/${<span class="vael-tok-kw">number</span>}` | `user/${<span class="vael-tok-kw">number</span>}`;</code></pre>

Target `launchd` service domain (`"system"`, `"gui/<uid>"`, or
`"user/<uid>"`).
