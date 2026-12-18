---
title: "vael:dotenv"
description: "Pure, zero-I/O dotenv parsing, source-preserving `DotenvDocument` construction and editing, expansion, and `vael:os/env` loading."
---

Pure, zero-I/O dotenv parsing, source-preserving `DotenvDocument` construction and
editing, expansion, and `vael:os/env` loading.

Available identically in `vjs` (`vaeljs`), `vjs-lite` (`vaeljs-lite`), and
`wasm32`.

<div class="vael-api-header-card">
  <div class="vael-api-header-row">
    <span class="vael-api-spec"><code>import ... from "vael:dotenv"</code></span>
    <div class="vael-api-pills"><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span> <span class="vael-pill vael-pill-v8">vjs (V8)</span> <span class="vael-pill vael-pill-lite">vjs-lite (QuickJS)</span></div>
  </div>
  <div class="vael-api-feature"><strong>Cargo feature:</strong> <code>vael-dotenv</code> (enabled by default in <code>vaeljs-core</code> and <code>vaeljs-lite-core</code>)</div>
  <div class="vael-api-note">Pure-Rust parser, document builder, and expansion — works on <code>vjs</code>, <code>vjs-lite</code>, and <code>wasm32</code>.</div>
</div>

## Example

```ts
import { load, parse, parseDocument, stringify } from "vael:dotenv";

const parsed = parse("HOST=localhost\nPORT=8080\n");
console.log(parsed.HOST, parsed.PORT);

const doc = parseDocument("# app config\nNAME='vael'\n");
doc.set("NAME", "vaeljs");
console.log(stringify(doc));

load("APP_GREETING=hi\nAPP_BANNER=${APP_GREETING}_world\n");
```

<div class="vael-api-toc">
<div class="vael-api-toc-title">API Symbols</div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Functions (6)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#parse"><div class="vael-api-toc-name"><code>parse</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Parse dotenv <code>content</code> into a plain key-value record without interpolation or I/O. A leading UTF-8 BOM is ignored, and an unquoted <code>#</code> st...</div></a>
<a class="vael-api-toc-item" href="#parsedocument"><div class="vael-api-toc-name"><code>parseDocument</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Parse dotenv <code>content</code> into a source-preserving <code>DotenvDocument</code>.</div></a>
<a class="vael-api-toc-item" href="#stringify"><div class="vael-api-toc-name"><code>stringify</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Serialize a key-value record or <code>DotenvDocument</code> into dotenv text.</div></a>
<a class="vael-api-toc-item" href="#stringifydocument"><div class="vael-api-toc-name"><code>stringifyDocument</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Serialize a <code>DotenvDocument</code> into dotenv text.</div></a>
<a class="vael-api-toc-item" href="#expand"><div class="vael-api-toc-name"><code>expand</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Expand interpolated variables in <code>data</code> against <code>data</code> and <code>vael:os/env</code> without mutating the host environment unless <code>:=</code> / <code>=</code> explicit...</div></a>
<a class="vael-api-toc-item" href="#load"><div class="vael-api-toc-name"><code>load</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Parse (if string), expand (unless <code>expand: false</code>), and load variables into <code>vael:os/env</code>, respecting <code>override</code> (default <code>false</code>). Singl...</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Classes (1)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#dotenvdocument"><div class="vael-api-toc-name"><code>DotenvDocument</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Source-preserving <code>DotenvDocument</code> keeping original order, blank lines, comments, inline comments, quoting styles, and <code>export</code> prefixes.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Interfaces (3)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#dotenvspan"><div class="vael-api-toc-name"><code>DotenvSpan</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">One-based source span inside a parsed <code>DotenvDocument</code>.</div></a>
<a class="vael-api-toc-item" href="#dotenvinvalid"><div class="vael-api-toc-name"><code>DotenvInvalid</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">First recoverable parse error reported by <code>DotenvDocument.firstInvalid()</code>.</div></a>
<a class="vael-api-toc-item" href="#loadoptions"><div class="vael-api-toc-name"><code>LoadOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Options accepted by <code>load</code>.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Type Aliases (2)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#dotenvquotestyle"><div class="vael-api-toc-name"><code>DotenvQuoteStyle</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Quoting style used by a dotenv assignment value.</div></a>
<a class="vael-api-toc-item" href="#dotenvnode"><div class="vael-api-toc-name"><code>DotenvNode</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Discriminated union representing one element of a <code>DotenvDocument</code> in source order.</div></a>
</div></div>
</div>

## Functions

### parse

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> parse(content: <span class="vael-tok-kw">string</span>): <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span>&gt;;</code></pre>

Parse dotenv `content` into a plain key-value record without interpolation
or I/O. A leading UTF-8 BOM is ignored, and an unquoted `#` starts an
inline comment only at the start of a value or after whitespace (`p#ss` and
`http://x/#f` stay literal). Malformed lines are skipped; use
`parseDocument().firstInvalid()` to inspect them.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>content</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Raw dotenv text (at most 16 MiB).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span>&gt;</code> — Parsed key-value record.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>content</code> is not a string.</li><li><code>RangeError</code> — when <code>content</code> exceeds the maximum size.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { parse } from "vael:dotenv";

console.log(parse("NAME=vael\nPORT=8080\n"));
```

### parseDocument

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> parseDocument(content: <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#dotenvdocument">DotenvDocument</a>;</code></pre>

Parse dotenv `content` into a source-preserving `DotenvDocument`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>content</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Raw dotenv text (at most 16 MiB).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#dotenvdocument">DotenvDocument</a></code> — Parsed <code>DotenvDocument</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>content</code> is not a string.</li><li><code>RangeError</code> — when <code>content</code> is too large or the per-runtime handle/byte budget is exceeded.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { parseDocument } from "vael:dotenv";

const doc = parseDocument("# config\nPORT=8080\n");
console.log(doc.get("PORT"));
```

### stringify

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> stringify(data: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">undefined</span>&gt; | <a class="vael-type-link" href="#dotenvdocument">DotenvDocument</a>): <span class="vael-tok-kw">string</span>;</code></pre>

Serialize a key-value record or `DotenvDocument` into dotenv text.

Keys must be valid environment variable names; invalid keys (including
newline-injection attempts) throw `TypeError` instead of being emitted.
Only plain objects (`Object.prototype` or null prototype) are accepted.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>data</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">undefined</span>&gt; | <a class="vael-type-link" href="#dotenvdocument">DotenvDocument</a></code></td><td>Key-value record (skipping <code>undefined</code> values) or <code>DotenvDocument</code>.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Serialized dotenv text.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>data</code> is not a plain object of string/<code>undefined</code> values or a <code>DotenvDocument</code>, or a key is invalid.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { stringify } from "vael:dotenv";

console.log(stringify({ HOST: "localhost", PORT: "8080" }));
```

### stringifyDocument

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> stringifyDocument(doc: <a class="vael-type-link" href="#dotenvdocument">DotenvDocument</a>): <span class="vael-tok-kw">string</span>;</code></pre>

Serialize a `DotenvDocument` into dotenv text.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>doc</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#dotenvdocument">DotenvDocument</a></code></td><td>Source <code>DotenvDocument</code>.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Serialized dotenv text.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>doc</code> is not a <code>DotenvDocument</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { parseDocument, stringifyDocument } from "vael:dotenv";

const doc = parseDocument("A=1\n");
console.log(stringifyDocument(doc));
```

### expand

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> expand(
  data: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span>&gt;,
  options?: import(<span class="vael-tok-str">&quot;vael:os/env&quot;</span>).ExpandOptions,
): <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span>&gt;;</code></pre>

Expand interpolated variables in `data` against `data` and `vael:os/env`
without mutating the host environment unless `:=` / `=` explicitly stores.
References resolve transitively independent of key order, with cycle and
depth guards and bounded output.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>data</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span>&gt;</code></td><td>Input key-value record.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">import(<span class="vael-tok-str">&quot;vael:os/env&quot;</span>).ExpandOptions</code></td><td>Optional expansion options.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span>&gt;</code> — New expanded key-value record.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on invalid <code>data</code> or <code>options</code>, invalid keys, or combining <code>commands.allowed</code> with <code>commands.shell: true</code>.</li><li><code>RangeError</code> — when <code>commands.timeout</code> or <code>commands.maxSize</code> is out of range.</li><li><code>Error</code> — (<code>&quot;VAEL_DOTENV_EXPAND_CYCLE&quot;</code>, <code>&quot;VAEL_DOTENV_EXPAND_DEPTH&quot;</code>, <code>&quot;VAEL_DOTENV_LIMIT&quot;</code>, <code>&quot;VAEL_ENV_SYNTAX&quot;</code>, <code>&quot;VAEL_ENV_REQUIRED&quot;</code>, <code>&quot;VAEL_ENV_UNPERMITTED_COMMAND&quot;</code>, <code>&quot;VAEL_ENV_COMMAND_FAILED&quot;</code>, <code>&quot;VAEL_ENV_COMMAND_TIMEOUT&quot;</code>, <code>&quot;VAEL_ENV_OUTPUT_TOO_LARGE&quot;</code>, <code>&quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code>) on expansion failure or disabled <code>vael:os/env</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { expand } from "vael:dotenv";

const out = expand({ HOST: "localhost", URL: "http://${HOST}:8080" });
console.log(out.URL); // "http://localhost:8080"
```

### load

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> load(
  source: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span>&gt; | <a class="vael-type-link" href="#dotenvdocument">DotenvDocument</a>,
  options?: <a class="vael-type-link" href="#loadoptions">LoadOptions</a>,
): <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span>&gt;;</code></pre>

Parse (if string), expand (unless `expand: false`), and load variables into
`vael:os/env`, respecting `override` (default `false`). Single- and backtick-
quoted values stay literal; unquoted and double-quoted values expand.
Validation and key filtering happen before any environment write so a
refused key, invalid key, NUL value, or malformed strict line leaves the
environment unchanged.

The returned record is the parsed/expanded input, not necessarily the exact
subset written (with `override: false`, existing keys are skipped).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>source</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span>&gt; | <a class="vael-type-link" href="#dotenvdocument">DotenvDocument</a></code></td><td>Raw dotenv text, plain record, or <code>DotenvDocument</code>.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#loadoptions">LoadOptions</a></code></td><td>Optional load and expansion options.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span>&gt;</code> — Parsed and expanded key-value record.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on invalid <code>source</code>, <code>options</code>, or option types.</li><li><code>RangeError</code> — when <code>commands.timeout</code> or <code>commands.maxSize</code> is out of range.</li><li><code>Error</code> — (<code>&quot;VAEL_DOTENV_KEY_REFUSED&quot;</code>, <code>&quot;VAEL_DOTENV_COMMANDS_REQUIRE_ALLOWLIST&quot;</code>, <code>&quot;VAEL_DOTENV_SYNTAX&quot;</code>, <code>&quot;VAEL_ENV_INVALID_KEY&quot;</code>, <code>&quot;VAEL_ENV_NUL_VALUE&quot;</code>, <code>&quot;VAEL_ENV_SET_FAILED&quot;</code>, <code>&quot;VAEL_ENV_SYNTAX&quot;</code>, <code>&quot;VAEL_ENV_REQUIRED&quot;</code>, <code>&quot;VAEL_ENV_UNPERMITTED_COMMAND&quot;</code>, <code>&quot;VAEL_ENV_COMMAND_FAILED&quot;</code>, <code>&quot;VAEL_ENV_COMMAND_TIMEOUT&quot;</code>, <code>&quot;VAEL_ENV_OUTPUT_TOO_LARGE&quot;</code>, <code>&quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code>) on refusal, expansion, or set failure, or disabled <code>vael:os/env</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { load } from "vael:dotenv";

const envVars = load("APP_NAME=vael\nAPP_URL=https://${APP_NAME}.dev\n");
console.log(envVars.APP_URL); // "https://vael.dev"
```

## Classes

### DotenvDocument

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> DotenvDocument {
  <span class="vael-tok-kw">constructor</span>();
  <span class="vael-tok-kw">readonly</span> length: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> source: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> closed: <span class="vael-tok-kw">boolean</span>;
  at(index: <span class="vael-tok-kw">number</span>): <a class="vael-type-link" href="#dotenvnode">DotenvNode</a> | <span class="vael-tok-kw">undefined</span>;
  nodes(): <a class="vael-type-link" href="#dotenvnode">DotenvNode</a>[];
  toArray(): <a class="vael-type-link" href="#dotenvnode">DotenvNode</a>[];
  get(key: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">undefined</span>;
  has(key: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">boolean</span>;
  set(key: <span class="vael-tok-kw">string</span>, value: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">this</span>;
  remove(key: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">boolean</span>;
  keys(): <span class="vael-tok-kw">string</span>[];
  comments(): <span class="vael-tok-kw">string</span>[];
  addBlank(): <span class="vael-tok-kw">this</span>;
  addComment(text: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">this</span>;
  addInlineComment(text: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">this</span>;
  addVariable(key: <span class="vael-tok-kw">string</span>, value: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">this</span>;
  addExportedVariable(key: <span class="vael-tok-kw">string</span>, value: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">this</span>;
  merge(other: <a class="vael-type-link" href="#dotenvdocument">DotenvDocument</a>): <span class="vael-tok-kw">this</span>;
  firstInvalid(): <a class="vael-type-link" href="#dotenvinvalid">DotenvInvalid</a> | <span class="vael-tok-kw">undefined</span>;
  toObject(): <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span>&gt;;
  toString(): <span class="vael-tok-kw">string</span>;
  toExports(): <span class="vael-tok-kw">string</span>;
  close(): <span class="vael-tok-kw">void</span>;
  [Symbol.dispose](): <span class="vael-tok-kw">void</span>;
}</code></pre>

Source-preserving `DotenvDocument` keeping original order, blank lines,
comments, inline comments, quoting styles, and `export` prefixes.

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code><span class="vael-tok-kw">constructor</span>();</code></pre>

Create an empty `DotenvDocument`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when any argument is supplied.</li><li><code>RangeError</code> — if the per-runtime <code>DotenvDocument</code> handle limit is exceeded.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { DotenvDocument } from "vael:dotenv";

const doc = new DotenvDocument().addVariable("APP", "vael");
console.log(doc.toString());
```

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>length</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Number of nodes in this <code>DotenvDocument</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>source</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Original source string this <code>DotenvDocument</code> was parsed from.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>closed</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether <code>close()</code> has been called.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### DotenvDocument.at

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span></div>
<pre class="vael-sig"><code>at(index: <span class="vael-tok-kw">number</span>): <a class="vael-type-link" href="#dotenvnode">DotenvNode</a> | <span class="vael-tok-kw">undefined</span>;</code></pre>

Return the node at zero-based `index`, or `undefined` when out of bounds
(including negative indices).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>index</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Zero-based node index (an integer).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#dotenvnode">DotenvNode</a> | <span class="vael-tok-kw">undefined</span></code> — Node at <code>index</code> or <code>undefined</code> (including for negative indices).</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>index</code> is not an integer.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { parseDocument } from "vael:dotenv";

const doc = parseDocument("# comment\nKEY=val\n");
console.log(doc.at(0)?.kind); // "comment"
```

#### DotenvDocument.nodes

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span></div>
<pre class="vael-sig"><code>nodes(): <a class="vael-type-link" href="#dotenvnode">DotenvNode</a>[];</code></pre>

Return all `DotenvDocument` nodes in source order.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#dotenvnode">DotenvNode</a>[]</code> — Array of <code>DotenvNode</code> entries.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { parseDocument } from "vael:dotenv";

const doc = parseDocument("A=1\nB=2\n");
console.log(doc.nodes().length); // 2
```

#### DotenvDocument.toArray

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span></div>
<pre class="vael-sig"><code>toArray(): <a class="vael-type-link" href="#dotenvnode">DotenvNode</a>[];</code></pre>

Alias of `nodes()` returning all `DotenvDocument` nodes in source order.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#dotenvnode">DotenvNode</a>[]</code> — Array of <code>DotenvNode</code> entries.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { parseDocument } from "vael:dotenv";

const doc = parseDocument("A=1\n");
console.log(doc.toArray().length); // 1
```

#### DotenvDocument.get

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span></div>
<pre class="vael-sig"><code>get(key: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">undefined</span>;</code></pre>

Return the value assigned to `key`, or `undefined` if absent.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>key</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Variable name.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">undefined</span></code> — Value string or <code>undefined</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>key</code> is not a string.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { parseDocument } from "vael:dotenv";

const doc = parseDocument("HOST=localhost\n");
console.log(doc.get("HOST")); // "localhost"
```

#### DotenvDocument.has

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span></div>
<pre class="vael-sig"><code>has(key: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">boolean</span>;</code></pre>

Check whether `key` is defined in this `DotenvDocument`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>key</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Variable name.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code> — <code>true</code> if <code>key</code> is present.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>key</code> is not a string.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { parseDocument } from "vael:dotenv";

const doc = parseDocument("HOST=localhost\n");
console.log(doc.has("HOST")); // true
```

#### DotenvDocument.set

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span></div>
<pre class="vael-sig"><code>set(key: <span class="vael-tok-kw">string</span>, value: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">this</span>;</code></pre>

Update `key` in place (preserving position and quote style where valid)
or append a new assignment.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>key</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Variable name.</td></tr><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Variable value.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code> — <code>this</code> for chaining.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>key</code> or <code>value</code> is not a string.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { parseDocument } from "vael:dotenv";

const doc = parseDocument("PORT=80\n").set("PORT", "443");
console.log(doc.get("PORT")); // "443"
```

#### DotenvDocument.remove

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span></div>
<pre class="vael-sig"><code>remove(key: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">boolean</span>;</code></pre>

Remove all assignments matching `key` while preserving surrounding comments
and blank lines.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>key</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Variable name to remove.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code> — <code>true</code> if <code>key</code> was present and removed.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>key</code> is not a string.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { parseDocument } from "vael:dotenv";

const doc = parseDocument("A=1\nB=2\n");
console.log(doc.remove("A"), doc.has("A")); // true false
```

#### DotenvDocument.keys

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span></div>
<pre class="vael-sig"><code>keys(): <span class="vael-tok-kw">string</span>[];</code></pre>

Return all unique variable keys in insertion order.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span>[]</code> — Array of variable names.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { parseDocument } from "vael:dotenv";

const doc = parseDocument("A=1\nB=2\n");
console.log(doc.keys()); // ["A", "B"]
```

#### DotenvDocument.comments

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span></div>
<pre class="vael-sig"><code>comments(): <span class="vael-tok-kw">string</span>[];</code></pre>

Return all full-line and inline comments in source order (without leading `#`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span>[]</code> — Array of comment strings.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { parseDocument } from "vael:dotenv";

const doc = parseDocument("# top\nA=1 # side\n");
console.log(doc.comments()); // ["top", "side"]
```

#### DotenvDocument.addBlank

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span></div>
<pre class="vael-sig"><code>addBlank(): <span class="vael-tok-kw">this</span>;</code></pre>

Append a blank line to this `DotenvDocument`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code> — <code>this</code> for chaining.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { DotenvDocument } from "vael:dotenv";

const doc = new DotenvDocument().addComment("env").addBlank().addVariable("A", "1");
console.log(doc.length); // 3
```

#### DotenvDocument.addComment

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span></div>
<pre class="vael-sig"><code>addComment(text: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">this</span>;</code></pre>

Append a full-line `#` comment to this `DotenvDocument`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>text</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Comment text (without leading <code>#</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code> — <code>this</code> for chaining.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>text</code> is not a string.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { DotenvDocument } from "vael:dotenv";

const doc = new DotenvDocument().addComment("Database settings");
console.log(doc.toString()); // "# Database settings"
```

#### DotenvDocument.addInlineComment

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span></div>
<pre class="vael-sig"><code>addInlineComment(text: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">this</span>;</code></pre>

Attach an inline comment to the preceding variable assignment, or append
a full-line comment if the previous node is not an assignment.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>text</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Inline comment text (without leading <code>#</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code> — <code>this</code> for chaining.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>text</code> is not a string.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { DotenvDocument } from "vael:dotenv";

const doc = new DotenvDocument().addVariable("PORT", "8080").addInlineComment("HTTP port");
console.log(doc.toString()); // "PORT=8080 # HTTP port"
```

#### DotenvDocument.addVariable

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span></div>
<pre class="vael-sig"><code>addVariable(key: <span class="vael-tok-kw">string</span>, value: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">this</span>;</code></pre>

Append or update a `KEY=value` assignment, automatically quoting when needed.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>key</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Variable name.</td></tr><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Variable value.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code> — <code>this</code> for chaining.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>key</code> or <code>value</code> is not a string.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { DotenvDocument } from "vael:dotenv";

const doc = new DotenvDocument().addVariable("GREETING", "hello world");
console.log(doc.toString());
```

#### DotenvDocument.addExportedVariable

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span></div>
<pre class="vael-sig"><code>addExportedVariable(key: <span class="vael-tok-kw">string</span>, value: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">this</span>;</code></pre>

Append or update an `export KEY=value` assignment.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>key</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Variable name.</td></tr><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Variable value.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code> — <code>this</code> for chaining.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>key</code> or <code>value</code> is not a string.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { DotenvDocument } from "vael:dotenv";

const doc = new DotenvDocument().addExportedVariable("MODE", "prod");
console.log(doc.toString()); // "export MODE=prod"
```

#### DotenvDocument.merge

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span></div>
<pre class="vael-sig"><code>merge(other: <a class="vael-type-link" href="#dotenvdocument">DotenvDocument</a>): <span class="vael-tok-kw">this</span>;</code></pre>

Apply every key from `other` into `this` using `set`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>other</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#dotenvdocument">DotenvDocument</a></code></td><td>Source <code>DotenvDocument</code> to merge from.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code> — <code>this</code> for chaining.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>other</code> is not a <code>DotenvDocument</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { parseDocument } from "vael:dotenv";

const base = parseDocument("A=1\nB=2\n");
const overrides = parseDocument("B=20\nC=30\n");
console.log(base.merge(overrides).toObject());
```

#### DotenvDocument.firstInvalid

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span></div>
<pre class="vael-sig"><code>firstInvalid(): <a class="vael-type-link" href="#dotenvinvalid">DotenvInvalid</a> | <span class="vael-tok-kw">undefined</span>;</code></pre>

Return the first recoverable parse error in this `DotenvDocument`, or `undefined`
when valid.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#dotenvinvalid">DotenvInvalid</a> | <span class="vael-tok-kw">undefined</span></code> — First invalid line diagnostic or <code>undefined</code>.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { parseDocument } from "vael:dotenv";

const doc = parseDocument("OK=1\nnot-an-assignment\n");
console.log(doc.firstInvalid()?.span.line); // 2
```

#### DotenvDocument.toObject

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span></div>
<pre class="vael-sig"><code>toObject(): <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span>&gt;;</code></pre>

Return all key-value pairs as a plain object in insertion order.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span>&gt;</code> — Plain object mapping variable names to string values.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { parseDocument } from "vael:dotenv";

const doc = parseDocument("A=1\nB=2\n");
console.log(doc.toObject()); // { A: "1", B: "2" }
```

#### DotenvDocument.toString

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span></div>
<pre class="vael-sig"><code>toString(): <span class="vael-tok-kw">string</span>;</code></pre>

Render this `DotenvDocument` back into dotenv text preserving comments and
quotes. Line endings are normalized to LF (`\n`); `source` still returns
the original text including any CRLF.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Serialized dotenv string with LF line endings.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { parseDocument } from "vael:dotenv";

const doc = parseDocument("# header\nA=1\n");
console.log(doc.toString());
```

#### DotenvDocument.toExports

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span></div>
<pre class="vael-sig"><code>toExports(): <span class="vael-tok-kw">string</span>;</code></pre>

Render this `DotenvDocument` with `export ` prefixed on every assignment
line. Line endings are normalized to LF (`\n`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Serialized dotenv string with <code>export</code> prefixes and LF line endings.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { parseDocument } from "vael:dotenv";

const doc = parseDocument("A=1\nB=2\n");
console.log(doc.toExports()); // "export A=1\nexport B=2\n"
```

#### DotenvDocument.close

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span></div>
<pre class="vael-sig"><code>close(): <span class="vael-tok-kw">void</span>;</code></pre>

Release this handle's native state deterministically. Idempotent. Subsequent
operations throw `TypeError` because the object is closed.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { parseDocument } from "vael:dotenv";

const doc = parseDocument("A=1\n");
doc.close();
console.log(doc.closed); // true
```

#### DotenvDocument.[Symbol.dispose]

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span></div>
<pre class="vael-sig"><code>[Symbol.dispose](): <span class="vael-tok-kw">void</span>;</code></pre>

Alias for `close()` with `using` / `Symbol.dispose`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { parseDocument } from "vael:dotenv";

const doc = parseDocument("A=1\n");
doc[Symbol.dispose]();
console.log(doc.closed); // true
```

## Interfaces

### DotenvSpan

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> DotenvSpan {
  <span class="vael-tok-kw">readonly</span> line: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> column: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> endLine: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> endColumn: <span class="vael-tok-kw">number</span>;
}</code></pre>

One-based source span inside a parsed `DotenvDocument`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>line</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Starting line (1-based; 0 for programmatically added nodes).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>column</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Starting column (1-based; 0 for programmatically added nodes).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>endLine</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Ending line (1-based; 0 for programmatically added nodes).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>endColumn</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Ending column (1-based; 0 for programmatically added nodes).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr></tbody></table></div>

### DotenvInvalid

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> DotenvInvalid {
  <span class="vael-tok-kw">readonly</span> message: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> span: <a class="vael-type-link" href="#dotenvspan">DotenvSpan</a>;
}</code></pre>

First recoverable parse error reported by `DotenvDocument.firstInvalid()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>message</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Description of the syntax problem.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>span</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#dotenvspan">DotenvSpan</a></code></td><td>Source span of the invalid line(s).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr></tbody></table></div>

### LoadOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> LoadOptions {
  <span class="vael-tok-kw">override</span>?: <span class="vael-tok-kw">boolean</span>;
  expand?: <span class="vael-tok-kw">boolean</span> | import(<span class="vael-tok-str">&quot;vael:os/env&quot;</span>).ExpandOptions;
  allow?: <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[];
  deny?: <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[];
  strict?: <span class="vael-tok-kw">boolean</span>;
  onInvalid?: (invalid: <a class="vael-type-link" href="#dotenvinvalid">DotenvInvalid</a>) =&gt; <span class="vael-tok-kw">void</span>;
}</code></pre>

Options accepted by `load`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>override</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Overwrite existing keys in <code>vael:os/env</code> when <code>true</code> (default: <code>false</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>expand</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span> | import(<span class="vael-tok-str">&quot;vael:os/env&quot;</span>).ExpandOptions</code></td><td>Expand interpolated values before loading (default: <code>true</code>), or pass explicit <code>ExpandOptions</code>. When <code>expand.commands</code> is enabled from <code>load()</code>, an explicit <code>allowed</code> array is required; bare <code>commands: true</code> is rejected with <code>VAEL_DOTENV_COMMANDS_REQUIRE_ALLOWLIST</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>allow</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[]</code></td><td>Optional allowlist of keys to load. When set, keys outside the list are refused. A key listed here also overrides the default loader-sensitive denylist.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>deny</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[]</code></td><td>Keys to refuse even when they appear in <code>allow</code>. Loader-sensitive names such as <code>LD_PRELOAD</code>, <code>PATH</code>, <code>NODE_OPTIONS</code>, <code>BASH_ENV</code>, and <code>LD_*</code>/ <code>DYLD_*</code>/<code>BASH_FUNC_*</code> prefixes are refused by default unless explicitly allowed. Refused keys throw <code>VAEL_DOTENV_KEY_REFUSED</code> before any write.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>strict</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Throw <code>VAEL_DOTENV_SYNTAX</code> when the source contains any invalid line (default: <code>false</code>, malformed lines are ignored).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>onInvalid</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">(invalid: <a class="vael-type-link" href="#dotenvinvalid">DotenvInvalid</a>) =&gt; <span class="vael-tok-kw">void</span></code></td><td>Optional callback invoked once for every malformed line with its diagnostic and source span before loading continues.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr></tbody></table></div>

## Type Aliases

### DotenvQuoteStyle

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> DotenvQuoteStyle = <span class="vael-tok-str">&quot;unquoted&quot;</span> | <span class="vael-tok-str">&quot;single&quot;</span> | <span class="vael-tok-str">&quot;double&quot;</span> | <span class="vael-tok-str">&quot;raw&quot;</span>;</code></pre>

Quoting style used by a dotenv assignment value.

### DotenvNode

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> DotenvNode =
  | {
      <span class="vael-tok-kw">readonly</span> kind: <span class="vael-tok-str">&quot;blank&quot;</span>;
      <span class="vael-tok-kw">readonly</span> span: <a class="vael-type-link" href="#dotenvspan">DotenvSpan</a>;
    }
  | {
      <span class="vael-tok-kw">readonly</span> kind: <span class="vael-tok-str">&quot;comment&quot;</span>;
      <span class="vael-tok-kw">readonly</span> text: <span class="vael-tok-kw">string</span>;
      <span class="vael-tok-kw">readonly</span> span: <a class="vael-type-link" href="#dotenvspan">DotenvSpan</a>;
    }
  | {
      <span class="vael-tok-kw">readonly</span> kind: <span class="vael-tok-str">&quot;assignment&quot;</span>;
      <span class="vael-tok-kw">readonly</span> exported: <span class="vael-tok-kw">boolean</span>;
      <span class="vael-tok-kw">readonly</span> key: <span class="vael-tok-kw">string</span>;
      <span class="vael-tok-kw">readonly</span> value: <span class="vael-tok-kw">string</span>;
      <span class="vael-tok-kw">readonly</span> quote: <a class="vael-type-link" href="#dotenvquotestyle">DotenvQuoteStyle</a>;
      <span class="vael-tok-kw">readonly</span> inlineComment?: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;
      <span class="vael-tok-kw">readonly</span> span: <a class="vael-type-link" href="#dotenvspan">DotenvSpan</a>;
    }
  | {
      <span class="vael-tok-kw">readonly</span> kind: <span class="vael-tok-str">&quot;invalid&quot;</span>;
      <span class="vael-tok-kw">readonly</span> text: <span class="vael-tok-kw">string</span>;
      <span class="vael-tok-kw">readonly</span> message: <span class="vael-tok-kw">string</span>;
      <span class="vael-tok-kw">readonly</span> span: <a class="vael-type-link" href="#dotenvspan">DotenvSpan</a>;
    };</code></pre>

Discriminated union representing one element of a `DotenvDocument` in
source order.
