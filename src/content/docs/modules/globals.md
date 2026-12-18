---
title: "Globals (Web, Vael & console)"
description: "Default Web/WinterCG globals, opt-in Node globals, Vael introspection, and console across native vjs and vjs-lite."
---

Since `v0.0.0-alpha.14`, native `vjs` (V8) and `vjs-lite` (QuickJS) enable Web/WinterCG globals by default alongside `Vael` and `console`. Node-specific globals remain opt-in.

Default Web globals include streaming WHATWG `fetch` / `Headers` / `Request` / `Response`, `crypto` / `Crypto` / `SubtleCrypto` / `CryptoKey`, Web Streams, `TextEncoder` / `TextDecoder`, `atob` / `btoa`, `URL` / `URLSearchParams`, `Blob` / `File` / `FormData`, events, abort signals, `DOMException`, `structuredClone`, `MessageChannel` / `MessagePort` / `BroadcastChannel`, `queueMicrotask`, timers, and `performance` / `Performance*`. Global `fetch` permits private/loopback endpoints; [`vael:fetch`](/modules/vael-fetch/) retains SSRF-hardened defaults and atomic download/progress extensions.

`--node-globals` / `VAELJS_NODE_GLOBALS` adds only `global`, `process`, `Buffer`, `setImmediate`, and `clearImmediate`. `--no-node-globals` overrides the environment without removing Web globals; `--no-node-compat` disables `node:*` modules, Node globals, npm CommonJS, and the extra WinterCG globals while keeping native `TextEncoder`, `TextDecoder`, WHATWG `URL` / `URLSearchParams`, and the WebCrypto subset (QuickJS requires `vael-crypto` or `node-compat` for WebCrypto). Lite timers require the `timers` feature. The browser Wasm playground stays at 36 `vael:*` modules without `node:*` or Web global expansion. See the [compatibility matrix](/architecture/node-compat-matrix/#opt-in-node-globals). The declarations below describe the default surface; opt-in Node globals are intentionally absent.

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

### ReadableStream

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">declare</span> <span class="vael-tok-kw">const</span> ReadableStream: <a class="vael-type-link" href="#readablestreamconstructor">ReadableStreamConstructor</a>;</code></pre>

Web Streams constructor for `ReadableStream`.

### ReadableStreamDefaultController

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">declare</span> <span class="vael-tok-kw">const</span> ReadableStreamDefaultController: <a class="vael-type-link" href="#readablestreamdefaultcontrollerconstructor">ReadableStreamDefaultControllerConstructor</a>;</code></pre>

Web Streams controller constructor for `ReadableStreamDefaultController`.

### ReadableStreamDefaultReader

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">declare</span> <span class="vael-tok-kw">const</span> ReadableStreamDefaultReader: <a class="vael-type-link" href="#readablestreamdefaultreaderconstructor">ReadableStreamDefaultReaderConstructor</a>;</code></pre>

Web Streams reader constructor for `ReadableStreamDefaultReader`.

### WritableStream

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">declare</span> <span class="vael-tok-kw">const</span> WritableStream: <a class="vael-type-link" href="#writablestreamconstructor">WritableStreamConstructor</a>;</code></pre>

Web Streams constructor for `WritableStream`.

### WritableStreamDefaultController

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">declare</span> <span class="vael-tok-kw">const</span> WritableStreamDefaultController: <a class="vael-type-link" href="#writablestreamdefaultcontrollerconstructor">WritableStreamDefaultControllerConstructor</a>;</code></pre>

Web Streams controller constructor for `WritableStreamDefaultController`.

### WritableStreamDefaultWriter

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">declare</span> <span class="vael-tok-kw">const</span> WritableStreamDefaultWriter: <a class="vael-type-link" href="#writablestreamdefaultwriterconstructor">WritableStreamDefaultWriterConstructor</a>;</code></pre>

Web Streams writer constructor for `WritableStreamDefaultWriter`.

### TransformStream

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">declare</span> <span class="vael-tok-kw">const</span> TransformStream: <a class="vael-type-link" href="#transformstreamconstructor">TransformStreamConstructor</a>;</code></pre>

Web Streams constructor for `TransformStream`.

### TransformStreamDefaultController

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">declare</span> <span class="vael-tok-kw">const</span> TransformStreamDefaultController: <a class="vael-type-link" href="#transformstreamdefaultcontrollerconstructor">TransformStreamDefaultControllerConstructor</a>;</code></pre>

Web Streams controller constructor for `TransformStreamDefaultController`.

### ByteLengthQueuingStrategy

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">declare</span> <span class="vael-tok-kw">const</span> ByteLengthQueuingStrategy: <a class="vael-type-link" href="#bytelengthqueuingstrategyconstructor">ByteLengthQueuingStrategyConstructor</a>;</code></pre>

Byte-length queuing strategy constructor.

### CountQueuingStrategy

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">declare</span> <span class="vael-tok-kw">const</span> CountQueuingStrategy: <a class="vael-type-link" href="#countqueuingstrategyconstructor">CountQueuingStrategyConstructor</a>;</code></pre>

Chunk-count queuing strategy constructor.

### crypto

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">declare</span> <span class="vael-tok-kw">const</span> crypto: <a class="vael-type-link" href="#crypto-2">Crypto</a>;</code></pre>

WebCrypto instance, unless the host disabled `vael:crypto`.

### Crypto

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">declare</span> <span class="vael-tok-kw">const</span> Crypto: <a class="vael-type-link" href="#cryptoconstructor">CryptoConstructor</a>;</code></pre>

WebCrypto `Crypto` constructor.

### SubtleCrypto

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">declare</span> <span class="vael-tok-kw">const</span> SubtleCrypto: <a class="vael-type-link" href="#subtlecryptoconstructor">SubtleCryptoConstructor</a>;</code></pre>

WebCrypto `SubtleCrypto` constructor.

### CryptoKey

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">declare</span> <span class="vael-tok-kw">const</span> CryptoKey: <a class="vael-type-link" href="#cryptokeyconstructor">CryptoKeyConstructor</a>;</code></pre>

WebCrypto `CryptoKey` constructor.

### TextEncoder

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">declare</span> <span class="vael-tok-kw">const</span> TextEncoder: <a class="vael-type-link" href="#textencoderconstructor">TextEncoderConstructor</a>;</code></pre>

UTF-8 `TextEncoder` constructor.

### TextDecoder

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">declare</span> <span class="vael-tok-kw">const</span> TextDecoder: <a class="vael-type-link" href="#textdecoderconstructor">TextDecoderConstructor</a>;</code></pre>

Streaming `TextDecoder` constructor.

### URL

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">declare</span> <span class="vael-tok-kw">const</span> URL: <a class="vael-type-link" href="#urlconstructor">URLConstructor</a>;</code></pre>

WHATWG `URL` constructor.

### URLSearchParams

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">declare</span> <span class="vael-tok-kw">const</span> URLSearchParams: <a class="vael-type-link" href="#urlsearchparamsconstructor">URLSearchParamsConstructor</a>;</code></pre>

WHATWG `URLSearchParams` constructor.

### Blob

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">declare</span> <span class="vael-tok-kw">const</span> Blob: <a class="vael-type-link" href="#blobconstructor">BlobConstructor</a>;</code></pre>

Immutable `Blob` constructor.

### File

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">declare</span> <span class="vael-tok-kw">const</span> File: <a class="vael-type-link" href="#fileconstructor">FileConstructor</a>;</code></pre>

Named `File` constructor extending `Blob`.

### FormData

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">declare</span> <span class="vael-tok-kw">const</span> FormData: <a class="vael-type-link" href="#formdataconstructor">FormDataConstructor</a>;</code></pre>

Multipart/urlencoded `FormData` constructor.

### Event

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">declare</span> <span class="vael-tok-kw">const</span> Event: <a class="vael-type-link" href="#eventconstructor">EventConstructor</a>;</code></pre>

Standard `Event` constructor.

### CustomEvent

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">declare</span> <span class="vael-tok-kw">const</span> CustomEvent: <a class="vael-type-link" href="#customeventconstructor">CustomEventConstructor</a>;</code></pre>

Standard `CustomEvent` constructor.

### EventTarget

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">declare</span> <span class="vael-tok-kw">const</span> EventTarget: <a class="vael-type-link" href="#eventtargetconstructor">EventTargetConstructor</a>;</code></pre>

Standard `EventTarget` constructor.

### AbortController

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">declare</span> <span class="vael-tok-kw">const</span> AbortController: <a class="vael-type-link" href="#abortcontrollerconstructor">AbortControllerConstructor</a>;</code></pre>

Standard `AbortController` constructor.

### AbortSignal

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">declare</span> <span class="vael-tok-kw">const</span> AbortSignal: <a class="vael-type-link" href="#abortsignalconstructor">AbortSignalConstructor</a>;</code></pre>

Standard `AbortSignal` constructor.

### DOMException

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">declare</span> <span class="vael-tok-kw">const</span> DOMException: <a class="vael-type-link" href="#domexceptionconstructor">DOMExceptionConstructor</a>;</code></pre>

Standard `DOMException` constructor.

### MessageChannel

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">declare</span> <span class="vael-tok-kw">const</span> MessageChannel: <a class="vael-type-link" href="#messagechannelconstructor">MessageChannelConstructor</a>;</code></pre>

Standard `MessageChannel` constructor.

### MessagePort

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">declare</span> <span class="vael-tok-kw">const</span> MessagePort: <a class="vael-type-link" href="#messageportconstructor">MessagePortConstructor</a>;</code></pre>

Standard `MessagePort` constructor.

### BroadcastChannel

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">declare</span> <span class="vael-tok-kw">const</span> BroadcastChannel: <a class="vael-type-link" href="#broadcastchannelconstructor">BroadcastChannelConstructor</a>;</code></pre>

Standard `BroadcastChannel` constructor.

### performance

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">declare</span> <span class="vael-tok-kw">const</span> performance: <a class="vael-type-link" href="#vaelperformance">VaelPerformance</a>;</code></pre>

High-resolution `performance` clock and timeline API on `globalThis.performance`.

### PerformanceEntry

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">declare</span> <span class="vael-tok-kw">const</span> PerformanceEntry: <a class="vael-type-link" href="#performanceentryconstructor">PerformanceEntryConstructor</a>;</code></pre>

`PerformanceEntry` constructor.

### PerformanceMark

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">declare</span> <span class="vael-tok-kw">const</span> PerformanceMark: <a class="vael-type-link" href="#performancemarkconstructor">PerformanceMarkConstructor</a>;</code></pre>

`PerformanceMark` constructor.

### PerformanceMeasure

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">declare</span> <span class="vael-tok-kw">const</span> PerformanceMeasure: <a class="vael-type-link" href="#performancemeasureconstructor">PerformanceMeasureConstructor</a>;</code></pre>

`PerformanceMeasure` constructor.

### PerformanceObserver

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">declare</span> <span class="vael-tok-kw">const</span> PerformanceObserver: <a class="vael-type-link" href="#performanceobserverconstructor">PerformanceObserverConstructor</a>;</code></pre>

`PerformanceObserver` constructor.

### Headers

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">declare</span> <span class="vael-tok-kw">const</span> Headers: <a class="vael-type-link" href="#headersconstructor">HeadersConstructor</a>;</code></pre>

WHATWG HTTP `Headers` constructor.

### Request

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">declare</span> <span class="vael-tok-kw">const</span> Request: <a class="vael-type-link" href="#requestconstructor">RequestConstructor</a>;</code></pre>

WHATWG HTTP `Request` constructor.

### Response

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">declare</span> <span class="vael-tok-kw">const</span> Response: <a class="vael-type-link" href="#responseconstructor">ResponseConstructor</a>;</code></pre>

WHATWG HTTP `Response` constructor.

## Functions and Type Aliases

### VaelBinaryBufferSource

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">type</span> VaelBinaryBufferSource = <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a>;</code></pre>

Binary view or buffer source accepted by encoding and cryptography APIs.

### VaelBlobPart

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">type</span> VaelBlobPart = <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a> | <a class="vael-type-link" href="#blob-1">Blob</a>;</code></pre>

Primitive or binary chunk source accepted by `Blob` and `File` constructors.

### AlgorithmIdentifier

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">type</span> AlgorithmIdentifier = <span class="vael-tok-kw">string</span> | { name: <span class="vael-tok-kw">string</span>; [key: <span class="vael-tok-kw">string</span>]: <span class="vael-tok-kw">any</span> };</code></pre>

WebCrypto algorithm dictionary or name.

### VaelWebHmacHash

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">type</span> VaelWebHmacHash = <span class="vael-tok-str">&quot;SHA-1&quot;</span> | <span class="vael-tok-str">&quot;SHA-256&quot;</span> | <span class="vael-tok-str">&quot;SHA-384&quot;</span> | <span class="vael-tok-str">&quot;SHA-512&quot;</span>;</code></pre>

Supported hashes for WebCrypto HMAC keys. SHA-1 is for raw HMAC interoperability only.

### KeyUsage

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">type</span> KeyUsage =
  | <span class="vael-tok-str">&quot;encrypt&quot;</span>
  | <span class="vael-tok-str">&quot;decrypt&quot;</span>
  | <span class="vael-tok-str">&quot;sign&quot;</span>
  | <span class="vael-tok-str">&quot;verify&quot;</span>
  | <span class="vael-tok-str">&quot;deriveKey&quot;</span>
  | <span class="vael-tok-str">&quot;deriveBits&quot;</span>
  | <span class="vael-tok-str">&quot;wrapKey&quot;</span>
  | <span class="vael-tok-str">&quot;unwrapKey&quot;</span>;</code></pre>

WebCrypto key usage tag.

### KeyFormat

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">type</span> KeyFormat = <span class="vael-tok-str">&quot;raw&quot;</span> | <span class="vael-tok-str">&quot;pkcs8&quot;</span> | <span class="vael-tok-str">&quot;spki&quot;</span> | <span class="vael-tok-str">&quot;jwk&quot;</span>;</code></pre>

WebCrypto key serialization format.

### KeyType

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">type</span> KeyType = <span class="vael-tok-str">&quot;public&quot;</span> | <span class="vael-tok-str">&quot;private&quot;</span> | <span class="vael-tok-str">&quot;secret&quot;</span>;</code></pre>

WebCrypto key classification.

### URLSearchParamsInit

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">type</span> URLSearchParamsInit =
  | <span class="vael-tok-kw">string</span>
  | <a class="vael-type-link" href="#urlsearchparams-1">URLSearchParams</a>
  | <span class="vael-tok-kw">readonly</span> [<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span>][]
  | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Iteration_protocols" target="_blank" rel="noopener">Iterable</a>&lt;[<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span>]&gt;
  | <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span>&gt;;</code></pre>

Input accepted by `new URLSearchParams(init)`.

### FormDataEntryValue

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">type</span> FormDataEntryValue = <span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#file-1">File</a>;</code></pre>

Value stored in a `FormData` entry (`string` or `File`).

### EventListener

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">type</span> EventListener = ((evt: <a class="vael-type-link" href="#event-1">Event</a>) =&gt; <span class="vael-tok-kw">void</span>) | { handleEvent(object: <a class="vael-type-link" href="#event-1">Event</a>): <span class="vael-tok-kw">void</span> };</code></pre>

Event listener function or object implementing `handleEvent()`.

### PerformanceObserverCallback

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">type</span> PerformanceObserverCallback = (list: <a class="vael-type-link" href="#performanceobserverentrylist">PerformanceObserverEntryList</a>, observer: <a class="vael-type-link" href="#performanceobserver-1">PerformanceObserver</a>) =&gt; <span class="vael-tok-kw">void</span>;</code></pre>

Callback invoked by `PerformanceObserver` when new entries arrive.

### HeadersInit

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">type</span> HeadersInit = <a class="vael-type-link" href="#headers-1">Headers</a> | <span class="vael-tok-kw">readonly</span> [<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span>][] | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Iteration_protocols" target="_blank" rel="noopener">Iterable</a>&lt;[<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span>]&gt; | <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span>&gt;;</code></pre>

Header collection initializers accepted by `new Headers()`, `Request`, and `Response`.

### BodyInit

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">type</span> BodyInit =
  | <span class="vael-tok-kw">string</span>
  | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a>
  | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a>
  | <a class="vael-type-link" href="#blob-1">Blob</a>
  | <a class="vael-type-link" href="#formdata-1">FormData</a>
  | <a class="vael-type-link" href="#urlsearchparams-1">URLSearchParams</a>
  | <a class="vael-type-link" href="#readablestream-1">ReadableStream</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;;</code></pre>

Request and response payload types supported by `Request`, `Response`, and `fetch()`.

### RequestRedirect

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">type</span> RequestRedirect = <span class="vael-tok-str">&quot;follow&quot;</span> | <span class="vael-tok-str">&quot;manual&quot;</span> | <span class="vael-tok-str">&quot;error&quot;</span>;</code></pre>

HTTP redirect handling policy accepted by `Request` and `fetch()`.

### RequestInfo

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">type</span> RequestInfo = <span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#url-1">URL</a> | <a class="vael-type-link" href="#request-1">Request</a>;</code></pre>

Input value accepted by `new Request(input, init)` and `fetch(input, init)`.

### ResponseType

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">type</span> ResponseType = <span class="vael-tok-str">&quot;basic&quot;</span> | <span class="vael-tok-str">&quot;default&quot;</span> | <span class="vael-tok-str">&quot;error&quot;</span>;</code></pre>

Response origin classification.

### atob

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">declare</span> <span class="vael-tok-kw">function</span> atob(data: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span>;</code></pre>

Decode a Base64-encoded ASCII string into a Latin-1 binary string.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>data</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
console.log(atob("dmFlbGpz"));
```

### btoa

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">declare</span> <span class="vael-tok-kw">function</span> btoa(data: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span>;</code></pre>

Encode a Latin-1 binary string into Base64 ASCII text.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>data</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
console.log(btoa("vaeljs"));
```

### structuredClone

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">declare</span> <span class="vael-tok-kw">function</span> structuredClone&lt;T&gt;(value: T, options?: <a class="vael-type-link" href="#structuredserializeoptions">StructuredSerializeOptions</a>): T;</code></pre>

Deep-clone a JavaScript value using the structured clone algorithm.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline">T</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#structuredserializeoptions">StructuredSerializeOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">T</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
const copy = structuredClone({ ok: true });
```

### queueMicrotask

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">declare</span> <span class="vael-tok-kw">function</span> queueMicrotask(callback: () =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Enqueue a microtask callback on the microtask checkpoint queue.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>callback</code></td><td><code class="vael-type-inline">() =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
queueMicrotask(() => console.log("microtask"));
```

### setTimeout

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">declare</span> <span class="vael-tok-kw">function</span> setTimeout(callback: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>, delay?: <span class="vael-tok-kw">number</span>, ...args: <span class="vael-tok-kw">any</span>[]): <a class="vael-type-link" href="#vaeltimerhandle">VaelTimerHandle</a>;</code></pre>

Schedule a one-shot callback after `delay` milliseconds (available when timers are enabled).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>callback</code></td><td><code class="vael-type-inline">(...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>delay</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>...args</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">any</span>[]</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#vaeltimerhandle">VaelTimerHandle</a></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
const id = setTimeout(() => console.log("tick"), 10);
```

### clearTimeout

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">declare</span> <span class="vael-tok-kw">function</span> clearTimeout(id?: <a class="vael-type-link" href="#vaeltimerhandle">VaelTimerHandle</a> | <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Cancel a timer scheduled via `setTimeout()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>id</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#vaeltimerhandle">VaelTimerHandle</a> | <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
clearTimeout(setTimeout(() => {}, 10));
```

### setInterval

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">declare</span> <span class="vael-tok-kw">function</span> setInterval(callback: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>, delay?: <span class="vael-tok-kw">number</span>, ...args: <span class="vael-tok-kw">any</span>[]): <a class="vael-type-link" href="#vaeltimerhandle">VaelTimerHandle</a>;</code></pre>

Schedule a repeating interval callback every `delay` milliseconds (available when timers are enabled).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>callback</code></td><td><code class="vael-type-inline">(...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>delay</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>...args</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">any</span>[]</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#vaeltimerhandle">VaelTimerHandle</a></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
const id = setInterval(() => clearInterval(id), 10);
```

### clearInterval

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">declare</span> <span class="vael-tok-kw">function</span> clearInterval(id?: <a class="vael-type-link" href="#vaeltimerhandle">VaelTimerHandle</a> | <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Cancel an interval scheduled via `setInterval()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>id</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#vaeltimerhandle">VaelTimerHandle</a> | <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
const id = setInterval(() => {}, 10);
clearInterval(id);
```

### fetch

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">declare</span> <span class="vael-tok-kw">function</span> fetch(input: <a class="vael-type-link" href="#requestinfo">RequestInfo</a>, init?: <a class="vael-type-link" href="#requestinit">RequestInit</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#response-1">Response</a>&gt;;</code></pre>

Perform a standard WHATWG `fetch()` request (`http:`, `https:`, or `data:`),
returning a `Promise<Response>`. Allows loopback/private endpoints; use
`vael:fetch` when SSRF-hardened defaults are desired.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>input</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#requestinfo">RequestInfo</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>init</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#requestinit">RequestInit</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#response-1">Response</a>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
const res = await fetch("https://example.com");
console.log(res.status);
```

## Interfaces

### VaelConsole

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">interface</span> VaelConsole <span class="vael-tok-kw">extends</span> import(<span class="vael-tok-str">&quot;vael:console&quot;</span>).VaelConsole { }</code></pre>

Standard console output methods installed on `globalThis.console` in the
`vjs` / `vjs-lite` runtime with exactly five methods.

`log`, `debug`, and `info` write to stdout; `warn` and `error` write to
stderr. Formatting is bounded, accessor-safe, and does not interpret
format specifiers; strings print unchanged (including raw terminal escape
sequences). Writes are synchronous and ignore closed pipes.

### VaelBuiltInModuleMap

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">interface</span> VaelBuiltInModuleMap {
  <span class="vael-tok-str">&quot;node:assert&quot;</span>: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:assert&quot;</span>).<span class="vael-tok-kw">default</span> | <span class="vael-tok-kw">undefined</span>;
  <span class="vael-tok-str">&quot;node:assert/strict&quot;</span>: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:assert/strict&quot;</span>).<span class="vael-tok-kw">default</span> | <span class="vael-tok-kw">undefined</span>;
  <span class="vael-tok-str">&quot;node:async_hooks&quot;</span>: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:async_hooks&quot;</span>).<span class="vael-tok-kw">default</span> | <span class="vael-tok-kw">undefined</span>;
  <span class="vael-tok-str">&quot;node:buffer&quot;</span>: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:buffer&quot;</span>).<span class="vael-tok-kw">default</span> | <span class="vael-tok-kw">undefined</span>;
  <span class="vael-tok-str">&quot;node:child_process&quot;</span>: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:child_process&quot;</span>).<span class="vael-tok-kw">default</span> | <span class="vael-tok-kw">undefined</span>;
  <span class="vael-tok-str">&quot;node:console&quot;</span>: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:console&quot;</span>).<span class="vael-tok-kw">default</span> | <span class="vael-tok-kw">undefined</span>;
  <span class="vael-tok-str">&quot;node:constants&quot;</span>: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:constants&quot;</span>).<span class="vael-tok-kw">default</span> | <span class="vael-tok-kw">undefined</span>;
  <span class="vael-tok-str">&quot;node:crypto&quot;</span>: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:crypto&quot;</span>).<span class="vael-tok-kw">default</span> | <span class="vael-tok-kw">undefined</span>;
  <span class="vael-tok-str">&quot;node:dgram&quot;</span>: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:dgram&quot;</span>).<span class="vael-tok-kw">default</span> | <span class="vael-tok-kw">undefined</span>;
  <span class="vael-tok-str">&quot;node:diagnostics_channel&quot;</span>: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:diagnostics_channel&quot;</span>).<span class="vael-tok-kw">default</span> | <span class="vael-tok-kw">undefined</span>;
  <span class="vael-tok-str">&quot;node:dns&quot;</span>: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:dns&quot;</span>).<span class="vael-tok-kw">default</span> | <span class="vael-tok-kw">undefined</span>;
  <span class="vael-tok-str">&quot;node:dns/promises&quot;</span>: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:dns/promises&quot;</span>).<span class="vael-tok-kw">default</span> | <span class="vael-tok-kw">undefined</span>;
  <span class="vael-tok-str">&quot;node:events&quot;</span>: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:events&quot;</span>).<span class="vael-tok-kw">default</span> | <span class="vael-tok-kw">undefined</span>;
  <span class="vael-tok-str">&quot;node:fs&quot;</span>: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:fs&quot;</span>).<span class="vael-tok-kw">default</span> | <span class="vael-tok-kw">undefined</span>;
  <span class="vael-tok-str">&quot;node:fs/promises&quot;</span>: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:fs/promises&quot;</span>).<span class="vael-tok-kw">default</span> | <span class="vael-tok-kw">undefined</span>;
  <span class="vael-tok-str">&quot;node:http&quot;</span>: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:http&quot;</span>).<span class="vael-tok-kw">default</span> | <span class="vael-tok-kw">undefined</span>;
  <span class="vael-tok-str">&quot;node:http2&quot;</span>: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:http2&quot;</span>).<span class="vael-tok-kw">default</span> | <span class="vael-tok-kw">undefined</span>;
  <span class="vael-tok-str">&quot;node:https&quot;</span>: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:https&quot;</span>).<span class="vael-tok-kw">default</span> | <span class="vael-tok-kw">undefined</span>;
  <span class="vael-tok-str">&quot;node:module&quot;</span>: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:module&quot;</span>).<span class="vael-tok-kw">default</span> | <span class="vael-tok-kw">undefined</span>;
  <span class="vael-tok-str">&quot;node:net&quot;</span>: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:net&quot;</span>).<span class="vael-tok-kw">default</span> | <span class="vael-tok-kw">undefined</span>;
  <span class="vael-tok-str">&quot;node:os&quot;</span>: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:os&quot;</span>).<span class="vael-tok-kw">default</span> | <span class="vael-tok-kw">undefined</span>;
  <span class="vael-tok-str">&quot;node:path&quot;</span>: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:path&quot;</span>).<span class="vael-tok-kw">default</span> | <span class="vael-tok-kw">undefined</span>;
  <span class="vael-tok-str">&quot;node:path/posix&quot;</span>: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:path/posix&quot;</span>).<span class="vael-tok-kw">default</span> | <span class="vael-tok-kw">undefined</span>;
  <span class="vael-tok-str">&quot;node:path/win32&quot;</span>: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:path/win32&quot;</span>).<span class="vael-tok-kw">default</span> | <span class="vael-tok-kw">undefined</span>;
  <span class="vael-tok-str">&quot;node:perf_hooks&quot;</span>: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:perf_hooks&quot;</span>).<span class="vael-tok-kw">default</span> | <span class="vael-tok-kw">undefined</span>;
  <span class="vael-tok-str">&quot;node:process&quot;</span>: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:process&quot;</span>).<span class="vael-tok-kw">default</span> | <span class="vael-tok-kw">undefined</span>;
  <span class="vael-tok-str">&quot;node:punycode&quot;</span>: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:punycode&quot;</span>).<span class="vael-tok-kw">default</span> | <span class="vael-tok-kw">undefined</span>;
  <span class="vael-tok-str">&quot;node:querystring&quot;</span>: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:querystring&quot;</span>).<span class="vael-tok-kw">default</span> | <span class="vael-tok-kw">undefined</span>;
  <span class="vael-tok-str">&quot;node:readline&quot;</span>: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:readline&quot;</span>).<span class="vael-tok-kw">default</span> | <span class="vael-tok-kw">undefined</span>;
  <span class="vael-tok-str">&quot;node:readline/promises&quot;</span>: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:readline/promises&quot;</span>).<span class="vael-tok-kw">default</span> | <span class="vael-tok-kw">undefined</span>;
  <span class="vael-tok-str">&quot;node:sqlite&quot;</span>: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:sqlite&quot;</span>).<span class="vael-tok-kw">default</span> | <span class="vael-tok-kw">undefined</span>;
  <span class="vael-tok-str">&quot;node:sea&quot;</span>: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:sea&quot;</span>).<span class="vael-tok-kw">default</span> | <span class="vael-tok-kw">undefined</span>;
  <span class="vael-tok-str">&quot;node:quic&quot;</span>: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:quic&quot;</span>).<span class="vael-tok-kw">default</span> | <span class="vael-tok-kw">undefined</span>;
  <span class="vael-tok-str">&quot;node:ffi&quot;</span>: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:ffi&quot;</span>).<span class="vael-tok-kw">default</span> | <span class="vael-tok-kw">undefined</span>;
  <span class="vael-tok-str">&quot;node:repl&quot;</span>: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:repl&quot;</span>).<span class="vael-tok-kw">default</span> | <span class="vael-tok-kw">undefined</span>;
  <span class="vael-tok-str">&quot;node:stream&quot;</span>: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:stream&quot;</span>).<span class="vael-tok-kw">default</span> | <span class="vael-tok-kw">undefined</span>;
  <span class="vael-tok-str">&quot;node:stream/consumers&quot;</span>: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:stream/consumers&quot;</span>).<span class="vael-tok-kw">default</span> | <span class="vael-tok-kw">undefined</span>;
  <span class="vael-tok-str">&quot;node:stream/promises&quot;</span>: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:stream/promises&quot;</span>).<span class="vael-tok-kw">default</span> | <span class="vael-tok-kw">undefined</span>;
  <span class="vael-tok-str">&quot;node:stream/web&quot;</span>: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:stream/web&quot;</span>).<span class="vael-tok-kw">default</span> | <span class="vael-tok-kw">undefined</span>;
  <span class="vael-tok-str">&quot;node:string_decoder&quot;</span>: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:string_decoder&quot;</span>).<span class="vael-tok-kw">default</span> | <span class="vael-tok-kw">undefined</span>;
  <span class="vael-tok-str">&quot;node:sys&quot;</span>: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:sys&quot;</span>).<span class="vael-tok-kw">default</span> | <span class="vael-tok-kw">undefined</span>;
  <span class="vael-tok-str">&quot;node:test&quot;</span>: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:test&quot;</span>).<span class="vael-tok-kw">default</span> | <span class="vael-tok-kw">undefined</span>;
  <span class="vael-tok-str">&quot;node:test/reporters&quot;</span>: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:test/reporters&quot;</span>).<span class="vael-tok-kw">default</span> | <span class="vael-tok-kw">undefined</span>;
  <span class="vael-tok-str">&quot;node:timers&quot;</span>: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:timers&quot;</span>).<span class="vael-tok-kw">default</span> | <span class="vael-tok-kw">undefined</span>;
  <span class="vael-tok-str">&quot;node:timers/promises&quot;</span>: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:timers/promises&quot;</span>).<span class="vael-tok-kw">default</span> | <span class="vael-tok-kw">undefined</span>;
  <span class="vael-tok-str">&quot;node:tls&quot;</span>: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:tls&quot;</span>).<span class="vael-tok-kw">default</span> | <span class="vael-tok-kw">undefined</span>;
  <span class="vael-tok-str">&quot;node:tty&quot;</span>: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:tty&quot;</span>).<span class="vael-tok-kw">default</span> | <span class="vael-tok-kw">undefined</span>;
  <span class="vael-tok-str">&quot;node:url&quot;</span>: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:url&quot;</span>).<span class="vael-tok-kw">default</span> | <span class="vael-tok-kw">undefined</span>;
  <span class="vael-tok-str">&quot;node:util&quot;</span>: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:util&quot;</span>).<span class="vael-tok-kw">default</span> | <span class="vael-tok-kw">undefined</span>;
  <span class="vael-tok-str">&quot;node:util/types&quot;</span>: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:util/types&quot;</span>).<span class="vael-tok-kw">default</span> | <span class="vael-tok-kw">undefined</span>;
  <span class="vael-tok-str">&quot;node:vm&quot;</span>: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:vm&quot;</span>).<span class="vael-tok-kw">default</span> | <span class="vael-tok-kw">undefined</span>;
  <span class="vael-tok-str">&quot;node:v8&quot;</span>: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:v8&quot;</span>).<span class="vael-tok-kw">default</span> | <span class="vael-tok-kw">undefined</span>;
  <span class="vael-tok-str">&quot;node:worker_threads&quot;</span>: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:worker_threads&quot;</span>).<span class="vael-tok-kw">default</span> | <span class="vael-tok-kw">undefined</span>;
  <span class="vael-tok-str">&quot;node:zlib&quot;</span>: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:zlib&quot;</span>).<span class="vael-tok-kw">default</span> | <span class="vael-tok-kw">undefined</span>;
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
  <span class="vael-tok-str">&quot;vael:config&quot;</span>: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:config&quot;</span>);
  <span class="vael-tok-str">&quot;vael:config/dotenv&quot;</span>: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:config/dotenv&quot;</span>);
  <span class="vael-tok-str">&quot;vael:config/env&quot;</span>: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:config/env&quot;</span>);
  <span class="vael-tok-str">&quot;vael:config/json&quot;</span>: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:config/json&quot;</span>);
  <span class="vael-tok-str">&quot;vael:config/jsonc&quot;</span>: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:config/jsonc&quot;</span>);
  <span class="vael-tok-str">&quot;vael:config/keepass&quot;</span>: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:config/keepass&quot;</span>);
  <span class="vael-tok-str">&quot;vael:config/map&quot;</span>: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:config/map&quot;</span>);
  <span class="vael-tok-str">&quot;vael:config/toml&quot;</span>: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:config/toml&quot;</span>);
  <span class="vael-tok-str">&quot;vael:config/yaml&quot;</span>: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:config/yaml&quot;</span>);
  <span class="vael-tok-str">&quot;vael:dotenv&quot;</span>: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:dotenv&quot;</span>);
  <span class="vael-tok-str">&quot;vael:error&quot;</span>: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:error&quot;</span>);
  <span class="vael-tok-str">&quot;vael:exec&quot;</span>: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:exec&quot;</span>);
  <span class="vael-tok-str">&quot;vael:exec/script&quot;</span>: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:exec/script&quot;</span>);
  <span class="vael-tok-str">&quot;vael:exec/sh&quot;</span>: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:exec/sh&quot;</span>);
  <span class="vael-tok-str">&quot;vael:exec/bash&quot;</span>: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:exec/bash&quot;</span>);
  <span class="vael-tok-str">&quot;vael:exec/pwsh&quot;</span>: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:exec/pwsh&quot;</span>);
  <span class="vael-tok-str">&quot;vael:exec/powershell&quot;</span>: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:exec/powershell&quot;</span>);
  <span class="vael-tok-str">&quot;vael:exec/cmd&quot;</span>: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:exec/cmd&quot;</span>);
  <span class="vael-tok-str">&quot;vael:exec/python&quot;</span>: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:exec/python&quot;</span>);
  <span class="vael-tok-str">&quot;vael:exec/uv&quot;</span>: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:exec/uv&quot;</span>);
  <span class="vael-tok-str">&quot;vael:exec/node&quot;</span>: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:exec/node&quot;</span>);
  <span class="vael-tok-str">&quot;vael:exec/deno&quot;</span>: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:exec/deno&quot;</span>);
  <span class="vael-tok-str">&quot;vael:exec/bun&quot;</span>: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:exec/bun&quot;</span>);
  <span class="vael-tok-str">&quot;vael:exec/go&quot;</span>: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:exec/go&quot;</span>);
  <span class="vael-tok-str">&quot;vael:exec/dotnet&quot;</span>: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:exec/dotnet&quot;</span>);
  <span class="vael-tok-str">&quot;vael:exec/ruby&quot;</span>: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:exec/ruby&quot;</span>);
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
  <span class="vael-tok-str">&quot;vael:log&quot;</span>: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:log&quot;</span>);
  <span class="vael-tok-str">&quot;vael:log/file&quot;</span>: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:log/file&quot;</span>);
  <span class="vael-tok-str">&quot;vael:log/json&quot;</span>: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:log/json&quot;</span>);
  <span class="vael-tok-str">&quot;vael:metrics&quot;</span>: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:metrics&quot;</span>);
  <span class="vael-tok-str">&quot;vael:nats&quot;</span>: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:nats&quot;</span>);
  <span class="vael-tok-str">&quot;vael:os&quot;</span>: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:os&quot;</span>);
  <span class="vael-tok-str">&quot;vael:os/dirs&quot;</span>: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:os/dirs&quot;</span>);
  <span class="vael-tok-str">&quot;vael:os/env&quot;</span>: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:os/env&quot;</span>);
  <span class="vael-tok-str">&quot;vael:os/keyring&quot;</span>: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:os/keyring&quot;</span>);
  <span class="vael-tok-str">&quot;vael:os/proc&quot;</span>: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:os/proc&quot;</span>);
  <span class="vael-tok-str">&quot;vael:os/release&quot;</span>: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:os/release&quot;</span>);
  <span class="vael-tok-str">&quot;vael:os/service&quot;</span>: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:os/service&quot;</span>);
  <span class="vael-tok-str">&quot;vael:os/signals&quot;</span>: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:os/signals&quot;</span>);
  <span class="vael-tok-str">&quot;vael:os/sysinfo&quot;</span>: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:os/sysinfo&quot;</span>);
  <span class="vael-tok-str">&quot;vael:os/user&quot;</span>: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:os/user&quot;</span>);
  <span class="vael-tok-str">&quot;vael:otel&quot;</span>: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:otel&quot;</span>);
  <span class="vael-tok-str">&quot;vael:path&quot;</span>: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:path&quot;</span>);
  <span class="vael-tok-str">&quot;vael:redis&quot;</span>: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:redis&quot;</span>);
  <span class="vael-tok-str">&quot;vael:resilience&quot;</span>: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:resilience&quot;</span>);
  <span class="vael-tok-str">&quot;vael:resilience/http&quot;</span>: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:resilience/http&quot;</span>);
  <span class="vael-tok-str">&quot;vael:results&quot;</span>: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:results&quot;</span>);
  <span class="vael-tok-str">&quot;vael:s3&quot;</span>: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:s3&quot;</span>);
  <span class="vael-tok-str">&quot;vael:slices&quot;</span>: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:slices&quot;</span>);
  <span class="vael-tok-str">&quot;vael:ssh&quot;</span>: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:ssh&quot;</span>);
  <span class="vael-tok-str">&quot;vael:stdio&quot;</span>: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:stdio&quot;</span>);
  <span class="vael-tok-str">&quot;vael:strings&quot;</span>: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:strings&quot;</span>);
  <span class="vael-tok-str">&quot;vael:template&quot;</span>: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#omittype-keys" target="_blank" rel="noopener">Omit</a>&lt;<span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:template&quot;</span>), <span class="vael-tok-str">&quot;default&quot;</span>&gt;;
  <span class="vael-tok-str">&quot;vael:test&quot;</span>: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#omittype-keys" target="_blank" rel="noopener">Omit</a>&lt;<span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:test&quot;</span>), <span class="vael-tok-str">&quot;default&quot;</span>&gt;;
  <span class="vael-tok-str">&quot;vael:trace&quot;</span>: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:trace&quot;</span>);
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

Mapping from canonical `vael:*` and `node:*` built-in module specifiers available in the
`vjs` (`vaeljs`, V8) profile to the object returned by `Vael.getBuiltInModule`.

<table class="vael-api-table"><thead><tr><th>Specifier</th><th>Returned Value Type</th><th>Availability</th></tr></thead><tbody><tr><td><a href="/modules/node-assert/"><code>node:assert</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:assert&quot;</span>).<span class="vael-tok-kw">default</span> | <span class="vael-tok-kw">undefined</span></code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/node-assert-strict/"><code>node:assert/strict</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:assert/strict&quot;</span>).<span class="vael-tok-kw">default</span> | <span class="vael-tok-kw">undefined</span></code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/node-async-hooks/"><code>node:async_hooks</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:async_hooks&quot;</span>).<span class="vael-tok-kw">default</span> | <span class="vael-tok-kw">undefined</span></code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/node-buffer/"><code>node:buffer</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:buffer&quot;</span>).<span class="vael-tok-kw">default</span> | <span class="vael-tok-kw">undefined</span></code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/node-child-process/"><code>node:child_process</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:child_process&quot;</span>).<span class="vael-tok-kw">default</span> | <span class="vael-tok-kw">undefined</span></code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/node-console/"><code>node:console</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:console&quot;</span>).<span class="vael-tok-kw">default</span> | <span class="vael-tok-kw">undefined</span></code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/node-constants/"><code>node:constants</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:constants&quot;</span>).<span class="vael-tok-kw">default</span> | <span class="vael-tok-kw">undefined</span></code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/node-crypto/"><code>node:crypto</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:crypto&quot;</span>).<span class="vael-tok-kw">default</span> | <span class="vael-tok-kw">undefined</span></code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/node-dgram/"><code>node:dgram</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:dgram&quot;</span>).<span class="vael-tok-kw">default</span> | <span class="vael-tok-kw">undefined</span></code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/node-diagnostics-channel/"><code>node:diagnostics_channel</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:diagnostics_channel&quot;</span>).<span class="vael-tok-kw">default</span> | <span class="vael-tok-kw">undefined</span></code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/node-dns/"><code>node:dns</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:dns&quot;</span>).<span class="vael-tok-kw">default</span> | <span class="vael-tok-kw">undefined</span></code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/node-dns-promises/"><code>node:dns/promises</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:dns/promises&quot;</span>).<span class="vael-tok-kw">default</span> | <span class="vael-tok-kw">undefined</span></code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/node-events/"><code>node:events</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:events&quot;</span>).<span class="vael-tok-kw">default</span> | <span class="vael-tok-kw">undefined</span></code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/node-fs/"><code>node:fs</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:fs&quot;</span>).<span class="vael-tok-kw">default</span> | <span class="vael-tok-kw">undefined</span></code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/node-fs-promises/"><code>node:fs/promises</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:fs/promises&quot;</span>).<span class="vael-tok-kw">default</span> | <span class="vael-tok-kw">undefined</span></code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/node-http/"><code>node:http</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:http&quot;</span>).<span class="vael-tok-kw">default</span> | <span class="vael-tok-kw">undefined</span></code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/node-http2/"><code>node:http2</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:http2&quot;</span>).<span class="vael-tok-kw">default</span> | <span class="vael-tok-kw">undefined</span></code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/node-https/"><code>node:https</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:https&quot;</span>).<span class="vael-tok-kw">default</span> | <span class="vael-tok-kw">undefined</span></code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/node-module/"><code>node:module</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:module&quot;</span>).<span class="vael-tok-kw">default</span> | <span class="vael-tok-kw">undefined</span></code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/node-net/"><code>node:net</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:net&quot;</span>).<span class="vael-tok-kw">default</span> | <span class="vael-tok-kw">undefined</span></code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/node-os/"><code>node:os</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:os&quot;</span>).<span class="vael-tok-kw">default</span> | <span class="vael-tok-kw">undefined</span></code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/node-path/"><code>node:path</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:path&quot;</span>).<span class="vael-tok-kw">default</span> | <span class="vael-tok-kw">undefined</span></code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/node-path-posix/"><code>node:path/posix</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:path/posix&quot;</span>).<span class="vael-tok-kw">default</span> | <span class="vael-tok-kw">undefined</span></code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/node-path-win32/"><code>node:path/win32</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:path/win32&quot;</span>).<span class="vael-tok-kw">default</span> | <span class="vael-tok-kw">undefined</span></code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/node-perf-hooks/"><code>node:perf_hooks</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:perf_hooks&quot;</span>).<span class="vael-tok-kw">default</span> | <span class="vael-tok-kw">undefined</span></code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/node-process/"><code>node:process</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:process&quot;</span>).<span class="vael-tok-kw">default</span> | <span class="vael-tok-kw">undefined</span></code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/node-punycode/"><code>node:punycode</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:punycode&quot;</span>).<span class="vael-tok-kw">default</span> | <span class="vael-tok-kw">undefined</span></code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/node-querystring/"><code>node:querystring</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:querystring&quot;</span>).<span class="vael-tok-kw">default</span> | <span class="vael-tok-kw">undefined</span></code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/node-readline/"><code>node:readline</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:readline&quot;</span>).<span class="vael-tok-kw">default</span> | <span class="vael-tok-kw">undefined</span></code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/node-readline-promises/"><code>node:readline/promises</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:readline/promises&quot;</span>).<span class="vael-tok-kw">default</span> | <span class="vael-tok-kw">undefined</span></code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/node-sqlite/"><code>node:sqlite</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:sqlite&quot;</span>).<span class="vael-tok-kw">default</span> | <span class="vael-tok-kw">undefined</span></code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/node-sea/"><code>node:sea</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:sea&quot;</span>).<span class="vael-tok-kw">default</span> | <span class="vael-tok-kw">undefined</span></code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/node-quic/"><code>node:quic</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:quic&quot;</span>).<span class="vael-tok-kw">default</span> | <span class="vael-tok-kw">undefined</span></code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/node-ffi/"><code>node:ffi</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:ffi&quot;</span>).<span class="vael-tok-kw">default</span> | <span class="vael-tok-kw">undefined</span></code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/node-repl/"><code>node:repl</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:repl&quot;</span>).<span class="vael-tok-kw">default</span> | <span class="vael-tok-kw">undefined</span></code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/node-stream/"><code>node:stream</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:stream&quot;</span>).<span class="vael-tok-kw">default</span> | <span class="vael-tok-kw">undefined</span></code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/node-stream-consumers/"><code>node:stream/consumers</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:stream/consumers&quot;</span>).<span class="vael-tok-kw">default</span> | <span class="vael-tok-kw">undefined</span></code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/node-stream-promises/"><code>node:stream/promises</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:stream/promises&quot;</span>).<span class="vael-tok-kw">default</span> | <span class="vael-tok-kw">undefined</span></code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/node-stream-web/"><code>node:stream/web</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:stream/web&quot;</span>).<span class="vael-tok-kw">default</span> | <span class="vael-tok-kw">undefined</span></code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/node-string-decoder/"><code>node:string_decoder</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:string_decoder&quot;</span>).<span class="vael-tok-kw">default</span> | <span class="vael-tok-kw">undefined</span></code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/node-sys/"><code>node:sys</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:sys&quot;</span>).<span class="vael-tok-kw">default</span> | <span class="vael-tok-kw">undefined</span></code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/node-test/"><code>node:test</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:test&quot;</span>).<span class="vael-tok-kw">default</span> | <span class="vael-tok-kw">undefined</span></code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/node-test-reporters/"><code>node:test/reporters</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:test/reporters&quot;</span>).<span class="vael-tok-kw">default</span> | <span class="vael-tok-kw">undefined</span></code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/node-timers/"><code>node:timers</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:timers&quot;</span>).<span class="vael-tok-kw">default</span> | <span class="vael-tok-kw">undefined</span></code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/node-timers-promises/"><code>node:timers/promises</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:timers/promises&quot;</span>).<span class="vael-tok-kw">default</span> | <span class="vael-tok-kw">undefined</span></code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/node-tls/"><code>node:tls</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:tls&quot;</span>).<span class="vael-tok-kw">default</span> | <span class="vael-tok-kw">undefined</span></code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/node-tty/"><code>node:tty</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:tty&quot;</span>).<span class="vael-tok-kw">default</span> | <span class="vael-tok-kw">undefined</span></code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/node-url/"><code>node:url</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:url&quot;</span>).<span class="vael-tok-kw">default</span> | <span class="vael-tok-kw">undefined</span></code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/node-util/"><code>node:util</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:util&quot;</span>).<span class="vael-tok-kw">default</span> | <span class="vael-tok-kw">undefined</span></code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/node-util-types/"><code>node:util/types</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:util/types&quot;</span>).<span class="vael-tok-kw">default</span> | <span class="vael-tok-kw">undefined</span></code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/node-vm/"><code>node:vm</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:vm&quot;</span>).<span class="vael-tok-kw">default</span> | <span class="vael-tok-kw">undefined</span></code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/node-v8/"><code>node:v8</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:v8&quot;</span>).<span class="vael-tok-kw">default</span> | <span class="vael-tok-kw">undefined</span></code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/node-worker-threads/"><code>node:worker_threads</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:worker_threads&quot;</span>).<span class="vael-tok-kw">default</span> | <span class="vael-tok-kw">undefined</span></code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/node-zlib/"><code>node:zlib</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:zlib&quot;</span>).<span class="vael-tok-kw">default</span> | <span class="vael-tok-kw">undefined</span></code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/vael-age/"><code>vael:age</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:age&quot;</span>)</code></td><td><span class="vael-pill vael-pill-v8">vjs only</span></td></tr><tr><td><a href="/modules/vael-amqp/"><code>vael:amqp</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:amqp&quot;</span>)</code></td><td><span class="vael-pill vael-pill-v8">vjs only</span></td></tr><tr><td><a href="/modules/vael-ansi/"><code>vael:ansi</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:ansi&quot;</span>)</code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/vael-archive/"><code>vael:archive</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:archive&quot;</span>)</code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/vael-assert/"><code>vael:assert</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:assert&quot;</span>)[<span class="vael-tok-str">&quot;default&quot;</span>]</code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/vael-chars/"><code>vael:chars</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:chars&quot;</span>)</code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/vael-concurrency/"><code>vael:concurrency</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:concurrency&quot;</span>)</code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/vael-console/"><code>vael:console</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:console&quot;</span>)[<span class="vael-tok-str">&quot;default&quot;</span>]</code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/vael-cron/"><code>vael:cron</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:cron&quot;</span>)</code></td><td><span class="vael-pill vael-pill-v8">vjs only</span></td></tr><tr><td><a href="/modules/vael-crypto/"><code>vael:crypto</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:crypto&quot;</span>)</code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/vael-darwin-keychain/"><code>vael:darwin/keychain</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:darwin/keychain&quot;</span>)</code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/vael-darwin-launchd/"><code>vael:darwin/launchd</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:darwin/launchd&quot;</span>)</code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/vael-darwin-plist/"><code>vael:darwin/plist</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:darwin/plist&quot;</span>)</code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/vael-db/"><code>vael:db</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:db&quot;</span>)</code></td><td><span class="vael-pill vael-pill-v8">vjs only</span></td></tr><tr><td><a href="/modules/vael-db-migrate/"><code>vael:db/migrate</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:db/migrate&quot;</span>)</code></td><td><span class="vael-pill vael-pill-v8">vjs only</span></td></tr><tr><td><a href="/modules/vael-config/"><code>vael:config</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:config&quot;</span>)</code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/vael-config-dotenv/"><code>vael:config/dotenv</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:config/dotenv&quot;</span>)</code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/vael-config-env/"><code>vael:config/env</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:config/env&quot;</span>)</code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/vael-config-json/"><code>vael:config/json</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:config/json&quot;</span>)</code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/vael-config-jsonc/"><code>vael:config/jsonc</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:config/jsonc&quot;</span>)</code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/vael-config-keepass/"><code>vael:config/keepass</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:config/keepass&quot;</span>)</code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/vael-config-map/"><code>vael:config/map</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:config/map&quot;</span>)</code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/vael-config-toml/"><code>vael:config/toml</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:config/toml&quot;</span>)</code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/vael-config-yaml/"><code>vael:config/yaml</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:config/yaml&quot;</span>)</code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/vael-dotenv/"><code>vael:dotenv</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:dotenv&quot;</span>)</code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/vael-error/"><code>vael:error</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:error&quot;</span>)</code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/vael-exec/"><code>vael:exec</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:exec&quot;</span>)</code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/vael-exec-script/"><code>vael:exec/script</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:exec/script&quot;</span>)</code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/vael-exec-sh/"><code>vael:exec/sh</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:exec/sh&quot;</span>)</code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/vael-exec-bash/"><code>vael:exec/bash</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:exec/bash&quot;</span>)</code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/vael-exec-pwsh/"><code>vael:exec/pwsh</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:exec/pwsh&quot;</span>)</code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/vael-exec-powershell/"><code>vael:exec/powershell</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:exec/powershell&quot;</span>)</code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/vael-exec-cmd/"><code>vael:exec/cmd</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:exec/cmd&quot;</span>)</code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/vael-exec-python/"><code>vael:exec/python</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:exec/python&quot;</span>)</code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/vael-exec-uv/"><code>vael:exec/uv</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:exec/uv&quot;</span>)</code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/vael-exec-node/"><code>vael:exec/node</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:exec/node&quot;</span>)</code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/vael-exec-deno/"><code>vael:exec/deno</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:exec/deno&quot;</span>)</code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/vael-exec-bun/"><code>vael:exec/bun</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:exec/bun&quot;</span>)</code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/vael-exec-go/"><code>vael:exec/go</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:exec/go&quot;</span>)</code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/vael-exec-dotnet/"><code>vael:exec/dotnet</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:exec/dotnet&quot;</span>)</code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/vael-exec-ruby/"><code>vael:exec/ruby</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:exec/ruby&quot;</span>)</code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/vael-fetch/"><code>vael:fetch</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:fetch&quot;</span>)</code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/vael-fmt/"><code>vael:fmt</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:fmt&quot;</span>)</code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/vael-fmt-bytes/"><code>vael:fmt/bytes</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:fmt/bytes&quot;</span>)</code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/vael-fmt-duration/"><code>vael:fmt/duration</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:fmt/duration&quot;</span>)</code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/vael-fmt-inspect/"><code>vael:fmt/inspect</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:fmt/inspect&quot;</span>)</code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/vael-fmt-printf/"><code>vael:fmt/printf</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:fmt/printf&quot;</span>)</code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/vael-fmt-strip-ansi-code/"><code>vael:fmt/strip-ansi-code</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:fmt/strip-ansi-code&quot;</span>)</code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/vael-freebsd-jails/"><code>vael:freebsd/jails</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:freebsd/jails&quot;</span>)</code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/vael-freebsd-rc/"><code>vael:freebsd/rc</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:freebsd/rc&quot;</span>)</code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/vael-fs/"><code>vael:fs</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:fs&quot;</span>)</code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/vael-fs-acl/"><code>vael:fs/acl</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:fs/acl&quot;</span>)</code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/vael-html/"><code>vael:html</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:html&quot;</span>)</code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/vael-http/"><code>vael:http</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:http&quot;</span>)</code></td><td><span class="vael-pill vael-pill-v8">vjs only</span></td></tr><tr><td><a href="/modules/vael-keepass/"><code>vael:keepass</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:keepass&quot;</span>)</code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/vael-linux-keyring/"><code>vael:linux/keyring</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:linux/keyring&quot;</span>)</code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/vael-linux-libsecret/"><code>vael:linux/libsecret</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:linux/libsecret&quot;</span>)</code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/vael-linux-mounts/"><code>vael:linux/mounts</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:linux/mounts&quot;</span>)</code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/vael-linux-systemd/"><code>vael:linux/systemd</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:linux/systemd&quot;</span>)</code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/vael-log/"><code>vael:log</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:log&quot;</span>)</code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/vael-log-file/"><code>vael:log/file</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:log/file&quot;</span>)</code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/vael-log-json/"><code>vael:log/json</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:log/json&quot;</span>)</code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/vael-metrics/"><code>vael:metrics</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:metrics&quot;</span>)</code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/vael-nats/"><code>vael:nats</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:nats&quot;</span>)</code></td><td><span class="vael-pill vael-pill-v8">vjs only</span></td></tr><tr><td><a href="/modules/vael-os/"><code>vael:os</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:os&quot;</span>)</code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/vael-os-dirs/"><code>vael:os/dirs</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:os/dirs&quot;</span>)</code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/vael-os-env/"><code>vael:os/env</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:os/env&quot;</span>)</code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/vael-os-keyring/"><code>vael:os/keyring</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:os/keyring&quot;</span>)</code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/vael-os-proc/"><code>vael:os/proc</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:os/proc&quot;</span>)</code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/vael-os-release/"><code>vael:os/release</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:os/release&quot;</span>)</code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/vael-os-service/"><code>vael:os/service</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:os/service&quot;</span>)</code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/vael-os-signals/"><code>vael:os/signals</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:os/signals&quot;</span>)</code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/vael-os-sysinfo/"><code>vael:os/sysinfo</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:os/sysinfo&quot;</span>)</code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/vael-os-user/"><code>vael:os/user</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:os/user&quot;</span>)</code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/vael-otel/"><code>vael:otel</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:otel&quot;</span>)</code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/vael-path/"><code>vael:path</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:path&quot;</span>)</code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/vael-redis/"><code>vael:redis</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:redis&quot;</span>)</code></td><td><span class="vael-pill vael-pill-v8">vjs only</span></td></tr><tr><td><a href="/modules/vael-resilience/"><code>vael:resilience</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:resilience&quot;</span>)</code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/vael-resilience-http/"><code>vael:resilience/http</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:resilience/http&quot;</span>)</code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/vael-results/"><code>vael:results</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:results&quot;</span>)</code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/vael-s3/"><code>vael:s3</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:s3&quot;</span>)</code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/vael-slices/"><code>vael:slices</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:slices&quot;</span>)</code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/vael-ssh/"><code>vael:ssh</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:ssh&quot;</span>)</code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/vael-stdio/"><code>vael:stdio</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:stdio&quot;</span>)</code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/vael-strings/"><code>vael:strings</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:strings&quot;</span>)</code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/vael-template/"><code>vael:template</code></a></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#omittype-keys" target="_blank" rel="noopener">Omit</a>&lt;<span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:template&quot;</span>), <span class="vael-tok-str">&quot;default&quot;</span>&gt;</code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/vael-test/"><code>vael:test</code></a></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#omittype-keys" target="_blank" rel="noopener">Omit</a>&lt;<span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:test&quot;</span>), <span class="vael-tok-str">&quot;default&quot;</span>&gt;</code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/vael-trace/"><code>vael:trace</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:trace&quot;</span>)</code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/vael-unix-rlimit/"><code>vael:unix/rlimit</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:unix/rlimit&quot;</span>)</code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/vael-unix-signals/"><code>vael:unix/signals</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:unix/signals&quot;</span>)</code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/vael-unix-user/"><code>vael:unix/user</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:unix/user&quot;</span>)</code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/vael-uuid/"><code>vael:uuid</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:uuid&quot;</span>)</code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/vael-uuid-v4/"><code>vael:uuid/v4</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:uuid/v4&quot;</span>)</code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/vael-uuid-v7/"><code>vael:uuid/v7</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:uuid/v7&quot;</span>)</code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/vael-win32-accounts/"><code>vael:win32/accounts</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:win32/accounts&quot;</span>)</code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/vael-win32-cred/"><code>vael:win32/cred</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:win32/cred&quot;</span>)</code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/vael-win32-env/"><code>vael:win32/env</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:win32/env&quot;</span>)</code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/vael-win32-pe/"><code>vael:win32/pe</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:win32/pe&quot;</span>)</code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/vael-win32-registry/"><code>vael:win32/registry</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:win32/registry&quot;</span>)</code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/vael-win32-scheduler/"><code>vael:win32/scheduler</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:win32/scheduler&quot;</span>)</code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/vael-win32-service/"><code>vael:win32/service</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:win32/service&quot;</span>)</code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr><tr><td><a href="/modules/vael-win32-shortcut/"><code>vael:win32/shortcut</code></a></td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;vael:win32/shortcut&quot;</span>)</code></td><td><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></td></tr></tbody></table>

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

Return the cached built-in for a canonical `vael:*` or `node:*` specifier.
Enabled `node:*` entries share the ESM default and Node's built-in lookup
value. Bare names and unavailable specifiers return `undefined`.

Return the cached built-in module object for a canonical specifier,
or `undefined` when the specifier is not registered.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>specifier</code></td><td><code class="vael-type-inline">K | <span class="vael-tok-kw">string</span></code></td><td>Canonical built-in module specifier.<br><br>Module specifier string to look up.</td></tr></tbody></table></div>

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

Return the frozen array of canonical built-in specifiers enabled in this
runtime, in registration order. No `node:*` entries with `--no-node-compat`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[]</code> — Frozen array of registered <code>vael:*</code> and <code>node:*</code> specifiers.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
const modules = Vael.getBuiltInModulesList();
console.log(modules.includes("vael:fs"));
```

### QueuingStrategy

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">interface</span> QueuingStrategy&lt;T = <span class="vael-tok-kw">any</span>&gt; {
  highWaterMark?: <span class="vael-tok-kw">number</span>;
  size?: (chunk: T) =&gt; <span class="vael-tok-kw">number</span>;
}</code></pre>

Queuing strategy sizing contract for Web Streams.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>highWaterMark</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Desired internal queue high-water mark.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>size</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">(chunk: T) =&gt; <span class="vael-tok-kw">number</span></code></td><td>Compute size of <code>chunk</code> in units or bytes.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr></tbody></table></div>

### QueuingStrategyInit

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">interface</span> QueuingStrategyInit {
  highWaterMark: <span class="vael-tok-kw">number</span>;
}</code></pre>

Strategy constructor options requiring `highWaterMark`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>highWaterMark</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Desired queue high-water mark threshold.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr></tbody></table></div>

### UnderlyingSource

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">interface</span> UnderlyingSource&lt;R = <span class="vael-tok-kw">any</span>&gt; {
  start?: (controller: <a class="vael-type-link" href="#readablestreamdefaultcontroller-1">ReadableStreamDefaultController</a>&lt;R&gt;) =&gt; <span class="vael-tok-kw">void</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">PromiseLike</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
  pull?: (controller: <a class="vael-type-link" href="#readablestreamdefaultcontroller-1">ReadableStreamDefaultController</a>&lt;R&gt;) =&gt; <span class="vael-tok-kw">void</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">PromiseLike</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
  cancel?: (reason?: <span class="vael-tok-kw">any</span>) =&gt; <span class="vael-tok-kw">void</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">PromiseLike</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
}</code></pre>

Underlying source callbacks passed to `new ReadableStream(source, strategy)`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>start</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">(controller: <a class="vael-type-link" href="#readablestreamdefaultcontroller-1">ReadableStreamDefaultController</a>&lt;R&gt;) =&gt; <span class="vael-tok-kw">void</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">PromiseLike</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></td><td>Called once when constructing the stream.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>pull</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">(controller: <a class="vael-type-link" href="#readablestreamdefaultcontroller-1">ReadableStreamDefaultController</a>&lt;R&gt;) =&gt; <span class="vael-tok-kw">void</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">PromiseLike</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></td><td>Called when the internal queue has available capacity.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>cancel</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">(reason?: <span class="vael-tok-kw">any</span>) =&gt; <span class="vael-tok-kw">void</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">PromiseLike</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></td><td>Called if the stream is canceled.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr></tbody></table></div>

### UnderlyingSink

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">interface</span> UnderlyingSink&lt;W = <span class="vael-tok-kw">any</span>&gt; {
  start?: (controller: <a class="vael-type-link" href="#writablestreamdefaultcontroller-1">WritableStreamDefaultController</a>) =&gt; <span class="vael-tok-kw">void</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">PromiseLike</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
  write?: (chunk: W, controller: <a class="vael-type-link" href="#writablestreamdefaultcontroller-1">WritableStreamDefaultController</a>) =&gt; <span class="vael-tok-kw">void</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">PromiseLike</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
  close?: () =&gt; <span class="vael-tok-kw">void</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">PromiseLike</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
  abort?: (reason?: <span class="vael-tok-kw">any</span>) =&gt; <span class="vael-tok-kw">void</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">PromiseLike</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
}</code></pre>

Underlying sink callbacks passed to `new WritableStream(sink, strategy)`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>start</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">(controller: <a class="vael-type-link" href="#writablestreamdefaultcontroller-1">WritableStreamDefaultController</a>) =&gt; <span class="vael-tok-kw">void</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">PromiseLike</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></td><td>Called once when constructing the stream.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>write</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">(chunk: W, controller: <a class="vael-type-link" href="#writablestreamdefaultcontroller-1">WritableStreamDefaultController</a>) =&gt; <span class="vael-tok-kw">void</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">PromiseLike</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></td><td>Called for each chunk written to the sink.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>close</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">() =&gt; <span class="vael-tok-kw">void</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">PromiseLike</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></td><td>Called once all chunks have been written and the stream closes cleanly.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>abort</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">(reason?: <span class="vael-tok-kw">any</span>) =&gt; <span class="vael-tok-kw">void</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">PromiseLike</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></td><td>Called if the stream is aborted.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr></tbody></table></div>

### Transformer

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">interface</span> Transformer&lt;I = <span class="vael-tok-kw">any</span>, O = <span class="vael-tok-kw">any</span>&gt; {
  start?: (controller: <a class="vael-type-link" href="#transformstreamdefaultcontroller-1">TransformStreamDefaultController</a>&lt;O&gt;) =&gt; <span class="vael-tok-kw">void</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">PromiseLike</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
  transform?: (chunk: I, controller: <a class="vael-type-link" href="#transformstreamdefaultcontroller-1">TransformStreamDefaultController</a>&lt;O&gt;) =&gt; <span class="vael-tok-kw">void</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">PromiseLike</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
  flush?: (controller: <a class="vael-type-link" href="#transformstreamdefaultcontroller-1">TransformStreamDefaultController</a>&lt;O&gt;) =&gt; <span class="vael-tok-kw">void</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">PromiseLike</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
}</code></pre>

Transformer callbacks passed to `new TransformStream(transformer)`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>start</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">(controller: <a class="vael-type-link" href="#transformstreamdefaultcontroller-1">TransformStreamDefaultController</a>&lt;O&gt;) =&gt; <span class="vael-tok-kw">void</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">PromiseLike</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></td><td>Called once when constructing the transform stream.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>transform</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">(chunk: I, controller: <a class="vael-type-link" href="#transformstreamdefaultcontroller-1">TransformStreamDefaultController</a>&lt;O&gt;) =&gt; <span class="vael-tok-kw">void</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">PromiseLike</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></td><td>Transform one incoming chunk and optionally enqueue output chunks.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>flush</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">(controller: <a class="vael-type-link" href="#transformstreamdefaultcontroller-1">TransformStreamDefaultController</a>&lt;O&gt;) =&gt; <span class="vael-tok-kw">void</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">PromiseLike</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></td><td>Flush remaining output before closing the readable side.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr></tbody></table></div>

### StreamPipeOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">interface</span> StreamPipeOptions {
  preventClose?: <span class="vael-tok-kw">boolean</span>;
  preventAbort?: <span class="vael-tok-kw">boolean</span>;
  preventCancel?: <span class="vael-tok-kw">boolean</span>;
  signal?: <a class="vael-type-link" href="#abortsignal-1">AbortSignal</a>;
}</code></pre>

Pipe control options accepted by `ReadableStream.pipeTo()` and `pipeThrough()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>preventClose</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Prevent closing the destination writable stream when the source closes.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>preventAbort</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Prevent aborting the destination writable stream when the source errors.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>preventCancel</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Prevent canceling the source readable stream when the destination errors.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>signal</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#abortsignal-1">AbortSignal</a></code></td><td>Optional <code>AbortSignal</code> canceling the pipe operation.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr></tbody></table></div>

### ReadableStreamReadResult

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">interface</span> ReadableStreamReadResult&lt;T&gt; {
  <span class="vael-tok-kw">readonly</span> done: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">readonly</span> value: T | <span class="vael-tok-kw">undefined</span>;
}</code></pre>

Result returned by `ReadableStreamDefaultReader.read()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>done</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>True once the stream has reached end-of-stream.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>value</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline">T | <span class="vael-tok-kw">undefined</span></code></td><td>Chunk value when <code>done</code> is <code>false</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr></tbody></table></div>

### ReadableStreamDefaultController

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">interface</span> ReadableStreamDefaultController&lt;R = <span class="vael-tok-kw">any</span>&gt; {
  <span class="vael-tok-kw">readonly</span> desiredSize: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span>;
  close(): <span class="vael-tok-kw">void</span>;
  enqueue(chunk?: R): <span class="vael-tok-kw">void</span>;
  error(err?: <span class="vael-tok-kw">any</span>): <span class="vael-tok-kw">void</span>;
}</code></pre>

Controller managing a `ReadableStream` queue.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>desiredSize</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span></code></td><td>Remaining desired size before applying backpressure, or <code>null</code> when closed/errored.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### ReadableStreamDefaultController.close

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>close(): <span class="vael-tok-kw">void</span>;</code></pre>

Close the controlled stream.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
readableStreamDefaultController.close()
```

#### ReadableStreamDefaultController.enqueue

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>enqueue(chunk?: R): <span class="vael-tok-kw">void</span>;</code></pre>

Enqueue a chunk into the controlled stream.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>chunk</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">R</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
readableStreamDefaultController.enqueue()
```

#### ReadableStreamDefaultController.error

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>error(err?: <span class="vael-tok-kw">any</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Transition the controlled stream into an errored state.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>err</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">any</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
readableStreamDefaultController.error()
```

### ReadableStreamDefaultControllerConstructor

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">interface</span> ReadableStreamDefaultControllerConstructor {
  <span class="vael-tok-kw">new</span> (): <a class="vael-type-link" href="#readablestreamdefaultcontroller-1">ReadableStreamDefaultController</a>;
  <span class="vael-tok-kw">readonly</span> prototype: <a class="vael-type-link" href="#readablestreamdefaultcontroller-1">ReadableStreamDefaultController</a>;
}</code></pre>

Constructor interface for `ReadableStreamDefaultController`.

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code><span class="vael-tok-kw">new</span> (): <a class="vael-type-link" href="#readablestreamdefaultcontroller-1">ReadableStreamDefaultController</a>;</code></pre>

Construct a new `ReadableStreamDefaultController` instance.

<div class="vael-api-sublabel">Example</div>

```ts
const item = new ReadableStreamDefaultController();
```

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>prototype</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#readablestreamdefaultcontroller-1">ReadableStreamDefaultController</a></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr></tbody></table></div>

### ReadableStreamDefaultReader

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">interface</span> ReadableStreamDefaultReader&lt;R = <span class="vael-tok-kw">any</span>&gt; {
  <span class="vael-tok-kw">readonly</span> closed: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
  cancel(reason?: <span class="vael-tok-kw">any</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
  read(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#readablestreamreadresult">ReadableStreamReadResult</a>&lt;R&gt;&gt;;
  releaseLock(): <span class="vael-tok-kw">void</span>;
}</code></pre>

Default reader locked to a `ReadableStream`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>closed</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></td><td>Promise fulfilled when the stream closes, or rejected if it errors.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### ReadableStreamDefaultReader.cancel

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>cancel(reason?: <span class="vael-tok-kw">any</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Cancel the underlying stream.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>reason</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">any</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
readableStreamDefaultReader.cancel()
```

#### ReadableStreamDefaultReader.read

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>read(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#readablestreamreadresult">ReadableStreamReadResult</a>&lt;R&gt;&gt;;</code></pre>

Pull the next chunk from the stream.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#readablestreamreadresult">ReadableStreamReadResult</a>&lt;R&gt;&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
readableStreamDefaultReader.read()
```

#### ReadableStreamDefaultReader.releaseLock

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>releaseLock(): <span class="vael-tok-kw">void</span>;</code></pre>

Release the reader lock on the stream.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
readableStreamDefaultReader.releaseLock()
```

### ReadableStreamDefaultReaderConstructor

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">interface</span> ReadableStreamDefaultReaderConstructor {
  <span class="vael-tok-kw">new</span> &lt;R = <span class="vael-tok-kw">any</span>&gt;(stream: <a class="vael-type-link" href="#readablestream-1">ReadableStream</a>&lt;R&gt;): <a class="vael-type-link" href="#readablestreamdefaultreader-1">ReadableStreamDefaultReader</a>&lt;R&gt;;
  <span class="vael-tok-kw">readonly</span> prototype: <a class="vael-type-link" href="#readablestreamdefaultreader-1">ReadableStreamDefaultReader</a>;
}</code></pre>

Constructor interface for `ReadableStreamDefaultReader`.

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code><span class="vael-tok-kw">new</span> &lt;R = <span class="vael-tok-kw">any</span>&gt;(stream: <a class="vael-type-link" href="#readablestream-1">ReadableStream</a>&lt;R&gt;): <a class="vael-type-link" href="#readablestreamdefaultreader-1">ReadableStreamDefaultReader</a>&lt;R&gt;;</code></pre>

Construct a new `ReadableStreamDefaultReader` instance.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>stream</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#readablestream-1">ReadableStream</a>&lt;R&gt;</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Example</div>

```ts
const item = new ReadableStreamDefaultReader();
```

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>prototype</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#readablestreamdefaultreader-1">ReadableStreamDefaultReader</a></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr></tbody></table></div>

### ReadableStream

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">interface</span> ReadableStream&lt;R = <span class="vael-tok-kw">any</span>&gt; {
  <span class="vael-tok-kw">readonly</span> locked: <span class="vael-tok-kw">boolean</span>;
  cancel(reason?: <span class="vael-tok-kw">any</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
  getReader(): <a class="vael-type-link" href="#readablestreamdefaultreader-1">ReadableStreamDefaultReader</a>&lt;R&gt;;
  pipeThrough&lt;T&gt;(transform: { writable: <a class="vael-type-link" href="#writablestream-1">WritableStream</a>&lt;R&gt;; readable: <a class="vael-type-link" href="#readablestream-1">ReadableStream</a>&lt;T&gt; }, options?: <a class="vael-type-link" href="#streampipeoptions">StreamPipeOptions</a>): <a class="vael-type-link" href="#readablestream-1">ReadableStream</a>&lt;T&gt;;
  pipeTo(destination: <a class="vael-type-link" href="#writablestream-1">WritableStream</a>&lt;R&gt;, options?: <a class="vael-type-link" href="#streampipeoptions">StreamPipeOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
  tee(): [<a class="vael-type-link" href="#readablestream-1">ReadableStream</a>&lt;R&gt;, <a class="vael-type-link" href="#readablestream-1">ReadableStream</a>&lt;R&gt;];
  [Symbol.asyncIterator](): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/AsyncIterator" target="_blank" rel="noopener">AsyncIterableIterator</a>&lt;R&gt;;
}</code></pre>

WHATWG `ReadableStream` instance.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>locked</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>True when a reader is currently locked to this stream.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### ReadableStream.cancel

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>cancel(reason?: <span class="vael-tok-kw">any</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Cancel the stream with an optional reason.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>reason</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">any</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
readableStream.cancel()
```

#### ReadableStream.getReader

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>getReader(): <a class="vael-type-link" href="#readablestreamdefaultreader-1">ReadableStreamDefaultReader</a>&lt;R&gt;;</code></pre>

Acquire an exclusive default reader.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#readablestreamdefaultreader-1">ReadableStreamDefaultReader</a>&lt;R&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
readableStream.getReader()
```

#### ReadableStream.pipeThrough

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>pipeThrough&lt;T&gt;(transform: { writable: <a class="vael-type-link" href="#writablestream-1">WritableStream</a>&lt;R&gt;; readable: <a class="vael-type-link" href="#readablestream-1">ReadableStream</a>&lt;T&gt; }, options?: <a class="vael-type-link" href="#streampipeoptions">StreamPipeOptions</a>): <a class="vael-type-link" href="#readablestream-1">ReadableStream</a>&lt;T&gt;;</code></pre>

Pipe chunks through a transform pair and return its readable side.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>transform</code></td><td><code class="vael-type-inline">{ writable: <a class="vael-type-link" href="#writablestream-1">WritableStream</a>&lt;R&gt;; readable: <a class="vael-type-link" href="#readablestream-1">ReadableStream</a>&lt;T&gt; }</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#streampipeoptions">StreamPipeOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#readablestream-1">ReadableStream</a>&lt;T&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
readableStream.pipeThrough()
```

#### ReadableStream.pipeTo

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>pipeTo(destination: <a class="vael-type-link" href="#writablestream-1">WritableStream</a>&lt;R&gt;, options?: <a class="vael-type-link" href="#streampipeoptions">StreamPipeOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Pipe all chunks to a destination writable stream.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>destination</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#writablestream-1">WritableStream</a>&lt;R&gt;</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#streampipeoptions">StreamPipeOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
readableStream.pipeTo()
```

#### ReadableStream.tee

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>tee(): [<a class="vael-type-link" href="#readablestream-1">ReadableStream</a>&lt;R&gt;, <a class="vael-type-link" href="#readablestream-1">ReadableStream</a>&lt;R&gt;];</code></pre>

Split the stream into two independent readable branches.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">[<a class="vael-type-link" href="#readablestream-1">ReadableStream</a>&lt;R&gt;, <a class="vael-type-link" href="#readablestream-1">ReadableStream</a>&lt;R&gt;]</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
readableStream.tee()
```

#### ReadableStream.[Symbol.asyncIterator]

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>[Symbol.asyncIterator](): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/AsyncIterator" target="_blank" rel="noopener">AsyncIterableIterator</a>&lt;R&gt;;</code></pre>

Async iterator yielding chunks from this stream.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/AsyncIterator" target="_blank" rel="noopener">AsyncIterableIterator</a>&lt;R&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
for await (const chunk of readableStream) console.log(chunk);
```

### ReadableStreamConstructor

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">interface</span> ReadableStreamConstructor {
  <span class="vael-tok-kw">new</span> &lt;R = <span class="vael-tok-kw">any</span>&gt;(underlyingSource?: <a class="vael-type-link" href="#underlyingsource">UnderlyingSource</a>&lt;R&gt;, strategy?: <a class="vael-type-link" href="#queuingstrategy">QueuingStrategy</a>&lt;R&gt;): <a class="vael-type-link" href="#readablestream-1">ReadableStream</a>&lt;R&gt;;
  <span class="vael-tok-kw">readonly</span> prototype: <a class="vael-type-link" href="#readablestream-1">ReadableStream</a>;
}</code></pre>

Constructor interface for `ReadableStream`.

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code><span class="vael-tok-kw">new</span> &lt;R = <span class="vael-tok-kw">any</span>&gt;(underlyingSource?: <a class="vael-type-link" href="#underlyingsource">UnderlyingSource</a>&lt;R&gt;, strategy?: <a class="vael-type-link" href="#queuingstrategy">QueuingStrategy</a>&lt;R&gt;): <a class="vael-type-link" href="#readablestream-1">ReadableStream</a>&lt;R&gt;;</code></pre>

Construct a new `ReadableStream` instance.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>underlyingSource</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#underlyingsource">UnderlyingSource</a>&lt;R&gt;</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>strategy</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#queuingstrategy">QueuingStrategy</a>&lt;R&gt;</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Example</div>

```ts
const item = new ReadableStream();
```

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>prototype</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#readablestream-1">ReadableStream</a></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr></tbody></table></div>

### WritableStreamDefaultController

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">interface</span> WritableStreamDefaultController {
  <span class="vael-tok-kw">readonly</span> signal?: <a class="vael-type-link" href="#abortsignal-1">AbortSignal</a>;
  error(err?: <span class="vael-tok-kw">any</span>): <span class="vael-tok-kw">void</span>;
}</code></pre>

Controller managing a `WritableStream` sink.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>signal</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#abortsignal-1">AbortSignal</a></code></td><td>Signal aborting when the writable stream errors.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### WritableStreamDefaultController.error

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>error(err?: <span class="vael-tok-kw">any</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Transition the writable stream into an errored state.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>err</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">any</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
writableStreamDefaultController.error()
```

### WritableStreamDefaultControllerConstructor

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">interface</span> WritableStreamDefaultControllerConstructor {
  <span class="vael-tok-kw">new</span> (): <a class="vael-type-link" href="#writablestreamdefaultcontroller-1">WritableStreamDefaultController</a>;
  <span class="vael-tok-kw">readonly</span> prototype: <a class="vael-type-link" href="#writablestreamdefaultcontroller-1">WritableStreamDefaultController</a>;
}</code></pre>

Constructor interface for `WritableStreamDefaultController`.

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code><span class="vael-tok-kw">new</span> (): <a class="vael-type-link" href="#writablestreamdefaultcontroller-1">WritableStreamDefaultController</a>;</code></pre>

Construct a new `WritableStreamDefaultController` instance.

<div class="vael-api-sublabel">Example</div>

```ts
const item = new WritableStreamDefaultController();
```

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>prototype</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#writablestreamdefaultcontroller-1">WritableStreamDefaultController</a></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr></tbody></table></div>

### WritableStreamDefaultWriter

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">interface</span> WritableStreamDefaultWriter&lt;W = <span class="vael-tok-kw">any</span>&gt; {
  <span class="vael-tok-kw">readonly</span> closed: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
  <span class="vael-tok-kw">readonly</span> desiredSize: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span>;
  <span class="vael-tok-kw">readonly</span> ready: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
  abort(reason?: <span class="vael-tok-kw">any</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
  close(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
  releaseLock(): <span class="vael-tok-kw">void</span>;
  write(chunk?: W): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
}</code></pre>

Default writer locked to a `WritableStream`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>closed</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></td><td>Promise settled when the stream finishes closing or errors.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>desiredSize</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span></code></td><td>Remaining desired size before backpressure, or <code>null</code> when closed/errored.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>ready</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></td><td>Promise settled when backpressure clears.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### WritableStreamDefaultWriter.abort

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>abort(reason?: <span class="vael-tok-kw">any</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Abort the underlying writable stream.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>reason</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">any</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
writableStreamDefaultWriter.abort()
```

#### WritableStreamDefaultWriter.close

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>close(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Flush pending chunks and close the writable stream.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
writableStreamDefaultWriter.close()
```

#### WritableStreamDefaultWriter.releaseLock

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>releaseLock(): <span class="vael-tok-kw">void</span>;</code></pre>

Release the writer lock on the stream.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
writableStreamDefaultWriter.releaseLock()
```

#### WritableStreamDefaultWriter.write

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>write(chunk?: W): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Write one chunk to the stream.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>chunk</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">W</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
writableStreamDefaultWriter.write()
```

### WritableStreamDefaultWriterConstructor

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">interface</span> WritableStreamDefaultWriterConstructor {
  <span class="vael-tok-kw">new</span> &lt;W = <span class="vael-tok-kw">any</span>&gt;(stream: <a class="vael-type-link" href="#writablestream-1">WritableStream</a>&lt;W&gt;): <a class="vael-type-link" href="#writablestreamdefaultwriter-1">WritableStreamDefaultWriter</a>&lt;W&gt;;
  <span class="vael-tok-kw">readonly</span> prototype: <a class="vael-type-link" href="#writablestreamdefaultwriter-1">WritableStreamDefaultWriter</a>;
}</code></pre>

Constructor interface for `WritableStreamDefaultWriter`.

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code><span class="vael-tok-kw">new</span> &lt;W = <span class="vael-tok-kw">any</span>&gt;(stream: <a class="vael-type-link" href="#writablestream-1">WritableStream</a>&lt;W&gt;): <a class="vael-type-link" href="#writablestreamdefaultwriter-1">WritableStreamDefaultWriter</a>&lt;W&gt;;</code></pre>

Construct a new `WritableStreamDefaultWriter` instance.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>stream</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#writablestream-1">WritableStream</a>&lt;W&gt;</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Example</div>

```ts
const item = new WritableStreamDefaultWriter();
```

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>prototype</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#writablestreamdefaultwriter-1">WritableStreamDefaultWriter</a></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr></tbody></table></div>

### WritableStream

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">interface</span> WritableStream&lt;W = <span class="vael-tok-kw">any</span>&gt; {
  <span class="vael-tok-kw">readonly</span> locked: <span class="vael-tok-kw">boolean</span>;
  abort(reason?: <span class="vael-tok-kw">any</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
  close(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
  getWriter(): <a class="vael-type-link" href="#writablestreamdefaultwriter-1">WritableStreamDefaultWriter</a>&lt;W&gt;;
}</code></pre>

WHATWG `WritableStream` instance.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>locked</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>True when a writer is currently locked to this stream.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### WritableStream.abort

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>abort(reason?: <span class="vael-tok-kw">any</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Abort the stream.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>reason</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">any</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
writableStream.abort()
```

#### WritableStream.close

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>close(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Close the stream.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
writableStream.close()
```

#### WritableStream.getWriter

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>getWriter(): <a class="vael-type-link" href="#writablestreamdefaultwriter-1">WritableStreamDefaultWriter</a>&lt;W&gt;;</code></pre>

Acquire an exclusive default writer.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#writablestreamdefaultwriter-1">WritableStreamDefaultWriter</a>&lt;W&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
writableStream.getWriter()
```

### WritableStreamConstructor

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">interface</span> WritableStreamConstructor {
  <span class="vael-tok-kw">new</span> &lt;W = <span class="vael-tok-kw">any</span>&gt;(underlyingSink?: <a class="vael-type-link" href="#underlyingsink">UnderlyingSink</a>&lt;W&gt;, strategy?: <a class="vael-type-link" href="#queuingstrategy">QueuingStrategy</a>&lt;W&gt;): <a class="vael-type-link" href="#writablestream-1">WritableStream</a>&lt;W&gt;;
  <span class="vael-tok-kw">readonly</span> prototype: <a class="vael-type-link" href="#writablestream-1">WritableStream</a>;
}</code></pre>

Constructor interface for `WritableStream`.

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code><span class="vael-tok-kw">new</span> &lt;W = <span class="vael-tok-kw">any</span>&gt;(underlyingSink?: <a class="vael-type-link" href="#underlyingsink">UnderlyingSink</a>&lt;W&gt;, strategy?: <a class="vael-type-link" href="#queuingstrategy">QueuingStrategy</a>&lt;W&gt;): <a class="vael-type-link" href="#writablestream-1">WritableStream</a>&lt;W&gt;;</code></pre>

Construct a new `WritableStream` instance.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>underlyingSink</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#underlyingsink">UnderlyingSink</a>&lt;W&gt;</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>strategy</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#queuingstrategy">QueuingStrategy</a>&lt;W&gt;</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Example</div>

```ts
const item = new WritableStream();
```

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>prototype</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#writablestream-1">WritableStream</a></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr></tbody></table></div>

### TransformStreamDefaultController

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">interface</span> TransformStreamDefaultController&lt;O = <span class="vael-tok-kw">any</span>&gt; {
  <span class="vael-tok-kw">readonly</span> desiredSize: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span>;
  enqueue(chunk?: O): <span class="vael-tok-kw">void</span>;
  error(reason?: <span class="vael-tok-kw">any</span>): <span class="vael-tok-kw">void</span>;
  terminate(): <span class="vael-tok-kw">void</span>;
}</code></pre>

Controller passed to `TransformStream` callbacks.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>desiredSize</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span></code></td><td>Remaining desired size on the readable side.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### TransformStreamDefaultController.enqueue

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>enqueue(chunk?: O): <span class="vael-tok-kw">void</span>;</code></pre>

Enqueue a transformed chunk onto the readable side.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>chunk</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">O</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
transformStreamDefaultController.enqueue()
```

#### TransformStreamDefaultController.error

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>error(reason?: <span class="vael-tok-kw">any</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Error both sides of the transform stream.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>reason</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">any</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
transformStreamDefaultController.error()
```

#### TransformStreamDefaultController.terminate

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>terminate(): <span class="vael-tok-kw">void</span>;</code></pre>

Close the readable side and error the writable side.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
transformStreamDefaultController.terminate()
```

### TransformStreamDefaultControllerConstructor

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">interface</span> TransformStreamDefaultControllerConstructor {
  <span class="vael-tok-kw">new</span> (): <a class="vael-type-link" href="#transformstreamdefaultcontroller-1">TransformStreamDefaultController</a>;
  <span class="vael-tok-kw">readonly</span> prototype: <a class="vael-type-link" href="#transformstreamdefaultcontroller-1">TransformStreamDefaultController</a>;
}</code></pre>

Constructor interface for `TransformStreamDefaultController`.

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code><span class="vael-tok-kw">new</span> (): <a class="vael-type-link" href="#transformstreamdefaultcontroller-1">TransformStreamDefaultController</a>;</code></pre>

Construct a new `TransformStreamDefaultController` instance.

<div class="vael-api-sublabel">Example</div>

```ts
const item = new TransformStreamDefaultController();
```

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>prototype</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#transformstreamdefaultcontroller-1">TransformStreamDefaultController</a></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr></tbody></table></div>

### TransformStream

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">interface</span> TransformStream&lt;I = <span class="vael-tok-kw">any</span>, O = <span class="vael-tok-kw">any</span>&gt; {
  <span class="vael-tok-kw">readonly</span> readable: <a class="vael-type-link" href="#readablestream-1">ReadableStream</a>&lt;O&gt;;
  <span class="vael-tok-kw">readonly</span> writable: <a class="vael-type-link" href="#writablestream-1">WritableStream</a>&lt;I&gt;;
}</code></pre>

Paired writable and readable streams connected by a transform function.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>readable</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#readablestream-1">ReadableStream</a>&lt;O&gt;</code></td><td>Readable output stream.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>writable</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#writablestream-1">WritableStream</a>&lt;I&gt;</code></td><td>Writable input stream.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr></tbody></table></div>

### TransformStreamConstructor

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">interface</span> TransformStreamConstructor {
  <span class="vael-tok-kw">new</span> &lt;I = <span class="vael-tok-kw">any</span>, O = <span class="vael-tok-kw">any</span>&gt;(
    transformer?: <a class="vael-type-link" href="#transformer">Transformer</a>&lt;I, O&gt;,
    writableStrategy?: <a class="vael-type-link" href="#queuingstrategy">QueuingStrategy</a>&lt;I&gt;,
    readableStrategy?: <a class="vael-type-link" href="#queuingstrategy">QueuingStrategy</a>&lt;O&gt;,
  ): <a class="vael-type-link" href="#transformstream-1">TransformStream</a>&lt;I, O&gt;;
  <span class="vael-tok-kw">readonly</span> prototype: <a class="vael-type-link" href="#transformstream-1">TransformStream</a>;
}</code></pre>

Constructor interface for `TransformStream`.

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code><span class="vael-tok-kw">new</span> &lt;I = <span class="vael-tok-kw">any</span>, O = <span class="vael-tok-kw">any</span>&gt;(
  transformer?: <a class="vael-type-link" href="#transformer">Transformer</a>&lt;I, O&gt;,
  writableStrategy?: <a class="vael-type-link" href="#queuingstrategy">QueuingStrategy</a>&lt;I&gt;,
  readableStrategy?: <a class="vael-type-link" href="#queuingstrategy">QueuingStrategy</a>&lt;O&gt;,
): <a class="vael-type-link" href="#transformstream-1">TransformStream</a>&lt;I, O&gt;;</code></pre>

Construct a new `TransformStream` instance.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>transformer</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#transformer">Transformer</a>&lt;I, O&gt;</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>writableStrategy</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#queuingstrategy">QueuingStrategy</a>&lt;I&gt;</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>readableStrategy</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#queuingstrategy">QueuingStrategy</a>&lt;O&gt;</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Example</div>

```ts
const item = new TransformStream();
```

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>prototype</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#transformstream-1">TransformStream</a></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr></tbody></table></div>

### ByteLengthQueuingStrategy

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">interface</span> ByteLengthQueuingStrategy <span class="vael-tok-kw">extends</span> <a class="vael-type-link" href="#queuingstrategy">QueuingStrategy</a>&lt;{
  <span class="vael-tok-kw">readonly</span> highWaterMark: <span class="vael-tok-kw">number</span>;
  size(chunk: { byteLength: <span class="vael-tok-kw">number</span> }): <span class="vael-tok-kw">number</span>;
}</code></pre>

Queuing strategy measuring chunk `byteLength`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>highWaterMark</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Desired byte high-water mark.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### ByteLengthQueuingStrategy.size

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>size(chunk: { byteLength: <span class="vael-tok-kw">number</span> }): <span class="vael-tok-kw">number</span>;</code></pre>

Return `chunk.byteLength`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>chunk</code></td><td><code class="vael-type-inline">{ byteLength: <span class="vael-tok-kw">number</span> }</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
byteLengthQueuingStrategy.size()
```

### ByteLengthQueuingStrategyConstructor

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">interface</span> ByteLengthQueuingStrategyConstructor {
  <span class="vael-tok-kw">new</span> (init: <a class="vael-type-link" href="#queuingstrategyinit">QueuingStrategyInit</a>): <a class="vael-type-link" href="#bytelengthqueuingstrategy-1">ByteLengthQueuingStrategy</a>;
  <span class="vael-tok-kw">readonly</span> prototype: <a class="vael-type-link" href="#bytelengthqueuingstrategy-1">ByteLengthQueuingStrategy</a>;
}</code></pre>

Constructor interface for `ByteLengthQueuingStrategy`.

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code><span class="vael-tok-kw">new</span> (init: <a class="vael-type-link" href="#queuingstrategyinit">QueuingStrategyInit</a>): <a class="vael-type-link" href="#bytelengthqueuingstrategy-1">ByteLengthQueuingStrategy</a>;</code></pre>

Construct a new `ByteLengthQueuingStrategy` instance.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>init</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#queuingstrategyinit">QueuingStrategyInit</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Example</div>

```ts
const item = new ByteLengthQueuingStrategy();
```

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>prototype</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#bytelengthqueuingstrategy-1">ByteLengthQueuingStrategy</a></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr></tbody></table></div>

### CountQueuingStrategy

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">interface</span> CountQueuingStrategy <span class="vael-tok-kw">extends</span> <a class="vael-type-link" href="#queuingstrategy">QueuingStrategy</a>&lt;<span class="vael-tok-kw">any</span>&gt; {
  <span class="vael-tok-kw">readonly</span> highWaterMark: <span class="vael-tok-kw">number</span>;
  size(): <span class="vael-tok-kw">number</span>;
}</code></pre>

Queuing strategy counting each chunk as `1`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>highWaterMark</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Desired chunk-count high-water mark.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### CountQueuingStrategy.size

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>size(): <span class="vael-tok-kw">number</span>;</code></pre>

Return `1` for any chunk.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
countQueuingStrategy.size()
```

### CountQueuingStrategyConstructor

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">interface</span> CountQueuingStrategyConstructor {
  <span class="vael-tok-kw">new</span> (init: <a class="vael-type-link" href="#queuingstrategyinit">QueuingStrategyInit</a>): <a class="vael-type-link" href="#countqueuingstrategy-1">CountQueuingStrategy</a>;
  <span class="vael-tok-kw">readonly</span> prototype: <a class="vael-type-link" href="#countqueuingstrategy-1">CountQueuingStrategy</a>;
}</code></pre>

Constructor interface for `CountQueuingStrategy`.

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code><span class="vael-tok-kw">new</span> (init: <a class="vael-type-link" href="#queuingstrategyinit">QueuingStrategyInit</a>): <a class="vael-type-link" href="#countqueuingstrategy-1">CountQueuingStrategy</a>;</code></pre>

Construct a new `CountQueuingStrategy` instance.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>init</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#queuingstrategyinit">QueuingStrategyInit</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Example</div>

```ts
const item = new CountQueuingStrategy();
```

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>prototype</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#countqueuingstrategy-1">CountQueuingStrategy</a></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr></tbody></table></div>

### VaelWebHmacImportParams

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">interface</span> VaelWebHmacImportParams {
  name: <span class="vael-tok-str">&quot;HMAC&quot;</span>;
  hash: <a class="vael-type-link" href="#vaelwebhmachash">VaelWebHmacHash</a> | { name: <a class="vael-type-link" href="#vaelwebhmachash">VaelWebHmacHash</a> };
  length?: <span class="vael-tok-kw">number</span>;
}</code></pre>

Parameters for importing a raw HMAC key. The hash stays bound to the imported key.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>name</code> </td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;HMAC&quot;</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>hash</code> </td><td><code class="vael-type-inline"><a class="vael-type-link" href="#vaelwebhmachash">VaelWebHmacHash</a> | { name: <a class="vael-type-link" href="#vaelwebhmachash">VaelWebHmacHash</a> }</code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>length</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr></tbody></table></div>

### CryptoKey

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">interface</span> CryptoKey {
  <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">type</span>: <a class="vael-type-link" href="#keytype">KeyType</a>;
  <span class="vael-tok-kw">readonly</span> extractable: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">readonly</span> algorithm: { <span class="vael-tok-kw">readonly</span> name: <span class="vael-tok-kw">string</span>; <span class="vael-tok-kw">readonly</span> [key: <span class="vael-tok-kw">string</span>]: <span class="vael-tok-kw">any</span> };
  <span class="vael-tok-kw">readonly</span> usages: <span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#keyusage">KeyUsage</a>[];
}</code></pre>

WebCrypto opaque cryptographic key object.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>type</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#keytype">KeyType</a></code></td><td>Key classification (<code>&quot;secret&quot;</code>, <code>&quot;public&quot;</code>, or <code>&quot;private&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>extractable</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether raw key material can be exported via <code>subtle.exportKey()</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>algorithm</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline">{ <span class="vael-tok-kw">readonly</span> name: <span class="vael-tok-kw">string</span>; <span class="vael-tok-kw">readonly</span> [key: <span class="vael-tok-kw">string</span>]: <span class="vael-tok-kw">any</span> }</code></td><td>Normalized algorithm metadata for this key.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>usages</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#keyusage">KeyUsage</a>[]</code></td><td>Permitted cryptographic usages.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr></tbody></table></div>

### CryptoKeyConstructor

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">interface</span> CryptoKeyConstructor {
  <span class="vael-tok-kw">readonly</span> prototype: <a class="vael-type-link" href="#cryptokey-1">CryptoKey</a>;
}</code></pre>

Constructor interface for `CryptoKey`. Non-constructible directly; obtained via `crypto.subtle`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>prototype</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#cryptokey-1">CryptoKey</a></code></td><td>Prototype object for <code>CryptoKey</code> instances created via <code>crypto.subtle.generateKey()</code> or <code>importKey()</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr></tbody></table></div>

### SubtleCrypto

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">interface</span> SubtleCrypto {
  digest(algorithm: <a class="vael-type-link" href="#algorithmidentifier">AlgorithmIdentifier</a>, data: <a class="vael-type-link" href="#vaelbinarybuffersource">VaelBinaryBufferSource</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a>&gt;;
  importKey(
    format: <span class="vael-tok-str">&quot;raw&quot;</span>,
    keyData: <a class="vael-type-link" href="#vaelbinarybuffersource">VaelBinaryBufferSource</a>,
    algorithm: <a class="vael-type-link" href="#vaelwebhmacimportparams">VaelWebHmacImportParams</a>,
    extractable: <span class="vael-tok-kw">boolean</span>,
    keyUsages: <span class="vael-tok-kw">readonly</span> (<span class="vael-tok-str">&quot;sign&quot;</span> | <span class="vael-tok-str">&quot;verify&quot;</span>)[],
  ): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#cryptokey-1">CryptoKey</a>&gt;;
  importKey(
    format: <a class="vael-type-link" href="#keyformat">KeyFormat</a>,
    keyData: <a class="vael-type-link" href="#vaelbinarybuffersource">VaelBinaryBufferSource</a>,
    algorithm: <a class="vael-type-link" href="#algorithmidentifier">AlgorithmIdentifier</a>,
    extractable: <span class="vael-tok-kw">boolean</span>,
    keyUsages: <span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#keyusage">KeyUsage</a>[],
  ): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#cryptokey-1">CryptoKey</a>&gt;;
  exportKey(format: <a class="vael-type-link" href="#keyformat">KeyFormat</a>, key: <a class="vael-type-link" href="#cryptokey-1">CryptoKey</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a>&gt;;
  generateKey(
    algorithm: <a class="vael-type-link" href="#algorithmidentifier">AlgorithmIdentifier</a>,
    extractable: <span class="vael-tok-kw">boolean</span>,
    keyUsages: <span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#keyusage">KeyUsage</a>[],
  ): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#cryptokey-1">CryptoKey</a>&gt;;
  encrypt(algorithm: <a class="vael-type-link" href="#algorithmidentifier">AlgorithmIdentifier</a>, key: <a class="vael-type-link" href="#cryptokey-1">CryptoKey</a>, data: <a class="vael-type-link" href="#vaelbinarybuffersource">VaelBinaryBufferSource</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a>&gt;;
  decrypt(algorithm: <a class="vael-type-link" href="#algorithmidentifier">AlgorithmIdentifier</a>, key: <a class="vael-type-link" href="#cryptokey-1">CryptoKey</a>, data: <a class="vael-type-link" href="#vaelbinarybuffersource">VaelBinaryBufferSource</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a>&gt;;
  sign(algorithm: <a class="vael-type-link" href="#algorithmidentifier">AlgorithmIdentifier</a>, key: <a class="vael-type-link" href="#cryptokey-1">CryptoKey</a>, data: <a class="vael-type-link" href="#vaelbinarybuffersource">VaelBinaryBufferSource</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a>&gt;;
  verify(
    algorithm: <a class="vael-type-link" href="#algorithmidentifier">AlgorithmIdentifier</a>,
    key: <a class="vael-type-link" href="#cryptokey-1">CryptoKey</a>,
    signature: <a class="vael-type-link" href="#vaelbinarybuffersource">VaelBinaryBufferSource</a>,
    data: <a class="vael-type-link" href="#vaelbinarybuffersource">VaelBinaryBufferSource</a>,
  ): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;;
  deriveBits(algorithm: <a class="vael-type-link" href="#algorithmidentifier">AlgorithmIdentifier</a>, baseKey: <a class="vael-type-link" href="#cryptokey-1">CryptoKey</a>, length: <span class="vael-tok-kw">number</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a>&gt;;
  deriveKey(
    algorithm: <a class="vael-type-link" href="#algorithmidentifier">AlgorithmIdentifier</a>,
    baseKey: <a class="vael-type-link" href="#cryptokey-1">CryptoKey</a>,
    derivedKeyType: <a class="vael-type-link" href="#algorithmidentifier">AlgorithmIdentifier</a>,
    extractable: <span class="vael-tok-kw">boolean</span>,
    keyUsages: <span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#keyusage">KeyUsage</a>[],
  ): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#cryptokey-1">CryptoKey</a>&gt;;
}</code></pre>

WebCrypto asynchronous cryptographic primitives container.

<div class="vael-api-sublabel">Methods</div>

#### SubtleCrypto.digest

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>digest(algorithm: <a class="vael-type-link" href="#algorithmidentifier">AlgorithmIdentifier</a>, data: <a class="vael-type-link" href="#vaelbinarybuffersource">VaelBinaryBufferSource</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a>&gt;;</code></pre>

Compute an unkeyed SHA-256, SHA-384, or SHA-512 digest over `data`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>algorithm</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#algorithmidentifier">AlgorithmIdentifier</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>data</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#vaelbinarybuffersource">VaelBinaryBufferSource</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
await crypto.subtle.digest("SHA-256", new Uint8Array([1]))
```

#### SubtleCrypto.importKey

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>importKey(
  format: <span class="vael-tok-str">&quot;raw&quot;</span>,
  keyData: <a class="vael-type-link" href="#vaelbinarybuffersource">VaelBinaryBufferSource</a>,
  algorithm: <a class="vael-type-link" href="#vaelwebhmacimportparams">VaelWebHmacImportParams</a>,
  extractable: <span class="vael-tok-kw">boolean</span>,
  keyUsages: <span class="vael-tok-kw">readonly</span> (<span class="vael-tok-str">&quot;sign&quot;</span> | <span class="vael-tok-str">&quot;verify&quot;</span>)[],
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#cryptokey-1">CryptoKey</a>&gt;;
importKey(
  format: <a class="vael-type-link" href="#keyformat">KeyFormat</a>,
  keyData: <a class="vael-type-link" href="#vaelbinarybuffersource">VaelBinaryBufferSource</a>,
  algorithm: <a class="vael-type-link" href="#algorithmidentifier">AlgorithmIdentifier</a>,
  extractable: <span class="vael-tok-kw">boolean</span>,
  keyUsages: <span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#keyusage">KeyUsage</a>[],
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#cryptokey-1">CryptoKey</a>&gt;;</code></pre>

Import a raw HMAC key for signing and/or verification, even without Node compatibility.

Import raw key material as a `CryptoKey`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>format</code></td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;raw&quot;</span> | <a class="vael-type-link" href="#keyformat">KeyFormat</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>keyData</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#vaelbinarybuffersource">VaelBinaryBufferSource</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>algorithm</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#vaelwebhmacimportparams">VaelWebHmacImportParams</a> | <a class="vael-type-link" href="#algorithmidentifier">AlgorithmIdentifier</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>extractable</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>keyUsages</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> (<span class="vael-tok-str">&quot;sign&quot;</span> | <span class="vael-tok-str">&quot;verify&quot;</span>)[] | <span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#keyusage">KeyUsage</a>[]</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#cryptokey-1">CryptoKey</a>&gt;</code></div></div>

<div class="vael-api-sublabel">Examples</div>

```ts
const bytes = crypto.getRandomValues(new Uint8Array(32));
const key = await crypto.subtle.importKey("raw", bytes, { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
```

```ts
subtleCrypto.importKey()
```

#### SubtleCrypto.exportKey

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>exportKey(format: <a class="vael-type-link" href="#keyformat">KeyFormat</a>, key: <a class="vael-type-link" href="#cryptokey-1">CryptoKey</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a>&gt;;</code></pre>

Export extractable raw key bytes from a `CryptoKey`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>format</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#keyformat">KeyFormat</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>key</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#cryptokey-1">CryptoKey</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
subtleCrypto.exportKey()
```

#### SubtleCrypto.generateKey

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>generateKey(
  algorithm: <a class="vael-type-link" href="#algorithmidentifier">AlgorithmIdentifier</a>,
  extractable: <span class="vael-tok-kw">boolean</span>,
  keyUsages: <span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#keyusage">KeyUsage</a>[],
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#cryptokey-1">CryptoKey</a>&gt;;</code></pre>

Generate a fresh random `CryptoKey`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>algorithm</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#algorithmidentifier">AlgorithmIdentifier</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>extractable</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>keyUsages</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#keyusage">KeyUsage</a>[]</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#cryptokey-1">CryptoKey</a>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
subtleCrypto.generateKey()
```

#### SubtleCrypto.encrypt

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>encrypt(algorithm: <a class="vael-type-link" href="#algorithmidentifier">AlgorithmIdentifier</a>, key: <a class="vael-type-link" href="#cryptokey-1">CryptoKey</a>, data: <a class="vael-type-link" href="#vaelbinarybuffersource">VaelBinaryBufferSource</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a>&gt;;</code></pre>

Encrypt `data` using `algorithm` and `key`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>algorithm</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#algorithmidentifier">AlgorithmIdentifier</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>key</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#cryptokey-1">CryptoKey</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>data</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#vaelbinarybuffersource">VaelBinaryBufferSource</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
subtleCrypto.encrypt()
```

#### SubtleCrypto.decrypt

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>decrypt(algorithm: <a class="vael-type-link" href="#algorithmidentifier">AlgorithmIdentifier</a>, key: <a class="vael-type-link" href="#cryptokey-1">CryptoKey</a>, data: <a class="vael-type-link" href="#vaelbinarybuffersource">VaelBinaryBufferSource</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a>&gt;;</code></pre>

Decrypt `data` using `algorithm` and `key`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>algorithm</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#algorithmidentifier">AlgorithmIdentifier</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>key</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#cryptokey-1">CryptoKey</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>data</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#vaelbinarybuffersource">VaelBinaryBufferSource</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
subtleCrypto.decrypt()
```

#### SubtleCrypto.sign

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>sign(algorithm: <a class="vael-type-link" href="#algorithmidentifier">AlgorithmIdentifier</a>, key: <a class="vael-type-link" href="#cryptokey-1">CryptoKey</a>, data: <a class="vael-type-link" href="#vaelbinarybuffersource">VaelBinaryBufferSource</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a>&gt;;</code></pre>

Compute a MAC/signature over `data`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>algorithm</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#algorithmidentifier">AlgorithmIdentifier</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>key</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#cryptokey-1">CryptoKey</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>data</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#vaelbinarybuffersource">VaelBinaryBufferSource</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
subtleCrypto.sign()
```

#### SubtleCrypto.verify

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>verify(
  algorithm: <a class="vael-type-link" href="#algorithmidentifier">AlgorithmIdentifier</a>,
  key: <a class="vael-type-link" href="#cryptokey-1">CryptoKey</a>,
  signature: <a class="vael-type-link" href="#vaelbinarybuffersource">VaelBinaryBufferSource</a>,
  data: <a class="vael-type-link" href="#vaelbinarybuffersource">VaelBinaryBufferSource</a>,
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;;</code></pre>

Verify a MAC/signature over `data`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>algorithm</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#algorithmidentifier">AlgorithmIdentifier</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>key</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#cryptokey-1">CryptoKey</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>signature</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#vaelbinarybuffersource">VaelBinaryBufferSource</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>data</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#vaelbinarybuffersource">VaelBinaryBufferSource</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
subtleCrypto.verify()
```

#### SubtleCrypto.deriveBits

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>deriveBits(algorithm: <a class="vael-type-link" href="#algorithmidentifier">AlgorithmIdentifier</a>, baseKey: <a class="vael-type-link" href="#cryptokey-1">CryptoKey</a>, length: <span class="vael-tok-kw">number</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a>&gt;;</code></pre>

Derive `length` bits from a base key.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>algorithm</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#algorithmidentifier">AlgorithmIdentifier</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>baseKey</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#cryptokey-1">CryptoKey</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>length</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
subtleCrypto.deriveBits()
```

#### SubtleCrypto.deriveKey

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>deriveKey(
  algorithm: <a class="vael-type-link" href="#algorithmidentifier">AlgorithmIdentifier</a>,
  baseKey: <a class="vael-type-link" href="#cryptokey-1">CryptoKey</a>,
  derivedKeyType: <a class="vael-type-link" href="#algorithmidentifier">AlgorithmIdentifier</a>,
  extractable: <span class="vael-tok-kw">boolean</span>,
  keyUsages: <span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#keyusage">KeyUsage</a>[],
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#cryptokey-1">CryptoKey</a>&gt;;</code></pre>

Derive a new `CryptoKey` from `baseKey`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>algorithm</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#algorithmidentifier">AlgorithmIdentifier</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>baseKey</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#cryptokey-1">CryptoKey</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>derivedKeyType</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#algorithmidentifier">AlgorithmIdentifier</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>extractable</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>keyUsages</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#keyusage">KeyUsage</a>[]</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#cryptokey-1">CryptoKey</a>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
subtleCrypto.deriveKey()
```

### SubtleCryptoConstructor

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">interface</span> SubtleCryptoConstructor {
  <span class="vael-tok-kw">readonly</span> prototype: <a class="vael-type-link" href="#subtlecrypto-1">SubtleCrypto</a>;
}</code></pre>

Constructor interface for `SubtleCrypto`. Non-constructible; accessed via `crypto.subtle`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>prototype</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#subtlecrypto-1">SubtleCrypto</a></code></td><td>Prototype object for <code>crypto.subtle</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr></tbody></table></div>

### Crypto

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">interface</span> Crypto {
  <span class="vael-tok-kw">readonly</span> subtle: <a class="vael-type-link" href="#subtlecrypto-1">SubtleCrypto</a>;
  getRandomValues&lt;T <span class="vael-tok-kw">extends</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a>&gt;(typedArray: T): T;
  randomUUID(): <span class="vael-tok-kw">string</span>;
}</code></pre>

Standard WebCrypto surface installed on `globalThis.crypto`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>subtle</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#subtlecrypto-1">SubtleCrypto</a></code></td><td>Subtle cryptography primitive operations.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### Crypto.getRandomValues

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>getRandomValues&lt;T <span class="vael-tok-kw">extends</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a>&gt;(typedArray: T): T;</code></pre>

Fill an integer `TypedArray` with cryptographically strong random values.
Throws `QuotaExceededError` for views larger than 65,536 bytes.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>typedArray</code></td><td><code class="vael-type-inline">T</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">T</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
crypto.getRandomValues(new Uint8Array(16))
```

#### Crypto.randomUUID

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>randomUUID(): <span class="vael-tok-kw">string</span>;</code></pre>

Generate a random RFC 4122 version-4 UUID string.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
crypto.randomUUID()
```

### CryptoConstructor

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">interface</span> CryptoConstructor {
  <span class="vael-tok-kw">readonly</span> prototype: <a class="vael-type-link" href="#crypto-2">Crypto</a>;
}</code></pre>

Constructor interface for `Crypto`. Non-constructible; accessed via `globalThis.crypto`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>prototype</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#crypto-2">Crypto</a></code></td><td>Prototype object for <code>globalThis.crypto</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr></tbody></table></div>

### TextEncoderEncodeIntoResult

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">interface</span> TextEncoderEncodeIntoResult {
  <span class="vael-tok-kw">readonly</span> read: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> written: <span class="vael-tok-kw">number</span>;
}</code></pre>

Byte/code-unit counters returned by `TextEncoder.encodeInto()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>read</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Number of UTF-16 code units consumed from the source string.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>written</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Number of UTF-8 bytes written to the destination <code>Uint8Array</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr></tbody></table></div>

### TextEncoder

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">interface</span> TextEncoder {
  <span class="vael-tok-kw">readonly</span> encoding: <span class="vael-tok-kw">string</span>;
  encode(input?: <span class="vael-tok-kw">string</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>;
  encodeInto(source: <span class="vael-tok-kw">string</span>, destination: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>): <a class="vael-type-link" href="#textencoderencodeintoresult">TextEncoderEncodeIntoResult</a>;
}</code></pre>

UTF-8 `TextEncoder` instance.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>encoding</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Encoding identifier (<code>&quot;utf-8&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### TextEncoder.encode

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>encode(input?: <span class="vael-tok-kw">string</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>;</code></pre>

Encode `input` into a freshly allocated UTF-8 `Uint8Array`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>input</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
textEncoder.encode()
```

#### TextEncoder.encodeInto

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>encodeInto(source: <span class="vael-tok-kw">string</span>, destination: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>): <a class="vael-type-link" href="#textencoderencodeintoresult">TextEncoderEncodeIntoResult</a>;</code></pre>

Encode `source` into an existing destination `Uint8Array`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>source</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>destination</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#textencoderencodeintoresult">TextEncoderEncodeIntoResult</a></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
textEncoder.encodeInto()
```

### TextEncoderConstructor

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">interface</span> TextEncoderConstructor {
  <span class="vael-tok-kw">new</span> (): <a class="vael-type-link" href="#textencoder-1">TextEncoder</a>;
  <span class="vael-tok-kw">readonly</span> prototype: <a class="vael-type-link" href="#textencoder-1">TextEncoder</a>;
}</code></pre>

Constructor interface for `TextEncoder`.

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code><span class="vael-tok-kw">new</span> (): <a class="vael-type-link" href="#textencoder-1">TextEncoder</a>;</code></pre>

Construct a new `TextEncoder` instance.

<div class="vael-api-sublabel">Example</div>

```ts
const item = new TextEncoder();
```

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>prototype</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#textencoder-1">TextEncoder</a></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr></tbody></table></div>

### TextDecoderOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">interface</span> TextDecoderOptions {
  fatal?: <span class="vael-tok-kw">boolean</span>;
  ignoreBOM?: <span class="vael-tok-kw">boolean</span>;
}</code></pre>

Options accepted by `new TextDecoder(label, options)`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>fatal</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Throw <code>TypeError</code> on invalid sequences instead of substituting U+FFFD.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>ignoreBOM</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Retain any leading UTF-8/UTF-16 byte order mark instead of stripping it.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr></tbody></table></div>

### TextDecodeOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">interface</span> TextDecodeOptions {
  stream?: <span class="vael-tok-kw">boolean</span>;
}</code></pre>

Options accepted by `TextDecoder.decode()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>stream</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Retain incomplete multi-byte trailing sequences for the next <code>decode()</code> call.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr></tbody></table></div>

### TextDecoder

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">interface</span> TextDecoder {
  <span class="vael-tok-kw">readonly</span> encoding: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> fatal: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">readonly</span> ignoreBOM: <span class="vael-tok-kw">boolean</span>;
  decode(input?: <a class="vael-type-link" href="#vaelbinarybuffersource">VaelBinaryBufferSource</a>, options?: <a class="vael-type-link" href="#textdecodeoptions">TextDecodeOptions</a>): <span class="vael-tok-kw">string</span>;
}</code></pre>

Streaming byte-to-text decoder (`TextDecoder`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>encoding</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Normalized encoding label (e.g. <code>&quot;utf-8&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>fatal</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether invalid sequences throw instead of emitting replacement characters.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>ignoreBOM</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether leading BOM characters are preserved.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### TextDecoder.decode

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>decode(input?: <a class="vael-type-link" href="#vaelbinarybuffersource">VaelBinaryBufferSource</a>, options?: <a class="vael-type-link" href="#textdecodeoptions">TextDecodeOptions</a>): <span class="vael-tok-kw">string</span>;</code></pre>

Decode bytes from `input` into a JavaScript string.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>input</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#vaelbinarybuffersource">VaelBinaryBufferSource</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#textdecodeoptions">TextDecodeOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
textDecoder.decode()
```

### TextDecoderConstructor

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">interface</span> TextDecoderConstructor {
  <span class="vael-tok-kw">new</span> (label?: <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#textdecoderoptions">TextDecoderOptions</a>): <a class="vael-type-link" href="#textdecoder-1">TextDecoder</a>;
  <span class="vael-tok-kw">readonly</span> prototype: <a class="vael-type-link" href="#textdecoder-1">TextDecoder</a>;
}</code></pre>

Constructor interface for `TextDecoder`.

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code><span class="vael-tok-kw">new</span> (label?: <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#textdecoderoptions">TextDecoderOptions</a>): <a class="vael-type-link" href="#textdecoder-1">TextDecoder</a>;</code></pre>

Construct a new `TextDecoder` instance.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>label</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#textdecoderoptions">TextDecoderOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Example</div>

```ts
const item = new TextDecoder();
```

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>prototype</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#textdecoder-1">TextDecoder</a></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr></tbody></table></div>

### URLSearchParams

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">interface</span> URLSearchParams {
  <span class="vael-tok-kw">readonly</span> size: <span class="vael-tok-kw">number</span>;
  append(name: <span class="vael-tok-kw">string</span>, value: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">void</span>;
  delete(name: <span class="vael-tok-kw">string</span>, value?: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">void</span>;
  get(name: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;
  getAll(name: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span>[];
  has(name: <span class="vael-tok-kw">string</span>, value?: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">boolean</span>;
  set(name: <span class="vael-tok-kw">string</span>, value: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">void</span>;
  sort(): <span class="vael-tok-kw">void</span>;
  entries(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator" target="_blank" rel="noopener">IterableIterator</a>&lt;[<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span>]&gt;;
  keys(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator" target="_blank" rel="noopener">IterableIterator</a>&lt;<span class="vael-tok-kw">string</span>&gt;;
  values(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator" target="_blank" rel="noopener">IterableIterator</a>&lt;<span class="vael-tok-kw">string</span>&gt;;
  forEach(callbackFn: (value: <span class="vael-tok-kw">string</span>, key: <span class="vael-tok-kw">string</span>, parent: <a class="vael-type-link" href="#urlsearchparams-1">URLSearchParams</a>) =&gt; <span class="vael-tok-kw">void</span>, thisArg?: <span class="vael-tok-kw">any</span>): <span class="vael-tok-kw">void</span>;
  [Symbol.iterator](): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator" target="_blank" rel="noopener">IterableIterator</a>&lt;[<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span>]&gt;;
  toString(): <span class="vael-tok-kw">string</span>;
}</code></pre>

WHATWG mutable query-parameter collection.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>size</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Number of parameter entries.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### URLSearchParams.append

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>append(name: <span class="vael-tok-kw">string</span>, value: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Append a key/value entry.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
uRLSearchParams.append()
```

#### URLSearchParams.delete

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>delete(name: <span class="vael-tok-kw">string</span>, value?: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Remove entries matching `name` (and optional `value`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>value</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
uRLSearchParams.delete()
```

#### URLSearchParams.get

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>get(name: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;</code></pre>

Return the first value associated with `name`, or `null`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
uRLSearchParams.get()
```

#### URLSearchParams.getAll

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>getAll(name: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span>[];</code></pre>

Return all values associated with `name`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span>[]</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
uRLSearchParams.getAll()
```

#### URLSearchParams.has

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>has(name: <span class="vael-tok-kw">string</span>, value?: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">boolean</span>;</code></pre>

Return `true` if `name` (and optional `value`) exists.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>value</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
uRLSearchParams.has()
```

#### URLSearchParams.set

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>set(name: <span class="vael-tok-kw">string</span>, value: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Replace all existing entries for `name` with `value`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
uRLSearchParams.set()
```

#### URLSearchParams.sort

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>sort(): <span class="vael-tok-kw">void</span>;</code></pre>

Sort all entries in-place by key code units.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
uRLSearchParams.sort()
```

#### URLSearchParams.entries

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>entries(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator" target="_blank" rel="noopener">IterableIterator</a>&lt;[<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span>]&gt;;</code></pre>

Iterate over `[name, value]` entries.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator" target="_blank" rel="noopener">IterableIterator</a>&lt;[<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span>]&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
uRLSearchParams.entries()
```

#### URLSearchParams.keys

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>keys(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator" target="_blank" rel="noopener">IterableIterator</a>&lt;<span class="vael-tok-kw">string</span>&gt;;</code></pre>

Iterate over parameter names.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator" target="_blank" rel="noopener">IterableIterator</a>&lt;<span class="vael-tok-kw">string</span>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
uRLSearchParams.keys()
```

#### URLSearchParams.values

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>values(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator" target="_blank" rel="noopener">IterableIterator</a>&lt;<span class="vael-tok-kw">string</span>&gt;;</code></pre>

Iterate over parameter values.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator" target="_blank" rel="noopener">IterableIterator</a>&lt;<span class="vael-tok-kw">string</span>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
uRLSearchParams.values()
```

#### URLSearchParams.forEach

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>forEach(callbackFn: (value: <span class="vael-tok-kw">string</span>, key: <span class="vael-tok-kw">string</span>, parent: <a class="vael-type-link" href="#urlsearchparams-1">URLSearchParams</a>) =&gt; <span class="vael-tok-kw">void</span>, thisArg?: <span class="vael-tok-kw">any</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Invoke `callbackFn` for each entry.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>callbackFn</code></td><td><code class="vael-type-inline">(value: <span class="vael-tok-kw">string</span>, key: <span class="vael-tok-kw">string</span>, parent: <a class="vael-type-link" href="#urlsearchparams-1">URLSearchParams</a>) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>thisArg</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">any</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
uRLSearchParams.forEach()
```

#### URLSearchParams.[Symbol.iterator]

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>[Symbol.iterator](): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator" target="_blank" rel="noopener">IterableIterator</a>&lt;[<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span>]&gt;;</code></pre>

Default `[name, value]` iterator.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator" target="_blank" rel="noopener">IterableIterator</a>&lt;[<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span>]&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
for (const entry of uRLSearchParams) console.log(entry);
```

#### URLSearchParams.toString

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>toString(): <span class="vael-tok-kw">string</span>;</code></pre>

Serialize as an `application/x-www-form-urlencoded` query string.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
uRLSearchParams.toString()
```

### URLSearchParamsConstructor

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">interface</span> URLSearchParamsConstructor {
  <span class="vael-tok-kw">new</span> (init?: <a class="vael-type-link" href="#urlsearchparamsinit">URLSearchParamsInit</a>): <a class="vael-type-link" href="#urlsearchparams-1">URLSearchParams</a>;
  <span class="vael-tok-kw">readonly</span> prototype: <a class="vael-type-link" href="#urlsearchparams-1">URLSearchParams</a>;
}</code></pre>

Constructor interface for `URLSearchParams`.

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code><span class="vael-tok-kw">new</span> (init?: <a class="vael-type-link" href="#urlsearchparamsinit">URLSearchParamsInit</a>): <a class="vael-type-link" href="#urlsearchparams-1">URLSearchParams</a>;</code></pre>

Construct a new `URLSearchParams` instance.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>init</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#urlsearchparamsinit">URLSearchParamsInit</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Example</div>

```ts
const item = new URLSearchParams();
```

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>prototype</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#urlsearchparams-1">URLSearchParams</a></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr></tbody></table></div>

### URL

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">interface</span> URL {
  href: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> origin: <span class="vael-tok-kw">string</span>;
  protocol: <span class="vael-tok-kw">string</span>;
  username: <span class="vael-tok-kw">string</span>;
  password: <span class="vael-tok-kw">string</span>;
  host: <span class="vael-tok-kw">string</span>;
  hostname: <span class="vael-tok-kw">string</span>;
  port: <span class="vael-tok-kw">string</span>;
  pathname: <span class="vael-tok-kw">string</span>;
  search: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> searchParams: <a class="vael-type-link" href="#urlsearchparams-1">URLSearchParams</a>;
  hash: <span class="vael-tok-kw">string</span>;
  toString(): <span class="vael-tok-kw">string</span>;
  toJSON(): <span class="vael-tok-kw">string</span>;
}</code></pre>

WHATWG parsed `URL` instance.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>href</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Full serialized URL string.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>origin</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Serialized origin (<code>scheme://host[:port]</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>protocol</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>URL scheme with trailing colon.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>username</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Percent-encoded username component.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>password</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Percent-encoded password component.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>host</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Hostname plus optional <code>:port</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>hostname</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Hostname without port.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>port</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Explicit port string, or empty string if default/absent.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>pathname</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Path component starting with <code>&quot;/&quot;</code> for hierarchical URLs.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>search</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Query string including leading <code>&quot;?&quot;</code>, or <code>&quot;&quot;</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>searchParams</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#urlsearchparams-1">URLSearchParams</a></code></td><td>Live <code>URLSearchParams</code> view over <code>search</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>hash</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Fragment identifier including leading <code>&quot;#&quot;</code>, or <code>&quot;&quot;</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### URL.toString

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>toString(): <span class="vael-tok-kw">string</span>;</code></pre>

Serialize `this.href`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
uRL.toString()
```

#### URL.toJSON

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>toJSON(): <span class="vael-tok-kw">string</span>;</code></pre>

Serialize `this.href` for `JSON.stringify()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
uRL.toJSON()
```

### URLConstructor

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">interface</span> URLConstructor {
  <span class="vael-tok-kw">new</span> (url: <span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#url-1">URL</a>, base?: <span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#url-1">URL</a>): <a class="vael-type-link" href="#url-1">URL</a>;
  <span class="vael-tok-kw">readonly</span> prototype: <a class="vael-type-link" href="#url-1">URL</a>;
  canParse(url: <span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#url-1">URL</a>, base?: <span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#url-1">URL</a>): <span class="vael-tok-kw">boolean</span>;
  parse(url: <span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#url-1">URL</a>, base?: <span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#url-1">URL</a>): <a class="vael-type-link" href="#url-1">URL</a> | <span class="vael-tok-kw">null</span>;
  createObjectURL(obj: <a class="vael-type-link" href="#blob-1">Blob</a>): <span class="vael-tok-kw">string</span>;
  revokeObjectURL(url: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">void</span>;
}</code></pre>

Constructor interface for `URL`.

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code><span class="vael-tok-kw">new</span> (url: <span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#url-1">URL</a>, base?: <span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#url-1">URL</a>): <a class="vael-type-link" href="#url-1">URL</a>;</code></pre>

Construct a new `URL` instance.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>url</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#url-1">URL</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>base</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#url-1">URL</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Example</div>

```ts
const item = new URL();
```

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>prototype</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#url-1">URL</a></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### URLConstructor.canParse

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>canParse(url: <span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#url-1">URL</a>, base?: <span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#url-1">URL</a>): <span class="vael-tok-kw">boolean</span>;</code></pre>

Return `true` when `url` parses cleanly against optional `base`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>url</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#url-1">URL</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>base</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#url-1">URL</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
URL.canParse()
```

#### URLConstructor.parse

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>parse(url: <span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#url-1">URL</a>, base?: <span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#url-1">URL</a>): <a class="vael-type-link" href="#url-1">URL</a> | <span class="vael-tok-kw">null</span>;</code></pre>

Parse `url` against optional `base`, returning `null` instead of throwing.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>url</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#url-1">URL</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>base</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#url-1">URL</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#url-1">URL</a> | <span class="vael-tok-kw">null</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
URL.parse()
```

#### URLConstructor.createObjectURL

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>createObjectURL(obj: <a class="vael-type-link" href="#blob-1">Blob</a>): <span class="vael-tok-kw">string</span>;</code></pre>

Create an opaque `blob:nodedata:` object URL for a `Blob`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>obj</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#blob-1">Blob</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
const objectUrl = URL.createObjectURL(new Blob(["hello"]));
console.log(objectUrl.startsWith("blob:"));
```

#### URLConstructor.revokeObjectURL

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>revokeObjectURL(url: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Revoke a URL returned by `URL.createObjectURL`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>url</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
URL.revokeObjectURL(URL.createObjectURL(new Blob(["hello"])));
```

### BlobPropertyBag

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">interface</span> BlobPropertyBag {
  endings?: <span class="vael-tok-str">&quot;transparent&quot;</span> | <span class="vael-tok-str">&quot;native&quot;</span>;
  <span class="vael-tok-kw">type</span>?: <span class="vael-tok-kw">string</span>;
}</code></pre>

Options accepted by `new Blob(sources, options)`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>endings</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;transparent&quot;</span> | <span class="vael-tok-str">&quot;native&quot;</span></code></td><td>Line-ending mode (<code>&quot;transparent&quot;</code> or <code>&quot;native&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>type</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Lowercase MIME media type string.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr></tbody></table></div>

### Blob

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">interface</span> Blob {
  <span class="vael-tok-kw">readonly</span> size: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">type</span>: <span class="vael-tok-kw">string</span>;
  arrayBuffer(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a>&gt;;
  bytes(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;;
  text(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span>&gt;;
  slice(start?: <span class="vael-tok-kw">number</span>, end?: <span class="vael-tok-kw">number</span>, contentType?: <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#blob-1">Blob</a>;
  stream(): <a class="vael-type-link" href="#readablestream-1">ReadableStream</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;;
}</code></pre>

Immutable binary `Blob` container.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>size</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Byte length of the blob.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>type</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Normalized MIME media type string.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### Blob.arrayBuffer

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>arrayBuffer(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a>&gt;;</code></pre>

Read contents as an `ArrayBuffer`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
blob.arrayBuffer()
```

#### Blob.bytes

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>bytes(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;;</code></pre>

Read contents as a `Uint8Array`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
blob.bytes()
```

#### Blob.text

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>text(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span>&gt;;</code></pre>

Decode contents as UTF-8 text.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
blob.text()
```

#### Blob.slice

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>slice(start?: <span class="vael-tok-kw">number</span>, end?: <span class="vael-tok-kw">number</span>, contentType?: <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#blob-1">Blob</a>;</code></pre>

Create a sliced sub-`Blob` from byte offsets `[start, end)`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>start</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>end</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>contentType</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#blob-1">Blob</a></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
blob.slice()
```

#### Blob.stream

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>stream(): <a class="vael-type-link" href="#readablestream-1">ReadableStream</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;;</code></pre>

Stream the blob contents via a `ReadableStream<Uint8Array>`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#readablestream-1">ReadableStream</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
blob.stream()
```

### BlobConstructor

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">interface</span> BlobConstructor {
  <span class="vael-tok-kw">new</span> (sources?: <span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#vaelblobpart">VaelBlobPart</a>[] | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Iteration_protocols" target="_blank" rel="noopener">Iterable</a>&lt;<a class="vael-type-link" href="#vaelblobpart">VaelBlobPart</a>&gt;, options?: <a class="vael-type-link" href="#blobpropertybag">BlobPropertyBag</a>): <a class="vael-type-link" href="#blob-1">Blob</a>;
  <span class="vael-tok-kw">readonly</span> prototype: <a class="vael-type-link" href="#blob-1">Blob</a>;
}</code></pre>

Constructor interface for `Blob`.

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code><span class="vael-tok-kw">new</span> (sources?: <span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#vaelblobpart">VaelBlobPart</a>[] | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Iteration_protocols" target="_blank" rel="noopener">Iterable</a>&lt;<a class="vael-type-link" href="#vaelblobpart">VaelBlobPart</a>&gt;, options?: <a class="vael-type-link" href="#blobpropertybag">BlobPropertyBag</a>): <a class="vael-type-link" href="#blob-1">Blob</a>;</code></pre>

Construct a new `Blob` instance.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>sources</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#vaelblobpart">VaelBlobPart</a>[] | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Iteration_protocols" target="_blank" rel="noopener">Iterable</a>&lt;<a class="vael-type-link" href="#vaelblobpart">VaelBlobPart</a>&gt;</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#blobpropertybag">BlobPropertyBag</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Example</div>

```ts
const item = new Blob();
```

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>prototype</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#blob-1">Blob</a></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr></tbody></table></div>

### FilePropertyBag

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">interface</span> FilePropertyBag <span class="vael-tok-kw">extends</span> <a class="vael-type-link" href="#blobpropertybag">BlobPropertyBag</a> {
  lastModified?: <span class="vael-tok-kw">number</span>;
}</code></pre>

Options accepted by `new File(fileBits, fileName, options)`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>lastModified</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>File modification time in Unix epoch milliseconds (default <code>Date.now()</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr></tbody></table></div>

### File

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">interface</span> File <span class="vael-tok-kw">extends</span> <a class="vael-type-link" href="#blob-1">Blob</a> {
  <span class="vael-tok-kw">readonly</span> lastModified: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> name: <span class="vael-tok-kw">string</span>;
}</code></pre>

Named binary file object extending `Blob`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>lastModified</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>File modification timestamp in epoch milliseconds.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>name</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>File name string.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr></tbody></table></div>

### FileConstructor

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">interface</span> FileConstructor {
  <span class="vael-tok-kw">new</span> (fileBits: <span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#vaelblobpart">VaelBlobPart</a>[] | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Iteration_protocols" target="_blank" rel="noopener">Iterable</a>&lt;<a class="vael-type-link" href="#vaelblobpart">VaelBlobPart</a>&gt;, fileName: <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#filepropertybag">FilePropertyBag</a>): <a class="vael-type-link" href="#file-1">File</a>;
  <span class="vael-tok-kw">readonly</span> prototype: <a class="vael-type-link" href="#file-1">File</a>;
}</code></pre>

Constructor interface for `File`.

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code><span class="vael-tok-kw">new</span> (fileBits: <span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#vaelblobpart">VaelBlobPart</a>[] | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Iteration_protocols" target="_blank" rel="noopener">Iterable</a>&lt;<a class="vael-type-link" href="#vaelblobpart">VaelBlobPart</a>&gt;, fileName: <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#filepropertybag">FilePropertyBag</a>): <a class="vael-type-link" href="#file-1">File</a>;</code></pre>

Construct a new `File` instance.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>fileBits</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#vaelblobpart">VaelBlobPart</a>[] | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Iteration_protocols" target="_blank" rel="noopener">Iterable</a>&lt;<a class="vael-type-link" href="#vaelblobpart">VaelBlobPart</a>&gt;</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>fileName</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#filepropertybag">FilePropertyBag</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Example</div>

```ts
const item = new File();
```

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>prototype</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#file-1">File</a></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr></tbody></table></div>

### FormData

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">interface</span> FormData {
  append(name: <span class="vael-tok-kw">string</span>, value: <span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#blob-1">Blob</a>, filename?: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">void</span>;
  delete(name: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">void</span>;
  get(name: <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#formdataentryvalue">FormDataEntryValue</a> | <span class="vael-tok-kw">null</span>;
  getAll(name: <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#formdataentryvalue">FormDataEntryValue</a>[];
  has(name: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">boolean</span>;
  set(name: <span class="vael-tok-kw">string</span>, value: <span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#blob-1">Blob</a>, filename?: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">void</span>;
  entries(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator" target="_blank" rel="noopener">IterableIterator</a>&lt;[<span class="vael-tok-kw">string</span>, <a class="vael-type-link" href="#formdataentryvalue">FormDataEntryValue</a>]&gt;;
  keys(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator" target="_blank" rel="noopener">IterableIterator</a>&lt;<span class="vael-tok-kw">string</span>&gt;;
  values(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator" target="_blank" rel="noopener">IterableIterator</a>&lt;<a class="vael-type-link" href="#formdataentryvalue">FormDataEntryValue</a>&gt;;
  forEach(callbackFn: (value: <a class="vael-type-link" href="#formdataentryvalue">FormDataEntryValue</a>, key: <span class="vael-tok-kw">string</span>, parent: <a class="vael-type-link" href="#formdata-1">FormData</a>) =&gt; <span class="vael-tok-kw">void</span>, thisArg?: <span class="vael-tok-kw">any</span>): <span class="vael-tok-kw">void</span>;
  [Symbol.iterator](): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator" target="_blank" rel="noopener">IterableIterator</a>&lt;[<span class="vael-tok-kw">string</span>, <a class="vael-type-link" href="#formdataentryvalue">FormDataEntryValue</a>]&gt;;
}</code></pre>

WHATWG multipart/urlencoded key-value form container.

<div class="vael-api-sublabel">Methods</div>

#### FormData.append

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>append(name: <span class="vael-tok-kw">string</span>, value: <span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#blob-1">Blob</a>, filename?: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Append an entry, converting `Blob` inputs into a named `File`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#blob-1">Blob</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>filename</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
formData.append()
```

#### FormData.delete

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>delete(name: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Delete all entries matching `name`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
formData.delete()
```

#### FormData.get

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>get(name: <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#formdataentryvalue">FormDataEntryValue</a> | <span class="vael-tok-kw">null</span>;</code></pre>

Return the first value matching `name`, or `null`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#formdataentryvalue">FormDataEntryValue</a> | <span class="vael-tok-kw">null</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
formData.get()
```

#### FormData.getAll

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>getAll(name: <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#formdataentryvalue">FormDataEntryValue</a>[];</code></pre>

Return all values matching `name`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#formdataentryvalue">FormDataEntryValue</a>[]</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
formData.getAll()
```

#### FormData.has

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>has(name: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">boolean</span>;</code></pre>

Return `true` if `name` is present.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
formData.has()
```

#### FormData.set

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>set(name: <span class="vael-tok-kw">string</span>, value: <span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#blob-1">Blob</a>, filename?: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Replace all entries matching `name` with a single entry.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#blob-1">Blob</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>filename</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
formData.set()
```

#### FormData.entries

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>entries(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator" target="_blank" rel="noopener">IterableIterator</a>&lt;[<span class="vael-tok-kw">string</span>, <a class="vael-type-link" href="#formdataentryvalue">FormDataEntryValue</a>]&gt;;</code></pre>

Iterate over `[name, value]` entries.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator" target="_blank" rel="noopener">IterableIterator</a>&lt;[<span class="vael-tok-kw">string</span>, <a class="vael-type-link" href="#formdataentryvalue">FormDataEntryValue</a>]&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
formData.entries()
```

#### FormData.keys

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>keys(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator" target="_blank" rel="noopener">IterableIterator</a>&lt;<span class="vael-tok-kw">string</span>&gt;;</code></pre>

Iterate over field names.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator" target="_blank" rel="noopener">IterableIterator</a>&lt;<span class="vael-tok-kw">string</span>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
formData.keys()
```

#### FormData.values

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>values(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator" target="_blank" rel="noopener">IterableIterator</a>&lt;<a class="vael-type-link" href="#formdataentryvalue">FormDataEntryValue</a>&gt;;</code></pre>

Iterate over field values.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator" target="_blank" rel="noopener">IterableIterator</a>&lt;<a class="vael-type-link" href="#formdataentryvalue">FormDataEntryValue</a>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
formData.values()
```

#### FormData.forEach

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>forEach(callbackFn: (value: <a class="vael-type-link" href="#formdataentryvalue">FormDataEntryValue</a>, key: <span class="vael-tok-kw">string</span>, parent: <a class="vael-type-link" href="#formdata-1">FormData</a>) =&gt; <span class="vael-tok-kw">void</span>, thisArg?: <span class="vael-tok-kw">any</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Invoke `callbackFn` for each entry.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>callbackFn</code></td><td><code class="vael-type-inline">(value: <a class="vael-type-link" href="#formdataentryvalue">FormDataEntryValue</a>, key: <span class="vael-tok-kw">string</span>, parent: <a class="vael-type-link" href="#formdata-1">FormData</a>) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>thisArg</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">any</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
formData.forEach()
```

#### FormData.[Symbol.iterator]

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>[Symbol.iterator](): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator" target="_blank" rel="noopener">IterableIterator</a>&lt;[<span class="vael-tok-kw">string</span>, <a class="vael-type-link" href="#formdataentryvalue">FormDataEntryValue</a>]&gt;;</code></pre>

Default `[name, value]` iterator.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator" target="_blank" rel="noopener">IterableIterator</a>&lt;[<span class="vael-tok-kw">string</span>, <a class="vael-type-link" href="#formdataentryvalue">FormDataEntryValue</a>]&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
for (const entry of formData) console.log(entry);
```

### FormDataConstructor

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">interface</span> FormDataConstructor {
  <span class="vael-tok-kw">new</span> (): <a class="vael-type-link" href="#formdata-1">FormData</a>;
  <span class="vael-tok-kw">readonly</span> prototype: <a class="vael-type-link" href="#formdata-1">FormData</a>;
}</code></pre>

Constructor interface for `FormData`.

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code><span class="vael-tok-kw">new</span> (): <a class="vael-type-link" href="#formdata-1">FormData</a>;</code></pre>

Construct a new `FormData` instance.

<div class="vael-api-sublabel">Example</div>

```ts
const item = new FormData();
```

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>prototype</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#formdata-1">FormData</a></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr></tbody></table></div>

### DOMException

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">interface</span> DOMException <span class="vael-tok-kw">extends</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> {
  <span class="vael-tok-kw">readonly</span> code: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> name: <span class="vael-tok-kw">string</span>;
}</code></pre>

Standard WebIDL `DOMException` error instance.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>code</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Legacy numeric WebIDL exception code.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>name</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Exception name (e.g. <code>&quot;AbortError&quot;</code> or <code>&quot;DataCloneError&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr></tbody></table></div>

### DOMExceptionConstructor

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">interface</span> DOMExceptionConstructor {
  <span class="vael-tok-kw">new</span> (message?: <span class="vael-tok-kw">string</span>, name?: <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#domexception-1">DOMException</a>;
  <span class="vael-tok-kw">readonly</span> prototype: <a class="vael-type-link" href="#domexception-1">DOMException</a>;
}</code></pre>

Constructor interface for `DOMException`.

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code><span class="vael-tok-kw">new</span> (message?: <span class="vael-tok-kw">string</span>, name?: <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#domexception-1">DOMException</a>;</code></pre>

Construct a new `DOMException` instance.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>message</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>name</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Example</div>

```ts
const item = new DOMException();
```

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>prototype</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#domexception-1">DOMException</a></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr></tbody></table></div>

### EventInit

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">interface</span> EventInit {
  bubbles?: <span class="vael-tok-kw">boolean</span>;
  cancelable?: <span class="vael-tok-kw">boolean</span>;
  composed?: <span class="vael-tok-kw">boolean</span>;
}</code></pre>

Initialization options accepted by `new Event(type, init)`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>bubbles</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether the event bubbles up through ancestor targets.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>cancelable</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether <code>preventDefault()</code> can cancel the event.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>composed</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether the event crosses shadow boundaries.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr></tbody></table></div>

### Event

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">interface</span> Event {
  <span class="vael-tok-kw">readonly</span> bubbles: <span class="vael-tok-kw">boolean</span>;
  cancelBubble: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">readonly</span> cancelable: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">readonly</span> composed: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">readonly</span> currentTarget: <a class="vael-type-link" href="#eventtarget-1">EventTarget</a> | <span class="vael-tok-kw">null</span>;
  <span class="vael-tok-kw">readonly</span> defaultPrevented: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">readonly</span> eventPhase: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> isTrusted: <span class="vael-tok-kw">boolean</span>;
  returnValue: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">readonly</span> target: <a class="vael-type-link" href="#eventtarget-1">EventTarget</a> | <span class="vael-tok-kw">null</span>;
  <span class="vael-tok-kw">readonly</span> timeStamp: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">type</span>: <span class="vael-tok-kw">string</span>;
  composedPath(): <a class="vael-type-link" href="#eventtarget-1">EventTarget</a>[];
  preventDefault(): <span class="vael-tok-kw">void</span>;
  stopPropagation(): <span class="vael-tok-kw">void</span>;
  stopImmediatePropagation(): <span class="vael-tok-kw">void</span>;
}</code></pre>

DOM-style event instance dispatched through `EventTarget`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>bubbles</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether the event bubbles.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>cancelBubble</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether <code>stopPropagation()</code> was invoked.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>cancelable</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether <code>preventDefault()</code> can cancel the event.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>composed</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether the event is composed.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>currentTarget</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#eventtarget-1">EventTarget</a> | <span class="vael-tok-kw">null</span></code></td><td>Target currently handling the event during dispatch, or <code>null</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>defaultPrevented</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether <code>preventDefault()</code> was invoked on a cancelable event.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>eventPhase</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Current dispatch phase (<code>NONE</code>, <code>AT_TARGET</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>isTrusted</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Always <code>false</code> for script-constructed events.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>returnValue</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Legacy negation of <code>defaultPrevented</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>target</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#eventtarget-1">EventTarget</a> | <span class="vael-tok-kw">null</span></code></td><td>Event target that initiated dispatch, or <code>null</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>timeStamp</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Event creation timestamp in milliseconds.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>type</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Event type name.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### Event.composedPath

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>composedPath(): <a class="vael-type-link" href="#eventtarget-1">EventTarget</a>[];</code></pre>

Return the propagation path for this event.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#eventtarget-1">EventTarget</a>[]</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
event.composedPath()
```

#### Event.preventDefault

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>preventDefault(): <span class="vael-tok-kw">void</span>;</code></pre>

Mark a cancelable event as default-prevented.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
event.preventDefault()
```

#### Event.stopPropagation

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>stopPropagation(): <span class="vael-tok-kw">void</span>;</code></pre>

Stop propagation after the current listener target.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
event.stopPropagation()
```

#### Event.stopImmediatePropagation

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>stopImmediatePropagation(): <span class="vael-tok-kw">void</span>;</code></pre>

Stop any further listeners (including siblings on the same target).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
event.stopImmediatePropagation()
```

### EventConstructor

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">interface</span> EventConstructor {
  <span class="vael-tok-kw">new</span> (<span class="vael-tok-kw">type</span>: <span class="vael-tok-kw">string</span>, eventInitDict?: <a class="vael-type-link" href="#eventinit">EventInit</a>): <a class="vael-type-link" href="#event-1">Event</a>;
  <span class="vael-tok-kw">readonly</span> prototype: <a class="vael-type-link" href="#event-1">Event</a>;
  <span class="vael-tok-kw">readonly</span> NONE: <span class="vael-tok-num">0</span>;
  <span class="vael-tok-kw">readonly</span> CAPTURING_PHASE: <span class="vael-tok-num">1</span>;
  <span class="vael-tok-kw">readonly</span> AT_TARGET: <span class="vael-tok-num">2</span>;
  <span class="vael-tok-kw">readonly</span> BUBBLING_PHASE: <span class="vael-tok-num">3</span>;
}</code></pre>

Constructor interface for `Event`.

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code><span class="vael-tok-kw">new</span> (<span class="vael-tok-kw">type</span>: <span class="vael-tok-kw">string</span>, eventInitDict?: <a class="vael-type-link" href="#eventinit">EventInit</a>): <a class="vael-type-link" href="#event-1">Event</a>;</code></pre>

Construct a new `Event` instance.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>type</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>eventInitDict</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#eventinit">EventInit</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Example</div>

```ts
const item = new Event();
```

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>prototype</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#event-1">Event</a></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>NONE</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-num">0</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>CAPTURING_PHASE</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-num">1</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>AT_TARGET</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-num">2</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>BUBBLING_PHASE</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-num">3</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr></tbody></table></div>

### CustomEventInit

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">interface</span> CustomEventInit&lt;T = <span class="vael-tok-kw">any</span>&gt; <span class="vael-tok-kw">extends</span> <a class="vael-type-link" href="#eventinit">EventInit</a> {
  detail?: T;
}</code></pre>

Initialization options accepted by `new CustomEvent(type, init)`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>detail</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">T</code></td><td>Custom payload exposed on <code>event.detail</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr></tbody></table></div>

### CustomEvent

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">interface</span> CustomEvent&lt;T = <span class="vael-tok-kw">any</span>&gt; <span class="vael-tok-kw">extends</span> <a class="vael-type-link" href="#event-1">Event</a> {
  <span class="vael-tok-kw">readonly</span> detail: T;
}</code></pre>

Custom event carrying an arbitrary `detail` payload.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>detail</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline">T</code></td><td>Event payload data (defaults to <code>null</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr></tbody></table></div>

### CustomEventConstructor

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">interface</span> CustomEventConstructor {
  <span class="vael-tok-kw">new</span> &lt;T = <span class="vael-tok-kw">any</span>&gt;(<span class="vael-tok-kw">type</span>: <span class="vael-tok-kw">string</span>, eventInitDict?: <a class="vael-type-link" href="#customeventinit">CustomEventInit</a>&lt;T&gt;): <a class="vael-type-link" href="#customevent-1">CustomEvent</a>&lt;T&gt;;
  <span class="vael-tok-kw">readonly</span> prototype: <a class="vael-type-link" href="#customevent-1">CustomEvent</a>;
}</code></pre>

Constructor interface for `CustomEvent`.

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code><span class="vael-tok-kw">new</span> &lt;T = <span class="vael-tok-kw">any</span>&gt;(<span class="vael-tok-kw">type</span>: <span class="vael-tok-kw">string</span>, eventInitDict?: <a class="vael-type-link" href="#customeventinit">CustomEventInit</a>&lt;T&gt;): <a class="vael-type-link" href="#customevent-1">CustomEvent</a>&lt;T&gt;;</code></pre>

Construct a new `CustomEvent` instance.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>type</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>eventInitDict</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#customeventinit">CustomEventInit</a>&lt;T&gt;</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Example</div>

```ts
const item = new CustomEvent();
```

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>prototype</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#customevent-1">CustomEvent</a></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr></tbody></table></div>

### EventListenerOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">interface</span> EventListenerOptions {
  capture?: <span class="vael-tok-kw">boolean</span>;
}</code></pre>

Options accepted by `EventTarget.removeEventListener()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>capture</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Match capturing listener registrations.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr></tbody></table></div>

### AddEventListenerOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">interface</span> AddEventListenerOptions <span class="vael-tok-kw">extends</span> <a class="vael-type-link" href="#eventlisteneroptions">EventListenerOptions</a> {
  once?: <span class="vael-tok-kw">boolean</span>;
  passive?: <span class="vael-tok-kw">boolean</span>;
  signal?: <a class="vael-type-link" href="#abortsignal-1">AbortSignal</a>;
}</code></pre>

Options accepted by `EventTarget.addEventListener()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>once</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Automatically remove the listener after its first invocation.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>passive</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Passive flag accepted for Web compatibility.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>signal</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#abortsignal-1">AbortSignal</a></code></td><td>Abort signal removing the listener automatically when aborted.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr></tbody></table></div>

### EventTarget

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">interface</span> EventTarget {
  addEventListener(<span class="vael-tok-kw">type</span>: <span class="vael-tok-kw">string</span>, listener: <a class="vael-type-link" href="#eventlistener">EventListener</a> | <span class="vael-tok-kw">null</span>, options?: <span class="vael-tok-kw">boolean</span> | <a class="vael-type-link" href="#addeventlisteneroptions">AddEventListenerOptions</a>): <span class="vael-tok-kw">void</span>;
  removeEventListener(<span class="vael-tok-kw">type</span>: <span class="vael-tok-kw">string</span>, listener: <a class="vael-type-link" href="#eventlistener">EventListener</a> | <span class="vael-tok-kw">null</span>, options?: <span class="vael-tok-kw">boolean</span> | <a class="vael-type-link" href="#eventlisteneroptions">EventListenerOptions</a>): <span class="vael-tok-kw">void</span>;
  dispatchEvent(event: <a class="vael-type-link" href="#event-1">Event</a>): <span class="vael-tok-kw">boolean</span>;
}</code></pre>

DOM-compatible event emitter supporting listener registration and dispatch.

<div class="vael-api-sublabel">Methods</div>

#### EventTarget.addEventListener

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>addEventListener(<span class="vael-tok-kw">type</span>: <span class="vael-tok-kw">string</span>, listener: <a class="vael-type-link" href="#eventlistener">EventListener</a> | <span class="vael-tok-kw">null</span>, options?: <span class="vael-tok-kw">boolean</span> | <a class="vael-type-link" href="#addeventlisteneroptions">AddEventListenerOptions</a>): <span class="vael-tok-kw">void</span>;</code></pre>

Register an event listener for `type`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>type</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>listener</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#eventlistener">EventListener</a> | <span class="vael-tok-kw">null</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span> | <a class="vael-type-link" href="#addeventlisteneroptions">AddEventListenerOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
eventTarget.addEventListener()
```

#### EventTarget.removeEventListener

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>removeEventListener(<span class="vael-tok-kw">type</span>: <span class="vael-tok-kw">string</span>, listener: <a class="vael-type-link" href="#eventlistener">EventListener</a> | <span class="vael-tok-kw">null</span>, options?: <span class="vael-tok-kw">boolean</span> | <a class="vael-type-link" href="#eventlisteneroptions">EventListenerOptions</a>): <span class="vael-tok-kw">void</span>;</code></pre>

Unregister a previously registered listener for `type`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>type</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>listener</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#eventlistener">EventListener</a> | <span class="vael-tok-kw">null</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span> | <a class="vael-type-link" href="#eventlisteneroptions">EventListenerOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
eventTarget.removeEventListener()
```

#### EventTarget.dispatchEvent

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>dispatchEvent(event: <a class="vael-type-link" href="#event-1">Event</a>): <span class="vael-tok-kw">boolean</span>;</code></pre>

Dispatch `event` synchronously to registered listeners.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>event</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#event-1">Event</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
eventTarget.dispatchEvent()
```

### EventTargetConstructor

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">interface</span> EventTargetConstructor {
  <span class="vael-tok-kw">new</span> (): <a class="vael-type-link" href="#eventtarget-1">EventTarget</a>;
  <span class="vael-tok-kw">readonly</span> prototype: <a class="vael-type-link" href="#eventtarget-1">EventTarget</a>;
}</code></pre>

Constructor interface for `EventTarget`.

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code><span class="vael-tok-kw">new</span> (): <a class="vael-type-link" href="#eventtarget-1">EventTarget</a>;</code></pre>

Construct a new `EventTarget` instance.

<div class="vael-api-sublabel">Example</div>

```ts
const item = new EventTarget();
```

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>prototype</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#eventtarget-1">EventTarget</a></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr></tbody></table></div>

### AbortSignal

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">interface</span> AbortSignal <span class="vael-tok-kw">extends</span> <a class="vael-type-link" href="#eventtarget-1">EventTarget</a> {
  <span class="vael-tok-kw">readonly</span> aborted: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">readonly</span> reason: <span class="vael-tok-kw">unknown</span>;
  onabort: ((<span class="vael-tok-kw">this</span>: <a class="vael-type-link" href="#abortsignal-1">AbortSignal</a>, ev: <a class="vael-type-link" href="#event-1">Event</a>) =&gt; <span class="vael-tok-kw">any</span>) | <span class="vael-tok-kw">null</span>;
  throwIfAborted(): <span class="vael-tok-kw">void</span>;
}</code></pre>

Cancellation token emitted by `AbortController` or `AbortSignal` factories.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>aborted</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><code>true</code> once cancellation has been signaled.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>reason</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td>Optional abort reason value set when aborted.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>onabort</code> </td><td><code class="vael-type-inline">((<span class="vael-tok-kw">this</span>: <a class="vael-type-link" href="#abortsignal-1">AbortSignal</a>, ev: <a class="vael-type-link" href="#event-1">Event</a>) =&gt; <span class="vael-tok-kw">any</span>) | <span class="vael-tok-kw">null</span></code></td><td>Event handler property invoked on <code>&quot;abort&quot;</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### AbortSignal.throwIfAborted

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>throwIfAborted(): <span class="vael-tok-kw">void</span>;</code></pre>

Throw `this.reason` synchronously if already aborted.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
abortSignal.throwIfAborted()
```

### AbortSignalConstructor

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">interface</span> AbortSignalConstructor {
  <span class="vael-tok-kw">new</span> (): <a class="vael-type-link" href="#abortsignal-1">AbortSignal</a>;
  <span class="vael-tok-kw">readonly</span> prototype: <a class="vael-type-link" href="#abortsignal-1">AbortSignal</a>;
  abort(reason?: <span class="vael-tok-kw">unknown</span>): <a class="vael-type-link" href="#abortsignal-1">AbortSignal</a>;
  timeout(milliseconds: <span class="vael-tok-kw">number</span>): <a class="vael-type-link" href="#abortsignal-1">AbortSignal</a>;
  <span class="vael-tok-kw">any</span>(signals: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Iteration_protocols" target="_blank" rel="noopener">Iterable</a>&lt;<a class="vael-type-link" href="#abortsignal-1">AbortSignal</a>&gt;): <a class="vael-type-link" href="#abortsignal-1">AbortSignal</a>;
}</code></pre>

Constructor and static helpers for `AbortSignal`.

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code><span class="vael-tok-kw">new</span> (): <a class="vael-type-link" href="#abortsignal-1">AbortSignal</a>;</code></pre>

Construct a new `AbortSignal` instance.

<div class="vael-api-sublabel">Example</div>

```ts
const item = new AbortSignal();
```

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>prototype</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#abortsignal-1">AbortSignal</a></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### AbortSignalConstructor.abort

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>abort(reason?: <span class="vael-tok-kw">unknown</span>): <a class="vael-type-link" href="#abortsignal-1">AbortSignal</a>;</code></pre>

Return an already-aborted `AbortSignal` with optional `reason`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>reason</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#abortsignal-1">AbortSignal</a></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
AbortSignal.abort()
```

#### AbortSignalConstructor.timeout

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>timeout(milliseconds: <span class="vael-tok-kw">number</span>): <a class="vael-type-link" href="#abortsignal-1">AbortSignal</a>;</code></pre>

Return an `AbortSignal` that aborts after `milliseconds` with `TimeoutError`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>milliseconds</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#abortsignal-1">AbortSignal</a></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
AbortSignal.timeout()
```

#### AbortSignalConstructor.any

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">any</span>(signals: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Iteration_protocols" target="_blank" rel="noopener">Iterable</a>&lt;<a class="vael-type-link" href="#abortsignal-1">AbortSignal</a>&gt;): <a class="vael-type-link" href="#abortsignal-1">AbortSignal</a>;</code></pre>

Return an `AbortSignal` that aborts when any signal in `signals` aborts.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>signals</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Iteration_protocols" target="_blank" rel="noopener">Iterable</a>&lt;<a class="vael-type-link" href="#abortsignal-1">AbortSignal</a>&gt;</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#abortsignal-1">AbortSignal</a></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
AbortSignal.any()
```

### AbortController

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">interface</span> AbortController {
  <span class="vael-tok-kw">readonly</span> signal: <a class="vael-type-link" href="#abortsignal-1">AbortSignal</a>;
  abort(reason?: <span class="vael-tok-kw">unknown</span>): <span class="vael-tok-kw">void</span>;
}</code></pre>

Controller owning one cancellable `AbortSignal`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>signal</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#abortsignal-1">AbortSignal</a></code></td><td>Associated <code>AbortSignal</code> instance.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### AbortController.abort

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>abort(reason?: <span class="vael-tok-kw">unknown</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Trigger abort on `this.signal` with an optional `reason`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>reason</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
abortController.abort()
```

### AbortControllerConstructor

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">interface</span> AbortControllerConstructor {
  <span class="vael-tok-kw">new</span> (): <a class="vael-type-link" href="#abortcontroller-1">AbortController</a>;
  <span class="vael-tok-kw">readonly</span> prototype: <a class="vael-type-link" href="#abortcontroller-1">AbortController</a>;
}</code></pre>

Constructor interface for `AbortController`.

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code><span class="vael-tok-kw">new</span> (): <a class="vael-type-link" href="#abortcontroller-1">AbortController</a>;</code></pre>

Construct a new `AbortController` instance.

<div class="vael-api-sublabel">Example</div>

```ts
const item = new AbortController();
```

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>prototype</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#abortcontroller-1">AbortController</a></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr></tbody></table></div>

### VaelChannelMessageEvent

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">interface</span> VaelChannelMessageEvent {
  <span class="vael-tok-kw">readonly</span> data: <span class="vael-tok-kw">unknown</span>;
  <span class="vael-tok-kw">readonly</span> ports: <span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#messageport-1">MessagePort</a>[];
}</code></pre>

Event delivered to `MessagePort` and `BroadcastChannel` message handlers.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>data</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>ports</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#messageport-1">MessagePort</a>[]</code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr></tbody></table></div>

### MessagePort

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">interface</span> MessagePort {
  onmessage: ((event: <a class="vael-type-link" href="#vaelchannelmessageevent">VaelChannelMessageEvent</a>) =&gt; <span class="vael-tok-kw">void</span>) | <span class="vael-tok-kw">null</span>;
  onmessageerror: ((event: <span class="vael-tok-kw">unknown</span>) =&gt; <span class="vael-tok-kw">void</span>) | <span class="vael-tok-kw">null</span>;
  onclose: ((event: <span class="vael-tok-kw">unknown</span>) =&gt; <span class="vael-tok-kw">void</span>) | <span class="vael-tok-kw">null</span>;
  postMessage(value: <span class="vael-tok-kw">unknown</span>, transferList?: <span class="vael-tok-kw">unknown</span>[]): <span class="vael-tok-kw">void</span>;
  start(): <span class="vael-tok-kw">void</span>;
  close(): <span class="vael-tok-kw">void</span>;
  ref(): <span class="vael-tok-kw">this</span>;
  unref(): <span class="vael-tok-kw">this</span>;
  hasRef(): <span class="vael-tok-kw">boolean</span>;
  addEventListener(<span class="vael-tok-kw">type</span>: <span class="vael-tok-kw">string</span>, listener: (event: <span class="vael-tok-kw">any</span>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">void</span>;
  removeEventListener(<span class="vael-tok-kw">type</span>: <span class="vael-tok-kw">string</span>, listener: (event: <span class="vael-tok-kw">any</span>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">void</span>;
  on(<span class="vael-tok-kw">type</span>: <span class="vael-tok-kw">string</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
  addListener(<span class="vael-tok-kw">type</span>: <span class="vael-tok-kw">string</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
  once(<span class="vael-tok-kw">type</span>: <span class="vael-tok-kw">string</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
  removeListener(<span class="vael-tok-kw">type</span>: <span class="vael-tok-kw">string</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
  off(<span class="vael-tok-kw">type</span>: <span class="vael-tok-kw">string</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;
  emit(<span class="vael-tok-kw">type</span>: <span class="vael-tok-kw">string</span>, ...args: <span class="vael-tok-kw">any</span>[]): <span class="vael-tok-kw">boolean</span>;
}</code></pre>

One endpoint of an in-isolate or host-backed `MessageChannel`.

Direct construction via `new MessagePort()` throws `TypeError: Illegal constructor`;
obtain connected endpoints from `new MessageChannel()` or worker transport,
and close both endpoints (`port1.close()` and `port2.close()`) when finished.

Per-port outbound queues hold at most 1,024 messages or 16 MiB, and
structured clones are bounded to 64 MiB, 65,536 nodes, and depth 128
(`SharedArrayBuffer` is unsupported). In-isolate `MessagePort` transfer works
on both engines; cross-thread `MessagePort` transfer across `Worker` threads
works on `vjs-lite` and is rejected on `vjs`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>onmessage</code> </td><td><code class="vael-type-inline">((event: <a class="vael-type-link" href="#vaelchannelmessageevent">VaelChannelMessageEvent</a>) =&gt; <span class="vael-tok-kw">void</span>) | <span class="vael-tok-kw">null</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>onmessageerror</code> </td><td><code class="vael-type-inline">((event: <span class="vael-tok-kw">unknown</span>) =&gt; <span class="vael-tok-kw">void</span>) | <span class="vael-tok-kw">null</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>onclose</code> </td><td><code class="vael-type-inline">((event: <span class="vael-tok-kw">unknown</span>) =&gt; <span class="vael-tok-kw">void</span>) | <span class="vael-tok-kw">null</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### MessagePort.postMessage

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>postMessage(value: <span class="vael-tok-kw">unknown</span>, transferList?: <span class="vael-tok-kw">unknown</span>[]): <span class="vael-tok-kw">void</span>;</code></pre>

Post a structured-cloned value to the paired endpoint.

Enforces the 1,024-message / 16 MiB per-port queue limit and 64 MiB /
65,536-node / 128-depth clone bounds (`ERR_WORKER_MESSAGE_QUEUE_FULL` or
`DataCloneError`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>transferList</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span>[]</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
const { port1, port2 } = new MessageChannel();
const received = new Promise<void>((resolve) => {
  port2.onmessage = (event) => { console.log(event.data); resolve(); };
});
port1.postMessage("ping");
await received;
port1.close();
port2.close();
```

#### MessagePort.start

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>start(): <span class="vael-tok-kw">void</span>;</code></pre>

Begin dispatching queued messages asynchronously.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
const { port1, port2 } = new MessageChannel();
const received = new Promise<void>((resolve) => {
  port2.addEventListener("message", (event) => { console.log(event.data); resolve(); });
});
port2.start();
port1.postMessage("ready");
await received;
port1.close();
port2.close();
```

#### MessagePort.close

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>close(): <span class="vael-tok-kw">void</span>;</code></pre>

Close this endpoint and mark it inactive. Always close both `port1` and
`port2` when done.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
const { port1, port2 } = new MessageChannel();
const received = new Promise<void>((resolve) => { port2.onmessage = () => resolve(); });
port1.postMessage("hello");
await received;
port1.close();
port2.close();
```

#### MessagePort.ref

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>ref(): <span class="vael-tok-kw">this</span>;</code></pre>

Mark this endpoint as keeping the event loop active.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
const { port1, port2 } = new MessageChannel();
port1.ref();
const received = new Promise<void>((resolve) => { port2.onmessage = () => resolve(); });
port1.postMessage("hello");
await received;
port1.close();
port2.close();
```

#### MessagePort.unref

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>unref(): <span class="vael-tok-kw">this</span>;</code></pre>

Mark this endpoint as not keeping the event loop active independently.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
const { port1, port2 } = new MessageChannel();
port1.unref();
const received = new Promise<void>((resolve) => { port2.onmessage = () => resolve(); });
port1.postMessage("hello");
await received;
port1.close();
port2.close();
```

#### MessagePort.hasRef

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>hasRef(): <span class="vael-tok-kw">boolean</span>;</code></pre>

Report whether this endpoint is currently ref'd.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
const { port1, port2 } = new MessageChannel();
console.log(port1.hasRef());
const received = new Promise<void>((resolve) => { port2.onmessage = () => resolve(); });
port1.postMessage("hello");
await received;
port1.close();
port2.close();
```

#### MessagePort.addEventListener

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>addEventListener(<span class="vael-tok-kw">type</span>: <span class="vael-tok-kw">string</span>, listener: (event: <span class="vael-tok-kw">any</span>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Register a Web-style event listener on this port.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>type</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>listener</code></td><td><code class="vael-type-inline">(event: <span class="vael-tok-kw">any</span>) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
const { port1, port2 } = new MessageChannel();
const received = new Promise<void>((resolve) => {
  port2.addEventListener("message", (event) => { console.log(event.data); resolve(); });
});
port2.start();
port1.postMessage("hi");
await received;
port1.close();
port2.close();
```

#### MessagePort.removeEventListener

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>removeEventListener(<span class="vael-tok-kw">type</span>: <span class="vael-tok-kw">string</span>, listener: (event: <span class="vael-tok-kw">any</span>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Remove a previously registered Web-style event listener.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>type</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>listener</code></td><td><code class="vael-type-inline">(event: <span class="vael-tok-kw">any</span>) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
const { port1, port2 } = new MessageChannel();
const onMsg = (_event: any) => {};
port1.addEventListener("message", onMsg);
port1.start();
port1.removeEventListener("message", onMsg);
const received = new Promise<void>((resolve) => { port2.onmessage = () => resolve(); });
port1.postMessage("hello");
await received;
port1.close();
port2.close();
```

#### MessagePort.on

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>on(<span class="vael-tok-kw">type</span>: <span class="vael-tok-kw">string</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;</code></pre>

Register a Node `EventEmitter` listener on this port.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>type</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>listener</code></td><td><code class="vael-type-inline">(...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
const { port1, port2 } = new MessageChannel();
const received = new Promise<void>((resolve) => {
  port2.on("message", (value) => { console.log(value); resolve(); });
});
port1.postMessage("hello");
await received;
port1.close();
port2.close();
```

#### MessagePort.addListener

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>addListener(<span class="vael-tok-kw">type</span>: <span class="vael-tok-kw">string</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;</code></pre>

Alias for `on()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>type</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>listener</code></td><td><code class="vael-type-inline">(...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
const { port1, port2 } = new MessageChannel();
port1.addListener("close", () => console.log("closed"));
const received = new Promise<void>((resolve) => { port2.onmessage = () => resolve(); });
port1.postMessage("hello");
await received;
port1.close();
port2.close();
```

#### MessagePort.once

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>once(<span class="vael-tok-kw">type</span>: <span class="vael-tok-kw">string</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;</code></pre>

Register a one-shot `EventEmitter` listener on this port.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>type</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>listener</code></td><td><code class="vael-type-inline">(...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
const { port1, port2 } = new MessageChannel();
const received = new Promise<void>((resolve) => {
  port2.once("message", (value) => { console.log(value); resolve(); });
});
port1.postMessage("hello");
await received;
port1.close();
port2.close();
```

#### MessagePort.removeListener

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>removeListener(<span class="vael-tok-kw">type</span>: <span class="vael-tok-kw">string</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;</code></pre>

Remove an `EventEmitter` listener registered with `on()` or `once()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>type</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>listener</code></td><td><code class="vael-type-inline">(...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
const { port1, port2 } = new MessageChannel();
const fn = () => {};
port1.on("close", fn).removeListener("close", fn);
const received = new Promise<void>((resolve) => { port2.onmessage = () => resolve(); });
port1.postMessage("hello");
await received;
port1.close();
port2.close();
```

#### MessagePort.off

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>off(<span class="vael-tok-kw">type</span>: <span class="vael-tok-kw">string</span>, listener: (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">this</span>;</code></pre>

Alias for `removeListener()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>type</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>listener</code></td><td><code class="vael-type-inline">(...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
const { port1, port2 } = new MessageChannel();
const fn = () => {};
port1.on("close", fn).off("close", fn);
const received = new Promise<void>((resolve) => { port2.onmessage = () => resolve(); });
port1.postMessage("hello");
await received;
port1.close();
port2.close();
```

#### MessagePort.emit

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>emit(<span class="vael-tok-kw">type</span>: <span class="vael-tok-kw">string</span>, ...args: <span class="vael-tok-kw">any</span>[]): <span class="vael-tok-kw">boolean</span>;</code></pre>

Synchronously emit an event to registered `EventEmitter` listeners.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>type</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>...args</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">any</span>[]</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
const { port1, port2 } = new MessageChannel();
port1.on("message", (value) => console.log(value));
port1.emit("message", "local");
port1.close();
port2.close();
```

### MessagePortConstructor

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">interface</span> MessagePortConstructor {
  <span class="vael-tok-kw">readonly</span> prototype: <a class="vael-type-link" href="#messageport-1">MessagePort</a>;
}</code></pre>

Constructor interface for `MessagePort`.

Non-constructible directly (`new MessagePort()` throws `TypeError: Illegal constructor`);
obtain connected ports from `new MessageChannel()` or worker transport and
close both endpoints when finished.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>prototype</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#messageport-1">MessagePort</a></code></td><td>Prototype object for <code>MessagePort</code>. Obtain connected endpoints from <code>new MessageChannel()</code> or worker transport and close both endpoints when done.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr></tbody></table></div>

### MessageChannel

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">interface</span> MessageChannel {
  <span class="vael-tok-kw">readonly</span> port1: <a class="vael-type-link" href="#messageport-1">MessagePort</a>;
  <span class="vael-tok-kw">readonly</span> port2: <a class="vael-type-link" href="#messageport-1">MessagePort</a>;
}</code></pre>

Paired `port1` / `port2` asynchronous messaging channel.

Callers own both endpoints and must call `port1.close()` and `port2.close()`
when finished. Queue bounds: 1,024 messages / 16 MiB per port (64 MiB tree
pool on Lite host bridge); clone bounds: 64 MiB / 65,536 nodes / 128 depth.
In-isolate `MessagePort` transfer works on both engines; cross-thread
`MessagePort` transfer works on `vjs-lite` and is rejected on `vjs`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>port1</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#messageport-1">MessagePort</a></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>port2</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#messageport-1">MessagePort</a></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr></tbody></table></div>

### MessageChannelConstructor

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">interface</span> MessageChannelConstructor {
  <span class="vael-tok-kw">new</span> (): <a class="vael-type-link" href="#messagechannel-1">MessageChannel</a>;
  <span class="vael-tok-kw">readonly</span> prototype: <a class="vael-type-link" href="#messagechannel-1">MessageChannel</a>;
}</code></pre>

Constructor interface for `MessageChannel`.

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code><span class="vael-tok-kw">new</span> (): <a class="vael-type-link" href="#messagechannel-1">MessageChannel</a>;</code></pre>

Create a new `MessageChannel` with paired `port1` and `port2`.

Callers own both endpoints and should close both `port1` and `port2` when done.

<div class="vael-api-sublabel">Example</div>

```ts
const { port1, port2 } = new MessageChannel();
const received = new Promise<void>((resolve) => { port2.onmessage = () => resolve(); });
port1.postMessage("hello");
await received;
port1.close();
port2.close();
```

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>prototype</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#messagechannel-1">MessageChannel</a></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr></tbody></table></div>

### BroadcastChannel

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">interface</span> BroadcastChannel {
  <span class="vael-tok-kw">readonly</span> name: <span class="vael-tok-kw">string</span>;
  onmessage: ((event: <a class="vael-type-link" href="#vaelchannelmessageevent">VaelChannelMessageEvent</a>) =&gt; <span class="vael-tok-kw">void</span>) | <span class="vael-tok-kw">null</span>;
  onmessageerror: ((event: <span class="vael-tok-kw">unknown</span>) =&gt; <span class="vael-tok-kw">void</span>) | <span class="vael-tok-kw">null</span>;
  postMessage(value: <span class="vael-tok-kw">unknown</span>): <span class="vael-tok-kw">void</span>;
  addEventListener(<span class="vael-tok-kw">type</span>: <span class="vael-tok-kw">string</span>, listener: (event: <span class="vael-tok-kw">any</span>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">void</span>;
  removeEventListener(<span class="vael-tok-kw">type</span>: <span class="vael-tok-kw">string</span>, listener: (event: <span class="vael-tok-kw">any</span>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">void</span>;
  close(): <span class="vael-tok-kw">void</span>;
  ref(): <span class="vael-tok-kw">this</span>;
  unref(): <span class="vael-tok-kw">this</span>;
}</code></pre>

Isolate-local named broadcast messaging channel.

Never crosses worker threads. Isolate-wide caps: 256 subscribers per name,
1,024 distinct active names, 4,096 total open channels, 16 MiB aggregate
stored channel name bytes, 1,024 pending tasks, and 16 MiB pending bytes
(`ERR_WORKER_MESSAGE_QUEUE_FULL` when exceeded); structured clone bounds are
64 MiB / 65,536 nodes / 128 depth. Call `close()` when finished to release
channel and name capacity.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>name</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>onmessage</code> </td><td><code class="vael-type-inline">((event: <a class="vael-type-link" href="#vaelchannelmessageevent">VaelChannelMessageEvent</a>) =&gt; <span class="vael-tok-kw">void</span>) | <span class="vael-tok-kw">null</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>onmessageerror</code> </td><td><code class="vael-type-inline">((event: <span class="vael-tok-kw">unknown</span>) =&gt; <span class="vael-tok-kw">void</span>) | <span class="vael-tok-kw">null</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### BroadcastChannel.postMessage

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>postMessage(value: <span class="vael-tok-kw">unknown</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Broadcast a structured-cloned payload to open peer channels with the same name.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
const bc = new BroadcastChannel("updates");
const peer = new BroadcastChannel("updates");
const received = new Promise<void>((resolve) => {
  peer.onmessage = (event) => { console.log(event.data); resolve(); };
});
bc.postMessage({ ok: true });
await received;
peer.close();
bc.close();
```

#### BroadcastChannel.addEventListener

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>addEventListener(<span class="vael-tok-kw">type</span>: <span class="vael-tok-kw">string</span>, listener: (event: <span class="vael-tok-kw">any</span>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Register a Web-style listener on this broadcast channel.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>type</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>listener</code></td><td><code class="vael-type-inline">(event: <span class="vael-tok-kw">any</span>) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
const bc = new BroadcastChannel("updates");
const peer = new BroadcastChannel("updates");
const received = new Promise<void>((resolve) => {
  bc.addEventListener("message", (event) => { console.log(event.data); resolve(); });
});
peer.postMessage("hello");
await received;
peer.close();
bc.close();
```

#### BroadcastChannel.removeEventListener

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>removeEventListener(<span class="vael-tok-kw">type</span>: <span class="vael-tok-kw">string</span>, listener: (event: <span class="vael-tok-kw">any</span>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Remove a previously registered listener from this broadcast channel.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>type</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>listener</code></td><td><code class="vael-type-inline">(event: <span class="vael-tok-kw">any</span>) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
const bc = new BroadcastChannel("updates");
const onMsg = (_event: any) => {};
bc.addEventListener("message", onMsg);
bc.removeEventListener("message", onMsg);
const peer = new BroadcastChannel("updates");
const received = new Promise<void>((resolve) => { bc.onmessage = () => resolve(); });
peer.postMessage("hello");
await received;
peer.close();
bc.close();
```

#### BroadcastChannel.close

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>close(): <span class="vael-tok-kw">void</span>;</code></pre>

Detach this subscriber from the named broadcast channel.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
const bc = new BroadcastChannel("updates");
const peer = new BroadcastChannel("updates");
const received = new Promise<void>((resolve) => { bc.onmessage = () => resolve(); });
peer.postMessage("hello");
await received;
peer.close();
bc.close();
```

#### BroadcastChannel.ref

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>ref(): <span class="vael-tok-kw">this</span>;</code></pre>

Keep the event loop active while open (returns `this`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
const bc = new BroadcastChannel("updates").ref();
const peer = new BroadcastChannel("updates");
const received = new Promise<void>((resolve) => { bc.onmessage = () => resolve(); });
peer.postMessage("hello");
await received;
peer.close();
bc.close();
```

#### BroadcastChannel.unref

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>unref(): <span class="vael-tok-kw">this</span>;</code></pre>

Allow the event loop to exit independently of this channel (returns `this`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
const bc = new BroadcastChannel("updates").unref();
const peer = new BroadcastChannel("updates");
const received = new Promise<void>((resolve) => { bc.onmessage = () => resolve(); });
peer.postMessage("hello");
await received;
peer.close();
bc.close();
```

### BroadcastChannelConstructor

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">interface</span> BroadcastChannelConstructor {
  <span class="vael-tok-kw">new</span> (name: <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#broadcastchannel-1">BroadcastChannel</a>;
  <span class="vael-tok-kw">readonly</span> prototype: <a class="vael-type-link" href="#broadcastchannel-1">BroadcastChannel</a>;
}</code></pre>

Constructor interface for `BroadcastChannel`.

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code><span class="vael-tok-kw">new</span> (name: <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#broadcastchannel-1">BroadcastChannel</a>;</code></pre>

Subscribe to an isolate-local broadcast channel identified by `name`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Example</div>

```ts
const bc = new BroadcastChannel("updates");
const peer = new BroadcastChannel("updates");
const received = new Promise<void>((resolve) => { bc.onmessage = () => resolve(); });
peer.postMessage("hello");
await received;
peer.close();
bc.close();
```

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>prototype</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#broadcastchannel-1">BroadcastChannel</a></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr></tbody></table></div>

### StructuredSerializeOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">interface</span> StructuredSerializeOptions {
  transfer?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Iteration_protocols" target="_blank" rel="noopener">Iterable</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a>&gt;;
}</code></pre>

Transfer options accepted by `structuredClone(value, options)`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>transfer</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Iteration_protocols" target="_blank" rel="noopener">Iterable</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a>&gt;</code></td><td>Iterable of <code>ArrayBuffer</code> objects whose ownership should transfer into the clone.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr></tbody></table></div>

### VaelTimerHandle

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">interface</span> VaelTimerHandle {
  ref(): <span class="vael-tok-kw">this</span>;
  unref(): <span class="vael-tok-kw">this</span>;
  hasRef(): <span class="vael-tok-kw">boolean</span>;
  refresh(): <span class="vael-tok-kw">this</span>;
}</code></pre>

Timer handle returned by `setTimeout()` and `setInterval()`.

<div class="vael-api-sublabel">Methods</div>

#### VaelTimerHandle.ref

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>ref(): <span class="vael-tok-kw">this</span>;</code></pre>

Keep the event loop active while this timer remains pending.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
vaelTimerHandle.ref()
```

#### VaelTimerHandle.unref

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>unref(): <span class="vael-tok-kw">this</span>;</code></pre>

Allow the event loop to exit even if this timer remains pending.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
vaelTimerHandle.unref()
```

#### VaelTimerHandle.hasRef

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>hasRef(): <span class="vael-tok-kw">boolean</span>;</code></pre>

Return `true` when `ref()` is currently active.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
vaelTimerHandle.hasRef()
```

#### VaelTimerHandle.refresh

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>refresh(): <span class="vael-tok-kw">this</span>;</code></pre>

Reset the timer delay.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
vaelTimerHandle.refresh()
```

### PerformanceEntry

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">interface</span> PerformanceEntry {
  <span class="vael-tok-kw">readonly</span> duration: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> entryType: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> name: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> startTime: <span class="vael-tok-kw">number</span>;
  toJSON(): <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;;
}</code></pre>

Performance timeline entry record.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>duration</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Duration in milliseconds.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>entryType</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Entry category (<code>&quot;mark&quot;</code> or <code>&quot;measure&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>name</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Entry name.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>startTime</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Start timestamp in milliseconds.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### PerformanceEntry.toJSON

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>toJSON(): <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;;</code></pre>

Serialize entry fields to a plain JSON object.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
performanceEntry.toJSON()
```

### PerformanceEntryConstructor

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">interface</span> PerformanceEntryConstructor {
  <span class="vael-tok-kw">new</span> (): <a class="vael-type-link" href="#performanceentry-1">PerformanceEntry</a>;
  <span class="vael-tok-kw">readonly</span> prototype: <a class="vael-type-link" href="#performanceentry-1">PerformanceEntry</a>;
}</code></pre>

Constructor interface for `PerformanceEntry`.

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code><span class="vael-tok-kw">new</span> (): <a class="vael-type-link" href="#performanceentry-1">PerformanceEntry</a>;</code></pre>

Construct a new `PerformanceEntry` instance.

<div class="vael-api-sublabel">Example</div>

```ts
const item = new PerformanceEntry();
```

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>prototype</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#performanceentry-1">PerformanceEntry</a></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr></tbody></table></div>

### PerformanceMarkOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">interface</span> PerformanceMarkOptions {
  detail?: <span class="vael-tok-kw">unknown</span>;
  startTime?: <span class="vael-tok-kw">number</span>;
}</code></pre>

Options accepted by `performance.mark()` and `new PerformanceMark()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>detail</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td>Metadata attached to the mark entry.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>startTime</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Custom timestamp in milliseconds.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr></tbody></table></div>

### PerformanceMark

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">interface</span> PerformanceMark <span class="vael-tok-kw">extends</span> <a class="vael-type-link" href="#performanceentry-1">PerformanceEntry</a> {
  <span class="vael-tok-kw">readonly</span> detail: <span class="vael-tok-kw">unknown</span>;
}</code></pre>

Named high-resolution timestamp mark entry.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>detail</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td>Custom metadata attached to this mark.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr></tbody></table></div>

### PerformanceMarkConstructor

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">interface</span> PerformanceMarkConstructor {
  <span class="vael-tok-kw">new</span> (markName: <span class="vael-tok-kw">string</span>, markOptions?: <a class="vael-type-link" href="#performancemarkoptions">PerformanceMarkOptions</a>): <a class="vael-type-link" href="#performancemark-1">PerformanceMark</a>;
  <span class="vael-tok-kw">readonly</span> prototype: <a class="vael-type-link" href="#performancemark-1">PerformanceMark</a>;
}</code></pre>

Constructor interface for `PerformanceMark`.

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code><span class="vael-tok-kw">new</span> (markName: <span class="vael-tok-kw">string</span>, markOptions?: <a class="vael-type-link" href="#performancemarkoptions">PerformanceMarkOptions</a>): <a class="vael-type-link" href="#performancemark-1">PerformanceMark</a>;</code></pre>

Construct a new `PerformanceMark` instance.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>markName</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>markOptions</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#performancemarkoptions">PerformanceMarkOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Example</div>

```ts
const item = new PerformanceMark();
```

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>prototype</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#performancemark-1">PerformanceMark</a></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr></tbody></table></div>

### PerformanceMeasureOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">interface</span> PerformanceMeasureOptions {
  detail?: <span class="vael-tok-kw">unknown</span>;
  duration?: <span class="vael-tok-kw">number</span>;
  end?: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">string</span>;
  start?: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">string</span>;
}</code></pre>

Options accepted by `performance.measure()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>detail</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td>Metadata attached to the measure entry.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>duration</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Explicit duration in milliseconds.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>end</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">string</span></code></td><td>End mark name or timestamp.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>start</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">string</span></code></td><td>Start mark name or timestamp.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr></tbody></table></div>

### PerformanceMeasure

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">interface</span> PerformanceMeasure <span class="vael-tok-kw">extends</span> <a class="vael-type-link" href="#performanceentry-1">PerformanceEntry</a> {
  <span class="vael-tok-kw">readonly</span> detail: <span class="vael-tok-kw">unknown</span>;
}</code></pre>

Measured span between two marks or timestamps.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>detail</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td>Custom metadata attached to this measure.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr></tbody></table></div>

### PerformanceMeasureConstructor

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">interface</span> PerformanceMeasureConstructor {
  <span class="vael-tok-kw">new</span> (): <a class="vael-type-link" href="#performancemeasure-1">PerformanceMeasure</a>;
  <span class="vael-tok-kw">readonly</span> prototype: <a class="vael-type-link" href="#performancemeasure-1">PerformanceMeasure</a>;
}</code></pre>

Constructor interface for `PerformanceMeasure`.

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code><span class="vael-tok-kw">new</span> (): <a class="vael-type-link" href="#performancemeasure-1">PerformanceMeasure</a>;</code></pre>

Construct a new `PerformanceMeasure` instance.

<div class="vael-api-sublabel">Example</div>

```ts
const item = new PerformanceMeasure();
```

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>prototype</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#performancemeasure-1">PerformanceMeasure</a></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr></tbody></table></div>

### PerformanceObserverEntryList

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">interface</span> PerformanceObserverEntryList {
  getEntries(): <a class="vael-type-link" href="#performanceentry-1">PerformanceEntry</a>[];
  getEntriesByName(name: <span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">type</span>?: <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#performanceentry-1">PerformanceEntry</a>[];
  getEntriesByType(<span class="vael-tok-kw">type</span>: <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#performanceentry-1">PerformanceEntry</a>[];
}</code></pre>

Batch of observed performance entries delivered to `PerformanceObserver`.

<div class="vael-api-sublabel">Methods</div>

#### PerformanceObserverEntryList.getEntries

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>getEntries(): <a class="vael-type-link" href="#performanceentry-1">PerformanceEntry</a>[];</code></pre>

Return all entries in this batch.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#performanceentry-1">PerformanceEntry</a>[]</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
performanceObserverEntryList.getEntries()
```

#### PerformanceObserverEntryList.getEntriesByName

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>getEntriesByName(name: <span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">type</span>?: <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#performanceentry-1">PerformanceEntry</a>[];</code></pre>

Return entries matching `name` and optional `type`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>type</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#performanceentry-1">PerformanceEntry</a>[]</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
performanceObserverEntryList.getEntriesByName()
```

#### PerformanceObserverEntryList.getEntriesByType

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>getEntriesByType(<span class="vael-tok-kw">type</span>: <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#performanceentry-1">PerformanceEntry</a>[];</code></pre>

Return entries matching `type`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>type</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#performanceentry-1">PerformanceEntry</a>[]</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
performanceObserverEntryList.getEntriesByType()
```

### PerformanceObserverInit

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">interface</span> PerformanceObserverInit {
  buffered?: <span class="vael-tok-kw">boolean</span>;
  entryTypes?: <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[];
  <span class="vael-tok-kw">type</span>?: <span class="vael-tok-kw">string</span>;
}</code></pre>

Subscription options accepted by `PerformanceObserver.observe()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>buffered</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether already-buffered entries should be delivered immediately.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>entryTypes</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[]</code></td><td>List of entry types to observe (e.g. <code>[&quot;mark&quot;, &quot;measure&quot;]</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>type</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Single entry type to observe.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr></tbody></table></div>

### PerformanceObserver

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">interface</span> PerformanceObserver {
  observe(options: <a class="vael-type-link" href="#performanceobserverinit">PerformanceObserverInit</a>): <span class="vael-tok-kw">void</span>;
  disconnect(): <span class="vael-tok-kw">void</span>;
  takeRecords(): <a class="vael-type-link" href="#performanceentry-1">PerformanceEntry</a>[];
}</code></pre>

Observer subscribed to high-resolution performance timeline entries.

<div class="vael-api-sublabel">Methods</div>

#### PerformanceObserver.observe

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>observe(options: <a class="vael-type-link" href="#performanceobserverinit">PerformanceObserverInit</a>): <span class="vael-tok-kw">void</span>;</code></pre>

Start observing specified performance entry types.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#performanceobserverinit">PerformanceObserverInit</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
performanceObserver.observe()
```

#### PerformanceObserver.disconnect

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>disconnect(): <span class="vael-tok-kw">void</span>;</code></pre>

Stop receiving entries.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
performanceObserver.disconnect()
```

#### PerformanceObserver.takeRecords

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>takeRecords(): <a class="vael-type-link" href="#performanceentry-1">PerformanceEntry</a>[];</code></pre>

Drain and return queued entries immediately.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#performanceentry-1">PerformanceEntry</a>[]</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
performanceObserver.takeRecords()
```

### PerformanceObserverConstructor

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">interface</span> PerformanceObserverConstructor {
  <span class="vael-tok-kw">new</span> (callback: <a class="vael-type-link" href="#performanceobservercallback">PerformanceObserverCallback</a>): <a class="vael-type-link" href="#performanceobserver-1">PerformanceObserver</a>;
  <span class="vael-tok-kw">readonly</span> prototype: <a class="vael-type-link" href="#performanceobserver-1">PerformanceObserver</a>;
  <span class="vael-tok-kw">readonly</span> supportedEntryTypes?: <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[];
}</code></pre>

Constructor interface for `PerformanceObserver`.

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code><span class="vael-tok-kw">new</span> (callback: <a class="vael-type-link" href="#performanceobservercallback">PerformanceObserverCallback</a>): <a class="vael-type-link" href="#performanceobserver-1">PerformanceObserver</a>;</code></pre>

Construct a new `PerformanceObserver` instance.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>callback</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#performanceobservercallback">PerformanceObserverCallback</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Example</div>

```ts
const item = new PerformanceObserver();
```

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>prototype</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#performanceobserver-1">PerformanceObserver</a></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>supportedEntryTypes</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[]</code></td><td>Entry type strings supported by this runtime.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr></tbody></table></div>

### VaelPerformance

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">interface</span> VaelPerformance {
  <span class="vael-tok-kw">readonly</span> timeOrigin: <span class="vael-tok-kw">number</span>;
  now(): <span class="vael-tok-kw">number</span>;
  mark(markName: <span class="vael-tok-kw">string</span>, markOptions?: <a class="vael-type-link" href="#performancemarkoptions">PerformanceMarkOptions</a>): <a class="vael-type-link" href="#performancemark-1">PerformanceMark</a>;
  measure(measureName: <span class="vael-tok-kw">string</span>, startOrMeasureOptions?: <span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#performancemeasureoptions">PerformanceMeasureOptions</a>, endMark?: <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#performancemeasure-1">PerformanceMeasure</a>;
  clearMarks(markName?: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">void</span>;
  clearMeasures(measureName?: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">void</span>;
  getEntries(): <a class="vael-type-link" href="#performanceentry-1">PerformanceEntry</a>[];
  getEntriesByName(name: <span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">type</span>?: <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#performanceentry-1">PerformanceEntry</a>[];
  getEntriesByType(<span class="vael-tok-kw">type</span>: <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#performanceentry-1">PerformanceEntry</a>[];
  toJSON(): { timeOrigin: <span class="vael-tok-kw">number</span> };
}</code></pre>

High-resolution clock and User Timing timeline object on `globalThis.performance`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>timeOrigin</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Epoch time origin in milliseconds.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### VaelPerformance.now

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>now(): <span class="vael-tok-kw">number</span>;</code></pre>

High-resolution monotonic clock in milliseconds since `timeOrigin`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
vaelPerformance.now()
```

#### VaelPerformance.mark

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>mark(markName: <span class="vael-tok-kw">string</span>, markOptions?: <a class="vael-type-link" href="#performancemarkoptions">PerformanceMarkOptions</a>): <a class="vael-type-link" href="#performancemark-1">PerformanceMark</a>;</code></pre>

Create and record a named `PerformanceMark`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>markName</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>markOptions</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#performancemarkoptions">PerformanceMarkOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#performancemark-1">PerformanceMark</a></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
vaelPerformance.mark()
```

#### VaelPerformance.measure

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>measure(measureName: <span class="vael-tok-kw">string</span>, startOrMeasureOptions?: <span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#performancemeasureoptions">PerformanceMeasureOptions</a>, endMark?: <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#performancemeasure-1">PerformanceMeasure</a>;</code></pre>

Create and record a named `PerformanceMeasure`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>measureName</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>startOrMeasureOptions</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#performancemeasureoptions">PerformanceMeasureOptions</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>endMark</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#performancemeasure-1">PerformanceMeasure</a></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
vaelPerformance.measure()
```

#### VaelPerformance.clearMarks

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>clearMarks(markName?: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Remove recorded marks matching `markName`, or all marks when omitted.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>markName</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
vaelPerformance.clearMarks()
```

#### VaelPerformance.clearMeasures

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>clearMeasures(measureName?: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Remove recorded measures matching `measureName`, or all measures when omitted.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>measureName</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
vaelPerformance.clearMeasures()
```

#### VaelPerformance.getEntries

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>getEntries(): <a class="vael-type-link" href="#performanceentry-1">PerformanceEntry</a>[];</code></pre>

Return all recorded timeline entries.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#performanceentry-1">PerformanceEntry</a>[]</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
vaelPerformance.getEntries()
```

#### VaelPerformance.getEntriesByName

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>getEntriesByName(name: <span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">type</span>?: <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#performanceentry-1">PerformanceEntry</a>[];</code></pre>

Return recorded entries matching `name` and optional `type`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>type</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#performanceentry-1">PerformanceEntry</a>[]</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
vaelPerformance.getEntriesByName()
```

#### VaelPerformance.getEntriesByType

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>getEntriesByType(<span class="vael-tok-kw">type</span>: <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#performanceentry-1">PerformanceEntry</a>[];</code></pre>

Return recorded entries matching `type`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>type</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#performanceentry-1">PerformanceEntry</a>[]</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
vaelPerformance.getEntriesByType()
```

#### VaelPerformance.toJSON

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>toJSON(): { timeOrigin: <span class="vael-tok-kw">number</span> };</code></pre>

Serialize `timeOrigin` to JSON.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">{ timeOrigin: <span class="vael-tok-kw">number</span> }</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
vaelPerformance.toJSON()
```

### Headers

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">interface</span> Headers {
  append(name: <span class="vael-tok-kw">string</span>, value: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">void</span>;
  delete(name: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">void</span>;
  get(name: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;
  getSetCookie(): <span class="vael-tok-kw">string</span>[];
  has(name: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">boolean</span>;
  set(name: <span class="vael-tok-kw">string</span>, value: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">void</span>;
  entries(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator" target="_blank" rel="noopener">IterableIterator</a>&lt;[<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span>]&gt;;
  keys(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator" target="_blank" rel="noopener">IterableIterator</a>&lt;<span class="vael-tok-kw">string</span>&gt;;
  values(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator" target="_blank" rel="noopener">IterableIterator</a>&lt;<span class="vael-tok-kw">string</span>&gt;;
  forEach(callbackFn: (value: <span class="vael-tok-kw">string</span>, key: <span class="vael-tok-kw">string</span>, parent: <a class="vael-type-link" href="#headers-1">Headers</a>) =&gt; <span class="vael-tok-kw">void</span>, thisArg?: <span class="vael-tok-kw">any</span>): <span class="vael-tok-kw">void</span>;
  [Symbol.iterator](): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator" target="_blank" rel="noopener">IterableIterator</a>&lt;[<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span>]&gt;;
}</code></pre>

WHATWG case-insensitive HTTP header map supporting multi-value `Set-Cookie`.

<div class="vael-api-sublabel">Methods</div>

#### Headers.append

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>append(name: <span class="vael-tok-kw">string</span>, value: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Append `value` for header `name`, preserving multiple `Set-Cookie` entries.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
headers.append()
```

#### Headers.delete

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>delete(name: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Remove header `name`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
headers.delete()
```

#### Headers.get

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>get(name: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;</code></pre>

Return combined comma-separated values for `name`, or `null` if absent.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
headers.get()
```

#### Headers.getSetCookie

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>getSetCookie(): <span class="vael-tok-kw">string</span>[];</code></pre>

Return all individual `"set-cookie"` header values in insertion order.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span>[]</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
headers.getSetCookie()
```

#### Headers.has

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>has(name: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">boolean</span>;</code></pre>

Return `true` if header `name` exists.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
headers.has()
```

#### Headers.set

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>set(name: <span class="vael-tok-kw">string</span>, value: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Replace header `name` with `value`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
headers.set()
```

#### Headers.entries

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>entries(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator" target="_blank" rel="noopener">IterableIterator</a>&lt;[<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span>]&gt;;</code></pre>

Iterate over `[name, value]` entries.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator" target="_blank" rel="noopener">IterableIterator</a>&lt;[<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span>]&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
headers.entries()
```

#### Headers.keys

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>keys(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator" target="_blank" rel="noopener">IterableIterator</a>&lt;<span class="vael-tok-kw">string</span>&gt;;</code></pre>

Iterate over lowercase header names.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator" target="_blank" rel="noopener">IterableIterator</a>&lt;<span class="vael-tok-kw">string</span>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
headers.keys()
```

#### Headers.values

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>values(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator" target="_blank" rel="noopener">IterableIterator</a>&lt;<span class="vael-tok-kw">string</span>&gt;;</code></pre>

Iterate over header values.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator" target="_blank" rel="noopener">IterableIterator</a>&lt;<span class="vael-tok-kw">string</span>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
headers.values()
```

#### Headers.forEach

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>forEach(callbackFn: (value: <span class="vael-tok-kw">string</span>, key: <span class="vael-tok-kw">string</span>, parent: <a class="vael-type-link" href="#headers-1">Headers</a>) =&gt; <span class="vael-tok-kw">void</span>, thisArg?: <span class="vael-tok-kw">any</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Invoke `callbackFn` once per header entry.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>callbackFn</code></td><td><code class="vael-type-inline">(value: <span class="vael-tok-kw">string</span>, key: <span class="vael-tok-kw">string</span>, parent: <a class="vael-type-link" href="#headers-1">Headers</a>) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>thisArg</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">any</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
headers.forEach()
```

#### Headers.[Symbol.iterator]

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>[Symbol.iterator](): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator" target="_blank" rel="noopener">IterableIterator</a>&lt;[<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span>]&gt;;</code></pre>

Default `[name, value]` iterator.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator" target="_blank" rel="noopener">IterableIterator</a>&lt;[<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span>]&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
for (const entry of headers) console.log(entry);
```

### HeadersConstructor

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">interface</span> HeadersConstructor {
  <span class="vael-tok-kw">new</span> (init?: <a class="vael-type-link" href="#headersinit">HeadersInit</a>): <a class="vael-type-link" href="#headers-1">Headers</a>;
  <span class="vael-tok-kw">readonly</span> prototype: <a class="vael-type-link" href="#headers-1">Headers</a>;
}</code></pre>

Constructor interface for `Headers`.

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code><span class="vael-tok-kw">new</span> (init?: <a class="vael-type-link" href="#headersinit">HeadersInit</a>): <a class="vael-type-link" href="#headers-1">Headers</a>;</code></pre>

Construct a new `Headers` instance.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>init</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#headersinit">HeadersInit</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Example</div>

```ts
const item = new Headers();
```

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>prototype</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#headers-1">Headers</a></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr></tbody></table></div>

### RequestInit

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">interface</span> RequestInit {
  method?: <span class="vael-tok-kw">string</span>;
  headers?: <a class="vael-type-link" href="#headersinit">HeadersInit</a>;
  body?: <a class="vael-type-link" href="#bodyinit">BodyInit</a> | <span class="vael-tok-kw">null</span>;
  redirect?: <a class="vael-type-link" href="#requestredirect">RequestRedirect</a>;
  signal?: <a class="vael-type-link" href="#abortsignal-1">AbortSignal</a> | <span class="vael-tok-kw">null</span>;
}</code></pre>

Initialization options accepted by `new Request()` and `fetch()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>method</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>HTTP method string (<code>GET</code>, <code>POST</code>, <code>PUT</code>, <code>DELETE</code>, <code>PATCH</code>, <code>HEAD</code>, <code>OPTIONS</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>headers</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#headersinit">HeadersInit</a></code></td><td>Request headers.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>body</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#bodyinit">BodyInit</a> | <span class="vael-tok-kw">null</span></code></td><td>Request payload body (disallowed for <code>GET</code> and <code>HEAD</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>redirect</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#requestredirect">RequestRedirect</a></code></td><td>Redirect handling mode (<code>&quot;follow&quot;</code>, <code>&quot;manual&quot;</code>, or <code>&quot;error&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>signal</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#abortsignal-1">AbortSignal</a> | <span class="vael-tok-kw">null</span></code></td><td>Cancellation signal aborting the request.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr></tbody></table></div>

### Request

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">interface</span> Request {
  <span class="vael-tok-kw">readonly</span> url: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> method: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> headers: <a class="vael-type-link" href="#headers-1">Headers</a>;
  <span class="vael-tok-kw">readonly</span> redirect: <a class="vael-type-link" href="#requestredirect">RequestRedirect</a>;
  <span class="vael-tok-kw">readonly</span> signal: <a class="vael-type-link" href="#abortsignal-1">AbortSignal</a>;
  <span class="vael-tok-kw">readonly</span> body: <a class="vael-type-link" href="#readablestream-1">ReadableStream</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt; | <span class="vael-tok-kw">null</span>;
  <span class="vael-tok-kw">readonly</span> bodyUsed: <span class="vael-tok-kw">boolean</span>;
  clone(): <a class="vael-type-link" href="#request-1">Request</a>;
  arrayBuffer(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a>&gt;;
  bytes(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;;
  blob(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#blob-1">Blob</a>&gt;;
  formData(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#formdata-1">FormData</a>&gt;;
  text(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span>&gt;;
  json&lt;T = <span class="vael-tok-kw">any</span>&gt;(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;T&gt;;
}</code></pre>

WHATWG HTTP `Request` representation.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>url</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Request URL string.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>method</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Normalized HTTP method name.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>headers</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#headers-1">Headers</a></code></td><td>Associated <code>Headers</code> collection.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>redirect</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#requestredirect">RequestRedirect</a></code></td><td>Redirect handling policy.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>signal</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#abortsignal-1">AbortSignal</a></code></td><td>Associated cancellation <code>AbortSignal</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>body</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#readablestream-1">ReadableStream</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt; | <span class="vael-tok-kw">null</span></code></td><td>Request payload stream, or <code>null</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>bodyUsed</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><code>true</code> once the body has been read.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### Request.clone

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>clone(): <a class="vael-type-link" href="#request-1">Request</a>;</code></pre>

Create an independent clone of this `Request`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#request-1">Request</a></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
request.clone()
```

#### Request.arrayBuffer

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>arrayBuffer(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a>&gt;;</code></pre>

Consume body bytes as an `ArrayBuffer`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
request.arrayBuffer()
```

#### Request.bytes

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>bytes(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;;</code></pre>

Consume body bytes as a `Uint8Array`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
request.bytes()
```

#### Request.blob

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>blob(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#blob-1">Blob</a>&gt;;</code></pre>

Consume body bytes as a `Blob`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#blob-1">Blob</a>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
request.blob()
```

#### Request.formData

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>formData(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#formdata-1">FormData</a>&gt;;</code></pre>

Consume body as parsed `FormData`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#formdata-1">FormData</a>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
request.formData()
```

#### Request.text

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>text(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span>&gt;;</code></pre>

Consume body bytes decoded as UTF-8 text.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
request.text()
```

#### Request.json

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>json&lt;T = <span class="vael-tok-kw">any</span>&gt;(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;T&gt;;</code></pre>

Consume body bytes decoded and parsed as JSON.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;T&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
request.json()
```

### RequestConstructor

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">interface</span> RequestConstructor {
  <span class="vael-tok-kw">new</span> (input: <a class="vael-type-link" href="#requestinfo">RequestInfo</a>, init?: <a class="vael-type-link" href="#requestinit">RequestInit</a>): <a class="vael-type-link" href="#request-1">Request</a>;
  <span class="vael-tok-kw">readonly</span> prototype: <a class="vael-type-link" href="#request-1">Request</a>;
}</code></pre>

Constructor interface for `Request`.

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code><span class="vael-tok-kw">new</span> (input: <a class="vael-type-link" href="#requestinfo">RequestInfo</a>, init?: <a class="vael-type-link" href="#requestinit">RequestInit</a>): <a class="vael-type-link" href="#request-1">Request</a>;</code></pre>

Construct a new `Request` instance.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>input</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#requestinfo">RequestInfo</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>init</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#requestinit">RequestInit</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Example</div>

```ts
const item = new Request();
```

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>prototype</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#request-1">Request</a></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr></tbody></table></div>

### ResponseInit

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">interface</span> ResponseInit {
  status?: <span class="vael-tok-kw">number</span>;
  statusText?: <span class="vael-tok-kw">string</span>;
  headers?: <a class="vael-type-link" href="#headersinit">HeadersInit</a>;
}</code></pre>

Initialization options accepted by `new Response(body, init)`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>status</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>HTTP status code (<code>200..599</code>, default <code>200</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>statusText</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>HTTP status reason phrase.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>headers</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#headersinit">HeadersInit</a></code></td><td>Response headers.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr></tbody></table></div>

### Response

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">interface</span> Response {
  <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">type</span>: <a class="vael-type-link" href="#responsetype">ResponseType</a>;
  <span class="vael-tok-kw">readonly</span> url: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> redirected: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">readonly</span> status: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> ok: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">readonly</span> statusText: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> headers: <a class="vael-type-link" href="#headers-1">Headers</a>;
  <span class="vael-tok-kw">readonly</span> body: <a class="vael-type-link" href="#readablestream-1">ReadableStream</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt; | <span class="vael-tok-kw">null</span>;
  <span class="vael-tok-kw">readonly</span> bodyUsed: <span class="vael-tok-kw">boolean</span>;
  clone(): <a class="vael-type-link" href="#response-1">Response</a>;
  arrayBuffer(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a>&gt;;
  bytes(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;;
  blob(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#blob-1">Blob</a>&gt;;
  formData(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#formdata-1">FormData</a>&gt;;
  text(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span>&gt;;
  json&lt;T = <span class="vael-tok-kw">any</span>&gt;(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;T&gt;;
}</code></pre>

WHATWG HTTP `Response` representation.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>type</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#responsetype">ResponseType</a></code></td><td>Response classification (<code>&quot;basic&quot;</code>, <code>&quot;default&quot;</code>, or <code>&quot;error&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>url</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Final response URL after following redirects, or <code>&quot;&quot;</code> on constructed responses.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>redirected</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><code>true</code> if one or more HTTP redirects were followed.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>status</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>HTTP status code.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>ok</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><code>true</code> when <code>status</code> is in <code>200..299</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>statusText</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>HTTP status reason phrase.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>headers</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#headers-1">Headers</a></code></td><td>Response <code>Headers</code> collection.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>body</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#readablestream-1">ReadableStream</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt; | <span class="vael-tok-kw">null</span></code></td><td>Response body stream, or <code>null</code> for null-body responses.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr><tr><td><code>bodyUsed</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><code>true</code> once the body has been read or locked.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### Response.clone

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>clone(): <a class="vael-type-link" href="#response-1">Response</a>;</code></pre>

Create an independent clone of this `Response`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#response-1">Response</a></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
response.clone()
```

#### Response.arrayBuffer

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>arrayBuffer(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a>&gt;;</code></pre>

Consume body bytes as an `ArrayBuffer`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
response.arrayBuffer()
```

#### Response.bytes

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>bytes(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;;</code></pre>

Consume body bytes as a `Uint8Array`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
response.bytes()
```

#### Response.blob

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>blob(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#blob-1">Blob</a>&gt;;</code></pre>

Consume body bytes as a `Blob`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#blob-1">Blob</a>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
response.blob()
```

#### Response.formData

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>formData(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#formdata-1">FormData</a>&gt;;</code></pre>

Consume body as parsed `FormData`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#formdata-1">FormData</a>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
response.formData()
```

#### Response.text

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>text(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span>&gt;;</code></pre>

Consume body bytes decoded as UTF-8 text.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
response.text()
```

#### Response.json

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>json&lt;T = <span class="vael-tok-kw">any</span>&gt;(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;T&gt;;</code></pre>

Consume body bytes decoded and parsed as JSON.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;T&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
response.json()
```

### ResponseConstructor

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">interface</span> ResponseConstructor {
  <span class="vael-tok-kw">new</span> (body?: <a class="vael-type-link" href="#bodyinit">BodyInit</a> | <span class="vael-tok-kw">null</span>, init?: <a class="vael-type-link" href="#responseinit">ResponseInit</a>): <a class="vael-type-link" href="#response-1">Response</a>;
  <span class="vael-tok-kw">readonly</span> prototype: <a class="vael-type-link" href="#response-1">Response</a>;
  json(data: <span class="vael-tok-kw">unknown</span>, init?: <a class="vael-type-link" href="#responseinit">ResponseInit</a>): <a class="vael-type-link" href="#response-1">Response</a>;
  redirect(url: <span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#url-1">URL</a>, status?: <span class="vael-tok-kw">number</span>): <a class="vael-type-link" href="#response-1">Response</a>;
  error(): <a class="vael-type-link" href="#response-1">Response</a>;
}</code></pre>

Constructor and static helpers for `Response`.

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code><span class="vael-tok-kw">new</span> (body?: <a class="vael-type-link" href="#bodyinit">BodyInit</a> | <span class="vael-tok-kw">null</span>, init?: <a class="vael-type-link" href="#responseinit">ResponseInit</a>): <a class="vael-type-link" href="#response-1">Response</a>;</code></pre>

Construct a new `Response` instance.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>body</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#bodyinit">BodyInit</a> | <span class="vael-tok-kw">null</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>init</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#responseinit">ResponseInit</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Example</div>

```ts
const item = new Response();
```

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>prototype</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#response-1">Response</a></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.14</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### ResponseConstructor.json

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>json(data: <span class="vael-tok-kw">unknown</span>, init?: <a class="vael-type-link" href="#responseinit">ResponseInit</a>): <a class="vael-type-link" href="#response-1">Response</a>;</code></pre>

Construct a JSON-encoded `Response` with `Content-Type: application/json`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>data</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>init</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#responseinit">ResponseInit</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#response-1">Response</a></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
Response.json()
```

#### ResponseConstructor.redirect

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>redirect(url: <span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#url-1">URL</a>, status?: <span class="vael-tok-kw">number</span>): <a class="vael-type-link" href="#response-1">Response</a>;</code></pre>

Construct a redirect `Response` (`301`, `302`, `303`, `307`, or `308`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>url</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#url-1">URL</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>status</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#response-1">Response</a></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
Response.redirect()
```

#### ResponseConstructor.error

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.14</span></div>
<pre class="vael-sig"><code>error(): <a class="vael-type-link" href="#response-1">Response</a>;</code></pre>

Construct a network-error `Response` (`status: 0`, `type: "error"`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#response-1">Response</a></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
Response.error()
```
