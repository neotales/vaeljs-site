---
title: "vael:config/map"
description: "In-memory map configuration source for `vael:config`."
---

In-memory map configuration source for `vael:config`.

Re-exports the exact same frozen function object as `vael:config`.
Always compiled in (no Cargo feature required).

Overloads: `map(values)`, `map({ name?, values, secret?, secretPaths? })`,
and `map(name, values)`. Disambiguation: a one-argument plain object
whose own keys are solely from `{ values, name, secret, secretPaths }`
with a plain-object `values` is interpreted as `MapOptions`; otherwise
it is raw data with the default name `"map"`. To pass raw config data
whose top-level key is literally `"values"` (with no other non-option
keys), pass `map("my-name", { values: { ... } })` or
`map({ values: { values: { ... } } })`.

<div class="vael-api-header-card">
  <div class="vael-api-header-row">
    <span class="vael-api-spec"><code>import ... from "vael:config/map"</code></span>
    <div class="vael-api-pills"><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span> <span class="vael-pill vael-pill-v8">vjs (V8)</span> <span class="vael-pill vael-pill-lite">vjs-lite (QuickJS)</span></div>
  </div>
  <div class="vael-api-feature"><strong>Cargo feature:</strong> Always compiled in (no Cargo feature required in <code>vaeljs-core</code> and <code>vaeljs-lite-core</code>)</div>
  <div class="vael-api-note">In-memory map configuration provider subpath; re-exports <code>map</code> from <code>vael:config</code>.</div>
</div>

## Example

```ts
import { buildConfigSync } from "vael:config";
import { map } from "vael:config/map";

const cfg = buildConfigSync([map("defaults", { a: 1 })]);
console.log(cfg.getNumber("a"));
```

<div class="vael-api-toc">
<div class="vael-api-toc-title">API Symbols</div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Constants (1)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#map"><div class="vael-api-toc-name"><code>map</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">Build an in-memory map source descriptor for <code>buildConfig</code> / <code>buildConfigSync</code>. Identical function object to <code>map</code> from <code>vael:config</code>.</div></a>
</div></div>
</div>

## Constants

### map

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> map: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:config&quot;</span>).map;</code></pre>

Build an in-memory map source descriptor for `buildConfig` / `buildConfigSync`. Identical function object to `map` from `vael:config`.

Disambiguation: a one-argument plain object whose own keys are solely
from `{ values, name, secret, secretPaths }` with a plain-object
`values` is interpreted as `MapOptions`; otherwise it is raw data.
To pass raw config data whose top-level key is literally `"values"`,
pass `map("my-name", { values: { ... } })` or
`map({ values: { values: { ... } } })`.

<div class="vael-api-sublabel">Example</div>

```ts
import { buildConfigSync } from "vael:config";
import { map } from "vael:config/map";
const cfg = buildConfigSync([map({ values: { pw: "x" }, name: "m", secretPaths: ["pw"] })]);
console.log(cfg.has("a"));
```
