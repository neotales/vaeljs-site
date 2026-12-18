---
title: "vael:config/yaml"
description: "YAML file configuration source for `vael:config`."
---

YAML file configuration source for `vael:config`.

Re-exports the exact same frozen function object as `vael:config`.
Requires the Cargo feature `config-yaml`.

<div class="vael-api-header-card">
  <div class="vael-api-header-row">
    <span class="vael-api-spec"><code>import ... from "vael:config/yaml"</code></span>
    <div class="vael-api-pills"><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span> <span class="vael-pill vael-pill-v8">vjs (V8)</span> <span class="vael-pill vael-pill-lite">vjs-lite (QuickJS)</span></div>
  </div>
  <div class="vael-api-feature"><strong>Cargo feature:</strong> <code>config-yaml</code> (enabled by default in <code>vaeljs-core</code> and <code>vaeljs-lite-core</code>)</div>
  <div class="vael-api-note">YAML file configuration provider subpath; re-exports <code>yamlFile</code> from <code>vael:config</code>.</div>
</div>

## Example

```ts
import { buildConfigSync } from "vael:config";
import { yamlFile } from "vael:config/yaml";

const cfg = buildConfigSync([yamlFile({ path: "config.yaml", optional: true }), yamlFile("config.yaml", true), yamlFile("mine", "config.yaml", true)]);
console.log(cfg.has("a"));
```

<div class="vael-api-toc">
<div class="vael-api-toc-title">API Symbols</div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Constants (1)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#yamlfile"><div class="vael-api-toc-name"><code>yamlFile</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">Build a YAML source descriptor for <code>buildConfig</code> / <code>buildConfigSync</code>. Identical function object to <code>yamlFile</code> from <code>vael:config</code>.</div></a>
</div></div>
</div>

## Constants

### yamlFile

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> yamlFile: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:config&quot;</span>).yamlFile;</code></pre>

Build a YAML source descriptor for `buildConfig` / `buildConfigSync`. Identical function object to `yamlFile` from `vael:config`.

<div class="vael-api-sublabel">Example</div>

```ts
import { buildConfigSync } from "vael:config";
import { yamlFile } from "vael:config/yaml";
const cfg = buildConfigSync([yamlFile("config.yaml", true)]);
console.log(cfg.has("a"));
```
