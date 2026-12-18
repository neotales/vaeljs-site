---
title: "node:process"
description: "Node-compatible process metadata, environment variables, working directory, and exit control."
---

Node-compatible process metadata, environment variables, working directory, and exit control.

Available in both `vjs` and `vjs-lite` runtimes. Enabled by default unless
`--no-node-compat` is passed.

<div class="vael-api-header-card">
  <div class="vael-api-header-row">
    <span class="vael-api-spec"><code>import ... from "node:process"</code></span>
    <div class="vael-api-pills"><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span> <span class="vael-pill vael-pill-v8">vjs (V8)</span> <span class="vael-pill vael-pill-lite">vjs-lite (QuickJS)</span></div>
  </div>
  <div class="vael-api-feature"><strong>Cargo feature:</strong> <code>node-compat</code> (enabled by default; disable with <code>--no-node-compat</code>)</div>
  <div class="vael-api-note"><code>emitWarning</code>, <code>sourceMapsEnabled</code>, <code>setSourceMapsEnabled</code>, and <code>dlopen</code> (V8 <code>native-addons</code> + <code>--allow-native</code> only) are available on native targets. Global <code>process</code> remains opt-in via <code>--node-globals</code>.</div>
</div>

## Example

```ts
import process, { cwd, env, hrtime, platform } from "node:process";

const start = hrtime.bigint();
console.log(platform, cwd(), env.HOME ?? "");
const elapsedNs = hrtime.bigint() - start;
console.log(`Elapsed ns: ${elapsedNs}`);
process.exitCode = 0;
```

<div class="vael-api-toc">
<div class="vael-api-toc-title">API Symbols</div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Functions (18)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#cwd"><div class="vael-api-toc-name"><code>cwd</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Return the current working directory.</div></a>
<a class="vael-api-toc-item" href="#chdir"><div class="vael-api-toc-name"><code>chdir</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Change the current working directory to <code>directory</code>.</div></a>
<a class="vael-api-toc-item" href="#getbuiltinmodule"><div class="vael-api-toc-name"><code>getBuiltinModule</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.12</span></span></div><div class="vael-api-toc-desc">Return the already-built module object for a shipped <code>node:*</code> builtin.</div></a>
<a class="vael-api-toc-item" href="#exit"><div class="vael-api-toc-name"><code>exit</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Terminate the process synchronously with <code>code</code>.</div></a>
<a class="vael-api-toc-item" href="#nexttick"><div class="vael-api-toc-name"><code>nextTick</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Schedule <code>callback</code> to run on the next-tick queue after the current synchronous turn.</div></a>
<a class="vael-api-toc-item" href="#uptime"><div class="vael-api-toc-name"><code>uptime</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Return the number of seconds the current process has been running.</div></a>
<a class="vael-api-toc-item" href="#on"><div class="vael-api-toc-name"><code>on</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Register a listener for process event <code>eventName</code>.</div></a>
<a class="vael-api-toc-item" href="#once"><div class="vael-api-toc-name"><code>once</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Register a one-time listener for process event <code>eventName</code>.</div></a>
<a class="vael-api-toc-item" href="#off"><div class="vael-api-toc-name"><code>off</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Remove <code>listener</code> from process event <code>eventName</code>.</div></a>
<a class="vael-api-toc-item" href="#emit"><div class="vael-api-toc-name"><code>emit</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Synchronously emit process event <code>eventName</code> with <code>args</code>.</div></a>
<a class="vael-api-toc-item" href="#addlistener"><div class="vael-api-toc-name"><code>addListener</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Alias for <code>on(eventName, listener)</code>.</div></a>
<a class="vael-api-toc-item" href="#removelistener"><div class="vael-api-toc-name"><code>removeListener</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Alias for <code>off(eventName, listener)</code>.</div></a>
<a class="vael-api-toc-item" href="#removealllisteners"><div class="vael-api-toc-name"><code>removeAllListeners</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Remove all listeners, or all listeners for <code>eventName</code>, from <code>process</code>.</div></a>
<a class="vael-api-toc-item" href="#listeners"><div class="vael-api-toc-name"><code>listeners</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Return a copy of the array of listeners for <code>eventName</code> on <code>process</code>.</div></a>
<a class="vael-api-toc-item" href="#listenercount"><div class="vael-api-toc-name"><code>listenerCount</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Return the number of listeners registered for <code>eventName</code> on <code>process</code>.</div></a>
<a class="vael-api-toc-item" href="#setsourcemapsenabled"><div class="vael-api-toc-name"><code>setSourceMapsEnabled</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></span></div><div class="vael-api-toc-desc">Set the compatibility boolean flag returned by <code>process.sourceMapsEnabled</code>.</div></a>
<a class="vael-api-toc-item" href="#emitwarning"><div class="vael-api-toc-name"><code>emitWarning</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></span></div><div class="vael-api-toc-desc">Emit a custom or deprecation warning asynchronously via <code>'warning'</code> listeners on <code>process</code> and write formatted warning output to <code>stderr</code>.</div></a>
<a class="vael-api-toc-item" href="#dlopen"><div class="vael-api-toc-name"><code>dlopen</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></span></div><div class="vael-api-toc-desc">Load a trusted native <code>.node</code> addon into <code>module.exports</code>.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Interfaces (7)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#hrtime"><div class="vael-api-toc-name"><code>HrTime</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">High-resolution real-time clock helper (<code>process.hrtime</code>).</div></a>
<a class="vael-api-toc-item" href="#processversions"><div class="vael-api-toc-name"><code>ProcessVersions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Runtime component version map.</div></a>
<a class="vael-api-toc-item" href="#processfeatures"><div class="vael-api-toc-name"><code>ProcessFeatures</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></span></div><div class="vael-api-toc-desc">Runtime capability flags mirroring Node's <code>process.features</code>.</div></a>
<a class="vael-api-toc-item" href="#processreadablestream"><div class="vael-api-toc-name"><code>ProcessReadableStream</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Standard input stream interface exposed as <code>process.stdin</code>.</div></a>
<a class="vael-api-toc-item" href="#processwritablestream"><div class="vael-api-toc-name"><code>ProcessWritableStream</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Standard output/error stream interface exposed as <code>process.stdout</code> and <code>process.stderr</code>.</div></a>
<a class="vael-api-toc-item" href="#processobject"><div class="vael-api-toc-name"><code>ProcessObject</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Full <code>process</code> object type exported as the default export of <code>&quot;node:process&quot;</code>.</div></a>
<a class="vael-api-toc-item" href="#processwarningoptions"><div class="vael-api-toc-name"><code>ProcessWarningOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></span></div><div class="vael-api-toc-desc">Options accepted by emitWarning.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Constants (22)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#argv"><div class="vael-api-toc-name"><code>argv</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">In CLI scripts: <code>[execPath, absolute script path | URL | &quot;[eval]&quot;, ...args]</code>. Runtime flags and CLI separators consumed by the runtime ar...</div></a>
<a class="vael-api-toc-item" href="#env"><div class="vael-api-toc-name"><code>env</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Live environment variable map.</div></a>
<a class="vael-api-toc-item" href="#exitcode"><div class="vael-api-toc-name"><code>exitCode</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Exit code to use when the process exits normally.</div></a>
<a class="vael-api-toc-item" href="#platform"><div class="vael-api-toc-name"><code>platform</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Operating system platform identifier (such as <code>&quot;linux&quot;</code>, <code>&quot;darwin&quot;</code>, or <code>&quot;win32&quot;</code>).</div></a>
<a class="vael-api-toc-item" href="#arch"><div class="vael-api-toc-name"><code>arch</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">CPU architecture identifier (such as <code>&quot;x64&quot;</code> or <code>&quot;arm64&quot;</code>).</div></a>
<a class="vael-api-toc-item" href="#pid"><div class="vael-api-toc-name"><code>pid</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Current process ID.</div></a>
<a class="vael-api-toc-item" href="#getuid"><div class="vael-api-toc-name"><code>getuid</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.21</span></span></div><div class="vael-api-toc-desc">Return the numeric real user ID of the current process on Unix.</div></a>
<a class="vael-api-toc-item" href="#geteuid"><div class="vael-api-toc-name"><code>geteuid</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.21</span></span></div><div class="vael-api-toc-desc">Return the numeric effective user ID of the current process on Unix.</div></a>
<a class="vael-api-toc-item" href="#getgid"><div class="vael-api-toc-name"><code>getgid</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.21</span></span></div><div class="vael-api-toc-desc">Return the numeric real group ID of the current process on Unix.</div></a>
<a class="vael-api-toc-item" href="#getegid"><div class="vael-api-toc-name"><code>getegid</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.21</span></span></div><div class="vael-api-toc-desc">Return the numeric effective group ID of the current process on Unix.</div></a>
<a class="vael-api-toc-item" href="#getgroups"><div class="vael-api-toc-name"><code>getgroups</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.21</span></span></div><div class="vael-api-toc-desc">Return the supplementary group IDs of the current process on Unix.</div></a>
<a class="vael-api-toc-item" href="#version"><div class="vael-api-toc-name"><code>version</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Runtime Node-compatibility version string (for example <code>&quot;v22.0.0&quot;</code>).</div></a>
<a class="vael-api-toc-item" href="#versions"><div class="vael-api-toc-name"><code>versions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Runtime component version map (includes <code>node</code> and engine keys such as <code>vjs</code>/<code>v8</code> or <code>vaeljs</code>/<code>quickjs</code>).</div></a>
<a class="vael-api-toc-item" href="#features"><div class="vael-api-toc-name"><code>features</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></span></div><div class="vael-api-toc-desc">Frozen runtime capability flags (<code>process.features</code>).</div></a>
<a class="vael-api-toc-item" href="#hrtime-1"><div class="vael-api-toc-name"><code>hrtime</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">High-resolution timer function with <code>.bigint()</code>.</div></a>
<a class="vael-api-toc-item" href="#stdin"><div class="vael-api-toc-name"><code>stdin</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Standard input stream (<code>fd 0</code>).</div></a>
<a class="vael-api-toc-item" href="#stdout"><div class="vael-api-toc-name"><code>stdout</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Standard output stream (<code>fd 1</code>).</div></a>
<a class="vael-api-toc-item" href="#stderr"><div class="vael-api-toc-name"><code>stderr</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Standard error stream (<code>fd 2</code>).</div></a>
<a class="vael-api-toc-item" href="#argv0"><div class="vael-api-toc-name"><code>argv0</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Original value of <code>argv[0]</code> passed when the runtime started.</div></a>
<a class="vael-api-toc-item" href="#execpath"><div class="vael-api-toc-name"><code>execPath</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Absolute pathname of the executable that started the runtime.</div></a>
<a class="vael-api-toc-item" href="#execargv"><div class="vael-api-toc-name"><code>execArgv</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Runtime-specific command-line options passed before the script path.</div></a>
<a class="vael-api-toc-item" href="#sourcemapsenabled"><div class="vael-api-toc-name"><code>sourceMapsEnabled</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></span></div><div class="vael-api-toc-desc">Compatibility boolean flag set by setSourceMapsEnabled.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Default Export (1)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#default-export-1"><div class="vael-api-toc-name"><code>default export</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Default export object providing the <code>node:process</code> API.</div></a>
</div></div>
</div>

## Functions

### cwd

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> cwd(): <span class="vael-tok-kw">string</span>;</code></pre>

Return the current working directory.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Current working directory path string.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>Error</code> — with <code>code = &quot;EIO&quot;</code> or <code>&quot;EINVAL&quot;</code> if the working directory cannot be queried or is not valid UTF-8.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { cwd } from "node:process";

console.log(cwd());
```

### chdir

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> chdir(directory: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Change the current working directory to `directory`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>directory</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Target directory path.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>directory</code> is not a string.</li><li><code>Error</code> — with <code>code</code> <code>&quot;ENOENT&quot;</code>, <code>&quot;ENOTDIR&quot;</code>, <code>&quot;EACCES&quot;</code>, <code>&quot;EINVAL&quot;</code>, or <code>&quot;EIO&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { chdir, cwd } from "node:process";

const prev = cwd();
chdir("/tmp");
chdir(prev);
```

### getBuiltinModule

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.12</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> getBuiltinModule(specifier: <span class="vael-tok-kw">string</span>): object | <span class="vael-tok-kw">undefined</span>;</code></pre>

Return the already-built module object for a shipped `node:*` builtin.

`specifier` is normalized with a `node:` prefix when missing. Non-string
arguments, prototype keys (`"toString"`, `"__proto__"`, `"constructor"`),
and unshipped names (`"inspector"`, `"node:inspector"`) return `undefined` and never throw.
`node:async_hooks` is the module on `vjs` and `undefined` on `vjs-lite`.
`wasm32` does not install `node:process`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>specifier</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Builtin name, with or without a <code>node:</code> prefix.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">object | <span class="vael-tok-kw">undefined</span></code> — The shipped module object, or <code>undefined</code> when it is not in the active engine's map.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { getBuiltinModule } from "node:process";

const fs = getBuiltinModule("fs");
const missing = getBuiltinModule("inspector");
console.log(typeof fs, missing);
```

### exit

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> exit(code?: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">never</span>;</code></pre>

Terminate the process synchronously with `code`.

Uses `process.exitCode` (default `0`) when `code` is `undefined`. Never returns.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>code</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Optional integer exit status code.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">never</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>code</code> is provided and is not a finite number.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { exit } from "node:process";

exit(0);
```

### nextTick

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> nextTick&lt;TArgs <span class="vael-tok-kw">extends</span> <span class="vael-tok-kw">any</span>[]&gt;(
  callback: (...args: TArgs) =&gt; <span class="vael-tok-kw">void</span>,
  ...args: TArgs
): <span class="vael-tok-kw">void</span>;</code></pre>

Schedule `callback` to run on the next-tick queue after the current synchronous turn.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>callback</code></td><td><code class="vael-type-inline">(...args: TArgs) =&gt; <span class="vael-tok-kw">void</span></code></td><td>Function invoked on the next tick.</td></tr><tr><td><code>...args</code></td><td><code class="vael-type-inline">TArgs</code></td><td>Additional arguments forwarded to <code>callback</code>.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>callback</code> is not a function.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { nextTick } from "node:process";

nextTick((label: string) => {
  console.log(label);
}, "deferred");
```

### uptime

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> uptime(): <span class="vael-tok-kw">number</span>;</code></pre>

Return the number of seconds the current process has been running.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code> — Process uptime in seconds.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { uptime } from "node:process";

console.log(uptime().toFixed(3));
```

### on

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> on(
  eventName: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>,
  listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>,
): <a class="vael-type-link" href="#processobject">ProcessObject</a>;</code></pre>

Register a listener for process event `eventName`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>eventName</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span></code></td><td>Event name or symbol.</td></tr><tr><td><code>listener</code></td><td><code class="vael-type-inline">(...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span></code></td><td>Callback invoked when <code>eventName</code> is emitted.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#processobject">ProcessObject</a></code> — The <code>process</code> object for chaining.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { on } from "node:process";

on("beforeExit", (code) => {
  console.log("exiting with", code);
});
```

### once

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> once(
  eventName: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>,
  listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>,
): <a class="vael-type-link" href="#processobject">ProcessObject</a>;</code></pre>

Register a one-time listener for process event `eventName`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>eventName</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span></code></td><td>Event name or symbol.</td></tr><tr><td><code>listener</code></td><td><code class="vael-type-inline">(...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span></code></td><td>Callback invoked at most once.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#processobject">ProcessObject</a></code> — The <code>process</code> object for chaining.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { once } from "node:process";

once("exit", (code) => {
  console.log("exited", code);
});
```

### off

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> off(
  eventName: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>,
  listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>,
): <a class="vael-type-link" href="#processobject">ProcessObject</a>;</code></pre>

Remove `listener` from process event `eventName`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>eventName</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span></code></td><td>Event name or symbol.</td></tr><tr><td><code>listener</code></td><td><code class="vael-type-inline">(...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span></code></td><td>Listener function to remove.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#processobject">ProcessObject</a></code> — The <code>process</code> object for chaining.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { on, off } from "node:process";

const handler = () => {};
on("custom", handler);
off("custom", handler);
```

### emit

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> emit(eventName: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>, ...args: <span class="vael-tok-kw">any</span>[]): <span class="vael-tok-kw">boolean</span>;</code></pre>

Synchronously emit process event `eventName` with `args`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>eventName</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span></code></td><td>Event name or symbol.</td></tr><tr><td><code>...args</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">any</span>[]</code></td><td>Arguments passed to listeners.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code> — <code>true</code> if any listeners ran, otherwise <code>false</code>.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { on, emit } from "node:process";

on("app:ready", (port) => console.log("listening on", port));
emit("app:ready", 3000);
```

### addListener

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> addListener(
  eventName: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>,
  listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>,
): <a class="vael-type-link" href="#processobject">ProcessObject</a>;</code></pre>

Alias for `on(eventName, listener)`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>eventName</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span></code></td><td>Event name or symbol.</td></tr><tr><td><code>listener</code></td><td><code class="vael-type-inline">(...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span></code></td><td>Callback invoked when <code>eventName</code> is emitted.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#processobject">ProcessObject</a></code> — The <code>process</code> object for chaining.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { addListener } from "node:process";

addListener("unhandledRejection", (reason) => {
  console.error(reason);
});
```

### removeListener

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> removeListener(
  eventName: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>,
  listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>,
): <a class="vael-type-link" href="#processobject">ProcessObject</a>;</code></pre>

Alias for `off(eventName, listener)`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>eventName</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span></code></td><td>Event name or symbol.</td></tr><tr><td><code>listener</code></td><td><code class="vael-type-inline">(...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span></code></td><td>Listener function to remove.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#processobject">ProcessObject</a></code> — The <code>process</code> object for chaining.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { addListener, removeListener } from "node:process";

const fn = () => {};
addListener("custom", fn);
removeListener("custom", fn);
```

### removeAllListeners

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> removeAllListeners(eventName?: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>): <a class="vael-type-link" href="#processobject">ProcessObject</a>;</code></pre>

Remove all listeners, or all listeners for `eventName`, from `process`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>eventName</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span></code></td><td>Optional event name or symbol.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#processobject">ProcessObject</a></code> — The <code>process</code> object for chaining.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { on, removeAllListeners } from "node:process";

on("custom", () => {});
removeAllListeners("custom");
```

### listeners

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> listeners(eventName: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" target="_blank" rel="noopener">Array</a>&lt;(...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>&gt;;</code></pre>

Return a copy of the array of listeners for `eventName` on `process`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>eventName</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span></code></td><td>Event name or symbol.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" target="_blank" rel="noopener">Array</a>&lt;(...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>&gt;</code> — Array of registered listener functions.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { on, listeners } from "node:process";

on("custom", () => {});
console.log(listeners("custom").length);
```

### listenerCount

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> listenerCount(
  eventName: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>,
  listener?: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>,
): <span class="vael-tok-kw">number</span>;</code></pre>

Return the number of listeners registered for `eventName` on `process`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>eventName</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span></code></td><td>Event name or symbol.</td></tr><tr><td><code>listener</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">(...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span></code></td><td>Optional specific listener to count.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code> — Number of matching listeners.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { on, listenerCount } from "node:process";

on("custom", () => {});
console.log(listenerCount("custom")); // 1
```

### setSourceMapsEnabled

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> setSourceMapsEnabled(enabled: <span class="vael-tok-kw">boolean</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Set the compatibility boolean flag returned by `process.sourceMapsEnabled`.

Updates the boolean state only; no runtime source-map stack trace rewriting
is performed.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>enabled</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Boolean flag controlling <code>process.sourceMapsEnabled</code>.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — <code>ERR_INVALID_ARG_TYPE</code> when <code>enabled</code> is not a boolean.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import process from "node:process";

process.setSourceMapsEnabled(true);
console.log(process.sourceMapsEnabled);
```

### emitWarning

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> emitWarning(
  warning: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a>,
  typeOrOptions?: <span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#processwarningoptions">ProcessWarningOptions</a>,
  code?: <span class="vael-tok-kw">string</span> | ((...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">any</span>),
  ctor?: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">any</span>,
): <span class="vael-tok-kw">void</span>;</code></pre>

Emit a custom or deprecation warning asynchronously via `'warning'` listeners
on `process` and write formatted warning output to `stderr`.

Deprecation warnings (`name === "DeprecationWarning"`) are suppressed when
`process.noDeprecation` is truthy. Otherwise, installing `'warning'`
listeners does not suppress the default `stderr` output.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>warning</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a></code></td><td>Warning message or <code>Error</code> instance.</td></tr><tr><td><code>typeOrOptions</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#processwarningoptions">ProcessWarningOptions</a></code></td><td>Warning type string or options object.</td></tr><tr><td><code>code</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | ((...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">any</span>)</code></td><td>Optional warning code or stack-cutoff constructor when <code>typeOrOptions</code> is a string.</td></tr><tr><td><code>ctor</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">(...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">any</span></code></td><td>Optional function frame omitted from the captured warning stack trace.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — <code>ERR_INVALID_ARG_TYPE</code> when <code>warning</code> or option fields have invalid types.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import process from "node:process";

process.emitWarning("Legacy API used", { type: "DeprecationWarning", code: "DEP0001" });
```

### dlopen

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.17</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> dlopen(
  module: { exports: <span class="vael-tok-kw">unknown</span> },
  filename: <span class="vael-tok-kw">string</span>,
  flags?: <span class="vael-tok-kw">number</span>,
): <span class="vael-tok-kw">void</span>;</code></pre>

Load a trusted native `.node` addon into `module.exports`.

Only available on V8 builds compiled with the opt-in `native-addons`
Cargo feature and run with `--allow-native`; a build without the feature
throws `ERR_NATIVE_NOT_BUILT`, and `vjs-lite` throws
`ERR_NATIVE_UNSUPPORTED_ENGINE`. Native addons run with full process
authority and must never be loaded from untrusted code.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>module</code></td><td><code class="vael-type-inline">{ exports: <span class="vael-tok-kw">unknown</span> }</code></td><td>Module object (or a <code>new Module()</code> record) whose <code>exports</code> the addon initializes.</td></tr><tr><td><code>filename</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Local addon filename.</td></tr><tr><td><code>flags</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Unsupported; passing flags throws <code>ERR_INVALID_ARG_VALUE</code>.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>Error</code> — <code>ERR_NATIVE_NOT_BUILT</code> without the <code>native-addons</code> feature, <code>ERR_NATIVE_DENIED</code> without <code>--allow-native</code>, or <code>ERR_NATIVE_UNSUPPORTED_ENGINE</code> on Lite.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import process from "node:process";

const mod = { exports: {} };
process.dlopen(mod, "./addon.node");
```

## Interfaces

### HrTime

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> HrTime {
  (time?: [<span class="vael-tok-kw">number</span>, <span class="vael-tok-kw">number</span>]): [<span class="vael-tok-kw">number</span>, <span class="vael-tok-kw">number</span>];
  <span class="vael-tok-kw">bigint</span>(): <span class="vael-tok-kw">bigint</span>;
}</code></pre>

High-resolution real-time clock helper (`process.hrtime`).

<div class="vael-api-sublabel">Call Signature</div>
<pre class="vael-sig"><code>(time?: [<span class="vael-tok-kw">number</span>, <span class="vael-tok-kw">number</span>]): [<span class="vael-tok-kw">number</span>, <span class="vael-tok-kw">number</span>];</code></pre>

Return `[seconds, nanoseconds]` tuple relative to an arbitrary time or `time`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>time</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">[<span class="vael-tok-kw">number</span>, <span class="vael-tok-kw">number</span>]</code></td><td>Optional previous <code>[seconds, nanoseconds]</code> tuple to compute a diff against.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">[<span class="vael-tok-kw">number</span>, <span class="vael-tok-kw">number</span>]</code> — Two-element <code>[seconds, nanoseconds]</code> tuple.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>time</code> is supplied and is not a two-element <code>[number, number]</code> array.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { hrtime } from "node:process";

const start = hrtime();
const diff = hrtime(start);
console.log(diff[0], diff[1]);
```

<div class="vael-api-sublabel">Methods</div>

#### HrTime.bigint

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">bigint</span>(): <span class="vael-tok-kw">bigint</span>;</code></pre>

Return current high-resolution time in nanoseconds as a `bigint`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">bigint</span></code> — Monotonic clock reading in nanoseconds.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { hrtime } from "node:process";

const t0 = hrtime.bigint();
const t1 = hrtime.bigint();
console.log(t1 - t0);
```

### ProcessVersions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> ProcessVersions {
  napi?: <span class="vael-tok-kw">string</span>;
  node: <span class="vael-tok-kw">string</span>;
  vjs: <span class="vael-tok-kw">string</span>;
  v8?: <span class="vael-tok-kw">string</span>;
  quickjs?: <span class="vael-tok-kw">string</span>;
  [key: <span class="vael-tok-kw">string</span>]: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">undefined</span>;
}</code></pre>

Runtime component version map.

`node` and `vjs` are always present. V8 builds add `v8`; Lite builds add
`quickjs`. `napi` is present only when native addons are authorized for
this runtime (`--allow-native`); it is absent by default, on builds without
the `native-addons` feature, and inside `node:worker_threads`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>napi</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Node-API bridge version, only while native addons are authorized.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>node</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Node-compatibility version.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>vjs</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>VaelJS version.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>v8</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>V8 version on the <code>vjs</code> runtime.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>quickjs</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>QuickJS version on the <code>vjs-lite</code> runtime.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr></tbody></table></div>

### ProcessFeatures

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> ProcessFeatures {
  <span class="vael-tok-kw">readonly</span> inspector: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">readonly</span> debug: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">readonly</span> uv: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">readonly</span> ipv6: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">readonly</span> tls_alpn: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">readonly</span> tls_sni: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">readonly</span> tls_ocsp: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">readonly</span> tls: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">readonly</span> openssl_is_boringssl: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">readonly</span> cached_builtins: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">readonly</span> require_module: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">readonly</span> dtls: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">readonly</span> quic: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">readonly</span> typescript: <span class="vael-tok-str">&quot;strip&quot;</span>;
}</code></pre>

Runtime capability flags mirroring Node's `process.features`.

`require_module` is always `true` because confined synchronous
ESM-from-CJS loading is supported on both engines. The TLS flags are
`true` on `vjs` only, where the native TLS backend exists.

<div class="vael-api-sublabel">Example</div>

```ts
import process from "node:process";

if (process.features.tls) {
  console.log("TLS transport is available");
}
```

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>inspector</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether the inspector is available.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>debug</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether this is a debug build.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>uv</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether libuv is used.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>ipv6</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether IPv6 is supported.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>tls_alpn</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether TLS ALPN is supported.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>tls_sni</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether TLS SNI is supported.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>tls_ocsp</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether TLS OCSP is supported.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>tls</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether TLS is supported.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>openssl_is_boringssl</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether OpenSSL is BoringSSL.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>cached_builtins</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether built-ins are cached.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>require_module</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether synchronous ESM-from-CJS loading is supported.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>dtls</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether DTLS is supported.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>quic</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether QUIC is supported.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>typescript</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;strip&quot;</span></code></td><td>Erasable TypeScript mode.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr></tbody></table></div>

### ProcessReadableStream

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> ProcessReadableStream {
  <span class="vael-tok-kw">readonly</span> fd: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> isTTY?: <span class="vael-tok-kw">boolean</span>;
  setEncoding(encoding: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">this</span>;
  read(size?: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">unknown</span>;
  pause(): <span class="vael-tok-kw">this</span>;
  resume(): <span class="vael-tok-kw">this</span>;
  on(eventName: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
  once(eventName: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
  off(eventName: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
  [Symbol.asyncIterator](): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/AsyncIterator" target="_blank" rel="noopener">AsyncIterableIterator</a>&lt;<span class="vael-tok-kw">any</span>&gt;;
}</code></pre>

Standard input stream interface exposed as `process.stdin`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>fd</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>File descriptor number (<code>0</code> for stdin).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>isTTY</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether the stream is connected to an interactive terminal (TTY).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### ProcessReadableStream.setEncoding

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>setEncoding(encoding: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">this</span>;</code></pre>

Set character encoding for decoded data events.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>encoding</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { stdin } from "node:process";

stdin.setEncoding("utf8");
```

#### ProcessReadableStream.read

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>read(size?: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">unknown</span>;</code></pre>

Read buffered data synchronously if available.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>size</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { stdin } from "node:process";

const chunk = stdin.read(64);
console.log(chunk);
```

#### ProcessReadableStream.pause

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>pause(): <span class="vael-tok-kw">this</span>;</code></pre>

Pause data events.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { stdin } from "node:process";

stdin.pause();
```

#### ProcessReadableStream.resume

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>resume(): <span class="vael-tok-kw">this</span>;</code></pre>

Resume data events.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { stdin } from "node:process";

stdin.resume();
```

#### ProcessReadableStream.on

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>on(eventName: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;</code></pre>

Register a stream event listener.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>eventName</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>listener</code></td><td><code class="vael-type-inline">(...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { stdin } from "node:process";

stdin.on("data", (chunk) => console.log(chunk));
```

#### ProcessReadableStream.once

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>once(eventName: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;</code></pre>

Register a one-time stream event listener.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>eventName</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>listener</code></td><td><code class="vael-type-inline">(...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { stdin } from "node:process";

stdin.once("end", () => console.log("EOF"));
```

#### ProcessReadableStream.off

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>off(eventName: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;</code></pre>

Remove a stream event listener.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>eventName</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>listener</code></td><td><code class="vael-type-inline">(...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { stdin } from "node:process";

const onData = (chunk: unknown) => console.log(chunk);
stdin.on("data", onData);
stdin.off("data", onData);
```

#### ProcessReadableStream.[Symbol.asyncIterator]

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>[Symbol.asyncIterator](): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/AsyncIterator" target="_blank" rel="noopener">AsyncIterableIterator</a>&lt;<span class="vael-tok-kw">any</span>&gt;;</code></pre>

Iterate asynchronously over stdin chunks.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/AsyncIterator" target="_blank" rel="noopener">AsyncIterableIterator</a>&lt;<span class="vael-tok-kw">any</span>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { stdin } from "node:process";

for await (const chunk of stdin) {
  console.log(chunk);
}
```

### ProcessWritableStream

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> ProcessWritableStream {
  <span class="vael-tok-kw">readonly</span> fd: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> isTTY?: <span class="vael-tok-kw">boolean</span>;
  getColorDepth?(env?: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">undefined</span>&gt;): <span class="vael-tok-kw">number</span>;
  hasColors?(count?: <span class="vael-tok-kw">number</span>, env?: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">undefined</span>&gt;): <span class="vael-tok-kw">boolean</span>;
  hasColors?(env?: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">undefined</span>&gt;): <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">readonly</span> columns?: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> rows?: <span class="vael-tok-kw">number</span>;
  write(chunk: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a>, callback?: (err?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">boolean</span>;
  write(
      chunk: <span class="vael-tok-kw">string</span>,
      encoding: <span class="vael-tok-kw">string</span>,
      callback?: (err?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>) =&gt; <span class="vael-tok-kw">void</span>,
    ): <span class="vael-tok-kw">boolean</span>;
  on(eventName: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
  once(eventName: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
  off(eventName: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
}</code></pre>

Standard output/error stream interface exposed as `process.stdout` and `process.stderr`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>fd</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>File descriptor number (<code>1</code> for stdout, <code>2</code> for stderr).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>isTTY</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether the stream is connected to an interactive terminal (TTY).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>columns</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Terminal column width when <code>isTTY</code> is <code>true</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>rows</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Terminal row height when <code>isTTY</code> is <code>true</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### ProcessWritableStream.getColorDepth

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>getColorDepth?(env?: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">undefined</span>&gt;): <span class="vael-tok-kw">number</span>;</code></pre>

Color depth in bits; available when connected to a TTY.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>env</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">undefined</span>&gt;</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { stdout } from "node:process";
console.log(stdout.getColorDepth?.());
```

#### ProcessWritableStream.hasColors

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>hasColors?(count?: <span class="vael-tok-kw">number</span>, env?: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">undefined</span>&gt;): <span class="vael-tok-kw">boolean</span>;
hasColors?(env?: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">undefined</span>&gt;): <span class="vael-tok-kw">boolean</span>;</code></pre>

Whether at least `count` colors are supported; available on a TTY.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>hasColors(count?, env?)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>count</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>env</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">undefined</span>&gt;</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>hasColors(env?)</code></div><p>Whether at least 16 colors are supported with the given environment.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>env</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">undefined</span>&gt;</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></div></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { stdout } from "node:process";
console.log(stdout.hasColors?.(256));
```

```ts
import { stdout } from "node:process";
console.log(stdout.hasColors?.({ TERM: "dumb" }));
```

#### ProcessWritableStream.write

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>write(chunk: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a>, callback?: (err?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">boolean</span>;
write(
  chunk: <span class="vael-tok-kw">string</span>,
  encoding: <span class="vael-tok-kw">string</span>,
  callback?: (err?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>) =&gt; <span class="vael-tok-kw">void</span>,
): <span class="vael-tok-kw">boolean</span>;</code></pre>

Write string or byte data to the stream.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>write(chunk, callback?)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>chunk</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a></code></td><td>String or byte view to write.</td></tr><tr><td><code>callback</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">(err?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>) =&gt; <span class="vael-tok-kw">void</span></code></td><td>Optional completion callback.</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code> — <code>true</code> if flushed immediately, <code>false</code> under backpressure.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>write(chunk, encoding, callback?)</code></div><p>Write string data with an explicit encoding to the stream.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>chunk</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>String to write.</td></tr><tr><td><code>encoding</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Character encoding.</td></tr><tr><td><code>callback</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">(err?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>) =&gt; <span class="vael-tok-kw">void</span></code></td><td>Optional completion callback.</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code> — <code>true</code> if flushed immediately, <code>false</code> under backpressure.</div></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { stdout } from "node:process";

stdout.write("hello\n");
```

```ts
import { stdout } from "node:process";

stdout.write("hello\n", "utf8", () => {
  console.log("flushed");
});
```

#### ProcessWritableStream.on

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>on(eventName: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;</code></pre>

Register a stream event listener.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>eventName</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>listener</code></td><td><code class="vael-type-inline">(...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { stdout } from "node:process";

stdout.on("drain", () => console.log("drained"));
```

#### ProcessWritableStream.once

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>once(eventName: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;</code></pre>

Register a one-time stream event listener.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>eventName</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>listener</code></td><td><code class="vael-type-inline">(...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { stderr } from "node:process";

stderr.once("drain", () => console.log("stderr ready"));
```

#### ProcessWritableStream.off

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>off(eventName: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;</code></pre>

Remove a stream event listener.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>eventName</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">symbol</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>listener</code></td><td><code class="vael-type-inline">(...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { stdout } from "node:process";

const onDrain = () => {};
stdout.on("drain", onDrain);
stdout.off("drain", onDrain);
```

### ProcessObject

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> ProcessObject {
  <span class="vael-tok-kw">readonly</span> [Symbol.toStringTag]: <span class="vael-tok-str">&quot;process&quot;</span>;
  <span class="vael-tok-kw">readonly</span> argv: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#argv">argv</a>;
  <span class="vael-tok-kw">readonly</span> argv0: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#argv0">argv0</a>;
  <span class="vael-tok-kw">readonly</span> execPath: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#execpath">execPath</a>;
  <span class="vael-tok-kw">readonly</span> execArgv: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#execargv">execArgv</a>;
  cwd: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#cwd">cwd</a>;
  chdir: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#chdir">chdir</a>;
  <span class="vael-tok-kw">readonly</span> env: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#env">env</a>;
  exit: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#exit">exit</a>;
  exitCode: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">undefined</span>;
  <span class="vael-tok-kw">readonly</span> platform: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#platform">platform</a>;
  <span class="vael-tok-kw">readonly</span> arch: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#arch">arch</a>;
  <span class="vael-tok-kw">readonly</span> pid: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#pid">pid</a>;
  getuid?: () =&gt; <span class="vael-tok-kw">number</span>;
  geteuid?: () =&gt; <span class="vael-tok-kw">number</span>;
  getgid?: () =&gt; <span class="vael-tok-kw">number</span>;
  getegid?: () =&gt; <span class="vael-tok-kw">number</span>;
  getgroups?: () =&gt; <span class="vael-tok-kw">number</span>[];
  <span class="vael-tok-kw">readonly</span> version: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#version">version</a>;
  <span class="vael-tok-kw">readonly</span> versions: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#versions">versions</a>;
  <span class="vael-tok-kw">readonly</span> features: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#features">features</a>;
  <span class="vael-tok-kw">readonly</span> hrtime: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#hrtime-1">hrtime</a>;
  <span class="vael-tok-kw">readonly</span> stdin: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#stdin">stdin</a>;
  <span class="vael-tok-kw">readonly</span> stdout: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#stdout">stdout</a>;
  <span class="vael-tok-kw">readonly</span> stderr: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#stderr">stderr</a>;
  nextTick: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#nexttick">nextTick</a>;
  uptime: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#uptime">uptime</a>;
  on: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#on">on</a>;
  once: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#once">once</a>;
  off: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#off">off</a>;
  emit: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#emit">emit</a>;
  addListener: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#addlistener">addListener</a>;
  removeListener: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#removelistener">removeListener</a>;
  removeAllListeners: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#removealllisteners">removeAllListeners</a>;
  listeners: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#listeners">listeners</a>;
  listenerCount: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#listenercount">listenerCount</a>;
  getBuiltinModule: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#getbuiltinmodule">getBuiltinModule</a>;
  <span class="vael-tok-kw">readonly</span> sourceMapsEnabled: <span class="vael-tok-kw">boolean</span>;
  setSourceMapsEnabled: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#setsourcemapsenabled">setSourceMapsEnabled</a>;
  emitWarning: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#emitwarning">emitWarning</a>;
  dlopen: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#dlopen">dlopen</a>;
}</code></pre>

Full `process` object type exported as the default export of `"node:process"`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>[Symbol.toStringTag]</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;process&quot;</span></code></td><td>The Node process brand (<code>Object.prototype.toString.call(process)</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>argv</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#argv">argv</a></code></td><td>Command-line arguments passed to the runtime.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>argv0</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#argv0">argv0</a></code></td><td>Original value of <code>argv[0]</code> passed at startup.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>execPath</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#execpath">execPath</a></code></td><td>Absolute pathname of the executable that started the runtime.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>execArgv</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#execargv">execArgv</a></code></td><td>Runtime-specific command-line flags passed before the script path.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>cwd</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#cwd">cwd</a></code></td><td>Return the current working directory.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>chdir</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#chdir">chdir</a></code></td><td>Change the current working directory.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>env</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#env">env</a></code></td><td>Live environment variable map.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>exit</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#exit">exit</a></code></td><td>Terminate the process synchronously.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>exitCode</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">undefined</span></code></td><td>Exit code used when the process exits normally.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>platform</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#platform">platform</a></code></td><td>Operating system platform identifier.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>arch</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#arch">arch</a></code></td><td>CPU architecture identifier.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>pid</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#pid">pid</a></code></td><td>Current process ID.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>getuid</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">() =&gt; <span class="vael-tok-kw">number</span></code></td><td>Return the numeric real user ID on Unix (<code>undefined</code> on Windows).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.21</span></td></tr><tr><td><code>geteuid</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">() =&gt; <span class="vael-tok-kw">number</span></code></td><td>Return the numeric effective user ID on Unix (<code>undefined</code> on Windows).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.21</span></td></tr><tr><td><code>getgid</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">() =&gt; <span class="vael-tok-kw">number</span></code></td><td>Return the numeric real group ID on Unix (<code>undefined</code> on Windows).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.21</span></td></tr><tr><td><code>getegid</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">() =&gt; <span class="vael-tok-kw">number</span></code></td><td>Return the numeric effective group ID on Unix (<code>undefined</code> on Windows).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.21</span></td></tr><tr><td><code>getgroups</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">() =&gt; <span class="vael-tok-kw">number</span>[]</code></td><td>Return supplementary group IDs on Unix (<code>undefined</code> on Windows).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.21</span></td></tr><tr><td><code>version</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#version">version</a></code></td><td>Runtime Node-compatibility version string.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>versions</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#versions">versions</a></code></td><td>Runtime component version map.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>features</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#features">features</a></code></td><td>Frozen runtime capability flags.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>hrtime</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#hrtime-1">hrtime</a></code></td><td>High-resolution timer function with <code>.bigint()</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>stdin</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#stdin">stdin</a></code></td><td>Standard input stream.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>stdout</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#stdout">stdout</a></code></td><td>Standard output stream.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>stderr</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#stderr">stderr</a></code></td><td>Standard error stream.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>nextTick</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#nexttick">nextTick</a></code></td><td>Schedule a callback on the next-tick queue.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>uptime</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#uptime">uptime</a></code></td><td>Return process uptime in seconds.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>on</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#on">on</a></code></td><td>Register a process event listener.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>once</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#once">once</a></code></td><td>Register a one-time process event listener.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>off</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#off">off</a></code></td><td>Remove a process event listener.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>emit</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#emit">emit</a></code></td><td>Emit an event on <code>process</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>addListener</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#addlistener">addListener</a></code></td><td>Alias for <code>on</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>removeListener</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#removelistener">removeListener</a></code></td><td>Alias for <code>off</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>removeAllListeners</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#removealllisteners">removeAllListeners</a></code></td><td>Remove all listeners for an event or all events.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>listeners</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#listeners">listeners</a></code></td><td>Return registered listeners for an event.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>listenerCount</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#listenercount">listenerCount</a></code></td><td>Return listener count for an event.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>getBuiltinModule</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#getbuiltinmodule">getBuiltinModule</a></code></td><td>Resolve a built-in module object without throwing on unknown specifiers.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>sourceMapsEnabled</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Compatibility boolean flag indicating <code>setSourceMapsEnabled</code> state (no runtime source-map rewriting is performed).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>setSourceMapsEnabled</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#setsourcemapsenabled">setSourceMapsEnabled</a></code></td><td>Set the compatibility boolean flag returned by <code>process.sourceMapsEnabled</code> (no runtime source-map rewriting is performed).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>emitWarning</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#emitwarning">emitWarning</a></code></td><td>Emit a process warning event and write formatted warning output to <code>stderr</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>dlopen</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#dlopen">dlopen</a></code></td><td>Load a trusted native addon into <code>module.exports</code>. Only available on V8 builds compiled with the opt-in <code>native-addons</code> feature and <code>--allow-native</code>; otherwise throws <code>ERR_NATIVE_NOT_BUILT</code> (V8) or <code>ERR_NATIVE_UNSUPPORTED_ENGINE</code> (Lite).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.17</span></td></tr></tbody></table></div>

### ProcessWarningOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> ProcessWarningOptions {
  <span class="vael-tok-kw">type</span>?: <span class="vael-tok-kw">string</span>;
  code?: <span class="vael-tok-kw">string</span>;
  detail?: <span class="vael-tok-kw">string</span>;
  ctor?: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">any</span>;
}</code></pre>

Options accepted by emitWarning.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>type</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Warning constructor/name string (defaults to <code>&quot;Warning&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>code</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Optional warning identifier code.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>detail</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Optional multi-line explanation appended to stderr output.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>ctor</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">(...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">any</span></code></td><td>Function frame omitted from stack trace capture.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr></tbody></table></div>

## Constants

### argv

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> argv: <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[];</code></pre>

In CLI scripts: `[execPath, absolute script path | URL | "[eval]", ...args]`.
Runtime flags and CLI separators consumed by the runtime are excluded.
Non-Unicode OS arguments and script paths are converted to UTF-8 lossily;
invalid sequences are replaced with U+FFFD.

### env

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> env: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">undefined</span>&gt;;</code></pre>

Live environment variable map.

Supports reading, setting (values are coerced to strings), checking with
`in`, enumerating keys, and deleting entries within the runtime context.

### exitCode

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">let</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">let</span> exitCode: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">undefined</span>;</code></pre>

Exit code to use when the process exits normally.

Setting a non-finite number throws a `TypeError`.

### platform

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> platform: <span class="vael-tok-kw">string</span>;</code></pre>

Operating system platform identifier (such as `"linux"`, `"darwin"`, or `"win32"`).

### arch

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> arch: <span class="vael-tok-kw">string</span>;</code></pre>

CPU architecture identifier (such as `"x64"` or `"arm64"`).

### pid

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> pid: <span class="vael-tok-kw">number</span>;</code></pre>

Current process ID.

### getuid

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.21</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> getuid: (() =&gt; <span class="vael-tok-kw">number</span>) | <span class="vael-tok-kw">undefined</span>;</code></pre>

Return the numeric real user ID of the current process on Unix.

On Windows this API is unavailable (`undefined`), matching Node.js.

<div class="vael-api-sublabel">Example</div>

```ts
import { getuid } from "node:process";

if (typeof getuid === "function") {
  console.log(getuid());
}
```

### geteuid

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.21</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> geteuid: (() =&gt; <span class="vael-tok-kw">number</span>) | <span class="vael-tok-kw">undefined</span>;</code></pre>

Return the numeric effective user ID of the current process on Unix.

On Windows this API is unavailable (`undefined`), matching Node.js.

<div class="vael-api-sublabel">Example</div>

```ts
import { geteuid } from "node:process";

if (typeof geteuid === "function") {
  console.log(geteuid());
}
```

### getgid

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.21</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> getgid: (() =&gt; <span class="vael-tok-kw">number</span>) | <span class="vael-tok-kw">undefined</span>;</code></pre>

Return the numeric real group ID of the current process on Unix.

On Windows this API is unavailable (`undefined`), matching Node.js.

<div class="vael-api-sublabel">Example</div>

```ts
import { getgid } from "node:process";

if (typeof getgid === "function") {
  console.log(getgid());
}
```

### getegid

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.21</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> getegid: (() =&gt; <span class="vael-tok-kw">number</span>) | <span class="vael-tok-kw">undefined</span>;</code></pre>

Return the numeric effective group ID of the current process on Unix.

On Windows this API is unavailable (`undefined`), matching Node.js.

<div class="vael-api-sublabel">Example</div>

```ts
import { getegid } from "node:process";

if (typeof getegid === "function") {
  console.log(getegid());
}
```

### getgroups

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.21</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> getgroups: (() =&gt; <span class="vael-tok-kw">number</span>[]) | <span class="vael-tok-kw">undefined</span>;</code></pre>

Return the supplementary group IDs of the current process on Unix.

On Windows this API is unavailable (`undefined`), matching Node.js.

<div class="vael-api-sublabel">Example</div>

```ts
import { getgroups } from "node:process";

if (typeof getgroups === "function") {
  console.log(getgroups());
}
```

### version

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> version: <span class="vael-tok-kw">string</span>;</code></pre>

Runtime Node-compatibility version string (for example `"v22.0.0"`).

### versions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> versions: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#readonlytype" target="_blank" rel="noopener">Readonly</a>&lt;<a class="vael-type-link" href="#processversions">ProcessVersions</a>&gt;;</code></pre>

Runtime component version map (includes `node` and engine keys such as
`vjs`/`v8` or `vaeljs`/`quickjs`).

### features

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> features: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#readonlytype" target="_blank" rel="noopener">Readonly</a>&lt;<a class="vael-type-link" href="#processfeatures">ProcessFeatures</a>&gt;;</code></pre>

Frozen runtime capability flags (`process.features`).

### hrtime

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> hrtime: <a class="vael-type-link" href="#hrtime">HrTime</a>;</code></pre>

High-resolution timer function with `.bigint()`.

### stdin

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> stdin: <a class="vael-type-link" href="#processreadablestream">ProcessReadableStream</a>;</code></pre>

Standard input stream (`fd 0`).

### stdout

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> stdout: <a class="vael-type-link" href="#processwritablestream">ProcessWritableStream</a>;</code></pre>

Standard output stream (`fd 1`).

### stderr

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> stderr: <a class="vael-type-link" href="#processwritablestream">ProcessWritableStream</a>;</code></pre>

Standard error stream (`fd 2`).

### argv0

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> argv0: <span class="vael-tok-kw">string</span>;</code></pre>

Original value of `argv[0]` passed when the runtime started.

### execPath

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> execPath: <span class="vael-tok-kw">string</span>;</code></pre>

Absolute pathname of the executable that started the runtime.

### execArgv

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> execArgv: <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[];</code></pre>

Runtime-specific command-line options passed before the script path.

### sourceMapsEnabled

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> sourceMapsEnabled: <span class="vael-tok-kw">boolean</span>;</code></pre>

Compatibility boolean flag set by setSourceMapsEnabled.

Tracks boolean state only; VaelJS performs no runtime source-map stack
trace rewriting when toggled.

## Default Export

### default export

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">default</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">const</span> _default: <a class="vael-type-link" href="#processobject">ProcessObject</a>;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">default</span> _default;</code></pre>

Default export object providing the `node:process` API.
