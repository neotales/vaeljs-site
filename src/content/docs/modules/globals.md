---
title: "Globals (Vael & console)"
description: "Global Vael introspection object and console output interface across vjs (V8) and vjs-lite (QuickJS)."
---

Both `vjs` (V8) and `vjs-lite` (QuickJS) install **only two ambient globals** — `Vael` and `console` — with no browser or legacy host globals.

<div class="vael-api-header-card">
  <div class="vael-api-header-row">
    <span class="vael-api-spec"><code>globalThis.Vael &amp; globalThis.console</code></span>
    <div class="vael-api-pills"><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span> <span class="vael-pill vael-pill-v8">vjs (V8)</span> <span class="vael-pill vael-pill-lite">vjs-lite (QuickJS)</span></div>
  </div>
  <div class="vael-api-feature"><strong>Profiles:</strong> Generated from <code>v8/globals.d.ts</code> and <code>lite/globals.d.ts</code></div>
</div>

## Ambient Declarations

### console

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">declare</span> <span class="vael-tok-kw">const</span> console: <a class="vael-type-link" href="#vaelconsole">VaelConsole</a>;</code></pre>

Global console output object installed by `vjs` (`vaeljs`, V8).

### Vael

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">declare</span> <span class="vael-tok-kw">const</span> Vael: <a class="vael-type-link" href="#vaelglobal">VaelGlobal</a>;</code></pre>

Frozen VaelJS runtime introspection object (`engine: "vael"`).

## Interfaces

### VaelConsole

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">interface</span> VaelConsole {
  log(...args: <span class="vael-tok-kw">unknown</span>[]): <span class="vael-tok-kw">void</span>;
  debug(...args: <span class="vael-tok-kw">unknown</span>[]): <span class="vael-tok-kw">void</span>;
  info(...args: <span class="vael-tok-kw">unknown</span>[]): <span class="vael-tok-kw">void</span>;
  warn(...args: <span class="vael-tok-kw">unknown</span>[]): <span class="vael-tok-kw">void</span>;
  error(...args: <span class="vael-tok-kw">unknown</span>[]): <span class="vael-tok-kw">void</span>;
}</code></pre>

Standard console output methods installed on `globalThis.console` in the
`vjs` (`vaeljs`, V8) runtime.

`log`, `debug`, and `info` write to stdout; `warn` and `error` write to
stderr. Strings print unchanged, typed arrays print their type and up to
ten elements, and objects are formatted as indented JSON when serializable.

<div class="vael-api-sublabel">Methods</div>

#### VaelConsole.log

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>log(...args: <span class="vael-tok-kw">unknown</span>[]): <span class="vael-tok-kw">void</span>;</code></pre>

Write formatted arguments separated by spaces to stdout, followed by a newline.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>...args</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span>[]</code></td><td>Values to format and write to stdout.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
console.log("hello", { ok: true });
```

#### VaelConsole.debug

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>debug(...args: <span class="vael-tok-kw">unknown</span>[]): <span class="vael-tok-kw">void</span>;</code></pre>

Write formatted debug arguments separated by spaces to stdout, followed by a newline.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>...args</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span>[]</code></td><td>Values to format and write to stdout.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
console.debug("cache hit:", "user:1");
```

#### VaelConsole.info

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>info(...args: <span class="vael-tok-kw">unknown</span>[]): <span class="vael-tok-kw">void</span>;</code></pre>

Write formatted informational arguments separated by spaces to stdout, followed by a newline.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>...args</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span>[]</code></td><td>Values to format and write to stdout.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
console.info("server listening on", 8080);
```

#### VaelConsole.warn

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>warn(...args: <span class="vael-tok-kw">unknown</span>[]): <span class="vael-tok-kw">void</span>;</code></pre>

Write formatted warning arguments separated by spaces to stderr, followed by a newline.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>...args</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span>[]</code></td><td>Values to format and write to stderr.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
console.warn("slow query:", 420);
```

#### VaelConsole.error

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>error(...args: <span class="vael-tok-kw">unknown</span>[]): <span class="vael-tok-kw">void</span>;</code></pre>

Write formatted error arguments separated by spaces to stderr, followed by a newline.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>...args</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span>[]</code></td><td>Values to format and write to stderr.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
console.error("operation failed:", new Error("timeout"));
```

### VaelBuiltInModuleMap

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">interface</span> VaelBuiltInModuleMap {
  <span class="vael-tok-str">&quot;vael:age&quot;</span>: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:age&quot;</span>);
  <span class="vael-tok-str">&quot;vael:amqp&quot;</span>: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:amqp&quot;</span>);
  <span class="vael-tok-str">&quot;vael:ansi&quot;</span>: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:ansi&quot;</span>);
  <span class="vael-tok-str">&quot;vael:archive&quot;</span>: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:archive&quot;</span>);
  <span class="vael-tok-str">&quot;vael:assert&quot;</span>: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:assert&quot;</span>)[<span class="vael-tok-str">&quot;default&quot;</span>];
  <span class="vael-tok-str">&quot;vael:chars&quot;</span>: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:chars&quot;</span>);
  <span class="vael-tok-str">&quot;vael:concurrency&quot;</span>: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:concurrency&quot;</span>);
  <span class="vael-tok-str">&quot;vael:console&quot;</span>: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:console&quot;</span>)[<span class="vael-tok-str">&quot;default&quot;</span>];
  <span class="vael-tok-str">&quot;vael:cron&quot;</span>: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:cron&quot;</span>);
  <span class="vael-tok-str">&quot;vael:crypto&quot;</span>: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:crypto&quot;</span>);
  <span class="vael-tok-str">&quot;vael:darwin/keychain&quot;</span>: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:darwin/keychain&quot;</span>);
  <span class="vael-tok-str">&quot;vael:darwin/launchd&quot;</span>: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:darwin/launchd&quot;</span>);
  <span class="vael-tok-str">&quot;vael:darwin/plist&quot;</span>: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:darwin/plist&quot;</span>);
  <span class="vael-tok-str">&quot;vael:db&quot;</span>: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:db&quot;</span>);
  <span class="vael-tok-str">&quot;vael:db/migrate&quot;</span>: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:db/migrate&quot;</span>);
  <span class="vael-tok-str">&quot;vael:dotenv&quot;</span>: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:dotenv&quot;</span>);
  <span class="vael-tok-str">&quot;vael:env&quot;</span>: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:env&quot;</span>);
  <span class="vael-tok-str">&quot;vael:error&quot;</span>: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:error&quot;</span>);
  <span class="vael-tok-str">&quot;vael:exec&quot;</span>: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:exec&quot;</span>);
  <span class="vael-tok-str">&quot;vael:fetch&quot;</span>: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:fetch&quot;</span>);
  <span class="vael-tok-str">&quot;vael:fmt&quot;</span>: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:fmt&quot;</span>);
  <span class="vael-tok-str">&quot;vael:fmt/bytes&quot;</span>: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:fmt/bytes&quot;</span>);
  <span class="vael-tok-str">&quot;vael:fmt/duration&quot;</span>: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:fmt/duration&quot;</span>);
  <span class="vael-tok-str">&quot;vael:fmt/inspect&quot;</span>: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:fmt/inspect&quot;</span>);
  <span class="vael-tok-str">&quot;vael:fmt/printf&quot;</span>: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:fmt/printf&quot;</span>);
  <span class="vael-tok-str">&quot;vael:fmt/strip-ansi-code&quot;</span>: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:fmt/strip-ansi-code&quot;</span>);
  <span class="vael-tok-str">&quot;vael:freebsd/jails&quot;</span>: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:freebsd/jails&quot;</span>);
  <span class="vael-tok-str">&quot;vael:freebsd/rc&quot;</span>: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:freebsd/rc&quot;</span>);
  <span class="vael-tok-str">&quot;vael:fs&quot;</span>: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:fs&quot;</span>);
  <span class="vael-tok-str">&quot;vael:fs/acl&quot;</span>: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:fs/acl&quot;</span>);
  <span class="vael-tok-str">&quot;vael:html&quot;</span>: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:html&quot;</span>);
  <span class="vael-tok-str">&quot;vael:http&quot;</span>: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:http&quot;</span>);
  <span class="vael-tok-str">&quot;vael:keepass&quot;</span>: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:keepass&quot;</span>);
  <span class="vael-tok-str">&quot;vael:linux/keyring&quot;</span>: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:linux/keyring&quot;</span>);
  <span class="vael-tok-str">&quot;vael:linux/libsecret&quot;</span>: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:linux/libsecret&quot;</span>);
  <span class="vael-tok-str">&quot;vael:linux/mounts&quot;</span>: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:linux/mounts&quot;</span>);
  <span class="vael-tok-str">&quot;vael:linux/systemd&quot;</span>: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:linux/systemd&quot;</span>);
  <span class="vael-tok-str">&quot;vael:nats&quot;</span>: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:nats&quot;</span>);
  <span class="vael-tok-str">&quot;vael:os&quot;</span>: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:os&quot;</span>);
  <span class="vael-tok-str">&quot;vael:os/dirs&quot;</span>: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:os/dirs&quot;</span>);
  <span class="vael-tok-str">&quot;vael:os/keyring&quot;</span>: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:os/keyring&quot;</span>);
  <span class="vael-tok-str">&quot;vael:os/proc&quot;</span>: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:os/proc&quot;</span>);
  <span class="vael-tok-str">&quot;vael:os/release&quot;</span>: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:os/release&quot;</span>);
  <span class="vael-tok-str">&quot;vael:os/service&quot;</span>: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:os/service&quot;</span>);
  <span class="vael-tok-str">&quot;vael:os/signals&quot;</span>: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:os/signals&quot;</span>);
  <span class="vael-tok-str">&quot;vael:os/sysinfo&quot;</span>: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:os/sysinfo&quot;</span>);
  <span class="vael-tok-str">&quot;vael:os/user&quot;</span>: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:os/user&quot;</span>);
  <span class="vael-tok-str">&quot;vael:path&quot;</span>: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:path&quot;</span>);
  <span class="vael-tok-str">&quot;vael:redis&quot;</span>: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:redis&quot;</span>);
  <span class="vael-tok-str">&quot;vael:resilience&quot;</span>: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:resilience&quot;</span>);
  <span class="vael-tok-str">&quot;vael:resilience/http&quot;</span>: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:resilience/http&quot;</span>);
  <span class="vael-tok-str">&quot;vael:results&quot;</span>: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:results&quot;</span>);
  <span class="vael-tok-str">&quot;vael:slices&quot;</span>: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:slices&quot;</span>);
  <span class="vael-tok-str">&quot;vael:ssh&quot;</span>: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:ssh&quot;</span>);
  <span class="vael-tok-str">&quot;vael:stdio&quot;</span>: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:stdio&quot;</span>);
  <span class="vael-tok-str">&quot;vael:strings&quot;</span>: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:strings&quot;</span>);
  <span class="vael-tok-str">&quot;vael:template&quot;</span>: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#omittype-keys" target="_blank" rel="noopener">Omit</a>&lt;<span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:template&quot;</span>), <span class="vael-tok-str">&quot;default&quot;</span>&gt;;
  <span class="vael-tok-str">&quot;vael:test&quot;</span>: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#omittype-keys" target="_blank" rel="noopener">Omit</a>&lt;<span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:test&quot;</span>), <span class="vael-tok-str">&quot;default&quot;</span>&gt;;
  <span class="vael-tok-str">&quot;vael:unix/rlimit&quot;</span>: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:unix/rlimit&quot;</span>);
  <span class="vael-tok-str">&quot;vael:unix/signals&quot;</span>: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:unix/signals&quot;</span>);
  <span class="vael-tok-str">&quot;vael:unix/user&quot;</span>: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:unix/user&quot;</span>);
  <span class="vael-tok-str">&quot;vael:uuid&quot;</span>: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:uuid&quot;</span>);
  <span class="vael-tok-str">&quot;vael:uuid/v4&quot;</span>: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:uuid/v4&quot;</span>);
  <span class="vael-tok-str">&quot;vael:uuid/v7&quot;</span>: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:uuid/v7&quot;</span>);
  <span class="vael-tok-str">&quot;vael:win32/accounts&quot;</span>: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:win32/accounts&quot;</span>);
  <span class="vael-tok-str">&quot;vael:win32/cred&quot;</span>: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:win32/cred&quot;</span>);
  <span class="vael-tok-str">&quot;vael:win32/env&quot;</span>: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:win32/env&quot;</span>);
  <span class="vael-tok-str">&quot;vael:win32/pe&quot;</span>: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:win32/pe&quot;</span>);
  <span class="vael-tok-str">&quot;vael:win32/registry&quot;</span>: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:win32/registry&quot;</span>);
  <span class="vael-tok-str">&quot;vael:win32/scheduler&quot;</span>: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:win32/scheduler&quot;</span>);
  <span class="vael-tok-str">&quot;vael:win32/service&quot;</span>: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:win32/service&quot;</span>);
  <span class="vael-tok-str">&quot;vael:win32/shortcut&quot;</span>: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:win32/shortcut&quot;</span>);
}</code></pre>

Mapping from canonical `vael:*` built-in module specifiers available in the
`vjs` (`vaeljs`, V8) profile to the object returned by `Vael.getBuiltInModule`.

<table class="vael-api-table"><thead><tr><th>Specifier</th><th>Returned Value Type</th><th>Availability</th></tr></thead><tbody><tr><td><a href="/modules/vael-age/"><code>vael:age</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:age&quot;</span>)</code></td><td><span class="vael-pill vael-pill-v8">vjs only</span></td></tr><tr><td><a href="/modules/vael-amqp/"><code>vael:amqp</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:amqp&quot;</span>)</code></td><td><span class="vael-pill vael-pill-v8">vjs only</span></td></tr><tr><td><a href="/modules/vael-ansi/"><code>vael:ansi</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:ansi&quot;</span>)</code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/vael-archive/"><code>vael:archive</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:archive&quot;</span>)</code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/vael-assert/"><code>vael:assert</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:assert&quot;</span>)[<span class="vael-tok-str">&quot;default&quot;</span>]</code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/vael-chars/"><code>vael:chars</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:chars&quot;</span>)</code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/vael-concurrency/"><code>vael:concurrency</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:concurrency&quot;</span>)</code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/vael-console/"><code>vael:console</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:console&quot;</span>)[<span class="vael-tok-str">&quot;default&quot;</span>]</code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/vael-cron/"><code>vael:cron</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:cron&quot;</span>)</code></td><td><span class="vael-pill vael-pill-v8">vjs only</span></td></tr><tr><td><a href="/modules/vael-crypto/"><code>vael:crypto</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:crypto&quot;</span>)</code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/vael-darwin-keychain/"><code>vael:darwin/keychain</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:darwin/keychain&quot;</span>)</code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/vael-darwin-launchd/"><code>vael:darwin/launchd</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:darwin/launchd&quot;</span>)</code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/vael-darwin-plist/"><code>vael:darwin/plist</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:darwin/plist&quot;</span>)</code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/vael-db/"><code>vael:db</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:db&quot;</span>)</code></td><td><span class="vael-pill vael-pill-v8">vjs only</span></td></tr><tr><td><a href="/modules/vael-db-migrate/"><code>vael:db/migrate</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:db/migrate&quot;</span>)</code></td><td><span class="vael-pill vael-pill-v8">vjs only</span></td></tr><tr><td><a href="/modules/vael-dotenv/"><code>vael:dotenv</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:dotenv&quot;</span>)</code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/vael-env/"><code>vael:env</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:env&quot;</span>)</code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/vael-error/"><code>vael:error</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:error&quot;</span>)</code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/vael-exec/"><code>vael:exec</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:exec&quot;</span>)</code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/vael-fetch/"><code>vael:fetch</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:fetch&quot;</span>)</code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/vael-fmt/"><code>vael:fmt</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:fmt&quot;</span>)</code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/vael-fmt-bytes/"><code>vael:fmt/bytes</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:fmt/bytes&quot;</span>)</code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/vael-fmt-duration/"><code>vael:fmt/duration</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:fmt/duration&quot;</span>)</code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/vael-fmt-inspect/"><code>vael:fmt/inspect</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:fmt/inspect&quot;</span>)</code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/vael-fmt-printf/"><code>vael:fmt/printf</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:fmt/printf&quot;</span>)</code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/vael-fmt-strip-ansi-code/"><code>vael:fmt/strip-ansi-code</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:fmt/strip-ansi-code&quot;</span>)</code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/vael-freebsd-jails/"><code>vael:freebsd/jails</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:freebsd/jails&quot;</span>)</code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/vael-freebsd-rc/"><code>vael:freebsd/rc</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:freebsd/rc&quot;</span>)</code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/vael-fs/"><code>vael:fs</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:fs&quot;</span>)</code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/vael-fs-acl/"><code>vael:fs/acl</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:fs/acl&quot;</span>)</code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/vael-html/"><code>vael:html</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:html&quot;</span>)</code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/vael-http/"><code>vael:http</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:http&quot;</span>)</code></td><td><span class="vael-pill vael-pill-v8">vjs only</span></td></tr><tr><td><a href="/modules/vael-keepass/"><code>vael:keepass</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:keepass&quot;</span>)</code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/vael-linux-keyring/"><code>vael:linux/keyring</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:linux/keyring&quot;</span>)</code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/vael-linux-libsecret/"><code>vael:linux/libsecret</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:linux/libsecret&quot;</span>)</code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/vael-linux-mounts/"><code>vael:linux/mounts</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:linux/mounts&quot;</span>)</code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/vael-linux-systemd/"><code>vael:linux/systemd</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:linux/systemd&quot;</span>)</code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/vael-nats/"><code>vael:nats</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:nats&quot;</span>)</code></td><td><span class="vael-pill vael-pill-v8">vjs only</span></td></tr><tr><td><a href="/modules/vael-os/"><code>vael:os</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:os&quot;</span>)</code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/vael-os-dirs/"><code>vael:os/dirs</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:os/dirs&quot;</span>)</code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/vael-os-keyring/"><code>vael:os/keyring</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:os/keyring&quot;</span>)</code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/vael-os-proc/"><code>vael:os/proc</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:os/proc&quot;</span>)</code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/vael-os-release/"><code>vael:os/release</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:os/release&quot;</span>)</code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/vael-os-service/"><code>vael:os/service</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:os/service&quot;</span>)</code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/vael-os-signals/"><code>vael:os/signals</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:os/signals&quot;</span>)</code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/vael-os-sysinfo/"><code>vael:os/sysinfo</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:os/sysinfo&quot;</span>)</code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/vael-os-user/"><code>vael:os/user</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:os/user&quot;</span>)</code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/vael-path/"><code>vael:path</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:path&quot;</span>)</code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/vael-redis/"><code>vael:redis</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:redis&quot;</span>)</code></td><td><span class="vael-pill vael-pill-v8">vjs only</span></td></tr><tr><td><a href="/modules/vael-resilience/"><code>vael:resilience</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:resilience&quot;</span>)</code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/vael-resilience-http/"><code>vael:resilience/http</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:resilience/http&quot;</span>)</code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/vael-results/"><code>vael:results</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:results&quot;</span>)</code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/vael-slices/"><code>vael:slices</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:slices&quot;</span>)</code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/vael-ssh/"><code>vael:ssh</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:ssh&quot;</span>)</code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/vael-stdio/"><code>vael:stdio</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:stdio&quot;</span>)</code></td><td><span class="vael-pill vael-pill-v8">vjs only</span></td></tr><tr><td><a href="/modules/vael-strings/"><code>vael:strings</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:strings&quot;</span>)</code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/vael-template/"><code>vael:template</code></a></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#omittype-keys" target="_blank" rel="noopener">Omit</a>&lt;<span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:template&quot;</span>), <span class="vael-tok-str">&quot;default&quot;</span>&gt;</code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/vael-test/"><code>vael:test</code></a></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#omittype-keys" target="_blank" rel="noopener">Omit</a>&lt;<span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:test&quot;</span>), <span class="vael-tok-str">&quot;default&quot;</span>&gt;</code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/vael-unix-rlimit/"><code>vael:unix/rlimit</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:unix/rlimit&quot;</span>)</code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/vael-unix-signals/"><code>vael:unix/signals</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:unix/signals&quot;</span>)</code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/vael-unix-user/"><code>vael:unix/user</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:unix/user&quot;</span>)</code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/vael-uuid/"><code>vael:uuid</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:uuid&quot;</span>)</code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/vael-uuid-v4/"><code>vael:uuid/v4</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:uuid/v4&quot;</span>)</code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/vael-uuid-v7/"><code>vael:uuid/v7</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:uuid/v7&quot;</span>)</code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/vael-win32-accounts/"><code>vael:win32/accounts</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:win32/accounts&quot;</span>)</code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/vael-win32-cred/"><code>vael:win32/cred</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:win32/cred&quot;</span>)</code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/vael-win32-env/"><code>vael:win32/env</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:win32/env&quot;</span>)</code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/vael-win32-pe/"><code>vael:win32/pe</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:win32/pe&quot;</span>)</code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/vael-win32-registry/"><code>vael:win32/registry</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:win32/registry&quot;</span>)</code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/vael-win32-scheduler/"><code>vael:win32/scheduler</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:win32/scheduler&quot;</span>)</code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/vael-win32-service/"><code>vael:win32/service</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:win32/service&quot;</span>)</code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/vael-win32-shortcut/"><code>vael:win32/shortcut</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:win32/shortcut&quot;</span>)</code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr></tbody></table>

### VaelGlobal

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">interface</span> VaelGlobal {
  <span class="vael-tok-kw">readonly</span> engine: <span class="vael-tok-str">&quot;vael&quot;</span>;
  getBuiltInModule&lt;K <span class="vael-tok-kw">extends</span> <span class="vael-tok-kw">keyof</span> <a class="vael-type-link" href="#vaelbuiltinmodulemap">VaelBuiltInModuleMap</a>&gt;(specifier: K): <a class="vael-type-link" href="#vaelbuiltinmodulemap">VaelBuiltInModuleMap</a>[K];
  getBuiltInModule(specifier: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">unknown</span>;
  getBuiltInModulesList(): <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[];
}</code></pre>

Frozen introspection global installed on `globalThis.Vael` in the `vjs`
(`vaeljs`, V8) runtime.

:::note[Engine Identifier Difference]
`Vael.engine` is `"vael"` in `vjs` (V8) and `"vael-lite"` in `vjs-lite` (QuickJS).
:::

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>engine</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;vael&quot;</span></code></td><td>Active runtime engine identifier (<code>&quot;vael&quot;</code> for V8).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### VaelGlobal.getBuiltInModule

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>getBuiltInModule&lt;K <span class="vael-tok-kw">extends</span> <span class="vael-tok-kw">keyof</span> <a class="vael-type-link" href="#vaelbuiltinmodulemap">VaelBuiltInModuleMap</a>&gt;(specifier: K): <a class="vael-type-link" href="#vaelbuiltinmodulemap">VaelBuiltInModuleMap</a>[K];
getBuiltInModule(specifier: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">unknown</span>;</code></pre>

Return the cached built-in module object for a canonical `vael:*` specifier,
or `undefined` when the specifier is not registered.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>specifier</code></td><td><code class="vael-type-inline">K | <span class="vael-tok-kw">string</span></code></td><td>Canonical <code>vael:*</code> built-in module specifier.<br><br>Module specifier string to look up.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><ul class="vael-api-throws"><li><code class="vael-type-inline"><a class="vael-type-link" href="#vaelbuiltinmodulemap">VaelBuiltInModuleMap</a>[K]</code> — The cached built-in module object for <code>specifier</code>.</li><li><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code> — The cached built-in module object, or <code>undefined</code> if unknown.</li></ul></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>specifier</code> is not a string.</li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
const os = Vael.getBuiltInModule("vael:os");
console.log(os.platform);
```

```ts
const maybeMod = Vael.getBuiltInModule("vael:unknown");
console.log(maybeMod === undefined); // true
```

#### VaelGlobal.getBuiltInModulesList

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>getBuiltInModulesList(): <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[];</code></pre>

Return the frozen array of canonical `vael:*` specifiers enabled in this
runtime, in registration order.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[]</code> — Frozen array of registered <code>vael:*</code> module specifiers.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
const modules = Vael.getBuiltInModulesList();
console.log(modules.includes("vael:fs"));
```
