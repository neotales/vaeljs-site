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

Available in `vjs` (`vaeljs`) and `vjs-lite` (`vaeljs-lite`).

Reload/watch support is a post-alpha.19 follow-up; snapshots are
immutable once loaded.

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
import { loadConfigSync, mapSource } from "vael:config";

const cfg = loadConfigSync({ sources: [mapSource({ server: { port: 8080 } })] });
console.log(cfg.require("server.port"));
```

<div class="vael-api-toc">
<div class="vael-api-toc-title">API Symbols</div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Functions (11)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#mapsource"><div class="vael-api-toc-name"><code>mapSource</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">In-memory map source (always compiled in).</div></a>
<a class="vael-api-toc-item" href="#envsource"><div class="vael-api-toc-name"><code>envSource</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">Environment source (Cargo feature <code>config-env</code>).</div></a>
<a class="vael-api-toc-item" href="#dotenvsource"><div class="vael-api-toc-name"><code>dotenvSource</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">Dotenv file source (Cargo feature <code>config-dotenv</code>).</div></a>
<a class="vael-api-toc-item" href="#jsonsource"><div class="vael-api-toc-name"><code>jsonSource</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">JSON file source (Cargo feature <code>config-json</code>).</div></a>
<a class="vael-api-toc-item" href="#jsoncsource"><div class="vael-api-toc-name"><code>jsoncSource</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">JSONC file source (Cargo feature <code>config-jsonc</code>).</div></a>
<a class="vael-api-toc-item" href="#tomlsource"><div class="vael-api-toc-name"><code>tomlSource</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">TOML file source (Cargo feature <code>config-toml</code>).</div></a>
<a class="vael-api-toc-item" href="#yamlsource"><div class="vael-api-toc-name"><code>yamlSource</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">YAML file source (Cargo feature <code>config-yaml</code>).</div></a>
<a class="vael-api-toc-item" href="#defineprovider"><div class="vael-api-toc-name"><code>defineProvider</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">Validate and freeze a custom provider spec.</div></a>
<a class="vael-api-toc-item" href="#loadconfig"><div class="vael-api-toc-name"><code>loadConfig</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">Asynchronously load layered sources into a snapshot. Supports async and sync custom providers.</div></a>
<a class="vael-api-toc-item" href="#loadconfigsync"><div class="vael-api-toc-name"><code>loadConfigSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">Synchronously load layered sources. Throws <code>VAEL_CONFIG_ASYNC_PROVIDER</code> when a custom provider only implements async <code>load</code>.</div></a>
<a class="vael-api-toc-item" href="#createbuilder"><div class="vael-api-toc-name"><code>createBuilder</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">Create a new <code>ConfigBuilder</code>.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Classes (4)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#configerror"><div class="vael-api-toc-name"><code>ConfigError</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">Sanitized configuration error. Messages never contain secret values.</div></a>
<a class="vael-api-toc-item" href="#secretvalue"><div class="vael-api-toc-name"><code>SecretValue</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">Branded, redacted handle for a secret configuration value.</div></a>
<a class="vael-api-toc-item" href="#configsnapshot"><div class="vael-api-toc-name"><code>ConfigSnapshot</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">Immutable, frozen configuration snapshot.</div></a>
<a class="vael-api-toc-item" href="#configbuilder"><div class="vael-api-toc-name"><code>ConfigBuilder</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">Fluent builder for layered configuration loads.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Interfaces (12)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#configprovidercontext"><div class="vael-api-toc-name"><code>ConfigProviderContext</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">Context passed to a custom provider's <code>load</code>/<code>loadSync</code>.</div></a>
<a class="vael-api-toc-item" href="#configprovider"><div class="vael-api-toc-name"><code>ConfigProvider</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">A community custom configuration provider.</div></a>
<a class="vael-api-toc-item" href="#sourcesecurityoptions"><div class="vael-api-toc-name"><code>SourceSecurityOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">Common security options shared by source helpers.</div></a>
<a class="vael-api-toc-item" href="#mapsourceoptions"><div class="vael-api-toc-name"><code>MapSourceOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">Options for <code>mapSource</code>.</div></a>
<a class="vael-api-toc-item" href="#envsourceoptions"><div class="vael-api-toc-name"><code>EnvSourceOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">Options for <code>envSource</code>.</div></a>
<a class="vael-api-toc-item" href="#filesourceoptions"><div class="vael-api-toc-name"><code>FileSourceOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">Options for file-backed sources.</div></a>
<a class="vael-api-toc-item" href="#dotenvsourceoptions"><div class="vael-api-toc-name"><code>DotenvSourceOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">Options for <code>dotenvSource</code>.</div></a>
<a class="vael-api-toc-item" href="#loadconfigoptions"><div class="vael-api-toc-name"><code>LoadConfigOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">Options for <code>loadConfig</code> / <code>loadConfigSync</code>.</div></a>
<a class="vael-api-toc-item" href="#standardschemav1"><div class="vael-api-toc-name"><code>StandardSchemaV1</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">Minimal Standard Schema v1 shape (Zod, Valibot, ArkType, …).</div></a>
<a class="vael-api-toc-item" href="#configlayertrace"><div class="vael-api-toc-name"><code>ConfigLayerTrace</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">One layer of an <code>explain()</code> trace.</div></a>
<a class="vael-api-toc-item" href="#keyexplanation"><div class="vael-api-toc-name"><code>KeyExplanation</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">Provenance explanation for one dot path.</div></a>
<a class="vael-api-toc-item" href="#configsnapshotchild-1"><div class="vael-api-toc-name"><code>ConfigSnapshotChild</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">A prefixed view of a snapshot subtree, returned by <code>child(prefix)</code>. All reads are relative to the prefix; secrecy and provenance are inhe...</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Type Aliases (2)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#configerrorcode"><div class="vael-api-toc-name"><code>ConfigErrorCode</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">Stable <code>ConfigError</code> codes.</div></a>
<a class="vael-api-toc-item" href="#configsource"><div class="vael-api-toc-name"><code>ConfigSource</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">A built-in source descriptor or a custom provider.</div></a>
</div></div>
</div>

## Functions

### mapSource

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> mapSource(data: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;, opts?: <a class="vael-type-link" href="#mapsourceoptions">MapSourceOptions</a>): { <span class="vael-tok-kw">readonly</span> kind: <span class="vael-tok-str">&quot;map&quot;</span>; <span class="vael-tok-kw">readonly</span> name: <span class="vael-tok-kw">string</span>; <span class="vael-tok-kw">readonly</span> data: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;; <span class="vael-tok-kw">readonly</span> secret?: <span class="vael-tok-kw">boolean</span>; <span class="vael-tok-kw">readonly</span> secretPaths?: <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[] };</code></pre>

In-memory map source (always compiled in).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>data</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>opts</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#mapsourceoptions">MapSourceOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">{ <span class="vael-tok-kw">readonly</span> kind: <span class="vael-tok-str">&quot;map&quot;</span>; <span class="vael-tok-kw">readonly</span> name: <span class="vael-tok-kw">string</span>; <span class="vael-tok-kw">readonly</span> data: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;; <span class="vael-tok-kw">readonly</span> secret?: <span class="vael-tok-kw">boolean</span>; <span class="vael-tok-kw">readonly</span> secretPaths?: <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[] }</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { loadConfigSync, mapSource } from "vael:config";
const cfg = loadConfigSync({ sources: [mapSource({ a: 1 })] });
console.log(cfg.require("a"));
```

### envSource

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> envSource(opts?: <a class="vael-type-link" href="#envsourceoptions">EnvSourceOptions</a>): { <span class="vael-tok-kw">readonly</span> kind: <span class="vael-tok-str">&quot;env&quot;</span>; <span class="vael-tok-kw">readonly</span> name: <span class="vael-tok-kw">string</span> };</code></pre>

Environment source (Cargo feature `config-env`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>opts</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#envsourceoptions">EnvSourceOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">{ <span class="vael-tok-kw">readonly</span> kind: <span class="vael-tok-str">&quot;env&quot;</span>; <span class="vael-tok-kw">readonly</span> name: <span class="vael-tok-kw">string</span> }</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { loadConfigSync, envSource } from "vael:config";
const cfg = loadConfigSync({ sources: [envSource({ prefix: "APP_", vars: { APP_NAME: "vael" } })] });
console.log(cfg.getString("NAME"));
```

### dotenvSource

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> dotenvSource(opts: <a class="vael-type-link" href="#dotenvsourceoptions">DotenvSourceOptions</a>): { <span class="vael-tok-kw">readonly</span> kind: <span class="vael-tok-str">&quot;dotenv&quot;</span>; <span class="vael-tok-kw">readonly</span> name: <span class="vael-tok-kw">string</span>; <span class="vael-tok-kw">readonly</span> path: <span class="vael-tok-kw">string</span> };</code></pre>

Dotenv file source (Cargo feature `config-dotenv`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>opts</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#dotenvsourceoptions">DotenvSourceOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">{ <span class="vael-tok-kw">readonly</span> kind: <span class="vael-tok-str">&quot;dotenv&quot;</span>; <span class="vael-tok-kw">readonly</span> name: <span class="vael-tok-kw">string</span>; <span class="vael-tok-kw">readonly</span> path: <span class="vael-tok-kw">string</span> }</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { loadConfigSync, dotenvSource } from "vael:config";
const cfg = loadConfigSync({ sources: [dotenvSource({ path: ".env", optional: true })] });
console.log(cfg.has("NAME"));
```

### jsonSource

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> jsonSource(opts: <a class="vael-type-link" href="#filesourceoptions">FileSourceOptions</a> | <span class="vael-tok-kw">string</span>): { <span class="vael-tok-kw">readonly</span> kind: <span class="vael-tok-str">&quot;json&quot;</span>; <span class="vael-tok-kw">readonly</span> name: <span class="vael-tok-kw">string</span>; <span class="vael-tok-kw">readonly</span> path: <span class="vael-tok-kw">string</span> };</code></pre>

JSON file source (Cargo feature `config-json`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>opts</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#filesourceoptions">FileSourceOptions</a> | <span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">{ <span class="vael-tok-kw">readonly</span> kind: <span class="vael-tok-str">&quot;json&quot;</span>; <span class="vael-tok-kw">readonly</span> name: <span class="vael-tok-kw">string</span>; <span class="vael-tok-kw">readonly</span> path: <span class="vael-tok-kw">string</span> }</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { loadConfigSync, jsonSource } from "vael:config";
const cfg = loadConfigSync({ sources: [jsonSource({ path: "config.json", optional: true })] });
console.log(cfg.has("a"));
```

### jsoncSource

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> jsoncSource(opts: <a class="vael-type-link" href="#filesourceoptions">FileSourceOptions</a> | <span class="vael-tok-kw">string</span>): { <span class="vael-tok-kw">readonly</span> kind: <span class="vael-tok-str">&quot;jsonc&quot;</span>; <span class="vael-tok-kw">readonly</span> name: <span class="vael-tok-kw">string</span>; <span class="vael-tok-kw">readonly</span> path: <span class="vael-tok-kw">string</span> };</code></pre>

JSONC file source (Cargo feature `config-jsonc`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>opts</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#filesourceoptions">FileSourceOptions</a> | <span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">{ <span class="vael-tok-kw">readonly</span> kind: <span class="vael-tok-str">&quot;jsonc&quot;</span>; <span class="vael-tok-kw">readonly</span> name: <span class="vael-tok-kw">string</span>; <span class="vael-tok-kw">readonly</span> path: <span class="vael-tok-kw">string</span> }</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { loadConfigSync, jsoncSource } from "vael:config";
const cfg = loadConfigSync({ sources: [jsoncSource({ path: "config.jsonc", optional: true })] });
console.log(cfg.has("a"));
```

### tomlSource

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> tomlSource(opts: <a class="vael-type-link" href="#filesourceoptions">FileSourceOptions</a> | <span class="vael-tok-kw">string</span>): { <span class="vael-tok-kw">readonly</span> kind: <span class="vael-tok-str">&quot;toml&quot;</span>; <span class="vael-tok-kw">readonly</span> name: <span class="vael-tok-kw">string</span>; <span class="vael-tok-kw">readonly</span> path: <span class="vael-tok-kw">string</span> };</code></pre>

TOML file source (Cargo feature `config-toml`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>opts</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#filesourceoptions">FileSourceOptions</a> | <span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">{ <span class="vael-tok-kw">readonly</span> kind: <span class="vael-tok-str">&quot;toml&quot;</span>; <span class="vael-tok-kw">readonly</span> name: <span class="vael-tok-kw">string</span>; <span class="vael-tok-kw">readonly</span> path: <span class="vael-tok-kw">string</span> }</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { loadConfigSync, tomlSource } from "vael:config";
const cfg = loadConfigSync({ sources: [tomlSource({ path: "config.toml", optional: true })] });
console.log(cfg.has("a"));
```

### yamlSource

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> yamlSource(opts: <a class="vael-type-link" href="#filesourceoptions">FileSourceOptions</a> | <span class="vael-tok-kw">string</span>): { <span class="vael-tok-kw">readonly</span> kind: <span class="vael-tok-str">&quot;yaml&quot;</span>; <span class="vael-tok-kw">readonly</span> name: <span class="vael-tok-kw">string</span>; <span class="vael-tok-kw">readonly</span> path: <span class="vael-tok-kw">string</span> };</code></pre>

YAML file source (Cargo feature `config-yaml`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>opts</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#filesourceoptions">FileSourceOptions</a> | <span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">{ <span class="vael-tok-kw">readonly</span> kind: <span class="vael-tok-str">&quot;yaml&quot;</span>; <span class="vael-tok-kw">readonly</span> name: <span class="vael-tok-kw">string</span>; <span class="vael-tok-kw">readonly</span> path: <span class="vael-tok-kw">string</span> }</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { loadConfigSync, yamlSource } from "vael:config";
const cfg = loadConfigSync({ sources: [yamlSource({ path: "config.yaml", optional: true })] });
console.log(cfg.has("a"));
```

### defineProvider

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> defineProvider(spec: <a class="vael-type-link" href="#configprovider">ConfigProvider</a>): <a class="vael-type-link" href="#configprovider">ConfigProvider</a>;</code></pre>

Validate and freeze a custom provider spec.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>spec</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#configprovider">ConfigProvider</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#configprovider">ConfigProvider</a></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { defineProvider, loadConfigSync } from "vael:config";
const p = defineProvider({ name: "mine", loadSync: () => ({ a: 1 }) });
console.log(loadConfigSync({ sources: [p] }).require("a"));
```

### loadConfig

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> loadConfig(options: <a class="vael-type-link" href="#loadconfigoptions">LoadConfigOptions</a> | <span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#configsource">ConfigSource</a>[]): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#configsnapshot">ConfigSnapshot</a>&gt;;</code></pre>

Asynchronously load layered sources into a snapshot. Supports async
and sync custom providers.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#loadconfigoptions">LoadConfigOptions</a> | <span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#configsource">ConfigSource</a>[]</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#configsnapshot">ConfigSnapshot</a>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { loadConfig, mapSource } from "vael:config";
const cfg = await loadConfig({ sources: [mapSource({ a: 1 })] });
console.log(cfg.require("a"));
```

### loadConfigSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> loadConfigSync(options: <a class="vael-type-link" href="#loadconfigoptions">LoadConfigOptions</a> | <span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#configsource">ConfigSource</a>[]): <a class="vael-type-link" href="#configsnapshot">ConfigSnapshot</a>;</code></pre>

Synchronously load layered sources. Throws
`VAEL_CONFIG_ASYNC_PROVIDER` when a custom provider only implements
async `load`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#loadconfigoptions">LoadConfigOptions</a> | <span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#configsource">ConfigSource</a>[]</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#configsnapshot">ConfigSnapshot</a></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { loadConfigSync, mapSource } from "vael:config";
const cfg = loadConfigSync({ sources: [mapSource({ a: 1 })] });
console.log(cfg.require("a"));
```

### createBuilder

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> createBuilder(): <a class="vael-type-link" href="#configbuilder">ConfigBuilder</a>;</code></pre>

Create a new `ConfigBuilder`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#configbuilder">ConfigBuilder</a></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createBuilder } from "vael:config";
console.log(typeof createBuilder().loadSync);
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
import { loadConfigSync, mapSource } from "vael:config";
const cfg = loadConfigSync({ sources: [mapSource({ pw: "x" }, { name: "m", secretPaths: ["pw"] })] });
console.log(cfg.getSecret("pw").expose());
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
  get(path: <span class="vael-tok-kw">string</span>, fallback?: <span class="vael-tok-kw">unknown</span>): <span class="vael-tok-kw">unknown</span>;
  require(path: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">unknown</span>;
  has(path: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">boolean</span>;
  getString(path: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span>;
  getNumber(path: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">number</span>;
  getBoolean(path: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">boolean</span>;
  getBool(path: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">boolean</span>;
  getSecret(path: <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#secretvalue">SecretValue</a>;
  keys(prefix?: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span>[];
  toObject(): <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;;
  toJSON(): <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;;
  explain(path: <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#keyexplanation">KeyExplanation</a>;
  child(prefix: <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#configsnapshotchild-1">ConfigSnapshotChild</a>;
  origin(path: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">undefined</span>;
  validate&lt;T&gt;(schema: <a class="vael-type-link" href="#standardschemav1">StandardSchemaV1</a>&lt;<span class="vael-tok-kw">unknown</span>, T&gt; | ((value: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;) =&gt; T)): T;
}</code></pre>

Immutable, frozen configuration snapshot.

<div class="vael-api-sublabel">Example</div>

```ts
import { loadConfigSync, mapSource } from "vael:config";
const cfg = loadConfigSync({ sources: [mapSource({ a: 1 })] });
console.log(cfg.has("a"));
```

<div class="vael-api-sublabel">Methods</div>

#### ConfigSnapshot.get

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>get(path: <span class="vael-tok-kw">string</span>, fallback?: <span class="vael-tok-kw">unknown</span>): <span class="vael-tok-kw">unknown</span>;</code></pre>

Read a dot path, returning `fallback` (or `undefined`) when absent.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>fallback</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { loadConfigSync, mapSource } from "vael:config";
const cfg = loadConfigSync({ sources: [mapSource({ a: 1 })] });
console.log(cfg.get("a"), cfg.get("missing", 0));
```

#### ConfigSnapshot.require

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>require(path: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">unknown</span>;</code></pre>

Read a dot path, throwing `VAEL_CONFIG_NOT_FOUND` when absent.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { loadConfigSync, mapSource } from "vael:config";
const cfg = loadConfigSync({ sources: [mapSource({ a: 1 })] });
console.log(cfg.require("a"));
```

#### ConfigSnapshot.has

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>has(path: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">boolean</span>;</code></pre>

Whether the dot path exists.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { loadConfigSync, mapSource } from "vael:config";
const cfg = loadConfigSync({ sources: [mapSource({ a: 1 })] });
console.log(cfg.has("a"));
```

#### ConfigSnapshot.getString

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>getString(path: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span>;</code></pre>

Strict string read; secret paths throw `VAEL_CONFIG_TYPE_ERROR`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { loadConfigSync, mapSource } from "vael:config";
const cfg = loadConfigSync({ sources: [mapSource({ host: "localhost" })] });
console.log(cfg.getString("host"));
```

#### ConfigSnapshot.getNumber

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>getNumber(path: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">number</span>;</code></pre>

Strict number read.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { loadConfigSync, mapSource } from "vael:config";
const cfg = loadConfigSync({ sources: [mapSource({ port: 8080 })] });
console.log(cfg.getNumber("port"));
```

#### ConfigSnapshot.getBoolean

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>getBoolean(path: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">boolean</span>;</code></pre>

Strict boolean read.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { loadConfigSync, mapSource } from "vael:config";
const cfg = loadConfigSync({ sources: [mapSource({ debug: true })] });
console.log(cfg.getBoolean("debug"));
```

#### ConfigSnapshot.getBool

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>getBool(path: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">boolean</span>;</code></pre>

Alias of `getBoolean`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { loadConfigSync, mapSource } from "vael:config";
const cfg = loadConfigSync({ sources: [mapSource({ debug: true })] });
console.log(cfg.getBool("debug"));
```

#### ConfigSnapshot.getSecret

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>getSecret(path: <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#secretvalue">SecretValue</a>;</code></pre>

Read any scalar leaf as a branded `SecretValue`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#secretvalue">SecretValue</a></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { loadConfigSync, mapSource } from "vael:config";
const cfg = loadConfigSync({ sources: [mapSource({ pw: "x" }, { name: "m", secretPaths: ["pw"] })] });
console.log(cfg.getSecret("pw").expose());
```

#### ConfigSnapshot.keys

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>keys(prefix?: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span>[];</code></pre>

Top-level keys, or keys under `prefix`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>prefix</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span>[]</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { loadConfigSync, mapSource } from "vael:config";
const cfg = loadConfigSync({ sources: [mapSource({ a: 1 })] });
console.log(cfg.keys());
```

#### ConfigSnapshot.toObject

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>toObject(): <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;;</code></pre>

Deep-frozen plain object with secrets replaced by `"[REDACTED]"`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { loadConfigSync, mapSource } from "vael:config";
const cfg = loadConfigSync({ sources: [mapSource({ a: 1 })] });
console.log(cfg.toObject());
```

#### ConfigSnapshot.toJSON

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>toJSON(): <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;;</code></pre>

Redacted JSON-safe snapshot (same as `toObject()`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { loadConfigSync, mapSource } from "vael:config";
const cfg = loadConfigSync({ sources: [mapSource({ a: 1 })] });
console.log(JSON.stringify(cfg.toJSON()));
```

#### ConfigSnapshot.explain

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>explain(path: <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#keyexplanation">KeyExplanation</a>;</code></pre>

Provenance for a dot path; never exposes secret values.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#keyexplanation">KeyExplanation</a></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { loadConfigSync, mapSource } from "vael:config";
const cfg = loadConfigSync({ sources: [mapSource({ a: 1 }, { name: "m" })] });
console.log(cfg.explain("a").origin);
```

#### ConfigSnapshot.child

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>child(prefix: <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#configsnapshotchild-1">ConfigSnapshotChild</a>;</code></pre>

Prefixed view of a subtree; all reads delegate with the prefix.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>prefix</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#configsnapshotchild-1">ConfigSnapshotChild</a></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { loadConfigSync, mapSource } from "vael:config";
const cfg = loadConfigSync({ sources: [mapSource({ server: { host: "localhost" } })] });
console.log(cfg.child("server").getString("host"));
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
import { loadConfigSync, mapSource } from "vael:config";
const cfg = loadConfigSync({ sources: [mapSource({ a: 1 }, { name: "base" })] });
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
import { loadConfigSync, mapSource } from "vael:config";
const cfg = loadConfigSync({ sources: [mapSource({ a: 1 })] });
const schema = { "~standard": { version: 1, vendor: "t", validate: (v) => ({ value: v }) } };
console.log(cfg.validate(schema));
```

### ConfigBuilder

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> ConfigBuilder {
  add(source: <a class="vael-type-link" href="#configsource">ConfigSource</a>): <span class="vael-tok-kw">this</span>;
  addMap(data: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;, opts?: <a class="vael-type-link" href="#mapsourceoptions">MapSourceOptions</a>): <span class="vael-tok-kw">this</span>;
  addEnv(opts?: <a class="vael-type-link" href="#envsourceoptions">EnvSourceOptions</a>): <span class="vael-tok-kw">this</span>;
  addDotenv(opts: <a class="vael-type-link" href="#dotenvsourceoptions">DotenvSourceOptions</a>): <span class="vael-tok-kw">this</span>;
  addJson(opts: <a class="vael-type-link" href="#filesourceoptions">FileSourceOptions</a> | <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">this</span>;
  addJsonc(opts: <a class="vael-type-link" href="#filesourceoptions">FileSourceOptions</a> | <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">this</span>;
  addToml(opts: <a class="vael-type-link" href="#filesourceoptions">FileSourceOptions</a> | <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">this</span>;
  addYaml(opts: <a class="vael-type-link" href="#filesourceoptions">FileSourceOptions</a> | <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">this</span>;
  addProvider(spec: <a class="vael-type-link" href="#configprovider">ConfigProvider</a>): <span class="vael-tok-kw">this</span>;
  secretPaths(paths: <span class="vael-tok-kw">readonly</span> (<span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[])[]): <span class="vael-tok-kw">this</span>;
  schema(schema: <a class="vael-type-link" href="#standardschemav1">StandardSchemaV1</a>&lt;<span class="vael-tok-kw">unknown</span>, <span class="vael-tok-kw">unknown</span>&gt; | ((value: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;) =&gt; <span class="vael-tok-kw">unknown</span>)): <span class="vael-tok-kw">this</span>;
  maxBytes(n: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">this</span>;
  load(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#configsnapshot">ConfigSnapshot</a>&gt;;
  loadSync(): <a class="vael-type-link" href="#configsnapshot">ConfigSnapshot</a>;
}</code></pre>

Fluent builder for layered configuration loads.

<div class="vael-api-sublabel">Example</div>

```ts
import { createBuilder } from "vael:config";
const cfg = createBuilder()
  .addMap({ server: { port: 8080 } }, { name: "base" })
  .loadSync();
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
createBuilder().add(mapSource({ a: 1 }));
```

#### ConfigBuilder.addMap

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>addMap(data: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;, opts?: <a class="vael-type-link" href="#mapsourceoptions">MapSourceOptions</a>): <span class="vael-tok-kw">this</span>;</code></pre>

Add an in-memory map source.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>data</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>opts</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#mapsourceoptions">MapSourceOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
createBuilder().addMap({ a: 1 });
```

#### ConfigBuilder.addEnv

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>addEnv(opts?: <a class="vael-type-link" href="#envsourceoptions">EnvSourceOptions</a>): <span class="vael-tok-kw">this</span>;</code></pre>

Add an environment source.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>opts</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#envsourceoptions">EnvSourceOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
createBuilder().addEnv({ prefix: "APP_" });
```

#### ConfigBuilder.addDotenv

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>addDotenv(opts: <a class="vael-type-link" href="#dotenvsourceoptions">DotenvSourceOptions</a>): <span class="vael-tok-kw">this</span>;</code></pre>

Add a dotenv file source.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>opts</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#dotenvsourceoptions">DotenvSourceOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
createBuilder().addDotenv({ path: ".env" });
```

#### ConfigBuilder.addJson

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>addJson(opts: <a class="vael-type-link" href="#filesourceoptions">FileSourceOptions</a> | <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">this</span>;</code></pre>

Add a JSON file source.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>opts</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#filesourceoptions">FileSourceOptions</a> | <span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
createBuilder().addJson({ path: "config.json" });
```

#### ConfigBuilder.addJsonc

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>addJsonc(opts: <a class="vael-type-link" href="#filesourceoptions">FileSourceOptions</a> | <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">this</span>;</code></pre>

Add a JSONC file source.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>opts</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#filesourceoptions">FileSourceOptions</a> | <span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
createBuilder().addJsonc({ path: "config.jsonc" });
```

#### ConfigBuilder.addToml

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>addToml(opts: <a class="vael-type-link" href="#filesourceoptions">FileSourceOptions</a> | <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">this</span>;</code></pre>

Add a TOML file source.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>opts</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#filesourceoptions">FileSourceOptions</a> | <span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
createBuilder().addToml({ path: "config.toml" });
```

#### ConfigBuilder.addYaml

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>addYaml(opts: <a class="vael-type-link" href="#filesourceoptions">FileSourceOptions</a> | <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">this</span>;</code></pre>

Add a YAML file source.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>opts</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#filesourceoptions">FileSourceOptions</a> | <span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
createBuilder().addYaml({ path: "config.yaml" });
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

Set a Standard Schema v1 (or function) validator applied on load.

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

#### ConfigBuilder.load

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>load(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#configsnapshot">ConfigSnapshot</a>&gt;;</code></pre>

Asynchronously load the configured sources.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#configsnapshot">ConfigSnapshot</a>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
await createBuilder().addMap({ a: 1 }).load();
```

#### ConfigBuilder.loadSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>loadSync(): <a class="vael-type-link" href="#configsnapshot">ConfigSnapshot</a>;</code></pre>

Synchronously load the configured sources.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#configsnapshot">ConfigSnapshot</a></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
createBuilder().addMap({ a: 1 }).loadSync();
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
}</code></pre>

A community custom configuration provider.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>name</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Unique, non-empty provider name.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>secretPaths</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> (<span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[])[]</code></td><td>Dot paths (or <code>prefix.*</code> patterns) from this provider to mark secret.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>optional</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>When true, a failing provider contributes an empty source.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### ConfigProvider.load

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>load?(ctx: <a class="vael-type-link" href="#configprovidercontext">ConfigProviderContext</a>): <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;&gt;;</code></pre>

Async load used by `loadConfig`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>ctx</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#configprovidercontext">ConfigProviderContext</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt; | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { loadConfig } from "vael:config";
const cfg = await loadConfig({ sources: [{ name: "p", load: async () => ({ a: 1 }) }] });
console.log(cfg.require("a"));
```

#### ConfigProvider.loadSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>loadSync?(ctx: <a class="vael-type-link" href="#configprovidercontext">ConfigProviderContext</a>): <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;;</code></pre>

Synchronous load used by `loadConfigSync` (and by `loadConfig`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>ctx</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#configprovidercontext">ConfigProviderContext</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { loadConfigSync } from "vael:config";
const cfg = loadConfigSync({ sources: [{ name: "p", loadSync: () => ({ a: 1 }) }] });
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

### MapSourceOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> MapSourceOptions <span class="vael-tok-kw">extends</span> <a class="vael-type-link" href="#sourcesecurityoptions">SourceSecurityOptions</a> {
  <span class="vael-tok-kw">readonly</span> name?: <span class="vael-tok-kw">string</span>;
}</code></pre>

Options for `mapSource`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>name</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Source name (default <code>&quot;map&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr></tbody></table></div>

### EnvSourceOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> EnvSourceOptions <span class="vael-tok-kw">extends</span> <a class="vael-type-link" href="#sourcesecurityoptions">SourceSecurityOptions</a> {
  <span class="vael-tok-kw">readonly</span> name?: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> prefix?: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> separator?: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> flat?: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">readonly</span> case?: <span class="vael-tok-str">&quot;preserve&quot;</span> | <span class="vael-tok-str">&quot;lower&quot;</span> | <span class="vael-tok-str">&quot;upper&quot;</span>;
  <span class="vael-tok-kw">readonly</span> vars?: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span>&gt;;
  <span class="vael-tok-kw">readonly</span> allow?: <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[];
  <span class="vael-tok-kw">readonly</span> allowlist?: <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[];
}</code></pre>

Options for `envSource`.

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

Options for `dotenvSource`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>prefix</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Strip this prefix from keys.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>separator</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Key separator.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>flat</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Keep keys flat.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>env</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span>&gt;</code></td><td>Explicit interpolation environment; defaults to the host environment.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>vars</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span>&gt;</code></td><td>Alias of <code>env</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>interpolate</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Expand <code>${VAR}</code> references in values (default <code>true</code>). Conflicts with <code>noInterpolate</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>noInterpolate</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Disable <code>${VAR}</code> expansion entirely. Conflicts with <code>interpolate</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr></tbody></table></div>

### LoadConfigOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> LoadConfigOptions {
  <span class="vael-tok-kw">readonly</span> sources: <span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#configsource">ConfigSource</a>[];
  <span class="vael-tok-kw">readonly</span> secretPaths?: <span class="vael-tok-kw">readonly</span> (<span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[])[];
  <span class="vael-tok-kw">readonly</span> schema?: <a class="vael-type-link" href="#standardschemav1">StandardSchemaV1</a>&lt;<span class="vael-tok-kw">unknown</span>, <span class="vael-tok-kw">unknown</span>&gt; | ((value: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;) =&gt; <span class="vael-tok-kw">unknown</span>);
  <span class="vael-tok-kw">readonly</span> maxBytes?: <span class="vael-tok-kw">number</span>;
}</code></pre>

Options for `loadConfig` / `loadConfigSync`.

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
  <span class="vael-tok-kw">readonly</span> secret: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">readonly</span> valueType?: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> layers: <span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#configlayertrace">ConfigLayerTrace</a>[];
}</code></pre>

Provenance explanation for one dot path.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>path</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Queried path.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>exists</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether the path exists in the merged snapshot.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>origin</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Winning source name.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>secret</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether the winning value is secret.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>valueType</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Merged value type, when present.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>layers</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#configlayertrace">ConfigLayerTrace</a>[]</code></td><td>Per-source layers in precedence order.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr></tbody></table></div>

### ConfigSnapshotChild

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> ConfigSnapshotChild {
  get(path: <span class="vael-tok-kw">string</span>, fallback?: <span class="vael-tok-kw">unknown</span>): <span class="vael-tok-kw">unknown</span>;
  require(path: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">unknown</span>;
  has(path: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">boolean</span>;
  getString(path: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span>;
  getNumber(path: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">number</span>;
  getBigInt(path: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">bigint</span>;
  getBoolean(path: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">boolean</span>;
  getBool(path: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">boolean</span>;
  getSecret(path: <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#secretvalue">SecretValue</a>;
  keys(prefix?: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span>[];
  origin(path: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">undefined</span>;
  explain(path: <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#keyexplanation">KeyExplanation</a>;
  child(path: <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#configsnapshotchild-1">ConfigSnapshotChild</a>;
  toObject(): <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;;
  toJSON(): <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;;
  validate&lt;T&gt;(schema: <a class="vael-type-link" href="#standardschemav1">StandardSchemaV1</a>&lt;<span class="vael-tok-kw">unknown</span>, T&gt; | ((value: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;) =&gt; T)): T;
}</code></pre>

A prefixed view of a snapshot subtree, returned by `child(prefix)`.
All reads are relative to the prefix; secrecy and provenance are
inherited from the parent snapshot.

<div class="vael-api-sublabel">Methods</div>

#### ConfigSnapshotChild.get

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>get(path: <span class="vael-tok-kw">string</span>, fallback?: <span class="vael-tok-kw">unknown</span>): <span class="vael-tok-kw">unknown</span>;</code></pre>

Read a relative dot path, with optional fallback.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>fallback</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
cfg.child("server").get("host");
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

#### ConfigSnapshotChild.getString

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>getString(path: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span>;</code></pre>

Strict string read.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
cfg.child("server").getString("host");
```

#### ConfigSnapshotChild.getNumber

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>getNumber(path: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">number</span>;</code></pre>

Strict number read (safe-range integers and floats).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
cfg.child("server").getNumber("port");
```

#### ConfigSnapshotChild.getBigInt

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>getBigInt(path: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">bigint</span>;</code></pre>

Strict bigint read for integer values, exact at any magnitude.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">bigint</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
cfg.child("server").getBigInt("port");
```

#### ConfigSnapshotChild.getBoolean

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>getBoolean(path: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">boolean</span>;</code></pre>

Strict boolean read.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
cfg.child("server").getBoolean("enabled");
```

#### ConfigSnapshotChild.getBool

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>getBool(path: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">boolean</span>;</code></pre>

Alias of `getBoolean`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
cfg.child("server").getBool("enabled");
```

#### ConfigSnapshotChild.getSecret

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>getSecret(path: <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#secretvalue">SecretValue</a>;</code></pre>

Read a relative path as a branded `SecretValue`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#secretvalue">SecretValue</a></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
cfg.child("server").getSecret("password").expose();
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
cfg.child("server").child("tls").getString("cert");
```

#### ConfigSnapshotChild.toObject

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>toObject(): <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;;</code></pre>

Redacted plain object for this subtree.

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

### ConfigSource

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> ConfigSource =
  | ReturnType&lt;<span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#mapsource">mapSource</a>&gt;
  | ReturnType&lt;<span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#envsource">envSource</a>&gt;
  | ReturnType&lt;<span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#dotenvsource">dotenvSource</a>&gt;
  | ReturnType&lt;<span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#jsonsource">jsonSource</a>&gt;
  | ReturnType&lt;<span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#jsoncsource">jsoncSource</a>&gt;
  | ReturnType&lt;<span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#tomlsource">tomlSource</a>&gt;
  | ReturnType&lt;<span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#yamlsource">yamlSource</a>&gt;
  | <a class="vael-type-link" href="#configprovider">ConfigProvider</a>
  | import(<span class="vael-tok-str">&quot;vael:config/keepass&quot;</span>).KeepassSourceDescriptor;</code></pre>

A built-in source descriptor or a custom provider.
