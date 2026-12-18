---
title: "node:sys"
description: "Deprecated alias for `node:util` with the same runtime exports."
---

Deprecated alias for `node:util` with the same runtime exports.

Loading this module emits a one-time `DEP0025` deprecation warning
(`sys is deprecated. Use \`node:util\` instead.`) through
`process.emitWarning`, matching Node.js v26. The ESM namespace object
for `node:sys` is distinct from the `node:util` namespace (also as in
Node), while both CJS/default exports are the same shared util object.

<div class="vael-api-header-card">
  <div class="vael-api-header-row">
    <span class="vael-api-spec"><code>import ... from "node:sys"</code></span>
    <div class="vael-api-pills"><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span> <span class="vael-pill vael-pill-v8">vjs (V8)</span> <span class="vael-pill vael-pill-lite">vjs-lite (QuickJS)</span></div>
  </div>
  <div class="vael-api-feature"><strong>Cargo feature:</strong> <code>node-compat</code> (enabled by default; disable with <code>--no-node-compat</code>)</div>
  <div class="vael-api-note">Deprecated alias for <code>node:util</code> with the same runtime exports on <code>vjs</code> and native <code>vjs-lite</code>; not available on <code>wasm32</code>.</div>
</div>

<div class="vael-api-toc">
<div class="vael-api-toc-title">API Symbols</div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Constants (38)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#format"><div class="vael-api-toc-name"><code>format</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#formatwithoptions"><div class="vael-api-toc-name"><code>formatWithOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#inspect"><div class="vael-api-toc-name"><code>inspect</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#promisify"><div class="vael-api-toc-name"><code>promisify</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#callbackify"><div class="vael-api-toc-name"><code>callbackify</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#deprecate"><div class="vael-api-toc-name"><code>deprecate</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#inherits"><div class="vael-api-toc-name"><code>inherits</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#parseargs"><div class="vael-api-toc-name"><code>parseArgs</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#parseenv"><div class="vael-api-toc-name"><code>parseEnv</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#styletext"><div class="vael-api-toc-name"><code>styleText</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#stripvtcontrolcharacters"><div class="vael-api-toc-name"><code>stripVTControlCharacters</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#textencoder"><div class="vael-api-toc-name"><code>TextEncoder</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#textdecoder"><div class="vael-api-toc-name"><code>TextDecoder</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#isdeepstrictequal"><div class="vael-api-toc-name"><code>isDeepStrictEqual</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#aborted"><div class="vael-api-toc-name"><code>aborted</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#debuglog"><div class="vael-api-toc-name"><code>debuglog</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#debug"><div class="vael-api-toc-name"><code>debug</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#_errnoexception"><div class="vael-api-toc-name"><code>_errnoException</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#_exceptionwithhostport"><div class="vael-api-toc-name"><code>_exceptionWithHostPort</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#_extend"><div class="vael-api-toc-name"><code>_extend</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#mimeparams"><div class="vael-api-toc-name"><code>MIMEParams</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#mimetype"><div class="vael-api-toc-name"><code>MIMEType</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#convertprocesssignaltoexitcode"><div class="vael-api-toc-name"><code>convertProcessSignalToExitCode</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#debounce"><div class="vael-api-toc-name"><code>debounce</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#diff"><div class="vael-api-toc-name"><code>diff</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#getcallsites"><div class="vael-api-toc-name"><code>getCallSites</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#getsystemerrormap"><div class="vael-api-toc-name"><code>getSystemErrorMap</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#getsystemerrormessage"><div class="vael-api-toc-name"><code>getSystemErrorMessage</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#getsystemerrorname"><div class="vael-api-toc-name"><code>getSystemErrorName</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#isarray"><div class="vael-api-toc-name"><code>isArray</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#ispartialdeepstrictequal"><div class="vael-api-toc-name"><code>isPartialDeepStrictEqual</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#markpromiseashandled"><div class="vael-api-toc-name"><code>markPromiseAsHandled</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#settracesigint"><div class="vael-api-toc-name"><code>setTraceSigInt</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#throttle"><div class="vael-api-toc-name"><code>throttle</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#tousvstring"><div class="vael-api-toc-name"><code>toUSVString</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#transferableabortcontroller"><div class="vael-api-toc-name"><code>transferableAbortController</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#transferableabortsignal"><div class="vael-api-toc-name"><code>transferableAbortSignal</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></span></div><div class="vael-api-toc-desc"></div></a>
<a class="vael-api-toc-item" href="#types"><div class="vael-api-toc-name"><code>types</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></span></div><div class="vael-api-toc-desc"></div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Default Export (1)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#default-export-1"><div class="vael-api-toc-name"><code>default export</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.16</span></span></div><div class="vael-api-toc-desc">Default export of <code>node:sys</code>.</div></a>
</div></div>
</div>

## Constants

### format

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> format: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:util&quot;</span>).format;</code></pre>

### formatWithOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> formatWithOptions: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:util&quot;</span>).formatWithOptions;</code></pre>

### inspect

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> inspect: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:util&quot;</span>).inspect;</code></pre>

### promisify

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> promisify: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:util&quot;</span>).promisify;</code></pre>

### callbackify

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> callbackify: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:util&quot;</span>).callbackify;</code></pre>

### deprecate

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> deprecate: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:util&quot;</span>).deprecate;</code></pre>

### inherits

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> inherits: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:util&quot;</span>).inherits;</code></pre>

### parseArgs

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> parseArgs: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:util&quot;</span>).parseArgs;</code></pre>

### parseEnv

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> parseEnv: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:util&quot;</span>).parseEnv;</code></pre>

### styleText

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> styleText: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:util&quot;</span>).styleText;</code></pre>

### stripVTControlCharacters

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> stripVTControlCharacters: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:util&quot;</span>).stripVTControlCharacters;</code></pre>

### TextEncoder

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> TextEncoder: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:util&quot;</span>).TextEncoder;</code></pre>

### TextDecoder

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> TextDecoder: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:util&quot;</span>).TextDecoder;</code></pre>

### isDeepStrictEqual

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> isDeepStrictEqual: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:util&quot;</span>).isDeepStrictEqual;</code></pre>

### aborted

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> aborted: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:util&quot;</span>).aborted;</code></pre>

### debuglog

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> debuglog: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:util&quot;</span>).debuglog;</code></pre>

### debug

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> debug: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:util&quot;</span>).debug;</code></pre>

### _errnoException

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> _errnoException: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:util&quot;</span>)._errnoException;</code></pre>

### _exceptionWithHostPort

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> _exceptionWithHostPort: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:util&quot;</span>)._exceptionWithHostPort;</code></pre>

### _extend

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> _extend: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:util&quot;</span>)._extend;</code></pre>

### MIMEParams

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> MIMEParams: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:util&quot;</span>).MIMEParams;</code></pre>

### MIMEType

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> MIMEType: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:util&quot;</span>).MIMEType;</code></pre>

### convertProcessSignalToExitCode

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> convertProcessSignalToExitCode: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:util&quot;</span>).convertProcessSignalToExitCode;</code></pre>

### debounce

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> debounce: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:util&quot;</span>).debounce;</code></pre>

### diff

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> diff: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:util&quot;</span>).diff;</code></pre>

### getCallSites

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> getCallSites: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:util&quot;</span>).getCallSites;</code></pre>

### getSystemErrorMap

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> getSystemErrorMap: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:util&quot;</span>).getSystemErrorMap;</code></pre>

### getSystemErrorMessage

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> getSystemErrorMessage: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:util&quot;</span>).getSystemErrorMessage;</code></pre>

### getSystemErrorName

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> getSystemErrorName: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:util&quot;</span>).getSystemErrorName;</code></pre>

### isArray

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> isArray: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:util&quot;</span>).isArray;</code></pre>

### isPartialDeepStrictEqual

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> isPartialDeepStrictEqual: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:util&quot;</span>).isPartialDeepStrictEqual;</code></pre>

### markPromiseAsHandled

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> markPromiseAsHandled: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:util&quot;</span>).markPromiseAsHandled;</code></pre>

### setTraceSigInt

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> setTraceSigInt: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:util&quot;</span>).setTraceSigInt;</code></pre>

### throttle

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> throttle: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:util&quot;</span>).throttle;</code></pre>

### toUSVString

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> toUSVString: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:util&quot;</span>).toUSVString;</code></pre>

### transferableAbortController

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> transferableAbortController: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:util&quot;</span>).transferableAbortController;</code></pre>

### transferableAbortSignal

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> transferableAbortSignal: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:util&quot;</span>).transferableAbortSignal;</code></pre>

### types

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> types: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:util&quot;</span>).types;</code></pre>

## Default Export

### default export

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">default</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.16</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">const</span> util: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:util&quot;</span>).<span class="vael-tok-kw">default</span>;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">default</span> util;</code></pre>

Default export of `node:sys`.
