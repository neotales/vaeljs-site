---
title: "vael:config"
description: "Layered, immutable configuration snapshots for VaelJS."
---

Layered, immutable configuration snapshots for VaelJS.

Sources register in ascending precedence (later wins per key; maps
deep-merge, everything else replaces). Built-in providers are opt-in
per Cargo feature (`config-env`, `config-dotenv`, `config-json`,
`config-jsonc`, `config-toml`, `config-yaml`, `config-keepass`); a
compiled-out provider throws `VAEL_CONFIG_PROVIDER_DISABLED`. Custom
JavaScript providers participate identically in precedence,
provenance (`explain`), and secret redaction.

Available in `vjs` (`vaeljs`) and `vjs-lite` (`vaeljs-lite`), including
the per-provider subpaths `vael:config/json`, `vael:config/jsonc`,
`vael:config/toml`, `vael:config/yaml`, `vael:config/dotenv`,
`vael:config/env`, `vael:config/map`, and `vael:config/keepass`.

Reload/watch support is a post-alpha.19 follow-up; snapshots are
immutable once built.

<div class="vael-api-header-card">
  <div class="vael-api-header-row">
    <span class="vael-api-spec"><code>import ... from "vael:config"</code></span>
    <div class="vael-api-pills"><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span> <span class="vael-pill vael-pill-v8">vjs (V8)</span> <span class="vael-pill vael-pill-lite">vjs-lite (QuickJS)</span></div>
  </div>
  <div class="vael-api-feature"><strong>Cargo feature:</strong> <code>vael-config</code> (enabled by default in <code>vaeljs-core</code> and <code>vaeljs-lite-core</code>)</div>
  <div class="vael-api-note">Layered immutable configuration snapshots. Available on <code>vjs</code>, <code>vjs-lite</code>, and <code>wasm32</code> builds that enable <code>vael-config</code>; it is not bundled in <code>vaeljs-playground-wasm</code>. Individual providers are Cargo-feature gated.</div>
</div>

## Example

```ts
import { createBuilder, jsonFile, dotenvFile, env } from "vael:config";

const cfg = createBuilder()
  .add(jsonFile({ path: "./path/to/config.json" }))
  .add(dotenvFile("./path/to/.env", true))
  .add(env("APP_"))
  .buildSync();
console.log(cfg.get("server.tls.cert"));
console.log(cfg.get("servers.0.host"), cfg.tryNumber("servers.0.port", 8080));
console.log(cfg.tryGet("app.env", () => "production"));
```

<div class="vael-api-toc">
<div class="vael-api-toc-title">API Symbols</div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Functions (11)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#map"><div class="vael-api-toc-name"><code>map</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">In-memory map source (always compiled in).</div></a>
<a class="vael-api-toc-item" href="#env"><div class="vael-api-toc-name"><code>env</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">Environment source with no arguments (host environment).</div></a>
<a class="vael-api-toc-item" href="#dotenvfile"><div class="vael-api-toc-name"><code>dotenvFile</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">Dotenv file source (Cargo feature <code>config-dotenv</code>).</div></a>
<a class="vael-api-toc-item" href="#jsonfile"><div class="vael-api-toc-name"><code>jsonFile</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">JSON file source (Cargo feature <code>config-json</code>).</div></a>
<a class="vael-api-toc-item" href="#jsoncfile"><div class="vael-api-toc-name"><code>jsoncFile</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">JSONC file source (Cargo feature <code>config-jsonc</code>).</div></a>
<a class="vael-api-toc-item" href="#tomlfile"><div class="vael-api-toc-name"><code>tomlFile</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">TOML file source (Cargo feature <code>config-toml</code>).</div></a>
<a class="vael-api-toc-item" href="#yamlfile"><div class="vael-api-toc-name"><code>yamlFile</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">YAML file source (Cargo feature <code>config-yaml</code>).</div></a>
<a class="vael-api-toc-item" href="#defineprovider"><div class="vael-api-toc-name"><code>defineProvider</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">Validate and freeze a custom provider spec.</div></a>
<a class="vael-api-toc-item" href="#buildconfig"><div class="vael-api-toc-name"><code>buildConfig</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">Asynchronously build layered sources into a snapshot. Accepts a sources array directly, or a <code>BuildConfigOptions</code> object. Supports async...</div></a>
<a class="vael-api-toc-item" href="#buildconfigsync"><div class="vael-api-toc-name"><code>buildConfigSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">Synchronously build layered sources. Throws <code>VAEL_CONFIG_ASYNC_PROVIDER</code> when a custom provider only implements async <code>load</code>.</div></a>
<a class="vael-api-toc-item" href="#createbuilder"><div class="vael-api-toc-name"><code>createBuilder</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">Create a new <code>ConfigBuilder</code> for fluent layered builds.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Classes (4)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#configerror"><div class="vael-api-toc-name"><code>ConfigError</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">Sanitized configuration error. Messages never contain secret values.</div></a>
<a class="vael-api-toc-item" href="#secretvalue"><div class="vael-api-toc-name"><code>SecretValue</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">Branded, redacted handle for a secret configuration value.</div></a>
<a class="vael-api-toc-item" href="#configsnapshot"><div class="vael-api-toc-name"><code>ConfigSnapshot</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">Immutable, frozen configuration snapshot. Dot paths descend nested maps (<code>first.second.third</code>) and arrays by canonical index segment...</div></a>
<a class="vael-api-toc-item" href="#configbuilder"><div class="vael-api-toc-name"><code>ConfigBuilder</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">Fluent builder for layered configuration builds.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Interfaces (12)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#configprovidercontext"><div class="vael-api-toc-name"><code>ConfigProviderContext</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">Context passed to a custom provider's <code>load</code>/<code>loadSync</code>.</div></a>
<a class="vael-api-toc-item" href="#configprovider"><div class="vael-api-toc-name"><code>ConfigProvider</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">A community custom configuration provider.</div></a>
<a class="vael-api-toc-item" href="#sourcesecurityoptions"><div class="vael-api-toc-name"><code>SourceSecurityOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">Common security options shared by source helpers.</div></a>
<a class="vael-api-toc-item" href="#mapoptions"><div class="vael-api-toc-name"><code>MapOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">Options form of <code>map</code>: <code>map({ values, name?, secret?, secretPaths? })</code>. Disambiguation: a one-argument plain object whose own keys are so...</div></a>
<a class="vael-api-toc-item" href="#envoptions"><div class="vael-api-toc-name"><code>EnvOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">Options for <code>env</code>.</div></a>
<a class="vael-api-toc-item" href="#filesourceoptions"><div class="vael-api-toc-name"><code>FileSourceOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">Options for file-backed sources.</div></a>
<a class="vael-api-toc-item" href="#dotenvsourceoptions"><div class="vael-api-toc-name"><code>DotenvSourceOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">Options for <code>dotenvFile</code>.</div></a>
<a class="vael-api-toc-item" href="#buildconfigoptions"><div class="vael-api-toc-name"><code>BuildConfigOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">Options for <code>buildConfig</code> / <code>buildConfigSync</code>.</div></a>
<a class="vael-api-toc-item" href="#standardschemav1"><div class="vael-api-toc-name"><code>StandardSchemaV1</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">Minimal Standard Schema v1 shape (Zod, Valibot, ArkType, …).</div></a>
<a class="vael-api-toc-item" href="#configlayertrace"><div class="vael-api-toc-name"><code>ConfigLayerTrace</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">One layer of an <code>explain()</code> trace.</div></a>
<a class="vael-api-toc-item" href="#keyexplanation"><div class="vael-api-toc-name"><code>KeyExplanation</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">Provenance explanation for one dot path.</div></a>
<a class="vael-api-toc-item" href="#configsnapshotchild-1"><div class="vael-api-toc-name"><code>ConfigSnapshotChild</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">A prefixed view of a snapshot subtree, returned by <code>child(prefix)</code>. All reads are relative to the prefix; secrecy and provenance are inhe...</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Type Aliases (3)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#configerrorcode"><div class="vael-api-toc-name"><code>ConfigErrorCode</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">Stable <code>ConfigError</code> codes.</div></a>
<a class="vael-api-toc-item" href="#configfallback"><div class="vael-api-toc-name"><code>ConfigFallback</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">A fallback for a <code>try*</code> read: a plain value, or a lazy factory that is invoked only when the requested key is absent.</div></a>
<a class="vael-api-toc-item" href="#configsource"><div class="vael-api-toc-name"><code>ConfigSource</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">A built-in source descriptor or a custom provider.</div></a>
</div></div>
</div>

## Functions

### map

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> map(values: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;): { <span class="vael-tok-kw">readonly</span> kind: <span class="vael-tok-str">&quot;map&quot;</span>; <span class="vael-tok-kw">readonly</span> name: <span class="vael-tok-kw">string</span>; <span class="vael-tok-kw">readonly</span> data: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;; <span class="vael-tok-kw">readonly</span> secret?: <span class="vael-tok-kw">boolean</span>; <span class="vael-tok-kw">readonly</span> secretPaths?: <span class="vael-tok-kw">readonly</span> (<span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[])[] };
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> map(options: <a class="vael-type-link" href="#mapoptions">MapOptions</a>): { <span class="vael-tok-kw">readonly</span> kind: <span class="vael-tok-str">&quot;map&quot;</span>; <span class="vael-tok-kw">readonly</span> name: <span class="vael-tok-kw">string</span>; <span class="vael-tok-kw">readonly</span> data: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;; <span class="vael-tok-kw">readonly</span> secret?: <span class="vael-tok-kw">boolean</span>; <span class="vael-tok-kw">readonly</span> secretPaths?: <span class="vael-tok-kw">readonly</span> (<span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[])[] };
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> map(name: <span class="vael-tok-kw">string</span>, values: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;): { <span class="vael-tok-kw">readonly</span> kind: <span class="vael-tok-str">&quot;map&quot;</span>; <span class="vael-tok-kw">readonly</span> name: <span class="vael-tok-kw">string</span>; <span class="vael-tok-kw">readonly</span> data: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;; <span class="vael-tok-kw">readonly</span> secret?: <span class="vael-tok-kw">boolean</span>; <span class="vael-tok-kw">readonly</span> secretPaths?: <span class="vael-tok-kw">readonly</span> (<span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[])[] };</code></pre>

In-memory map source (always compiled in).

Overloads: `map(values)`, `map({ name?, values, secret?, secretPaths? })`,
and `map(name, values)`. Disambiguation: a one-argument plain object
whose own keys are solely from `{ values, name, secret, secretPaths }`
with a plain-object `values` is interpreted as `MapOptions`; otherwise
it is raw data with the default name `"map"`. To pass raw config data
whose top-level key is literally `"values"` (with no other non-option
keys), pass `map("my-name", { values: { ... } })` or
`map({ values: { values: { ... } } })`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>map(values)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>values</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline">{ <span class="vael-tok-kw">readonly</span> kind: <span class="vael-tok-str">&quot;map&quot;</span>; <span class="vael-tok-kw">readonly</span> name: <span class="vael-tok-kw">string</span>; <span class="vael-tok-kw">readonly</span> data: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;; <span class="vael-tok-kw">readonly</span> secret?: <span class="vael-tok-kw">boolean</span>; <span class="vael-tok-kw">readonly</span> secretPaths?: <span class="vael-tok-kw">readonly</span> (<span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[])[] }</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>map(options)</code></div><p>In-memory map source from a <code>MapOptions</code> object.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#mapoptions">MapOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline">{ <span class="vael-tok-kw">readonly</span> kind: <span class="vael-tok-str">&quot;map&quot;</span>; <span class="vael-tok-kw">readonly</span> name: <span class="vael-tok-kw">string</span>; <span class="vael-tok-kw">readonly</span> data: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;; <span class="vael-tok-kw">readonly</span> secret?: <span class="vael-tok-kw">boolean</span>; <span class="vael-tok-kw">readonly</span> secretPaths?: <span class="vael-tok-kw">readonly</span> (<span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[])[] }</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 3 — <code>map(name, values)</code></div><p>In-memory map source with an explicit name.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>values</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline">{ <span class="vael-tok-kw">readonly</span> kind: <span class="vael-tok-str">&quot;map&quot;</span>; <span class="vael-tok-kw">readonly</span> name: <span class="vael-tok-kw">string</span>; <span class="vael-tok-kw">readonly</span> data: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;; <span class="vael-tok-kw">readonly</span> secret?: <span class="vael-tok-kw">boolean</span>; <span class="vael-tok-kw">readonly</span> secretPaths?: <span class="vael-tok-kw">readonly</span> (<span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[])[] }</code></div></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { buildConfigSync, map } from "vael:config";
const cfg = buildConfigSync([map({ server: { port: 8080 } })]);
console.log(cfg.getNumber("server.port"));
const named = buildConfigSync([map("defaults", { server: { port: 8080 } })]);
const opts = buildConfigSync([map({ values: { pw: "x" }, name: "m", secretPaths: ["pw"] })]);
console.log(named.getNumber("server.port"), opts.getSecret("pw")?.expose());
```

```ts
import { buildConfigSync, map } from "vael:config";
const cfg = buildConfigSync([map({ values: { pw: "x" }, name: "m", secretPaths: ["pw"] })]);
console.log(cfg.getSecret("pw")?.expose());
```

```ts
import { buildConfigSync, map } from "vael:config";
const cfg = buildConfigSync([map("defaults", { a: 1 })]);
console.log(cfg.getNumber("a"), cfg.origin("a"));
```

### env

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> env(): { <span class="vael-tok-kw">readonly</span> kind: <span class="vael-tok-str">&quot;env&quot;</span>; <span class="vael-tok-kw">readonly</span> name: <span class="vael-tok-kw">string</span> };
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> env(prefix: <span class="vael-tok-kw">string</span>): { <span class="vael-tok-kw">readonly</span> kind: <span class="vael-tok-str">&quot;env&quot;</span>; <span class="vael-tok-kw">readonly</span> name: <span class="vael-tok-kw">string</span> };
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> env(name: <span class="vael-tok-kw">string</span>, prefix: <span class="vael-tok-kw">string</span>): { <span class="vael-tok-kw">readonly</span> kind: <span class="vael-tok-str">&quot;env&quot;</span>; <span class="vael-tok-kw">readonly</span> name: <span class="vael-tok-kw">string</span> };
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> env(options: <a class="vael-type-link" href="#envoptions">EnvOptions</a>): { <span class="vael-tok-kw">readonly</span> kind: <span class="vael-tok-str">&quot;env&quot;</span>; <span class="vael-tok-kw">readonly</span> name: <span class="vael-tok-kw">string</span> };</code></pre>

Environment source with no arguments (host environment).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>env()</code></div><div class="vael-api-return"><code class="vael-type-inline">{ <span class="vael-tok-kw">readonly</span> kind: <span class="vael-tok-str">&quot;env&quot;</span>; <span class="vael-tok-kw">readonly</span> name: <span class="vael-tok-kw">string</span> }</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>env(prefix)</code></div><p>Environment source restricted to a prefix.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>prefix</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline">{ <span class="vael-tok-kw">readonly</span> kind: <span class="vael-tok-str">&quot;env&quot;</span>; <span class="vael-tok-kw">readonly</span> name: <span class="vael-tok-kw">string</span> }</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 3 — <code>env(name, prefix)</code></div><p>Environment source with an explicit name and prefix.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>prefix</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline">{ <span class="vael-tok-kw">readonly</span> kind: <span class="vael-tok-str">&quot;env&quot;</span>; <span class="vael-tok-kw">readonly</span> name: <span class="vael-tok-kw">string</span> }</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 4 — <code>env(options)</code></div><p>Environment source (Cargo feature <code>config-env</code>).</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#envoptions">EnvOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline">{ <span class="vael-tok-kw">readonly</span> kind: <span class="vael-tok-str">&quot;env&quot;</span>; <span class="vael-tok-kw">readonly</span> name: <span class="vael-tok-kw">string</span> }</code></div></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { buildConfigSync, env } from "vael:config";
const cfg = buildConfigSync([env()]);
console.log(cfg.has("HOME"));
```

```ts
import { buildConfigSync, env } from "vael:config";
const cfg = buildConfigSync([env({ prefix: "APP_", vars: { APP_NAME: "vael" } }), env("APP_")]);
console.log(cfg.get("NAME"));
```

```ts
import { buildConfigSync, env } from "vael:config";
const cfg = buildConfigSync([env("mine", "APP_")]);
console.log(cfg.origin("NAME"));
```

```ts
import { buildConfigSync, env } from "vael:config";
const cfg = buildConfigSync([env({ prefix: "APP_", vars: { APP_NAME: "vael" } })]);
console.log(cfg.get("NAME"));
```

### dotenvFile

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> dotenvFile(options: <a class="vael-type-link" href="#dotenvsourceoptions">DotenvSourceOptions</a>): { <span class="vael-tok-kw">readonly</span> kind: <span class="vael-tok-str">&quot;dotenv&quot;</span>; <span class="vael-tok-kw">readonly</span> name: <span class="vael-tok-kw">string</span>; <span class="vael-tok-kw">readonly</span> path: <span class="vael-tok-kw">string</span> };
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> dotenvFile(path: <span class="vael-tok-kw">string</span>, optional?: <span class="vael-tok-kw">boolean</span>): { <span class="vael-tok-kw">readonly</span> kind: <span class="vael-tok-str">&quot;dotenv&quot;</span>; <span class="vael-tok-kw">readonly</span> name: <span class="vael-tok-kw">string</span>; <span class="vael-tok-kw">readonly</span> path: <span class="vael-tok-kw">string</span> };
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> dotenvFile(name: <span class="vael-tok-kw">string</span>, path: <span class="vael-tok-kw">string</span>, optional?: <span class="vael-tok-kw">boolean</span>): { <span class="vael-tok-kw">readonly</span> kind: <span class="vael-tok-str">&quot;dotenv&quot;</span>; <span class="vael-tok-kw">readonly</span> name: <span class="vael-tok-kw">string</span>; <span class="vael-tok-kw">readonly</span> path: <span class="vael-tok-kw">string</span> };</code></pre>

Dotenv file source (Cargo feature `config-dotenv`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>dotenvFile(options)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#dotenvsourceoptions">DotenvSourceOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline">{ <span class="vael-tok-kw">readonly</span> kind: <span class="vael-tok-str">&quot;dotenv&quot;</span>; <span class="vael-tok-kw">readonly</span> name: <span class="vael-tok-kw">string</span>; <span class="vael-tok-kw">readonly</span> path: <span class="vael-tok-kw">string</span> }</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>dotenvFile(path, optional?)</code></div><p>Dotenv file source by path.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>optional</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline">{ <span class="vael-tok-kw">readonly</span> kind: <span class="vael-tok-str">&quot;dotenv&quot;</span>; <span class="vael-tok-kw">readonly</span> name: <span class="vael-tok-kw">string</span>; <span class="vael-tok-kw">readonly</span> path: <span class="vael-tok-kw">string</span> }</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 3 — <code>dotenvFile(name, path, optional?)</code></div><p>Dotenv file source with an explicit name.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>optional</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline">{ <span class="vael-tok-kw">readonly</span> kind: <span class="vael-tok-str">&quot;dotenv&quot;</span>; <span class="vael-tok-kw">readonly</span> name: <span class="vael-tok-kw">string</span>; <span class="vael-tok-kw">readonly</span> path: <span class="vael-tok-kw">string</span> }</code></div></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { buildConfigSync, dotenvFile } from "vael:config";
const cfg = buildConfigSync([dotenvFile({ path: ".env", optional: true }), dotenvFile(".env", true), dotenvFile("mine", ".env", true)]);
console.log(cfg.has("NAME"));
```

```ts
import { buildConfigSync, dotenvFile } from "vael:config";
const cfg = buildConfigSync([dotenvFile(".env", true)]);
console.log(cfg.has("NAME"));
```

```ts
import { buildConfigSync, dotenvFile } from "vael:config";
const cfg = buildConfigSync([dotenvFile("mine", ".env", true)]);
console.log(cfg.origin("NAME"));
```

### jsonFile

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> jsonFile(options: <a class="vael-type-link" href="#filesourceoptions">FileSourceOptions</a>): { <span class="vael-tok-kw">readonly</span> kind: <span class="vael-tok-str">&quot;json&quot;</span>; <span class="vael-tok-kw">readonly</span> name: <span class="vael-tok-kw">string</span>; <span class="vael-tok-kw">readonly</span> path: <span class="vael-tok-kw">string</span> };
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> jsonFile(path: <span class="vael-tok-kw">string</span>, optional?: <span class="vael-tok-kw">boolean</span>): { <span class="vael-tok-kw">readonly</span> kind: <span class="vael-tok-str">&quot;json&quot;</span>; <span class="vael-tok-kw">readonly</span> name: <span class="vael-tok-kw">string</span>; <span class="vael-tok-kw">readonly</span> path: <span class="vael-tok-kw">string</span> };
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> jsonFile(name: <span class="vael-tok-kw">string</span>, path: <span class="vael-tok-kw">string</span>, optional?: <span class="vael-tok-kw">boolean</span>): { <span class="vael-tok-kw">readonly</span> kind: <span class="vael-tok-str">&quot;json&quot;</span>; <span class="vael-tok-kw">readonly</span> name: <span class="vael-tok-kw">string</span>; <span class="vael-tok-kw">readonly</span> path: <span class="vael-tok-kw">string</span> };</code></pre>

JSON file source (Cargo feature `config-json`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>jsonFile(options)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#filesourceoptions">FileSourceOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline">{ <span class="vael-tok-kw">readonly</span> kind: <span class="vael-tok-str">&quot;json&quot;</span>; <span class="vael-tok-kw">readonly</span> name: <span class="vael-tok-kw">string</span>; <span class="vael-tok-kw">readonly</span> path: <span class="vael-tok-kw">string</span> }</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>jsonFile(path, optional?)</code></div><p>JSON file source by path.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>optional</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline">{ <span class="vael-tok-kw">readonly</span> kind: <span class="vael-tok-str">&quot;json&quot;</span>; <span class="vael-tok-kw">readonly</span> name: <span class="vael-tok-kw">string</span>; <span class="vael-tok-kw">readonly</span> path: <span class="vael-tok-kw">string</span> }</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 3 — <code>jsonFile(name, path, optional?)</code></div><p>JSON file source with an explicit name.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>optional</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline">{ <span class="vael-tok-kw">readonly</span> kind: <span class="vael-tok-str">&quot;json&quot;</span>; <span class="vael-tok-kw">readonly</span> name: <span class="vael-tok-kw">string</span>; <span class="vael-tok-kw">readonly</span> path: <span class="vael-tok-kw">string</span> }</code></div></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { buildConfigSync, jsonFile } from "vael:config";
const cfg = buildConfigSync([jsonFile({ path: "config.json", optional: true }), jsonFile("config.json", true), jsonFile("mine", "config.json", true)]);
console.log(cfg.has("a"));
```

```ts
import { buildConfigSync, jsonFile } from "vael:config";
const cfg = buildConfigSync([jsonFile("config.json", true)]);
console.log(cfg.has("a"));
```

```ts
import { buildConfigSync, jsonFile } from "vael:config";
const cfg = buildConfigSync([jsonFile("mine", "config.json", true)]);
console.log(cfg.origin("a"));
```

### jsoncFile

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> jsoncFile(options: <a class="vael-type-link" href="#filesourceoptions">FileSourceOptions</a>): { <span class="vael-tok-kw">readonly</span> kind: <span class="vael-tok-str">&quot;jsonc&quot;</span>; <span class="vael-tok-kw">readonly</span> name: <span class="vael-tok-kw">string</span>; <span class="vael-tok-kw">readonly</span> path: <span class="vael-tok-kw">string</span> };
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> jsoncFile(path: <span class="vael-tok-kw">string</span>, optional?: <span class="vael-tok-kw">boolean</span>): { <span class="vael-tok-kw">readonly</span> kind: <span class="vael-tok-str">&quot;jsonc&quot;</span>; <span class="vael-tok-kw">readonly</span> name: <span class="vael-tok-kw">string</span>; <span class="vael-tok-kw">readonly</span> path: <span class="vael-tok-kw">string</span> };
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> jsoncFile(name: <span class="vael-tok-kw">string</span>, path: <span class="vael-tok-kw">string</span>, optional?: <span class="vael-tok-kw">boolean</span>): { <span class="vael-tok-kw">readonly</span> kind: <span class="vael-tok-str">&quot;jsonc&quot;</span>; <span class="vael-tok-kw">readonly</span> name: <span class="vael-tok-kw">string</span>; <span class="vael-tok-kw">readonly</span> path: <span class="vael-tok-kw">string</span> };</code></pre>

JSONC file source (Cargo feature `config-jsonc`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>jsoncFile(options)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#filesourceoptions">FileSourceOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline">{ <span class="vael-tok-kw">readonly</span> kind: <span class="vael-tok-str">&quot;jsonc&quot;</span>; <span class="vael-tok-kw">readonly</span> name: <span class="vael-tok-kw">string</span>; <span class="vael-tok-kw">readonly</span> path: <span class="vael-tok-kw">string</span> }</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>jsoncFile(path, optional?)</code></div><p>JSONC file source by path.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>optional</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline">{ <span class="vael-tok-kw">readonly</span> kind: <span class="vael-tok-str">&quot;jsonc&quot;</span>; <span class="vael-tok-kw">readonly</span> name: <span class="vael-tok-kw">string</span>; <span class="vael-tok-kw">readonly</span> path: <span class="vael-tok-kw">string</span> }</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 3 — <code>jsoncFile(name, path, optional?)</code></div><p>JSONC file source with an explicit name.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>optional</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline">{ <span class="vael-tok-kw">readonly</span> kind: <span class="vael-tok-str">&quot;jsonc&quot;</span>; <span class="vael-tok-kw">readonly</span> name: <span class="vael-tok-kw">string</span>; <span class="vael-tok-kw">readonly</span> path: <span class="vael-tok-kw">string</span> }</code></div></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { buildConfigSync, jsoncFile } from "vael:config";
const cfg = buildConfigSync([jsoncFile({ path: "config.jsonc", optional: true }), jsoncFile("config.jsonc", true), jsoncFile("mine", "config.jsonc", true)]);
console.log(cfg.has("a"));
```

```ts
import { buildConfigSync, jsoncFile } from "vael:config";
const cfg = buildConfigSync([jsoncFile("config.jsonc", true)]);
console.log(cfg.has("a"));
```

```ts
import { buildConfigSync, jsoncFile } from "vael:config";
const cfg = buildConfigSync([jsoncFile("mine", "config.jsonc", true)]);
console.log(cfg.origin("a"));
```

### tomlFile

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> tomlFile(options: <a class="vael-type-link" href="#filesourceoptions">FileSourceOptions</a>): { <span class="vael-tok-kw">readonly</span> kind: <span class="vael-tok-str">&quot;toml&quot;</span>; <span class="vael-tok-kw">readonly</span> name: <span class="vael-tok-kw">string</span>; <span class="vael-tok-kw">readonly</span> path: <span class="vael-tok-kw">string</span> };
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> tomlFile(path: <span class="vael-tok-kw">string</span>, optional?: <span class="vael-tok-kw">boolean</span>): { <span class="vael-tok-kw">readonly</span> kind: <span class="vael-tok-str">&quot;toml&quot;</span>; <span class="vael-tok-kw">readonly</span> name: <span class="vael-tok-kw">string</span>; <span class="vael-tok-kw">readonly</span> path: <span class="vael-tok-kw">string</span> };
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> tomlFile(name: <span class="vael-tok-kw">string</span>, path: <span class="vael-tok-kw">string</span>, optional?: <span class="vael-tok-kw">boolean</span>): { <span class="vael-tok-kw">readonly</span> kind: <span class="vael-tok-str">&quot;toml&quot;</span>; <span class="vael-tok-kw">readonly</span> name: <span class="vael-tok-kw">string</span>; <span class="vael-tok-kw">readonly</span> path: <span class="vael-tok-kw">string</span> };</code></pre>

TOML file source (Cargo feature `config-toml`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>tomlFile(options)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#filesourceoptions">FileSourceOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline">{ <span class="vael-tok-kw">readonly</span> kind: <span class="vael-tok-str">&quot;toml&quot;</span>; <span class="vael-tok-kw">readonly</span> name: <span class="vael-tok-kw">string</span>; <span class="vael-tok-kw">readonly</span> path: <span class="vael-tok-kw">string</span> }</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>tomlFile(path, optional?)</code></div><p>TOML file source by path.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>optional</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline">{ <span class="vael-tok-kw">readonly</span> kind: <span class="vael-tok-str">&quot;toml&quot;</span>; <span class="vael-tok-kw">readonly</span> name: <span class="vael-tok-kw">string</span>; <span class="vael-tok-kw">readonly</span> path: <span class="vael-tok-kw">string</span> }</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 3 — <code>tomlFile(name, path, optional?)</code></div><p>TOML file source with an explicit name.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>optional</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline">{ <span class="vael-tok-kw">readonly</span> kind: <span class="vael-tok-str">&quot;toml&quot;</span>; <span class="vael-tok-kw">readonly</span> name: <span class="vael-tok-kw">string</span>; <span class="vael-tok-kw">readonly</span> path: <span class="vael-tok-kw">string</span> }</code></div></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { buildConfigSync, tomlFile } from "vael:config";
const cfg = buildConfigSync([tomlFile({ path: "config.toml", optional: true }), tomlFile("config.toml", true), tomlFile("mine", "config.toml", true)]);
console.log(cfg.has("a"));
```

```ts
import { buildConfigSync, tomlFile } from "vael:config";
const cfg = buildConfigSync([tomlFile("config.toml", true)]);
console.log(cfg.has("a"));
```

```ts
import { buildConfigSync, tomlFile } from "vael:config";
const cfg = buildConfigSync([tomlFile("mine", "config.toml", true)]);
console.log(cfg.origin("a"));
```

### yamlFile

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> yamlFile(options: <a class="vael-type-link" href="#filesourceoptions">FileSourceOptions</a>): { <span class="vael-tok-kw">readonly</span> kind: <span class="vael-tok-str">&quot;yaml&quot;</span>; <span class="vael-tok-kw">readonly</span> name: <span class="vael-tok-kw">string</span>; <span class="vael-tok-kw">readonly</span> path: <span class="vael-tok-kw">string</span> };
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> yamlFile(path: <span class="vael-tok-kw">string</span>, optional?: <span class="vael-tok-kw">boolean</span>): { <span class="vael-tok-kw">readonly</span> kind: <span class="vael-tok-str">&quot;yaml&quot;</span>; <span class="vael-tok-kw">readonly</span> name: <span class="vael-tok-kw">string</span>; <span class="vael-tok-kw">readonly</span> path: <span class="vael-tok-kw">string</span> };
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> yamlFile(name: <span class="vael-tok-kw">string</span>, path: <span class="vael-tok-kw">string</span>, optional?: <span class="vael-tok-kw">boolean</span>): { <span class="vael-tok-kw">readonly</span> kind: <span class="vael-tok-str">&quot;yaml&quot;</span>; <span class="vael-tok-kw">readonly</span> name: <span class="vael-tok-kw">string</span>; <span class="vael-tok-kw">readonly</span> path: <span class="vael-tok-kw">string</span> };</code></pre>

YAML file source (Cargo feature `config-yaml`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>yamlFile(options)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#filesourceoptions">FileSourceOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline">{ <span class="vael-tok-kw">readonly</span> kind: <span class="vael-tok-str">&quot;yaml&quot;</span>; <span class="vael-tok-kw">readonly</span> name: <span class="vael-tok-kw">string</span>; <span class="vael-tok-kw">readonly</span> path: <span class="vael-tok-kw">string</span> }</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>yamlFile(path, optional?)</code></div><p>YAML file source by path.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>optional</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline">{ <span class="vael-tok-kw">readonly</span> kind: <span class="vael-tok-str">&quot;yaml&quot;</span>; <span class="vael-tok-kw">readonly</span> name: <span class="vael-tok-kw">string</span>; <span class="vael-tok-kw">readonly</span> path: <span class="vael-tok-kw">string</span> }</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 3 — <code>yamlFile(name, path, optional?)</code></div><p>YAML file source with an explicit name.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>optional</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline">{ <span class="vael-tok-kw">readonly</span> kind: <span class="vael-tok-str">&quot;yaml&quot;</span>; <span class="vael-tok-kw">readonly</span> name: <span class="vael-tok-kw">string</span>; <span class="vael-tok-kw">readonly</span> path: <span class="vael-tok-kw">string</span> }</code></div></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { buildConfigSync, yamlFile } from "vael:config";
const cfg = buildConfigSync([yamlFile({ path: "config.yaml", optional: true }), yamlFile("config.yaml", true), yamlFile("mine", "config.yaml", true)]);
console.log(cfg.has("a"));
```

```ts
import { buildConfigSync, yamlFile } from "vael:config";
const cfg = buildConfigSync([yamlFile("config.yaml", true)]);
console.log(cfg.has("a"));
```

```ts
import { buildConfigSync, yamlFile } from "vael:config";
const cfg = buildConfigSync([yamlFile("mine", "config.yaml", true)]);
console.log(cfg.origin("a"));
```

### defineProvider

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> defineProvider(spec: <a class="vael-type-link" href="#configprovider">ConfigProvider</a>): <a class="vael-type-link" href="#configprovider">ConfigProvider</a>;</code></pre>

Validate and freeze a custom provider spec.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>spec</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#configprovider">ConfigProvider</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#configprovider">ConfigProvider</a></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { defineProvider, buildConfigSync } from "vael:config";
const p = defineProvider({ name: "mine", loadSync: () => ({ a: 1 }) });
console.log(buildConfigSync({ sources: [p] }).require("a"));
```

### buildConfig

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> buildConfig(options: <a class="vael-type-link" href="#buildconfigoptions">BuildConfigOptions</a> | <span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#configsource">ConfigSource</a>[]): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#configsnapshot">ConfigSnapshot</a>&gt;;</code></pre>

Asynchronously build layered sources into a snapshot. Accepts a
sources array directly, or a `BuildConfigOptions` object. Supports
async and sync custom providers.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#buildconfigoptions">BuildConfigOptions</a> | <span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#configsource">ConfigSource</a>[]</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#configsnapshot">ConfigSnapshot</a>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { buildConfig, jsonFile, map } from "vael:config";
const cfg = await buildConfig([jsonFile({ path: "./path/to/config.json" }), map({ a: 1 })]);
console.log(cfg.require("a"));
const cfg2 = await buildConfig({ sources: [map({ a: 1 })] });
console.log(cfg2.require("a"));
```

### buildConfigSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> buildConfigSync(options: <a class="vael-type-link" href="#buildconfigoptions">BuildConfigOptions</a> | <span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#configsource">ConfigSource</a>[]): <a class="vael-type-link" href="#configsnapshot">ConfigSnapshot</a>;</code></pre>

Synchronously build layered sources. Throws
`VAEL_CONFIG_ASYNC_PROVIDER` when a custom provider only implements
async `load`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#buildconfigoptions">BuildConfigOptions</a> | <span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#configsource">ConfigSource</a>[]</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#configsnapshot">ConfigSnapshot</a></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { buildConfigSync, jsonFile, map } from "vael:config";
const cfg = buildConfigSync([jsonFile({ path: "./path/to/config.json", optional: true }), map({ a: 1 })]);
console.log(cfg.require("a"));
const cfg2 = buildConfigSync({ sources: [map({ a: 1 })] });
console.log(cfg2.require("a"));
```

### createBuilder

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> createBuilder(): <a class="vael-type-link" href="#configbuilder">ConfigBuilder</a>;</code></pre>

Create a new `ConfigBuilder` for fluent layered builds.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#configbuilder">ConfigBuilder</a></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createBuilder, jsonFile, dotenvFile, env } from "vael:config";

const syncCfg = createBuilder()
  .add(jsonFile({ path: "./path/to/config.json" }))
  .add(dotenvFile("./path/to/.env", true))
  .add(env("APP_"))
  .addMap("defaults", { server: { tls: { cert: "pem" } }, servers: [{ host: "a", port: 443 }] })
  .buildSync();
console.log(syncCfg.get("server.tls.cert"));
console.log(syncCfg.get("servers.0.host"), syncCfg.tryNumber("servers.0.port", 8080));
console.log(syncCfg.tryGet("app.env", () => "production"));

const asyncCfg = await createBuilder()
  .addJson("./path/to/config.json", true)
  .addDotenv("mine", "./path/to/.env", true)
  .addEnv({ prefix: "APP_" })
  .build();
console.log(asyncCfg.get("servers.0.host"));
```

## Classes

### ConfigError

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> ConfigError <span class="vael-tok-kw">extends</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> {
  <span class="vael-tok-kw">override</span> name: <span class="vael-tok-str">&quot;ConfigError&quot;</span>;
  <span class="vael-tok-kw">readonly</span> code: <a class="vael-type-link" href="#configerrorcode">ConfigErrorCode</a>;
  <span class="vael-tok-kw">readonly</span> sourceName?: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> issues?: <span class="vael-tok-kw">readonly</span> { <span class="vael-tok-kw">readonly</span> path: <span class="vael-tok-kw">string</span>; <span class="vael-tok-kw">readonly</span> message: <span class="vael-tok-kw">string</span> }[];
  <span class="vael-tok-kw">constructor</span>(code: <a class="vael-type-link" href="#configerrorcode">ConfigErrorCode</a>, message: <span class="vael-tok-kw">string</span>, sourceName?: <span class="vael-tok-kw">string</span>);
}</code></pre>

Sanitized configuration error. Messages never contain secret values.

<div class="vael-api-sublabel">Example</div>

```ts
import { ConfigError } from "vael:config";
const e = new ConfigError("VAEL_CONFIG_NOT_FOUND", "missing");
console.log(e.code);
```

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code><span class="vael-tok-kw">constructor</span>(code: <a class="vael-type-link" href="#configerrorcode">ConfigErrorCode</a>, message: <span class="vael-tok-kw">string</span>, sourceName?: <span class="vael-tok-kw">string</span>);</code></pre>

Create a sanitized config error.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>code</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#configerrorcode">ConfigErrorCode</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>message</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>sourceName</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { ConfigError } from "vael:config";
console.log(new ConfigError("VAEL_CONFIG_LIMIT", "too big").code);
```

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>name</code> </td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;ConfigError&quot;</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>code</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#configerrorcode">ConfigErrorCode</a></code></td><td>Stable machine-readable code.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>sourceName</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Originating source name, when relevant.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>issues</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> { <span class="vael-tok-kw">readonly</span> path: <span class="vael-tok-kw">string</span>; <span class="vael-tok-kw">readonly</span> message: <span class="vael-tok-kw">string</span> }[]</code></td><td>Standard Schema validation issues, when applicable.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr></tbody></table></div>

### SecretValue

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> SecretValue {
  <span class="vael-tok-kw">constructor</span>(value: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">boolean</span> | <span class="vael-tok-kw">null</span>);
  expose(): <span class="vael-tok-kw">string</span>;
  reveal(): <span class="vael-tok-kw">string</span>;
  toString(): <span class="vael-tok-str">&quot;[REDACTED]&quot;</span>;
  toJSON(): <span class="vael-tok-str">&quot;[REDACTED]&quot;</span>;
}</code></pre>

Branded, redacted handle for a secret configuration value.

String conversion, JSON serialization, and inspection all yield
`"[REDACTED]"`; read the value only through `expose()`.

<div class="vael-api-sublabel">Example</div>

```ts
import { SecretValue } from "vael:config";
const s = new SecretValue("hunter2");
console.log(String(s), s.expose());
```

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code><span class="vael-tok-kw">constructor</span>(value: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">boolean</span> | <span class="vael-tok-kw">null</span>);</code></pre>

Create a branded secret from a scalar value.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">boolean</span> | <span class="vael-tok-kw">null</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { SecretValue } from "vael:config";
console.log(new SecretValue("x").expose());
```

<div class="vael-api-sublabel">Methods</div>

#### SecretValue.expose

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>expose(): <span class="vael-tok-kw">string</span>;</code></pre>

Explicitly reveal the secret text.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { buildConfigSync, map } from "vael:config";
const cfg = buildConfigSync([map({ values: { pw: "x" }, name: "m", secretPaths: ["pw"] })]);
console.log(cfg.getSecret("pw")?.expose());
```

#### SecretValue.reveal

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>reveal(): <span class="vael-tok-kw">string</span>;</code></pre>

Alias of `expose()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { SecretValue } from "vael:config";
console.log(new SecretValue("x").reveal());
```

#### SecretValue.toString

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>toString(): <span class="vael-tok-str">&quot;[REDACTED]&quot;</span>;</code></pre>

Redacted string form.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-str">&quot;[REDACTED]&quot;</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { SecretValue } from "vael:config";
console.log(new SecretValue("x").toString());
```

#### SecretValue.toJSON

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>toJSON(): <span class="vael-tok-str">&quot;[REDACTED]&quot;</span>;</code></pre>

Redacted JSON form.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-str">&quot;[REDACTED]&quot;</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { SecretValue } from "vael:config";
console.log(JSON.stringify(new SecretValue("x")));
```

### ConfigSnapshot

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> ConfigSnapshot {
  get(path: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">undefined</span>;
  tryGet(path: <span class="vael-tok-kw">string</span>, fallback: <a class="vael-type-link" href="#configfallback">ConfigFallback</a>&lt;<span class="vael-tok-kw">string</span>&gt;): <span class="vael-tok-kw">string</span>;
  getValue(path: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">unknown</span>;
  tryValue&lt;T = <span class="vael-tok-kw">unknown</span>&gt;(path: <span class="vael-tok-kw">string</span>, fallback: <a class="vael-type-link" href="#configfallback">ConfigFallback</a>&lt;T&gt;): <span class="vael-tok-kw">unknown</span>;
  require(path: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">unknown</span>;
  has(path: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">boolean</span>;
  getNumber(path: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">undefined</span>;
  tryNumber(path: <span class="vael-tok-kw">string</span>, fallback: <a class="vael-type-link" href="#configfallback">ConfigFallback</a>&lt;<span class="vael-tok-kw">number</span>&gt;): <span class="vael-tok-kw">number</span>;
  getBigInt(path: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">bigint</span> | <span class="vael-tok-kw">undefined</span>;
  tryBigInt(path: <span class="vael-tok-kw">string</span>, fallback: <a class="vael-type-link" href="#configfallback">ConfigFallback</a>&lt;<span class="vael-tok-kw">bigint</span>&gt;): <span class="vael-tok-kw">bigint</span>;
  getBoolean(path: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">boolean</span> | <span class="vael-tok-kw">undefined</span>;
  tryBoolean(path: <span class="vael-tok-kw">string</span>, fallback: <a class="vael-type-link" href="#configfallback">ConfigFallback</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;): <span class="vael-tok-kw">boolean</span>;
  getSecret(path: <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#secretvalue">SecretValue</a> | <span class="vael-tok-kw">undefined</span>;
  trySecret(path: <span class="vael-tok-kw">string</span>, fallback: <a class="vael-type-link" href="#configfallback">ConfigFallback</a>&lt;<a class="vael-type-link" href="#secretvalue">SecretValue</a>&gt;): <a class="vael-type-link" href="#secretvalue">SecretValue</a>;
  keys(prefix?: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span>[];
  toObject(): <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;;
  toJSON(): <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;;
  explain(path: <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#keyexplanation">KeyExplanation</a>;
  child(prefix: <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#configsnapshotchild-1">ConfigSnapshotChild</a>;
  origin(path: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">undefined</span>;
  validate&lt;T&gt;(schema: <a class="vael-type-link" href="#standardschemav1">StandardSchemaV1</a>&lt;<span class="vael-tok-kw">unknown</span>, T&gt; | ((value: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;) =&gt; T)): T;
}</code></pre>

Immutable, frozen configuration snapshot. Dot paths descend nested
maps (`first.second.third`) and arrays by canonical index segment
(`first.0.childOfFirst`, `matrix.0.1`); non-canonical segments such
as `"01"` or `"-1"` and out-of-range indices are absent.

<div class="vael-api-sublabel">Example</div>

```ts
import { buildConfigSync, map } from "vael:config";
const cfg = buildConfigSync([map({ a: 1 })]);
console.log(cfg.has("a"));
```

<div class="vael-api-sublabel">Methods</div>

#### ConfigSnapshot.get

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>get(path: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">undefined</span>;</code></pre>

Strict string read of kind `"string"` or `"datetime"`. Returns
`undefined` when the path is absent; throws
`VAEL_CONFIG_TYPE_ERROR` when present with the wrong type, and
when the value is secret (use `getSecret()`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">undefined</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { buildConfigSync, map } from "vael:config";
const cfg = buildConfigSync([map({ server: { tls: { cert: "pem" } }, servers: [{ host: "a" }] })]);
console.log(cfg.get("server.tls.cert"), cfg.get("servers.0.host"), cfg.get("missing"));
```

#### ConfigSnapshot.tryGet

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>tryGet(path: <span class="vael-tok-kw">string</span>, fallback: <a class="vael-type-link" href="#configfallback">ConfigFallback</a>&lt;<span class="vael-tok-kw">string</span>&gt;): <span class="vael-tok-kw">string</span>;</code></pre>

Strict string read with a fallback evaluated only when absent.
A present key with the wrong type, or a secret key, throws
`VAEL_CONFIG_TYPE_ERROR` and never falls back.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>fallback</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#configfallback">ConfigFallback</a>&lt;<span class="vael-tok-kw">string</span>&gt;</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { buildConfigSync, map } from "vael:config";
const cfg = buildConfigSync([map({ app: {} })]);
console.log(cfg.tryGet("app.env", () => "production"));
```

#### ConfigSnapshot.getValue

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>getValue(path: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">unknown</span>;</code></pre>

Raw materialized value (objects, arrays, and scalars; secret
leaves become `SecretValue`), or `undefined` when absent.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { buildConfigSync, map } from "vael:config";
const cfg = buildConfigSync([map({ servers: [{ host: "a" }] })]);
console.log(cfg.getValue("servers.0.host"), cfg.getValue("servers"));
```

#### ConfigSnapshot.tryValue

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>tryValue&lt;T = <span class="vael-tok-kw">unknown</span>&gt;(path: <span class="vael-tok-kw">string</span>, fallback: <a class="vael-type-link" href="#configfallback">ConfigFallback</a>&lt;T&gt;): <span class="vael-tok-kw">unknown</span>;</code></pre>

Raw materialized value when present, otherwise the fallback.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>fallback</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#configfallback">ConfigFallback</a>&lt;T&gt;</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { buildConfigSync, map } from "vael:config";
const cfg = buildConfigSync([map({ a: 1 })]);
console.log(cfg.tryValue("missing", () => ({ enabled: false })));
```

#### ConfigSnapshot.require

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>require(path: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">unknown</span>;</code></pre>

Read a dot path, throwing `VAEL_CONFIG_NOT_FOUND` when absent.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { buildConfigSync, map } from "vael:config";
const cfg = buildConfigSync([map({ a: 1 })]);
console.log(cfg.require("a"));
```

#### ConfigSnapshot.has

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>has(path: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">boolean</span>;</code></pre>

Whether the dot path exists (including array index paths).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { buildConfigSync, map } from "vael:config";
const cfg = buildConfigSync([map({ servers: [{ host: "a" }] })]);
console.log(cfg.has("servers.0.host"), cfg.has("servers.01.host"), cfg.has("servers.9.host"));
```

#### ConfigSnapshot.getNumber

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>getNumber(path: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">undefined</span>;</code></pre>

Strict number read; `undefined` when absent. Integers outside the
safe JS range throw `VAEL_CONFIG_TYPE_ERROR` (use `getBigInt()`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">undefined</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { buildConfigSync, map } from "vael:config";
const cfg = buildConfigSync([map({ servers: [{ port: 8080 }] })]);
console.log(cfg.getNumber("servers.0.port"));
```

#### ConfigSnapshot.tryNumber

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>tryNumber(path: <span class="vael-tok-kw">string</span>, fallback: <a class="vael-type-link" href="#configfallback">ConfigFallback</a>&lt;<span class="vael-tok-kw">number</span>&gt;): <span class="vael-tok-kw">number</span>;</code></pre>

Strict number read with a fallback used only when absent.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>fallback</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#configfallback">ConfigFallback</a>&lt;<span class="vael-tok-kw">number</span>&gt;</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { buildConfigSync, map } from "vael:config";
const cfg = buildConfigSync([map({ servers: [{ port: 8080 }] })]);
console.log(cfg.tryNumber("servers.0.port", 9090), cfg.tryNumber("servers.9.port", 8080));
```

#### ConfigSnapshot.getBigInt

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>getBigInt(path: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">bigint</span> | <span class="vael-tok-kw">undefined</span>;</code></pre>

Strict bigint read for integer values, exact at any magnitude;
`undefined` when absent.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">bigint</span> | <span class="vael-tok-kw">undefined</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { buildConfigSync, map } from "vael:config";
const cfg = buildConfigSync([map({ big: 42n })]);
console.log(cfg.getBigInt("big"));
```

#### ConfigSnapshot.tryBigInt

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>tryBigInt(path: <span class="vael-tok-kw">string</span>, fallback: <a class="vael-type-link" href="#configfallback">ConfigFallback</a>&lt;<span class="vael-tok-kw">bigint</span>&gt;): <span class="vael-tok-kw">bigint</span>;</code></pre>

Strict bigint read with a fallback used only when absent.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>fallback</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#configfallback">ConfigFallback</a>&lt;<span class="vael-tok-kw">bigint</span>&gt;</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">bigint</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { buildConfigSync, map } from "vael:config";
const cfg = buildConfigSync([map({ big: 42n })]);
console.log(cfg.tryBigInt("big", 0n), cfg.tryBigInt("missing", 7n));
```

#### ConfigSnapshot.getBoolean

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>getBoolean(path: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">boolean</span> | <span class="vael-tok-kw">undefined</span>;</code></pre>

Strict boolean read; `undefined` when absent.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span> | <span class="vael-tok-kw">undefined</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { buildConfigSync, map } from "vael:config";
const cfg = buildConfigSync([map({ debug: true })]);
console.log(cfg.getBoolean("debug"));
```

#### ConfigSnapshot.tryBoolean

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>tryBoolean(path: <span class="vael-tok-kw">string</span>, fallback: <a class="vael-type-link" href="#configfallback">ConfigFallback</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;): <span class="vael-tok-kw">boolean</span>;</code></pre>

Strict boolean read with a fallback used only when absent.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>fallback</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#configfallback">ConfigFallback</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { buildConfigSync, map } from "vael:config";
const cfg = buildConfigSync([map({ debug: true })]);
console.log(cfg.tryBoolean("debug", false), cfg.tryBoolean("missing", true));
```

#### ConfigSnapshot.getSecret

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>getSecret(path: <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#secretvalue">SecretValue</a> | <span class="vael-tok-kw">undefined</span>;</code></pre>

Read any scalar leaf as a branded `SecretValue`;
`undefined` when absent. Throws `VAEL_CONFIG_TYPE_ERROR` when the
present value is not a scalar.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#secretvalue">SecretValue</a> | <span class="vael-tok-kw">undefined</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { buildConfigSync, map } from "vael:config";
const cfg = buildConfigSync([map({ values: { pw: "x" }, name: "m", secretPaths: ["pw"] })]);
console.log(cfg.getSecret("pw")?.expose());
```

#### ConfigSnapshot.trySecret

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>trySecret(path: <span class="vael-tok-kw">string</span>, fallback: <a class="vael-type-link" href="#configfallback">ConfigFallback</a>&lt;<a class="vael-type-link" href="#secretvalue">SecretValue</a>&gt;): <a class="vael-type-link" href="#secretvalue">SecretValue</a>;</code></pre>

Secret read with a branded fallback used only when absent; the
resolved fallback must be a genuine `SecretValue`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>fallback</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#configfallback">ConfigFallback</a>&lt;<a class="vael-type-link" href="#secretvalue">SecretValue</a>&gt;</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#secretvalue">SecretValue</a></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { buildConfigSync, map, SecretValue } from "vael:config";
const cfg = buildConfigSync([map({ pw: "x" })]);
console.log(cfg.trySecret("pw", new SecretValue("changeme")).expose());
```

#### ConfigSnapshot.keys

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>keys(prefix?: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span>[];</code></pre>

Top-level keys, or keys under `prefix`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>prefix</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span>[]</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { buildConfigSync, map } from "vael:config";
const cfg = buildConfigSync([map({ a: 1 })]);
console.log(cfg.keys());
```

#### ConfigSnapshot.toObject

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>toObject(): <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;;</code></pre>

Deep-frozen plain object with secrets replaced by `"[REDACTED]"`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { buildConfigSync, map } from "vael:config";
const cfg = buildConfigSync([map({ a: 1 })]);
console.log(cfg.toObject());
```

#### ConfigSnapshot.toJSON

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>toJSON(): <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;;</code></pre>

Redacted JSON-safe snapshot (same as `toObject()`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { buildConfigSync, map } from "vael:config";
const cfg = buildConfigSync([map({ a: 1 })]);
console.log(JSON.stringify(cfg.toJSON()));
```

#### ConfigSnapshot.explain

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>explain(path: <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#keyexplanation">KeyExplanation</a>;</code></pre>

Provenance for a dot path (including array index paths); never
exposes secret values.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#keyexplanation">KeyExplanation</a></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { buildConfigSync, map } from "vael:config";
const cfg = buildConfigSync([map("m", { servers: [{ host: "a" }] })]);
console.log(cfg.explain("servers.0.host").origin);
```

#### ConfigSnapshot.child

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>child(prefix: <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#configsnapshotchild-1">ConfigSnapshotChild</a>;</code></pre>

Prefixed view of a subtree; all reads delegate with the prefix.
The prefix may be a map or an array element path.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>prefix</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#configsnapshotchild-1">ConfigSnapshotChild</a></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { buildConfigSync, map } from "vael:config";
const cfg = buildConfigSync([map({ first: [{ childOfFirst: "x" }] })]);
console.log(cfg.child("first.0").get("childOfFirst"), cfg.child("first").get("0.childOfFirst"));
```

#### ConfigSnapshot.origin

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>origin(path: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">undefined</span>;</code></pre>

Winning source name for a dot path in the merged tree, or
`undefined` when the path does not exist (including when an
ancestor replacement shadows it).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">undefined</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { buildConfigSync, map } from "vael:config";
const cfg = buildConfigSync([map({ values: { a: 1 }, name: "base" })]);
console.log(cfg.origin("a"));
```

#### ConfigSnapshot.validate

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>validate&lt;T&gt;(schema: <a class="vael-type-link" href="#standardschemav1">StandardSchemaV1</a>&lt;<span class="vael-tok-kw">unknown</span>, T&gt; | ((value: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;) =&gt; T)): T;</code></pre>

Validate this snapshot with a Standard Schema v1 schema (or a
plain validator function), returning the validated value.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>schema</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#standardschemav1">StandardSchemaV1</a>&lt;<span class="vael-tok-kw">unknown</span>, T&gt; | ((value: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;) =&gt; T)</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">T</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { buildConfigSync, map } from "vael:config";
const cfg = buildConfigSync([map({ a: 1 })]);
const schema = { "~standard": { version: 1, vendor: "t", validate: (v) => ({ value: v }) } };
console.log(cfg.validate(schema));
```

### ConfigBuilder

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> ConfigBuilder {
  add(source: <a class="vael-type-link" href="#configsource">ConfigSource</a>): <span class="vael-tok-kw">this</span>;
  addMap(values: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;): <span class="vael-tok-kw">this</span>;
  addMap(options: <a class="vael-type-link" href="#mapoptions">MapOptions</a>): <span class="vael-tok-kw">this</span>;
  addMap(name: <span class="vael-tok-kw">string</span>, values: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;): <span class="vael-tok-kw">this</span>;
  addEnv(): <span class="vael-tok-kw">this</span>;
  addEnv(prefix: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">this</span>;
  addEnv(name: <span class="vael-tok-kw">string</span>, prefix: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">this</span>;
  addEnv(options: <a class="vael-type-link" href="#envoptions">EnvOptions</a>): <span class="vael-tok-kw">this</span>;
  addDotenv(options: <a class="vael-type-link" href="#dotenvsourceoptions">DotenvSourceOptions</a>): <span class="vael-tok-kw">this</span>;
  addDotenv(path: <span class="vael-tok-kw">string</span>, optional?: <span class="vael-tok-kw">boolean</span>): <span class="vael-tok-kw">this</span>;
  addDotenv(name: <span class="vael-tok-kw">string</span>, path: <span class="vael-tok-kw">string</span>, optional?: <span class="vael-tok-kw">boolean</span>): <span class="vael-tok-kw">this</span>;
  addJson(options: <a class="vael-type-link" href="#filesourceoptions">FileSourceOptions</a>): <span class="vael-tok-kw">this</span>;
  addJson(path: <span class="vael-tok-kw">string</span>, optional?: <span class="vael-tok-kw">boolean</span>): <span class="vael-tok-kw">this</span>;
  addJson(name: <span class="vael-tok-kw">string</span>, path: <span class="vael-tok-kw">string</span>, optional?: <span class="vael-tok-kw">boolean</span>): <span class="vael-tok-kw">this</span>;
  addJsonc(options: <a class="vael-type-link" href="#filesourceoptions">FileSourceOptions</a>): <span class="vael-tok-kw">this</span>;
  addJsonc(path: <span class="vael-tok-kw">string</span>, optional?: <span class="vael-tok-kw">boolean</span>): <span class="vael-tok-kw">this</span>;
  addJsonc(name: <span class="vael-tok-kw">string</span>, path: <span class="vael-tok-kw">string</span>, optional?: <span class="vael-tok-kw">boolean</span>): <span class="vael-tok-kw">this</span>;
  addToml(options: <a class="vael-type-link" href="#filesourceoptions">FileSourceOptions</a>): <span class="vael-tok-kw">this</span>;
  addToml(path: <span class="vael-tok-kw">string</span>, optional?: <span class="vael-tok-kw">boolean</span>): <span class="vael-tok-kw">this</span>;
  addToml(name: <span class="vael-tok-kw">string</span>, path: <span class="vael-tok-kw">string</span>, optional?: <span class="vael-tok-kw">boolean</span>): <span class="vael-tok-kw">this</span>;
  addYaml(options: <a class="vael-type-link" href="#filesourceoptions">FileSourceOptions</a>): <span class="vael-tok-kw">this</span>;
  addYaml(path: <span class="vael-tok-kw">string</span>, optional?: <span class="vael-tok-kw">boolean</span>): <span class="vael-tok-kw">this</span>;
  addYaml(name: <span class="vael-tok-kw">string</span>, path: <span class="vael-tok-kw">string</span>, optional?: <span class="vael-tok-kw">boolean</span>): <span class="vael-tok-kw">this</span>;
  addProvider(spec: <a class="vael-type-link" href="#configprovider">ConfigProvider</a>): <span class="vael-tok-kw">this</span>;
  secretPaths(paths: <span class="vael-tok-kw">readonly</span> (<span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[])[]): <span class="vael-tok-kw">this</span>;
  schema(schema: <a class="vael-type-link" href="#standardschemav1">StandardSchemaV1</a>&lt;<span class="vael-tok-kw">unknown</span>, <span class="vael-tok-kw">unknown</span>&gt; | ((value: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;) =&gt; <span class="vael-tok-kw">unknown</span>)): <span class="vael-tok-kw">this</span>;
  maxBytes(n: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">this</span>;
  build(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#configsnapshot">ConfigSnapshot</a>&gt;;
  buildSync(): <a class="vael-type-link" href="#configsnapshot">ConfigSnapshot</a>;
}</code></pre>

Fluent builder for layered configuration builds.

<div class="vael-api-sublabel">Example</div>

```ts
import { createBuilder } from "vael:config";
const cfg = createBuilder()
  .addMap({ server: { port: 8080 } },)
  .buildSync();
console.log(cfg.require("server.port"));
```

<div class="vael-api-sublabel">Methods</div>

#### ConfigBuilder.add

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>add(source: <a class="vael-type-link" href="#configsource">ConfigSource</a>): <span class="vael-tok-kw">this</span>;</code></pre>

Add an already-built source descriptor or custom provider.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>source</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#configsource">ConfigSource</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
createBuilder().add(map({ a: 1 }));
```

#### ConfigBuilder.addMap

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>addMap(values: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;): <span class="vael-tok-kw">this</span>;
addMap(options: <a class="vael-type-link" href="#mapoptions">MapOptions</a>): <span class="vael-tok-kw">this</span>;
addMap(name: <span class="vael-tok-kw">string</span>, values: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;): <span class="vael-tok-kw">this</span>;</code></pre>

Add an in-memory map source from raw values.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>addMap(values)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>values</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>addMap(options)</code></div><p>Add an in-memory map source from <code>MapOptions</code>.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#mapoptions">MapOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 3 — <code>addMap(name, values)</code></div><p>Add an in-memory map source with an explicit name.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>values</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Examples</div>

```ts
createBuilder().addMap({ a: 1 });
```

```ts
createBuilder().addMap({ values: { pw: "x" }, name: "m", secretPaths: ["pw"] });
```

```ts
createBuilder().addMap("defaults", { a: 1 });
```

#### ConfigBuilder.addEnv

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>addEnv(): <span class="vael-tok-kw">this</span>;
addEnv(prefix: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">this</span>;
addEnv(name: <span class="vael-tok-kw">string</span>, prefix: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">this</span>;
addEnv(options: <a class="vael-type-link" href="#envoptions">EnvOptions</a>): <span class="vael-tok-kw">this</span>;</code></pre>

Add an environment source with no arguments.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>addEnv()</code></div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>addEnv(prefix)</code></div><p>Add an environment source restricted to a prefix.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>prefix</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 3 — <code>addEnv(name, prefix)</code></div><p>Add an environment source with an explicit name and prefix.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>prefix</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 4 — <code>addEnv(options)</code></div><p>Add an environment source from options.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#envoptions">EnvOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Examples</div>

```ts
createBuilder().addEnv();
```

```ts
createBuilder().addEnv("APP_");
```

```ts
createBuilder().addEnv("mine", "APP_");
```

```ts
createBuilder().addEnv({ prefix: "APP_" });
```

#### ConfigBuilder.addDotenv

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>addDotenv(options: <a class="vael-type-link" href="#dotenvsourceoptions">DotenvSourceOptions</a>): <span class="vael-tok-kw">this</span>;
addDotenv(path: <span class="vael-tok-kw">string</span>, optional?: <span class="vael-tok-kw">boolean</span>): <span class="vael-tok-kw">this</span>;
addDotenv(name: <span class="vael-tok-kw">string</span>, path: <span class="vael-tok-kw">string</span>, optional?: <span class="vael-tok-kw">boolean</span>): <span class="vael-tok-kw">this</span>;</code></pre>

Add a dotenv file source from options.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>addDotenv(options)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#dotenvsourceoptions">DotenvSourceOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>addDotenv(path, optional?)</code></div><p>Add a dotenv file source by path.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>optional</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 3 — <code>addDotenv(name, path, optional?)</code></div><p>Add a dotenv file source with an explicit name.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>optional</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Examples</div>

```ts
createBuilder().addDotenv({ path: ".env" });
```

```ts
createBuilder().addDotenv(".env", true);
```

```ts
createBuilder().addDotenv("mine", ".env", true);
```

#### ConfigBuilder.addJson

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>addJson(options: <a class="vael-type-link" href="#filesourceoptions">FileSourceOptions</a>): <span class="vael-tok-kw">this</span>;
addJson(path: <span class="vael-tok-kw">string</span>, optional?: <span class="vael-tok-kw">boolean</span>): <span class="vael-tok-kw">this</span>;
addJson(name: <span class="vael-tok-kw">string</span>, path: <span class="vael-tok-kw">string</span>, optional?: <span class="vael-tok-kw">boolean</span>): <span class="vael-tok-kw">this</span>;</code></pre>

Add a JSON file source from options.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>addJson(options)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#filesourceoptions">FileSourceOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>addJson(path, optional?)</code></div><p>Add a JSON file source by path.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>optional</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 3 — <code>addJson(name, path, optional?)</code></div><p>Add a JSON file source with an explicit name.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>optional</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Examples</div>

```ts
createBuilder().addJson({ path: "config.json" });
```

```ts
createBuilder().addJson("config.json", true);
```

```ts
createBuilder().addJson("mine", "config.json", true);
```

#### ConfigBuilder.addJsonc

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>addJsonc(options: <a class="vael-type-link" href="#filesourceoptions">FileSourceOptions</a>): <span class="vael-tok-kw">this</span>;
addJsonc(path: <span class="vael-tok-kw">string</span>, optional?: <span class="vael-tok-kw">boolean</span>): <span class="vael-tok-kw">this</span>;
addJsonc(name: <span class="vael-tok-kw">string</span>, path: <span class="vael-tok-kw">string</span>, optional?: <span class="vael-tok-kw">boolean</span>): <span class="vael-tok-kw">this</span>;</code></pre>

Add a JSONC file source from options.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>addJsonc(options)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#filesourceoptions">FileSourceOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>addJsonc(path, optional?)</code></div><p>Add a JSONC file source by path.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>optional</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 3 — <code>addJsonc(name, path, optional?)</code></div><p>Add a JSONC file source with an explicit name.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>optional</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Examples</div>

```ts
createBuilder().addJsonc({ path: "config.jsonc" });
```

```ts
createBuilder().addJsonc("config.jsonc", true);
```

```ts
createBuilder().addJsonc("mine", "config.jsonc", true);
```

#### ConfigBuilder.addToml

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>addToml(options: <a class="vael-type-link" href="#filesourceoptions">FileSourceOptions</a>): <span class="vael-tok-kw">this</span>;
addToml(path: <span class="vael-tok-kw">string</span>, optional?: <span class="vael-tok-kw">boolean</span>): <span class="vael-tok-kw">this</span>;
addToml(name: <span class="vael-tok-kw">string</span>, path: <span class="vael-tok-kw">string</span>, optional?: <span class="vael-tok-kw">boolean</span>): <span class="vael-tok-kw">this</span>;</code></pre>

Add a TOML file source from options.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>addToml(options)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#filesourceoptions">FileSourceOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>addToml(path, optional?)</code></div><p>Add a TOML file source by path.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>optional</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 3 — <code>addToml(name, path, optional?)</code></div><p>Add a TOML file source with an explicit name.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>optional</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Examples</div>

```ts
createBuilder().addToml({ path: "config.toml" });
```

```ts
createBuilder().addToml("config.toml", true);
```

```ts
createBuilder().addToml("mine", "config.toml", true);
```

#### ConfigBuilder.addYaml

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>addYaml(options: <a class="vael-type-link" href="#filesourceoptions">FileSourceOptions</a>): <span class="vael-tok-kw">this</span>;
addYaml(path: <span class="vael-tok-kw">string</span>, optional?: <span class="vael-tok-kw">boolean</span>): <span class="vael-tok-kw">this</span>;
addYaml(name: <span class="vael-tok-kw">string</span>, path: <span class="vael-tok-kw">string</span>, optional?: <span class="vael-tok-kw">boolean</span>): <span class="vael-tok-kw">this</span>;</code></pre>

Add a YAML file source from options.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>addYaml(options)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#filesourceoptions">FileSourceOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>addYaml(path, optional?)</code></div><p>Add a YAML file source by path.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>optional</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 3 — <code>addYaml(name, path, optional?)</code></div><p>Add a YAML file source with an explicit name.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>optional</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Examples</div>

```ts
createBuilder().addYaml({ path: "config.yaml" });
```

```ts
createBuilder().addYaml("config.yaml", true);
```

```ts
createBuilder().addYaml("mine", "config.yaml", true);
```

#### ConfigBuilder.addProvider

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>addProvider(spec: <a class="vael-type-link" href="#configprovider">ConfigProvider</a>): <span class="vael-tok-kw">this</span>;</code></pre>

Add a custom provider (validated via `defineProvider`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>spec</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#configprovider">ConfigProvider</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
createBuilder().addProvider({ name: "p", loadSync: () => ({}) });
```

#### ConfigBuilder.secretPaths

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>secretPaths(paths: <span class="vael-tok-kw">readonly</span> (<span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[])[]): <span class="vael-tok-kw">this</span>;</code></pre>

Set global secret dot paths (or `prefix.*` patterns).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>paths</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> (<span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[])[]</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
createBuilder().secretPaths(["password"]);
```

#### ConfigBuilder.schema

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>schema(schema: <a class="vael-type-link" href="#standardschemav1">StandardSchemaV1</a>&lt;<span class="vael-tok-kw">unknown</span>, <span class="vael-tok-kw">unknown</span>&gt; | ((value: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;) =&gt; <span class="vael-tok-kw">unknown</span>)): <span class="vael-tok-kw">this</span>;</code></pre>

Set a Standard Schema v1 (or function) validator applied on build.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>schema</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#standardschemav1">StandardSchemaV1</a>&lt;<span class="vael-tok-kw">unknown</span>, <span class="vael-tok-kw">unknown</span>&gt; | ((value: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;) =&gt; <span class="vael-tok-kw">unknown</span>)</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
createBuilder().schema(mySchema);
```

#### ConfigBuilder.maxBytes

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>maxBytes(n: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">this</span>;</code></pre>

Set the default per-source byte ceiling for file sources.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>n</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
createBuilder().maxBytes(1024 * 1024);
```

#### ConfigBuilder.build

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>build(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#configsnapshot">ConfigSnapshot</a>&gt;;</code></pre>

Asynchronously build the configured sources.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#configsnapshot">ConfigSnapshot</a>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
await createBuilder().addMap({ a: 1 }).build();
```

#### ConfigBuilder.buildSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>buildSync(): <a class="vael-type-link" href="#configsnapshot">ConfigSnapshot</a>;</code></pre>

Synchronously build the configured sources.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#configsnapshot">ConfigSnapshot</a></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
createBuilder().addMap({ a: 1 }).buildSync();
```

## Interfaces

### ConfigProviderContext

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> ConfigProviderContext {
  <span class="vael-tok-kw">readonly</span> name: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> index: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> sourceIndex: <span class="vael-tok-kw">number</span>;
}</code></pre>

Context passed to a custom provider's `load`/`loadSync`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>name</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Provider name.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>index</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Zero-based position in the sources array.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>sourceIndex</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Alias of <code>index</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr></tbody></table></div>

### ConfigProvider

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> ConfigProvider {
  <span class="vael-tok-kw">readonly</span> name: <span class="vael-tok-kw">string</span>;
  load?(ctx: <a class="vael-type-link" href="#configprovidercontext">ConfigProviderContext</a>): <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;&gt;;
  loadSync?(ctx: <a class="vael-type-link" href="#configprovidercontext">ConfigProviderContext</a>): <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;;
  <span class="vael-tok-kw">readonly</span> secretPaths?: <span class="vael-tok-kw">readonly</span> (<span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[])[];
  <span class="vael-tok-kw">readonly</span> optional?: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">readonly</span> secret?: <span class="vael-tok-kw">boolean</span>;
}</code></pre>

A community custom configuration provider.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>name</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Unique, non-empty provider name.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>secretPaths</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> (<span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[])[]</code></td><td>Dot paths (or <code>prefix.*</code> patterns) from this provider to mark secret.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>optional</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>When true, a failing provider contributes an empty source.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>secret</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Alias hooks accepted for parity with provider specs.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### ConfigProvider.load

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>load?(ctx: <a class="vael-type-link" href="#configprovidercontext">ConfigProviderContext</a>): <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;&gt;;</code></pre>

Async load used by `buildConfig`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>ctx</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#configprovidercontext">ConfigProviderContext</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { buildConfig } from "vael:config";
const cfg = await buildConfig({ sources: [{ name: "p", load: async () => ({ a: 1 }) }] });
console.log(cfg.require("a"));
```

#### ConfigProvider.loadSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>loadSync?(ctx: <a class="vael-type-link" href="#configprovidercontext">ConfigProviderContext</a>): <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;;</code></pre>

Synchronous load used by `buildConfigSync` (and by `buildConfig`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>ctx</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#configprovidercontext">ConfigProviderContext</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { buildConfigSync } from "vael:config";
const cfg = buildConfigSync({ sources: [{ name: "p", loadSync: () => ({ a: 1 }) }] });
console.log(cfg.require("a"));
```

### SourceSecurityOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> SourceSecurityOptions {
  <span class="vael-tok-kw">readonly</span> secret?: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">readonly</span> secretPaths?: <span class="vael-tok-kw">readonly</span> (<span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[])[];
}</code></pre>

Common security options shared by source helpers.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>secret</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Mark every leaf from this source as secret.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>secretPaths</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> (<span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[])[]</code></td><td>Dot paths (or <code>prefix.*</code> patterns) to mark secret.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr></tbody></table></div>

### MapOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> MapOptions <span class="vael-tok-kw">extends</span> <a class="vael-type-link" href="#sourcesecurityoptions">SourceSecurityOptions</a> {
  <span class="vael-tok-kw">readonly</span> name?: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> values: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;;
}</code></pre>

Options form of `map`: `map({ values, name?, secret?, secretPaths? })`.
Disambiguation: a one-argument plain object whose own keys are solely
from `{ values, name, secret, secretPaths }` with a plain-object
`values` is interpreted as `MapOptions`; otherwise it is raw data with
the default name `"map"`. To pass raw config data whose top-level key
is literally `"values"` (with no other non-option keys), pass
`map("my-name", { values: { ... } })` or
`map({ values: { values: { ... } } })`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>name</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Source name (default <code>&quot;map&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>values</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;</code></td><td>The configuration values.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr></tbody></table></div>

### EnvOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> EnvOptions <span class="vael-tok-kw">extends</span> <a class="vael-type-link" href="#sourcesecurityoptions">SourceSecurityOptions</a> {
  <span class="vael-tok-kw">readonly</span> name?: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> prefix?: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> separator?: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> flat?: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">readonly</span> case?: <span class="vael-tok-str">&quot;preserve&quot;</span> | <span class="vael-tok-str">&quot;lower&quot;</span> | <span class="vael-tok-str">&quot;upper&quot;</span>;
  <span class="vael-tok-kw">readonly</span> vars?: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span>&gt;;
  <span class="vael-tok-kw">readonly</span> allow?: <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[];
  <span class="vael-tok-kw">readonly</span> allowlist?: <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[];
}</code></pre>

Options for `env`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>name</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Source name (default <code>&quot;env&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>prefix</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Only variables starting with this prefix (removed before mapping).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>separator</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Key separator splitting variables into nested maps.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>flat</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Keep the whole remainder as one literal key.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>case</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;preserve&quot;</span> | <span class="vael-tok-str">&quot;lower&quot;</span> | <span class="vael-tok-str">&quot;upper&quot;</span></code></td><td>Case policy for key components.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>vars</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span>&gt;</code></td><td>Explicit variables; defaults to the host environment (Cargo feature <code>config-env</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>allow</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[]</code></td><td>Allowlist of original variable names.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>allowlist</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[]</code></td><td>Alias of <code>allow</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr></tbody></table></div>

### FileSourceOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> FileSourceOptions <span class="vael-tok-kw">extends</span> <a class="vael-type-link" href="#sourcesecurityoptions">SourceSecurityOptions</a> {
  <span class="vael-tok-kw">readonly</span> name?: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> path: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> optional?: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">readonly</span> maxBytes?: <span class="vael-tok-kw">number</span>;
}</code></pre>

Options for file-backed sources.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>name</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Source name.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>path</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>File path (Cargo feature per format, e.g. <code>config-json</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>optional</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Missing file becomes an empty source when true.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>maxBytes</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Per-source byte ceiling (default 4 MiB, max 16 MiB).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr></tbody></table></div>

### DotenvSourceOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> DotenvSourceOptions <span class="vael-tok-kw">extends</span> <a class="vael-type-link" href="#filesourceoptions">FileSourceOptions</a> {
  <span class="vael-tok-kw">readonly</span> prefix?: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> separator?: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> flat?: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">readonly</span> env?: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span>&gt;;
  <span class="vael-tok-kw">readonly</span> vars?: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span>&gt;;
  <span class="vael-tok-kw">readonly</span> interpolate?: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">readonly</span> noInterpolate?: <span class="vael-tok-kw">boolean</span>;
}</code></pre>

Options for `dotenvFile`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>prefix</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Strip this prefix from keys.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>separator</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Key separator.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>flat</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Keep keys flat.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>env</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span>&gt;</code></td><td>Explicit interpolation environment; defaults to the host environment.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>vars</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span>&gt;</code></td><td>Alias of <code>env</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>interpolate</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Expand <code>${VAR}</code> references in values (default <code>true</code>). Conflicts with <code>noInterpolate</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>noInterpolate</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Disable <code>${VAR}</code> expansion entirely. Conflicts with <code>interpolate</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr></tbody></table></div>

### BuildConfigOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> BuildConfigOptions {
  <span class="vael-tok-kw">readonly</span> sources: <span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#configsource">ConfigSource</a>[];
  <span class="vael-tok-kw">readonly</span> secretPaths?: <span class="vael-tok-kw">readonly</span> (<span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[])[];
  <span class="vael-tok-kw">readonly</span> schema?: <a class="vael-type-link" href="#standardschemav1">StandardSchemaV1</a>&lt;<span class="vael-tok-kw">unknown</span>, <span class="vael-tok-kw">unknown</span>&gt; | ((value: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;) =&gt; <span class="vael-tok-kw">unknown</span>);
  <span class="vael-tok-kw">readonly</span> maxBytes?: <span class="vael-tok-kw">number</span>;
}</code></pre>

Options for `buildConfig` / `buildConfigSync`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>sources</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#configsource">ConfigSource</a>[]</code></td><td>Sources in ascending precedence (later wins).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>secretPaths</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> (<span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[])[]</code></td><td>Dot paths (or <code>prefix.*</code> patterns) across all sources to mark secret.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>schema</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#standardschemav1">StandardSchemaV1</a>&lt;<span class="vael-tok-kw">unknown</span>, <span class="vael-tok-kw">unknown</span>&gt; | ((value: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;) =&gt; <span class="vael-tok-kw">unknown</span>)</code></td><td>Standard Schema v1 validator applied to the snapshot.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>maxBytes</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Default per-source byte ceiling applied to file sources lacking one.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr></tbody></table></div>

### StandardSchemaV1

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> StandardSchemaV1&lt;Input = <span class="vael-tok-kw">unknown</span>, Output = Input&gt; {
  <span class="vael-tok-kw">readonly</span> <span class="vael-tok-str">&quot;~standard&quot;</span>: {
      <span class="vael-tok-kw">readonly</span> version: <span class="vael-tok-num">1</span>;
      <span class="vael-tok-kw">readonly</span> vendor: <span class="vael-tok-kw">string</span>;
      validate(value: <span class="vael-tok-kw">unknown</span>):
        | { <span class="vael-tok-kw">readonly</span> value: Output }
        | { <span class="vael-tok-kw">readonly</span> issues: <span class="vael-tok-kw">readonly</span> { <span class="vael-tok-kw">readonly</span> message: <span class="vael-tok-kw">string</span>; <span class="vael-tok-kw">readonly</span> path?: <span class="vael-tok-kw">readonly</span> (<span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span> | { <span class="vael-tok-kw">readonly</span> key: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span> })[] }[] };
    };
}</code></pre>

Minimal Standard Schema v1 shape (Zod, Valibot, ArkType, …).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>&quot;~standard&quot;</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline">{
      <span class="vael-tok-kw">readonly</span> version: <span class="vael-tok-num">1</span>;
      <span class="vael-tok-kw">readonly</span> vendor: <span class="vael-tok-kw">string</span>;
      validate(value: <span class="vael-tok-kw">unknown</span>):
        | { <span class="vael-tok-kw">readonly</span> value: Output }
        | { <span class="vael-tok-kw">readonly</span> issues: <span class="vael-tok-kw">readonly</span> { <span class="vael-tok-kw">readonly</span> message: <span class="vael-tok-kw">string</span>; <span class="vael-tok-kw">readonly</span> path?: <span class="vael-tok-kw">readonly</span> (<span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span> | { <span class="vael-tok-kw">readonly</span> key: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">number</span> })[] }[] };
    }</code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr></tbody></table></div>

### ConfigLayerTrace

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> ConfigLayerTrace {
  <span class="vael-tok-kw">readonly</span> source: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> name: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> sourceIndex: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> index: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> active: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">readonly</span> secret: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">readonly</span> valueType: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> preview?: <span class="vael-tok-kw">string</span>;
}</code></pre>

One layer of an `explain()` trace.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>source</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Source name.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>name</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Alias of <code>source</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>sourceIndex</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Zero-based source position.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>index</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Alias of <code>sourceIndex</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>active</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether this layer provides the winning value.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>secret</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether this layer's value is secret (preview is redacted).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>valueType</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Value type name.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>preview</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Redacted preview; never a secret value.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr></tbody></table></div>

### KeyExplanation

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> KeyExplanation {
  <span class="vael-tok-kw">readonly</span> path: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> exists: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">readonly</span> origin?: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> originIndex?: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> secret: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">readonly</span> valueType?: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> layers: <span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#configlayertrace">ConfigLayerTrace</a>[];
}</code></pre>

Provenance explanation for one dot path.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>path</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Queried path.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>exists</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether the path exists in the merged snapshot.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>origin</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Winning source name.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>originIndex</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Winning source index, when present.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>secret</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether the winning value is secret.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>valueType</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Merged value type, when present.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>layers</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#configlayertrace">ConfigLayerTrace</a>[]</code></td><td>Per-source layers in precedence order.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr></tbody></table></div>

### ConfigSnapshotChild

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> ConfigSnapshotChild {
  get(path: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">undefined</span>;
  tryGet(path: <span class="vael-tok-kw">string</span>, fallback: <a class="vael-type-link" href="#configfallback">ConfigFallback</a>&lt;<span class="vael-tok-kw">string</span>&gt;): <span class="vael-tok-kw">string</span>;
  getValue(path: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">unknown</span>;
  tryValue&lt;T = <span class="vael-tok-kw">unknown</span>&gt;(path: <span class="vael-tok-kw">string</span>, fallback: <a class="vael-type-link" href="#configfallback">ConfigFallback</a>&lt;T&gt;): <span class="vael-tok-kw">unknown</span>;
  require(path: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">unknown</span>;
  has(path: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">boolean</span>;
  getNumber(path: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">undefined</span>;
  tryNumber(path: <span class="vael-tok-kw">string</span>, fallback: <a class="vael-type-link" href="#configfallback">ConfigFallback</a>&lt;<span class="vael-tok-kw">number</span>&gt;): <span class="vael-tok-kw">number</span>;
  getBigInt(path: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">bigint</span> | <span class="vael-tok-kw">undefined</span>;
  tryBigInt(path: <span class="vael-tok-kw">string</span>, fallback: <a class="vael-type-link" href="#configfallback">ConfigFallback</a>&lt;<span class="vael-tok-kw">bigint</span>&gt;): <span class="vael-tok-kw">bigint</span>;
  getBoolean(path: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">boolean</span> | <span class="vael-tok-kw">undefined</span>;
  tryBoolean(path: <span class="vael-tok-kw">string</span>, fallback: <a class="vael-type-link" href="#configfallback">ConfigFallback</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;): <span class="vael-tok-kw">boolean</span>;
  getSecret(path: <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#secretvalue">SecretValue</a> | <span class="vael-tok-kw">undefined</span>;
  trySecret(path: <span class="vael-tok-kw">string</span>, fallback: <a class="vael-type-link" href="#configfallback">ConfigFallback</a>&lt;<a class="vael-type-link" href="#secretvalue">SecretValue</a>&gt;): <a class="vael-type-link" href="#secretvalue">SecretValue</a>;
  keys(prefix?: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span>[];
  origin(path: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">undefined</span>;
  explain(path: <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#keyexplanation">KeyExplanation</a>;
  child(path: <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#configsnapshotchild-1">ConfigSnapshotChild</a>;
  toObject(): <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;;
  toJSON(): <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;;
  validate&lt;T&gt;(schema: <a class="vael-type-link" href="#standardschemav1">StandardSchemaV1</a>&lt;<span class="vael-tok-kw">unknown</span>, T&gt; | ((value: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;) =&gt; T)): T;
  toString(): <span class="vael-tok-kw">string</span>;
}</code></pre>

A prefixed view of a snapshot subtree, returned by `child(prefix)`.
All reads are relative to the prefix; secrecy and provenance are
inherited from the parent snapshot. The prefix may name a map or an
array element (for example `"servers.0"`), and relative paths may
descend through arrays by canonical index segments.

<div class="vael-api-sublabel">Methods</div>

#### ConfigSnapshotChild.get

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>get(path: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">undefined</span>;</code></pre>

Strict string read of kind `"string"` or `"datetime"`. Returns
`undefined` when absent; throws `VAEL_CONFIG_TYPE_ERROR` when the
key is present with the wrong type or is secret.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">undefined</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
cfg.child("server").get("host");
cfg.child("first").get("0.childOfFirst");
```

#### ConfigSnapshotChild.tryGet

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>tryGet(path: <span class="vael-tok-kw">string</span>, fallback: <a class="vael-type-link" href="#configfallback">ConfigFallback</a>&lt;<span class="vael-tok-kw">string</span>&gt;): <span class="vael-tok-kw">string</span>;</code></pre>

Strict string read with a fallback used only when absent.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>fallback</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#configfallback">ConfigFallback</a>&lt;<span class="vael-tok-kw">string</span>&gt;</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
cfg.child("server").tryGet("host", () => "localhost");
```

#### ConfigSnapshotChild.getValue

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>getValue(path: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">unknown</span>;</code></pre>

Raw materialized value (secret leaves as `SecretValue`), or
`undefined` when absent.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
cfg.child("server").getValue("tls");
```

#### ConfigSnapshotChild.tryValue

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>tryValue&lt;T = <span class="vael-tok-kw">unknown</span>&gt;(path: <span class="vael-tok-kw">string</span>, fallback: <a class="vael-type-link" href="#configfallback">ConfigFallback</a>&lt;T&gt;): <span class="vael-tok-kw">unknown</span>;</code></pre>

Raw materialized value when present, otherwise the fallback.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>fallback</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#configfallback">ConfigFallback</a>&lt;T&gt;</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
cfg.child("server").tryValue("tls", { enabled: false });
```

#### ConfigSnapshotChild.require

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>require(path: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">unknown</span>;</code></pre>

Read a relative dot path or throw `VAEL_CONFIG_NOT_FOUND`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
cfg.child("server").require("host");
```

#### ConfigSnapshotChild.has

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>has(path: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">boolean</span>;</code></pre>

Whether a relative dot path exists.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
cfg.child("server").has("host");
```

#### ConfigSnapshotChild.getNumber

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>getNumber(path: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">undefined</span>;</code></pre>

Strict number read; `undefined` when absent.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">undefined</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
cfg.child("server").getNumber("port");
```

#### ConfigSnapshotChild.tryNumber

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>tryNumber(path: <span class="vael-tok-kw">string</span>, fallback: <a class="vael-type-link" href="#configfallback">ConfigFallback</a>&lt;<span class="vael-tok-kw">number</span>&gt;): <span class="vael-tok-kw">number</span>;</code></pre>

Strict number read with a fallback used only when absent.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>fallback</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#configfallback">ConfigFallback</a>&lt;<span class="vael-tok-kw">number</span>&gt;</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
cfg.child("server").tryNumber("port", 8080);
```

#### ConfigSnapshotChild.getBigInt

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>getBigInt(path: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">bigint</span> | <span class="vael-tok-kw">undefined</span>;</code></pre>

Strict bigint read; `undefined` when absent.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">bigint</span> | <span class="vael-tok-kw">undefined</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
cfg.child("server").getBigInt("port");
```

#### ConfigSnapshotChild.tryBigInt

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>tryBigInt(path: <span class="vael-tok-kw">string</span>, fallback: <a class="vael-type-link" href="#configfallback">ConfigFallback</a>&lt;<span class="vael-tok-kw">bigint</span>&gt;): <span class="vael-tok-kw">bigint</span>;</code></pre>

Strict bigint read with a fallback used only when absent.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>fallback</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#configfallback">ConfigFallback</a>&lt;<span class="vael-tok-kw">bigint</span>&gt;</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">bigint</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
cfg.child("server").tryBigInt("port", 8080n);
```

#### ConfigSnapshotChild.getBoolean

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>getBoolean(path: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">boolean</span> | <span class="vael-tok-kw">undefined</span>;</code></pre>

Strict boolean read; `undefined` when absent.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span> | <span class="vael-tok-kw">undefined</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
cfg.child("server").getBoolean("enabled");
```

#### ConfigSnapshotChild.tryBoolean

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>tryBoolean(path: <span class="vael-tok-kw">string</span>, fallback: <a class="vael-type-link" href="#configfallback">ConfigFallback</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;): <span class="vael-tok-kw">boolean</span>;</code></pre>

Strict boolean read with a fallback used only when absent.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>fallback</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#configfallback">ConfigFallback</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
cfg.child("server").tryBoolean("enabled", false);
```

#### ConfigSnapshotChild.getSecret

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>getSecret(path: <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#secretvalue">SecretValue</a> | <span class="vael-tok-kw">undefined</span>;</code></pre>

Read a relative path as a branded `SecretValue`;
`undefined` when absent.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#secretvalue">SecretValue</a> | <span class="vael-tok-kw">undefined</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
cfg.child("server").getSecret("password")?.expose();
```

#### ConfigSnapshotChild.trySecret

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>trySecret(path: <span class="vael-tok-kw">string</span>, fallback: <a class="vael-type-link" href="#configfallback">ConfigFallback</a>&lt;<a class="vael-type-link" href="#secretvalue">SecretValue</a>&gt;): <a class="vael-type-link" href="#secretvalue">SecretValue</a>;</code></pre>

Secret read with a branded fallback used only when absent.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>fallback</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#configfallback">ConfigFallback</a>&lt;<a class="vael-type-link" href="#secretvalue">SecretValue</a>&gt;</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#secretvalue">SecretValue</a></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { SecretValue } from "vael:config";
cfg.child("server").trySecret("password", new SecretValue("changeme"));
```

#### ConfigSnapshotChild.keys

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>keys(prefix?: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span>[];</code></pre>

Keys under a relative prefix (or this child).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>prefix</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span>[]</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
cfg.child("server").keys();
```

#### ConfigSnapshotChild.origin

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>origin(path: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">undefined</span>;</code></pre>

Winning source name for a relative path, when present.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">undefined</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
cfg.child("server").origin("host");
```

#### ConfigSnapshotChild.explain

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>explain(path: <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#keyexplanation">KeyExplanation</a>;</code></pre>

Provenance for a relative path.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#keyexplanation">KeyExplanation</a></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
cfg.child("server").explain("host").origin;
```

#### ConfigSnapshotChild.child

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>child(path: <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#configsnapshotchild-1">ConfigSnapshotChild</a>;</code></pre>

Deeper prefixed view.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#configsnapshotchild-1">ConfigSnapshotChild</a></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
cfg.child("server").child("tls").get("cert");
```

#### ConfigSnapshotChild.toObject

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>toObject(): <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;;</code></pre>

Redacted plain object (or array) for this subtree.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
cfg.child("server").toObject();
```

#### ConfigSnapshotChild.toJSON

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>toJSON(): <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;;</code></pre>

Redacted JSON-safe subtree (same as `toObject()`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
JSON.stringify(cfg.child("server").toJSON());
```

#### ConfigSnapshotChild.validate

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>validate&lt;T&gt;(schema: <a class="vael-type-link" href="#standardschemav1">StandardSchemaV1</a>&lt;<span class="vael-tok-kw">unknown</span>, T&gt; | ((value: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;) =&gt; T)): T;</code></pre>

Validate this subtree with a Standard Schema v1 schema.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>schema</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#standardschemav1">StandardSchemaV1</a>&lt;<span class="vael-tok-kw">unknown</span>, T&gt; | ((value: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;) =&gt; T)</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">T</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
cfg.child("server").validate(schema);
```

#### ConfigSnapshotChild.toString

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>toString(): <span class="vael-tok-kw">string</span>;</code></pre>

Safe redacted string form; never exposes secret values.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
String(cfg.child("server"));
```

## Type Aliases

### ConfigErrorCode

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> ConfigErrorCode =
  | <span class="vael-tok-str">&quot;VAEL_CONFIG_INVALID_OPTION&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_CONFIG_NOT_FOUND&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_CONFIG_PARSE_ERROR&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_CONFIG_PROVIDER_ERROR&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_CONFIG_PROVIDER_DISABLED&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_CONFIG_ASYNC_PROVIDER&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_CONFIG_VALIDATION_ERROR&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_CONFIG_LIMIT&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_CONFIG_TYPE_ERROR&quot;</span>;</code></pre>

Stable `ConfigError` codes.

### ConfigFallback

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> ConfigFallback&lt;T&gt; = T | (() =&gt; T);</code></pre>

A fallback for a `try*` read: a plain value, or a lazy factory that
is invoked only when the requested key is absent.

<div class="vael-api-sublabel">Example</div>

```ts
import { buildConfigSync, map } from "vael:config";
const cfg = buildConfigSync([map({ a: 1 })]);
console.log(cfg.tryGet("missing", () => "fallback"));
```

### ConfigSource

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> ConfigSource =
  | ReturnType&lt;<span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#map">map</a>&gt;
  | ReturnType&lt;<span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#env">env</a>&gt;
  | ReturnType&lt;<span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#dotenvfile">dotenvFile</a>&gt;
  | ReturnType&lt;<span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#jsonfile">jsonFile</a>&gt;
  | ReturnType&lt;<span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#jsoncfile">jsoncFile</a>&gt;
  | ReturnType&lt;<span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#tomlfile">tomlFile</a>&gt;
  | ReturnType&lt;<span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#yamlfile">yamlFile</a>&gt;
  | <a class="vael-type-link" href="#configprovider">ConfigProvider</a>
  | import(<span class="vael-tok-str">&quot;vael:config/keepass&quot;</span>).KeepassSourceDescriptor;</code></pre>

A built-in source descriptor or a custom provider.
