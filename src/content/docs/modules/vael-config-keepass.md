---
title: "vael:config/keepass"
description: "KeePass KDBX configuration source for `vael:config`."
---

KeePass KDBX configuration source for `vael:config`.

Every resolved KeePass entry is automatically marked secret. Requires
the Cargo feature `config-keepass` (enabled by default in `vjs` /
`vjs-lite` alongside `vael-keepass`); absent on `wasm32`.

<div class="vael-api-header-card">
  <div class="vael-api-header-row">
    <span class="vael-api-spec"><code>import ... from "vael:config/keepass"</code></span>
    <div class="vael-api-pills"><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span> <span class="vael-pill vael-pill-v8">vjs (V8)</span> <span class="vael-pill vael-pill-lite">vjs-lite (QuickJS)</span></div>
  </div>
  <div class="vael-api-feature"><strong>Cargo feature:</strong> <code>config-keepass</code> (enabled by default in <code>vaeljs-core</code> and <code>vaeljs-lite-core</code>)</div>
  <div class="vael-api-note">Native-only KeePass configuration source; not available on <code>wasm32</code>.</div>
</div>

## Example

```ts
import { loadConfig } from "vael:config";
import { keepassSource } from "vael:config/keepass";

const cfg = await loadConfig({ sources: [
  keepassSource({ path: "secrets.kdbx", password: "…" }),
] });
console.log(cfg.getSecret("database.primary").expose());
```

<div class="vael-api-toc">
<div class="vael-api-toc-title">API Symbols</div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Functions (1)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#keepasssource"><div class="vael-api-toc-name"><code>keepassSource</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">Build a KeePass source descriptor for <code>loadConfig</code> / <code>loadConfigSync</code>. Tree mode maps each entry's <code>Password</code> field to <code>&lt;group&gt;.&lt;title&gt;</code>.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Interfaces (3)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#keepassmapping"><div class="vael-api-toc-name"><code>KeePassMapping</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">One explicit entry-field-to-config-path mapping.</div></a>
<a class="vael-api-toc-item" href="#keepasssourceoptions"><div class="vael-api-toc-name"><code>KeePassSourceOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">Options for <code>keepassSource</code>.</div></a>
<a class="vael-api-toc-item" href="#keepasssourcedescriptor"><div class="vael-api-toc-name"><code>KeepassSourceDescriptor</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">Descriptor returned by <code>keepassSource</code>. Credentials are stored in an opaque WeakMap handle and never appear as properties of this object...</div></a>
</div></div>
</div>

## Functions

### keepassSource

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> keepassSource(options: <a class="vael-type-link" href="#keepasssourceoptions">KeePassSourceOptions</a>): <a class="vael-type-link" href="#keepasssourcedescriptor">KeepassSourceDescriptor</a>;</code></pre>

Build a KeePass source descriptor for `loadConfig` / `loadConfigSync`.
Tree mode maps each entry's `Password` field to `<group>.<title>`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#keepasssourceoptions">KeePassSourceOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#keepasssourcedescriptor">KeepassSourceDescriptor</a></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { loadConfig } from "vael:config";
import { keepassSource } from "vael:config/keepass";

const cfg = await loadConfig({ sources: [
  keepassSource({ path: "secrets.kdbx", password: "…" }),
] });
console.log(cfg.has("database.primary"));
```

## Interfaces

### KeePassMapping

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> KeePassMapping {
  <span class="vael-tok-kw">readonly</span> entryUuid: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> field: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> path: <span class="vael-tok-kw">string</span>;
}</code></pre>

One explicit entry-field-to-config-path mapping.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>entryUuid</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Entry UUID (hex, optionally dashed, or KeePass base64).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>field</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Exact field key (e.g. <code>&quot;Password&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>path</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Target dot path.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr></tbody></table></div>

### KeePassSourceOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> KeePassSourceOptions {
  <span class="vael-tok-kw">readonly</span> name?: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> path: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> password?: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> keyFile?: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> keyFilePath?: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> credentials?: { <span class="vael-tok-kw">readonly</span> password?: <span class="vael-tok-kw">string</span>; <span class="vael-tok-kw">readonly</span> keyFile?: <span class="vael-tok-kw">string</span>; <span class="vael-tok-kw">readonly</span> keyFilePath?: <span class="vael-tok-kw">string</span> };
  <span class="vael-tok-kw">readonly</span> optional?: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">readonly</span> rootGroup?: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> groupPrefix?: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> includePaths?: <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[];
  <span class="vael-tok-kw">readonly</span> includeFields?: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">readonly</span> allowFields?: <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[];
  <span class="vael-tok-kw">readonly</span> includeRecycleBin?: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">readonly</span> mappings?: <span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#keepassmapping">KeePassMapping</a>[];
  <span class="vael-tok-kw">readonly</span> secretPaths?: <span class="vael-tok-kw">readonly</span> (<span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[])[];
  <span class="vael-tok-kw">readonly</span> secret?: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">readonly</span> maxBytes?: <span class="vael-tok-kw">number</span>;
}</code></pre>

Options for `keepassSource`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>name</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Source name (default <code>&quot;keepass&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>path</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Path to the <code>.kdbx</code> vault.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>password</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Master password.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>keyFile</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Key-file path (alone or combined with <code>password</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>keyFilePath</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Alias of <code>keyFile</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>credentials</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">{ <span class="vael-tok-kw">readonly</span> password?: <span class="vael-tok-kw">string</span>; <span class="vael-tok-kw">readonly</span> keyFile?: <span class="vael-tok-kw">string</span>; <span class="vael-tok-kw">readonly</span> keyFilePath?: <span class="vael-tok-kw">string</span> }</code></td><td>Credential object alternative to the flat fields.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>optional</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Absent vault becomes an empty source when true.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>rootGroup</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Tree-mode root group path.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>groupPrefix</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Alias of <code>rootGroup</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>includePaths</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[]</code></td><td>Tree-mode include-path prefixes.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>includeFields</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Expose all entry fields as <code>&lt;title&gt;#&lt;field&gt;</code> keys.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>allowFields</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[]</code></td><td>Allowlist of exact field keys to expose as <code>#&lt;field&gt;</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>includeRecycleBin</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Include the recycle-bin group.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>mappings</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#keepassmapping">KeePassMapping</a>[]</code></td><td>Explicit UUID mappings; when present, tree mode is not used.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>secretPaths</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> (<span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[])[]</code></td><td>Additional secret dot paths.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>secret</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Defaults to <code>true</code>: KeePass entries are always secret.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>maxBytes</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Per-source byte ceiling for the vault and keyfile (default 4 MiB, max 16 MiB).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr></tbody></table></div>

### KeepassSourceDescriptor

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> KeepassSourceDescriptor {
  <span class="vael-tok-kw">readonly</span> kind: <span class="vael-tok-str">&quot;keepass&quot;</span>;
  <span class="vael-tok-kw">readonly</span> name: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> path: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> secret?: <span class="vael-tok-kw">boolean</span>;
}</code></pre>

Descriptor returned by `keepassSource`. Credentials are stored in an
opaque WeakMap handle and never appear as properties of this object,
so serializing or logging the descriptor cannot expose them.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>kind</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;keepass&quot;</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>name</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>path</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>secret</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr></tbody></table></div>
