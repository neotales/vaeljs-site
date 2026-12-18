---
title: "vael:os/env"
description: "Process environment access, `PATH` composition, Bash/Windows variable expansion, bounded command substitution, and reversible shell diffs."
---

Process environment access, `PATH` composition, Bash/Windows variable
expansion, bounded command substitution, and reversible shell diffs.

Available in both `vjs` (`vaeljs`) and `vjs-lite` (`vaeljs-lite`, including
`wasm32` where operations act on an isolated per-runtime store and
command substitution throws `VAEL_UNSUPPORTED_PLATFORM`).

<div class="vael-api-header-card">
  <div class="vael-api-header-row">
    <span class="vael-api-spec"><code>import ... from "vael:os/env"</code></span>
    <div class="vael-api-pills"><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span> <span class="vael-pill vael-pill-v8">vjs (V8)</span> <span class="vael-pill vael-pill-lite">vjs-lite (QuickJS)</span></div>
  </div>
  <div class="vael-api-feature"><strong>Cargo feature:</strong> <code>vael-env</code> (enabled by default in <code>vaeljs-core</code> and <code>vaeljs-lite-core</code>)</div>
  <div class="vael-api-note">Works on <code>vjs</code>, <code>vjs-lite</code>, and <code>wasm32</code> (in-memory isolated <code>MemoryEnvStore</code>; <code>expand(..., { commands })</code> throws <code>VAEL_UNSUPPORTED_PLATFORM</code> on <code>wasm32</code>).</div>
</div>

## Example

```ts
import { EnvDiff, expand, get, prependPath, set } from "vael:os/env";

set("APP_MODE", "production");
console.log(get("APP_MODE")); // "production"
console.log(expand("mode=${APP_MODE:-dev}")); // "mode=production"

prependPath("/opt/tools/bin");
const diff = new EnvDiff().set("APP_MODE", "staging").unset("OLD_KEY");
console.log(diff.render("bash"));
```

<div class="vael-api-toc">
<div class="vael-api-toc-title">API Symbols</div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Functions (24)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#get"><div class="vael-api-toc-name"><code>get</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Read the value of environment variable <code>key</code>, or <code>undefined</code> when unset.</div></a>
<a class="vael-api-toc-item" href="#set"><div class="vael-api-toc-name"><code>set</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Set environment variable <code>key</code> to <code>value</code>.</div></a>
<a class="vael-api-toc-item" href="#has"><div class="vael-api-toc-name"><code>has</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Check whether environment variable <code>key</code> is set (including empty strings).</div></a>
<a class="vael-api-toc-item" href="#remove"><div class="vael-api-toc-name"><code>remove</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Remove environment variable <code>key</code>.</div></a>
<a class="vael-api-toc-item" href="#toobject"><div class="vael-api-toc-name"><code>toObject</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Snapshot non-empty environment variables as a plain record object.</div></a>
<a class="vael-api-toc-item" href="#merge"><div class="vael-api-toc-name"><code>merge</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Apply multiple environment updates; keys mapped to <code>undefined</code> are removed.</div></a>
<a class="vael-api-toc-item" href="#union"><div class="vael-api-toc-name"><code>union</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Set non-<code>undefined</code> entries from <code>values</code> only for keys not already set.</div></a>
<a class="vael-api-toc-item" href="#home"><div class="vael-api-toc-name"><code>home</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Untrusted environment-variable read for the home directory. Prefer <code>vael:os/user</code>. Return the current user's home directory from environm...</div></a>
<a class="vael-api-toc-item" href="#hostname"><div class="vael-api-toc-name"><code>hostname</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Return the host name from environment variables (<code>HOSTNAME</code> / <code>HOST</code> / <code>COMPUTERNAME</code>).</div></a>
<a class="vael-api-toc-item" href="#shell"><div class="vael-api-toc-name"><code>shell</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Return the configured shell executable from environment variables (<code>SHELL</code> on Unix, <code>COMSPEC</code> on Windows).</div></a>
<a class="vael-api-toc-item" href="#os"><div class="vael-api-toc-name"><code>os</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Return the operating system name from environment variables (<code>OS</code> / <code>OSTYPE</code>).</div></a>
<a class="vael-api-toc-item" href="#user"><div class="vael-api-toc-name"><code>user</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Return the current user name from environment variables (<code>USER</code> / <code>LOGNAME</code> / <code>USERNAME</code>).</div></a>
<a class="vael-api-toc-item" href="#path"><div class="vael-api-toc-name"><code>path</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Return the current <code>PATH</code> environment string (or <code>&quot;&quot;</code> if unset).</div></a>
<a class="vael-api-toc-item" href="#getpath"><div class="vael-api-toc-name"><code>getPath</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Alias of <code>path()</code> returning the current <code>PATH</code> environment string.</div></a>
<a class="vael-api-toc-item" href="#setpath"><div class="vael-api-toc-name"><code>setPath</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Replace the <code>PATH</code> environment variable with <code>value</code>.</div></a>
<a class="vael-api-toc-item" href="#splitpath"><div class="vael-api-toc-name"><code>splitPath</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Split <code>value</code> (or current <code>PATH</code> when omitted) into non-empty entries using the platform separator (<code>:</code> on Unix, <code>;</code> on Windows).</div></a>
<a class="vael-api-toc-item" href="#joinpath"><div class="vael-api-toc-name"><code>joinPath</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Join <code>entries</code> using the platform <code>PATH</code> separator (<code>:</code> on Unix, <code>;</code> on Windows).</div></a>
<a class="vael-api-toc-item" href="#prependpath"><div class="vael-api-toc-name"><code>prependPath</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Prepend <code>entry</code> to <code>PATH</code> unless it is already the first entry.</div></a>
<a class="vael-api-toc-item" href="#appendpath"><div class="vael-api-toc-name"><code>appendPath</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Append <code>entry</code> to <code>PATH</code> unless it is already the last entry.</div></a>
<a class="vael-api-toc-item" href="#haspath"><div class="vael-api-toc-name"><code>hasPath</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Check whether <code>entry</code> is present in <code>PATH</code> using platform case rules.</div></a>
<a class="vael-api-toc-item" href="#removepath"><div class="vael-api-toc-name"><code>removePath</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Remove all occurrences of <code>entry</code> from <code>PATH</code>.</div></a>
<a class="vael-api-toc-item" href="#replacepath"><div class="vael-api-toc-name"><code>replacePath</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Replace occurrences of <code>oldEntry</code> in <code>PATH</code> with <code>newEntry</code>.</div></a>
<a class="vael-api-toc-item" href="#expand"><div class="vael-api-toc-name"><code>expand</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Synchronously expand Bash-style variables (<code>$VAR</code>, <code>${VAR}</code>, <code>:-</code>, <code>-</code>, <code>:=</code>, <code>=</code>, <code>:?</code>, <code>?</code>, <code>:+</code>, <code>+</code>, <code>\$</code>), opt-in <code>%VAR%</code> Windows va...</div></a>
<a class="vael-api-toc-item" href="#expandasync"><div class="vael-api-toc-name"><code>expandAsync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Asynchronously expand <code>template</code>, supporting async <code>protocolHandler</code> resolution for URL-like (<code>scheme://...</code>) variable values and non-blo...</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Classes (2)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#unpermittedcommanderror"><div class="vael-api-toc-name"><code>UnpermittedCommandError</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Error thrown when command substitution inside <code>expand</code> or <code>expandAsync</code> violates the <code>commands.allowed</code> policy.</div></a>
<a class="vael-api-toc-item" href="#envdiff"><div class="vael-api-toc-name"><code>EnvDiff</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Reversible builder for staged environment changes that can be rendered into shell-escaped scripts for POSIX shells, Fish, PowerShell, and...</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Interfaces (3)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#commandsubstitutionoptions"><div class="vael-api-toc-name"><code>CommandSubstitutionOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Command-substitution policy and resource bounds for <code>expand</code> and <code>expandAsync</code>.</div></a>
<a class="vael-api-toc-item" href="#expandoptions"><div class="vael-api-toc-name"><code>ExpandOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Options controlling variable lookup, assignment, Windows syntax, and command substitution in <code>expand</code>.</div></a>
<a class="vael-api-toc-item" href="#expandasyncoptions"><div class="vael-api-toc-name"><code>ExpandAsyncOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Options for <code>expandAsync</code>, extending <code>ExpandOptions</code> with an asynchronous URL protocol resolver.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Type Aliases (1)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#shell-1"><div class="vael-api-toc-name"><code>Shell</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Target shell dialect accepted by <code>EnvDiff.render</code>.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Constants (1)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#proxy"><div class="vael-api-toc-name"><code>proxy</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Live <code>Proxy</code> object forwarding property reads, writes, <code>delete</code>, <code>in</code>, and key enumeration directly to <code>get</code>, <code>set</code>, <code>remove</code>, <code>has</code>, and...</div></a>
</div></div>
</div>

## Functions

### get

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> get(key: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">undefined</span>;</code></pre>

Read the value of environment variable `key`, or `undefined` when unset.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>key</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Environment variable name.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">undefined</span></code> — Variable value or <code>undefined</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>key</code> is not a string.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { get, set } from "vael:os/env";

set("GREETING", "hello");
console.log(get("GREETING")); // "hello"
```

### set

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> set(key: <span class="vael-tok-kw">string</span>, value: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Set environment variable `key` to `value`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>key</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Valid environment variable name (<code>[A-Za-z_][A-Za-z0-9_]*</code>).</td></tr><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Value without NUL bytes.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>key</code> or <code>value</code> is not a string.</li><li><code>Error</code> — (<code>&quot;VAEL_ENV_INVALID_KEY&quot;</code>, <code>&quot;VAEL_ENV_NUL_VALUE&quot;</code>, <code>&quot;VAEL_ENV_SET_FAILED&quot;</code>) on invalid key, NUL byte in value, or host environment failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { get, set } from "vael:os/env";

set("LOG_LEVEL", "info");
console.log(get("LOG_LEVEL"));
```

### has

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> has(key: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">boolean</span>;</code></pre>

Check whether environment variable `key` is set (including empty strings).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>key</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Environment variable name.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code> — <code>true</code> if <code>key</code> exists.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>key</code> is not a string.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { has, set } from "vael:os/env";

set("FEATURE_X", "");
console.log(has("FEATURE_X")); // true
```

### remove

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> remove(key: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Remove environment variable `key`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>key</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Valid environment variable name.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>key</code> is not a string.</li><li><code>Error</code> — (<code>&quot;VAEL_ENV_INVALID_KEY&quot;</code>, <code>&quot;VAEL_ENV_SET_FAILED&quot;</code>) on invalid key or host environment failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { has, remove, set } from "vael:os/env";

set("TEMP_KEY", "1");
remove("TEMP_KEY");
console.log(has("TEMP_KEY")); // false
```

### toObject

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> toObject(): <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span>&gt;;</code></pre>

Snapshot non-empty environment variables as a plain record object.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span>&gt;</code> — Plain object mapping variable names to their string values.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { set, toObject } from "vael:os/env";

set("APP_NAME", "vael");
const snapshot = toObject();
console.log(snapshot.APP_NAME);
```

### merge

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> merge(values: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">undefined</span>&gt;): <span class="vael-tok-kw">void</span>;</code></pre>

Apply multiple environment updates; keys mapped to `undefined` are removed.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>values</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">undefined</span>&gt;</code></td><td>Map of variable names to values (or <code>undefined</code> to unset).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>values</code> is not a plain object or contains non-string/non-undefined values.</li><li><code>Error</code> — (<code>&quot;VAEL_ENV_INVALID_KEY&quot;</code>, <code>&quot;VAEL_ENV_NUL_VALUE&quot;</code>, <code>&quot;VAEL_ENV_SET_FAILED&quot;</code>) on invalid key, NUL byte in value, or host failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { get, merge } from "vael:os/env";

merge({ A: "1", B: "2", OLD: undefined });
console.log(get("A"), get("OLD"));
```

### union

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> union(values: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">undefined</span>&gt;): <span class="vael-tok-kw">void</span>;</code></pre>

Set non-`undefined` entries from `values` only for keys not already set.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>values</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">undefined</span>&gt;</code></td><td>Candidate variable defaults.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>values</code> is not a plain object or contains non-string/non-undefined values.</li><li><code>Error</code> — (<code>&quot;VAEL_ENV_INVALID_KEY&quot;</code>, <code>&quot;VAEL_ENV_NUL_VALUE&quot;</code>, <code>&quot;VAEL_ENV_SET_FAILED&quot;</code>) on invalid key, NUL byte in value, or host failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { get, set, union } from "vael:os/env";

set("PORT", "9000");
union({ PORT: "3000", HOST: "localhost" });
console.log(get("PORT"), get("HOST")); // "9000" "localhost"
```

### home

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> home(): <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">undefined</span>;</code></pre>

Untrusted environment-variable read for the home directory. Prefer `vael:os/user`.
Return the current user's home directory from environment variables
(`HOME` on Unix, `USERPROFILE` / `HOMEDRIVE`+`HOMEPATH` on Windows).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">undefined</span></code> — Home directory path or <code>undefined</code>.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { home } from "vael:os/env";

console.log(home() ?? "/tmp");
```

### hostname

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> hostname(): <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">undefined</span>;</code></pre>

Return the host name from environment variables (`HOSTNAME` / `HOST` /
`COMPUTERNAME`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">undefined</span></code> — Hostname string or <code>undefined</code>.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { hostname } from "vael:os/env";

console.log(hostname() ?? "localhost");
```

### shell

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> shell(): <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">undefined</span>;</code></pre>

Return the configured shell executable from environment variables
(`SHELL` on Unix, `COMSPEC` on Windows).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">undefined</span></code> — Shell path or <code>undefined</code>.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { shell } from "vael:os/env";

console.log(shell() ?? "/bin/sh");
```

### os

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> os(): <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">undefined</span>;</code></pre>

Return the operating system name from environment variables (`OS` / `OSTYPE`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">undefined</span></code> — OS string or <code>undefined</code>.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { os } from "vael:os/env";

console.log(os() ?? "unknown");
```

### user

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> user(): <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">undefined</span>;</code></pre>

Return the current user name from environment variables (`USER` /
`LOGNAME` / `USERNAME`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">undefined</span></code> — Username string or <code>undefined</code>.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { user } from "vael:os/env";

console.log(user() ?? "nobody");
```

### path

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> path(): <span class="vael-tok-kw">string</span>;</code></pre>

Return the current `PATH` environment string (or `""` if unset).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Raw <code>PATH</code> string.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { path } from "vael:os/env";

console.log(path());
```

### getPath

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> getPath(): <span class="vael-tok-kw">string</span>;</code></pre>

Alias of `path()` returning the current `PATH` environment string.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Raw <code>PATH</code> string.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { getPath } from "vael:os/env";

console.log(getPath());
```

### setPath

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> setPath(value: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Replace the `PATH` environment variable with `value`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Replacement <code>PATH</code> string.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>value</code> is not a string.</li><li><code>Error</code> — (<code>&quot;VAEL_ENV_NUL_VALUE&quot;</code>, <code>&quot;VAEL_ENV_SET_FAILED&quot;</code>) if <code>value</code> contains NUL bytes or host update fails.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { getPath, setPath } from "vael:os/env";

setPath("/usr/local/bin:/usr/bin");
console.log(getPath());
```

### splitPath

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> splitPath(value?: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span>[];</code></pre>

Split `value` (or current `PATH` when omitted) into non-empty entries
using the platform separator (`:` on Unix, `;` on Windows).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Optional path string to split instead of current <code>PATH</code>.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span>[]</code> — Array of path entries.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>value</code> is provided (not <code>undefined</code>) and not a string.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { splitPath } from "vael:os/env";

console.log(splitPath("/usr/bin:/bin")); // ["/usr/bin", "/bin"]
```

### joinPath

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> joinPath(entries: <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[]): <span class="vael-tok-kw">string</span>;</code></pre>

Join `entries` using the platform `PATH` separator (`:` on Unix, `;` on Windows).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>entries</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[]</code></td><td>Path entries to join.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Joined <code>PATH</code> string.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>entries</code> is not an array of strings.</li><li><code>Error</code> — (<code>&quot;VAEL_ENV_NUL_VALUE&quot;</code>) if any entry contains NUL bytes.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { joinPath } from "vael:os/env";

console.log(joinPath(["/opt/bin", "/usr/bin"]));
```

### prependPath

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> prependPath(entry: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Prepend `entry` to `PATH` unless it is already the first entry.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>entry</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Directory entry to prepend.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>entry</code> is not a string.</li><li><code>Error</code> — (<code>&quot;VAEL_ENV_NUL_VALUE&quot;</code>, <code>&quot;VAEL_ENV_SET_FAILED&quot;</code>) if <code>entry</code> contains NUL bytes or host update fails.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { hasPath, prependPath } from "vael:os/env";

prependPath("/opt/bin");
console.log(hasPath("/opt/bin")); // true
```

### appendPath

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> appendPath(entry: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Append `entry` to `PATH` unless it is already the last entry.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>entry</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Directory entry to append.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>entry</code> is not a string.</li><li><code>Error</code> — (<code>&quot;VAEL_ENV_NUL_VALUE&quot;</code>, <code>&quot;VAEL_ENV_SET_FAILED&quot;</code>) if <code>entry</code> contains NUL bytes or host update fails.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { appendPath, hasPath } from "vael:os/env";

appendPath("/usr/local/bin");
console.log(hasPath("/usr/local/bin")); // true
```

### hasPath

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> hasPath(entry: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">boolean</span>;</code></pre>

Check whether `entry` is present in `PATH` using platform case rules.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>entry</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Directory entry to test.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code> — <code>true</code> if <code>entry</code> is in <code>PATH</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>entry</code> is not a string.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { appendPath, hasPath } from "vael:os/env";

appendPath("/opt/tools");
console.log(hasPath("/opt/tools")); // true
```

### removePath

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> removePath(entry: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Remove all occurrences of `entry` from `PATH`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>entry</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Directory entry to remove.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>entry</code> is not a string.</li><li><code>Error</code> — (<code>&quot;VAEL_ENV_SET_FAILED&quot;</code>) if host <code>PATH</code> update fails.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { hasPath, prependPath, removePath } from "vael:os/env";

prependPath("/tmp/bin");
removePath("/tmp/bin");
console.log(hasPath("/tmp/bin")); // false
```

### replacePath

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> replacePath(oldEntry: <span class="vael-tok-kw">string</span>, newEntry: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Replace occurrences of `oldEntry` in `PATH` with `newEntry`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>oldEntry</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Existing entry to replace.</td></tr><tr><td><code>newEntry</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Replacement entry.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>oldEntry</code> or <code>newEntry</code> is not a string.</li><li><code>Error</code> — (<code>&quot;VAEL_ENV_NUL_VALUE&quot;</code>, <code>&quot;VAEL_ENV_SET_FAILED&quot;</code>) if <code>newEntry</code> contains NUL bytes or host update fails.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { hasPath, prependPath, replacePath } from "vael:os/env";

prependPath("/tmp/v1");
replacePath("/tmp/v1", "/tmp/v2");
console.log(hasPath("/tmp/v2")); // true
```

### expand

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> expand(template: <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#expandoptions">ExpandOptions</a>): <span class="vael-tok-kw">string</span>;</code></pre>

Synchronously expand Bash-style variables (`$VAR`, `${VAR}`, `:-`, `-`,
`:=`, `=`, `:?`, `?`, `:+`, `+`, `\$`), opt-in `%VAR%` Windows variables,
and opt-in bounded `$(command)` substitutions.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>template</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Input template string.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#expandoptions">ExpandOptions</a></code></td><td>Optional lookup, assignment, and command-substitution options.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Expanded string.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on invalid arguments/options, non-string <code>options.get</code> return values, or combining <code>allowed</code> with <code>shell: true</code>.</li><li><code>RangeError</code> — when <code>commands.timeout</code> (<code>1..=86_400_000</code>) or <code>commands.maxSize</code> (<code>1..=67_108_864</code>) is outside the valid safe integer range.</li><li><code>UnpermittedCommandError</code> — (<code>code: &quot;VAEL_ENV_UNPERMITTED_COMMAND&quot;</code>) when a command violates <code>commands.allowed</code>. Synchronous command substitution blocks the event loop, defaults to 1000 ms, and is capped at 5000 ms. <code>expandAsync</code> keeps the full timeout. Also throws <code>VAEL_ENV_SET_FAILED</code> and <code>VAEL_ENV_LIMIT_EXCEEDED</code>.</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_ENV_SYNTAX&quot;</code> (malformed template), <code>&quot;VAEL_ENV_REQUIRED&quot;</code> (<code>${VAR:?}</code> / <code>${VAR?}</code>), <code>&quot;VAEL_ENV_SET_FAILED&quot;</code>, <code>&quot;VAEL_ENV_COMMAND_FAILED&quot;</code>, <code>&quot;VAEL_ENV_COMMAND_TIMEOUT&quot;</code>, <code>&quot;VAEL_ENV_OUTPUT_TOO_LARGE&quot;</code>, <code>&quot;VAEL_ENV_LIMIT_EXCEEDED&quot;</code>, or <code>&quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { expand } from "vael:os/env";

const url = expand("https://${HOST:-localhost}:${PORT:-8080}", {
  get: (k) => (k === "PORT" ? "9090" : undefined),
});
console.log(url); // "https://localhost:9090"
```

### expandAsync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> expandAsync(template: <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#expandasyncoptions">ExpandAsyncOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span>&gt;;</code></pre>

Asynchronously expand `template`, supporting async `protocolHandler`
resolution for URL-like (`scheme://...`) variable values and non-blocking
command substitutions.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>template</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Input template string.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#expandasyncoptions">ExpandAsyncOptions</a></code></td><td>Optional async lookup, protocol handler, and command options.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span>&gt;</code> — Promise resolving to the expanded string.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on invalid arguments/options, non-string <code>options.get</code>/<code>options.protocolHandler</code> return values, or combining <code>allowed</code> with <code>shell: true</code>.</li><li><code>RangeError</code> — when <code>commands.timeout</code> (<code>1..=86_400_000</code>) or <code>commands.maxSize</code> (<code>1..=67_108_864</code>) is outside the valid safe integer range.</li><li><code>UnpermittedCommandError</code> — (<code>code: &quot;VAEL_ENV_UNPERMITTED_COMMAND&quot;</code>) when a command violates <code>commands.allowed</code>.</li><li><code>Error</code> — with <code>.code</code> <code>&quot;VAEL_ENV_SYNTAX&quot;</code> (malformed template), <code>&quot;VAEL_ENV_REQUIRED&quot;</code> (<code>${VAR:?}</code> / <code>${VAR?}</code>), <code>&quot;VAEL_ENV_COMMAND_FAILED&quot;</code>, <code>&quot;VAEL_ENV_COMMAND_TIMEOUT&quot;</code>, <code>&quot;VAEL_ENV_OUTPUT_TOO_LARGE&quot;</code>, or <code>&quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { expandAsync } from "vael:os/env";

const conn = await expandAsync("postgres://${DB_PASS}", {
  get: () => "vault://db/pass",
  protocolHandler: async (url) => (url === "vault://db/pass" ? "secret" : url),
});
console.log(conn); // "postgres://secret"
```

## Classes

### UnpermittedCommandError

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> UnpermittedCommandError <span class="vael-tok-kw">extends</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> {
  <span class="vael-tok-kw">readonly</span> code: <span class="vael-tok-str">&quot;VAEL_ENV_UNPERMITTED_COMMAND&quot;</span>;
  <span class="vael-tok-kw">readonly</span> command: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">constructor</span>(command: <span class="vael-tok-kw">string</span>, message?: <span class="vael-tok-kw">string</span>);
}</code></pre>

Error thrown when command substitution inside `expand` or `expandAsync`
violates the `commands.allowed` policy.

The attempted command is available on `.command` and is never interpolated
into `.message`.

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code><span class="vael-tok-kw">constructor</span>(command: <span class="vael-tok-kw">string</span>, message?: <span class="vael-tok-kw">string</span>);</code></pre>

Create an `UnpermittedCommandError` for a rejected command.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>command</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Rejected command string.</td></tr><tr><td><code>message</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Optional custom error message.</td></tr></tbody></table></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { UnpermittedCommandError } from "vael:os/env";

const err = new UnpermittedCommandError("curl https://example.com");
console.log(err.code, err.command);
```

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>code</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;VAEL_ENV_UNPERMITTED_COMMAND&quot;</span></code></td><td>Stable error code <code>&quot;VAEL_ENV_UNPERMITTED_COMMAND&quot;</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>command</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>The disallowed command string that triggered the error.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr></tbody></table></div>

### EnvDiff

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> EnvDiff {
  <span class="vael-tok-kw">constructor</span>();
  set(key: <span class="vael-tok-kw">string</span>, value: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">this</span>;
  unset(key: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">this</span>;
  pathPrepend(key: <span class="vael-tok-kw">string</span>, entry: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">this</span>;
  pathAppend(key: <span class="vael-tok-kw">string</span>, entry: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">this</span>;
  render(shell: <a class="vael-type-link" href="#shell-1">Shell</a>): <span class="vael-tok-kw">string</span>;
}</code></pre>

Reversible builder for staged environment changes that can be rendered into
shell-escaped scripts for POSIX shells, Fish, PowerShell, and Nushell.

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code><span class="vael-tok-kw">constructor</span>();</code></pre>

Create an empty `EnvDiff`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>RangeError</code> — if the per-runtime <code>EnvDiff</code> handle limit is exceeded.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { EnvDiff } from "vael:os/env";

const diff = new EnvDiff().set("MODE", "release");
console.log(diff.render("bash"));
```

<div class="vael-api-sublabel">Methods</div>

#### EnvDiff.set

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span></div>
<pre class="vael-sig"><code>set(key: <span class="vael-tok-kw">string</span>, value: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">this</span>;</code></pre>

Record setting `key` to `value`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>key</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Valid environment variable name (<code>[A-Za-z_][A-Za-z0-9_]*</code>).</td></tr><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Variable value without NUL bytes.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code> — <code>this</code> for chaining.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>key</code> or <code>value</code> is not a string.</li><li><code>Error</code> — (<code>&quot;VAEL_ENV_INVALID_KEY&quot;</code>, <code>&quot;VAEL_ENV_NUL_VALUE&quot;</code>) when <code>key</code> is invalid or <code>value</code> contains NUL bytes.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { EnvDiff } from "vael:os/env";

const script = new EnvDiff().set("PORT", "8080").render("sh");
console.log(script);
```

#### EnvDiff.unset

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span></div>
<pre class="vael-sig"><code>unset(key: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">this</span>;</code></pre>

Record unsetting `key`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>key</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Valid environment variable name.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code> — <code>this</code> for chaining.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>key</code> is not a string.</li><li><code>Error</code> — (<code>&quot;VAEL_ENV_INVALID_KEY&quot;</code>) when <code>key</code> is invalid.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { EnvDiff } from "vael:os/env";

const script = new EnvDiff().unset("OLD_VAR").render("bash");
console.log(script);
```

#### EnvDiff.pathPrepend

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span></div>
<pre class="vael-sig"><code>pathPrepend(key: <span class="vael-tok-kw">string</span>, entry: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">this</span>;</code></pre>

Record prepending `entry` to a `PATH`-style variable `key`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>key</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Target <code>PATH</code>-style variable name.</td></tr><tr><td><code>entry</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Directory path to prepend.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code> — <code>this</code> for chaining.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>key</code> or <code>entry</code> is not a string.</li><li><code>Error</code> — (<code>&quot;VAEL_ENV_INVALID_KEY&quot;</code>, <code>&quot;VAEL_ENV_NUL_VALUE&quot;</code>) when <code>key</code> is invalid or <code>entry</code> contains NUL bytes.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { EnvDiff } from "vael:os/env";

const script = new EnvDiff().pathPrepend("PATH", "/opt/bin").render("zsh");
console.log(script);
```

#### EnvDiff.pathAppend

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span></div>
<pre class="vael-sig"><code>pathAppend(key: <span class="vael-tok-kw">string</span>, entry: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">this</span>;</code></pre>

Record appending `entry` to a `PATH`-style variable `key`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>key</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Target <code>PATH</code>-style variable name.</td></tr><tr><td><code>entry</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Directory path to append.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code> — <code>this</code> for chaining.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>key</code> or <code>entry</code> is not a string.</li><li><code>Error</code> — (<code>&quot;VAEL_ENV_INVALID_KEY&quot;</code>, <code>&quot;VAEL_ENV_NUL_VALUE&quot;</code>) when <code>key</code> is invalid or <code>entry</code> contains NUL bytes.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { EnvDiff } from "vael:os/env";

const script = new EnvDiff().pathAppend("PATH", "/usr/local/bin").render("fish");
console.log(script);
```

#### EnvDiff.render

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span></div>
<pre class="vael-sig"><code>render(shell: <a class="vael-type-link" href="#shell-1">Shell</a>): <span class="vael-tok-kw">string</span>;</code></pre>

Render all recorded changes as properly quoted commands for `shell`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>shell</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#shell-1">Shell</a></code></td><td>Target shell syntax (<code>&quot;sh&quot;</code>, <code>&quot;bash&quot;</code>, <code>&quot;zsh&quot;</code>, <code>&quot;fish&quot;</code>, <code>&quot;powershell&quot;</code>, <code>&quot;pwsh&quot;</code>, <code>&quot;nushell&quot;</code>, or <code>&quot;nu&quot;</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Rendered shell script text.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>shell</code> is not a string.</li><li><code>Error</code> — (<code>&quot;VAEL_ENV_INVALID_SHELL&quot;</code>) when <code>shell</code> is not a recognized dialect.<br><br>(<code>&quot;VAEL_ENV_INVALID_OPTION&quot;</code>) when a recorded path entry or Nushell key is invalid.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { EnvDiff } from "vael:os/env";

const diff = new EnvDiff().set("APP_ENV", "prod").unset("DEBUG");
console.log(diff.render("pwsh"));
```

## Interfaces

### CommandSubstitutionOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> CommandSubstitutionOptions {
  enabled?: <span class="vael-tok-kw">boolean</span>;
  allowed?: <span class="vael-tok-kw">readonly</span> (<span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[])[];
  shell?: <span class="vael-tok-kw">boolean</span>;
  timeout?: <span class="vael-tok-kw">number</span>;
  maxSize?: <span class="vael-tok-kw">number</span>;
}</code></pre>

Command-substitution policy and resource bounds for `expand` and
`expandAsync`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>enabled</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Enables <code>$(command)</code> substitution when <code>true</code>. Leaving this <code>false</code> keeps command substitution disabled even when <code>allowed</code> is provided.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>allowed</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> (<span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[])[]</code></td><td>Optional allowlist of permitted executables (string matching <code>argv[0]</code>) or initial argv token prefixes (<code>readonly string[]</code>). Cannot be combined with <code>shell: true</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>shell</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Execute commands through the system shell (<code>sh -c</code> / <code>cmd.exe /c</code>) when <code>true</code> (default: <code>false</code>). Combining <code>shell: true</code> with <code>allowed</code> throws <code>TypeError</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>timeout</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Maximum command execution time in milliseconds (default: <code>30_000</code>, valid range: positive safe integer <code>1..=86_400_000</code> [24 hours]).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>maxSize</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Maximum command stdout size in bytes (default: <code>1_048_576</code>, valid range: positive safe integer <code>1..=67_108_864</code> [64 MiB]).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr></tbody></table></div>

### ExpandOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> ExpandOptions {
  get?: (key: <span class="vael-tok-kw">string</span>) =&gt; <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">undefined</span>;
  set?: (key: <span class="vael-tok-kw">string</span>, value: <span class="vael-tok-kw">string</span>) =&gt; <span class="vael-tok-kw">void</span>;
  windowsVariables?: <span class="vael-tok-kw">boolean</span>;
  unixAssignment?: <span class="vael-tok-kw">boolean</span>;
  commands?: <span class="vael-tok-kw">boolean</span> | <a class="vael-type-link" href="#commandsubstitutionoptions">CommandSubstitutionOptions</a>;
  maxOutputSize?: <span class="vael-tok-kw">number</span>;
}</code></pre>

Options controlling variable lookup, assignment, Windows syntax, and
command substitution in `expand`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>get</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">(key: <span class="vael-tok-kw">string</span>) =&gt; <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">undefined</span></code></td><td>Custom variable lookup callback replacing host/store reads.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>set</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">(key: <span class="vael-tok-kw">string</span>, value: <span class="vael-tok-kw">string</span>) =&gt; <span class="vael-tok-kw">void</span></code></td><td>Custom assignment callback invoked by <code>${VAR:=default}</code> and <code>${VAR=default}</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>windowsVariables</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Enable <code>%VAR%</code> Windows-style variable expansion (default: <code>false</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>unixAssignment</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Enable <code>${VAR:=default}</code> and <code>${VAR=default}</code> assignments (default: <code>true</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>commands</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span> | <a class="vael-type-link" href="#commandsubstitutionoptions">CommandSubstitutionOptions</a></code></td><td>Enable <code>$(command)</code> substitution (<code>boolean</code> or detailed policy options, default: <code>false</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>maxOutputSize</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Expansion output cap in bytes. Default 16 MiB, hard ceiling 64 MiB.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr></tbody></table></div>

### ExpandAsyncOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> ExpandAsyncOptions <span class="vael-tok-kw">extends</span> <a class="vael-type-link" href="#expandoptions">ExpandOptions</a> {
  protocolHandler?: (url: <span class="vael-tok-kw">string</span>, key: <span class="vael-tok-kw">string</span>) =&gt; <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span>&gt;;
}</code></pre>

Options for `expandAsync`, extending `ExpandOptions` with an asynchronous
URL protocol resolver.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>protocolHandler</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">(url: <span class="vael-tok-kw">string</span>, key: <span class="vael-tok-kw">string</span>) =&gt; <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span>&gt;</code></td><td>Asynchronous resolver invoked when an expanded variable resolves to a URL-like string (<code>scheme://...</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr></tbody></table></div>

## Type Aliases

### Shell

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> Shell =
  | <span class="vael-tok-str">&quot;sh&quot;</span>
  | <span class="vael-tok-str">&quot;bash&quot;</span>
  | <span class="vael-tok-str">&quot;zsh&quot;</span>
  | <span class="vael-tok-str">&quot;fish&quot;</span>
  | <span class="vael-tok-str">&quot;powershell&quot;</span>
  | <span class="vael-tok-str">&quot;pwsh&quot;</span>
  | <span class="vael-tok-str">&quot;nushell&quot;</span>
  | <span class="vael-tok-str">&quot;nu&quot;</span>;</code></pre>

Target shell dialect accepted by `EnvDiff.render`.

## Constants

### proxy

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> proxy: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">undefined</span>&gt;;</code></pre>

Live `Proxy` object forwarding property reads, writes, `delete`, `in`, and
key enumeration directly to `get`, `set`, `remove`, `has`, and `toObject`.
