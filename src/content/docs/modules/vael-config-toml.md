---
title: "vael:config/toml"
description: "TOML file configuration source for `vael:config`."
---

TOML file configuration source for `vael:config`.

Re-exports the exact same frozen function object as `vael:config`.
Requires the Cargo feature `config-toml`.

<div class="vael-api-header-card">
  <div class="vael-api-header-row">
    <span class="vael-api-spec"><code>import ... from "vael:config/toml"</code></span>
    <div class="vael-api-pills"><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span> <span class="vael-pill vael-pill-v8">vjs (V8)</span> <span class="vael-pill vael-pill-lite">vjs-lite (QuickJS)</span></div>
  </div>
  <div class="vael-api-feature"><strong>Cargo feature:</strong> <code>config-toml</code> (enabled by default in <code>vaeljs-core</code> and <code>vaeljs-lite-core</code>)</div>
  <div class="vael-api-note">TOML file configuration provider subpath; re-exports <code>tomlFile</code> from <code>vael:config</code>.</div>
</div>

## Example

```ts
import { buildConfigSync } from "vael:config";
import { tomlFile } from "vael:config/toml";

const cfg = buildConfigSync([tomlFile({ path: "config.toml", optional: true }), tomlFile("config.toml", true), tomlFile("mine", "config.toml", true)]);
console.log(cfg.has("a"));
```

<div class="vael-api-toc">
<div class="vael-api-toc-title">API Symbols</div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Constants (1)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#tomlfile"><div class="vael-api-toc-name"><code>tomlFile</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">Build a TOML source descriptor for <code>buildConfig</code> / <code>buildConfigSync</code>. Identical function object to <code>tomlFile</code> from <code>vael:config</code>.</div></a>
</div></div>
</div>

## Constants

### tomlFile

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> tomlFile: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:config&quot;</span>).tomlFile;</code></pre>

Build a TOML source descriptor for `buildConfig` / `buildConfigSync`. Identical function object to `tomlFile` from `vael:config`.

<div class="vael-api-sublabel">Example</div>

```ts
import { buildConfigSync } from "vael:config";
import { tomlFile } from "vael:config/toml";
const cfg = buildConfigSync([tomlFile("config.toml", true)]);
console.log(cfg.has("a"));
```
