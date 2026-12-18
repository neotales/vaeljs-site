---
title: "vael:win32/pe"
description: "Portable Executable (`PE32` / `PE32+`) `VS_VERSIONINFO` metadata parser and Windows Authenticode signature verification (`WinVerifyTrust`..."
---

Portable Executable (`PE32` / `PE32+`) `VS_VERSIONINFO` metadata parser and
Windows Authenticode signature verification (`WinVerifyTrust` + `CryptQueryObject`).

Pure-Rust `parseVersionInfo(bytes)` and `readVersionInfo(path)` work on
**all operating systems** (and `parseVersionInfo` works on `wasm32` as well).
Authenticode `verifySignature` / `verifySignatureSync` is Windows-only: on
non-Windows hosts, `isAvailable()` (and `canVerifySignature()`) returns
`false` and signature verification rejects/throws with
`code: "VAEL_UNSUPPORTED_PLATFORM"`. Note `isAvailable()` gates only
signature verification, not this module: portable parsing works
everywhere, so guard signature calls with `canVerifySignature()`.
Installs no globals.

<div class="vael-api-header-card">
  <div class="vael-api-header-row">
    <span class="vael-api-spec"><code>import ... from "vael:win32/pe"</code></span>
    <div class="vael-api-pills"><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span> <span class="vael-pill vael-pill-v8">vjs (V8)</span> <span class="vael-pill vael-pill-lite">vjs-lite (QuickJS)</span></div>
  </div>
  <div class="vael-api-feature"><strong>Cargo feature:</strong> <code>vael-win32</code> (default) in <code>vaeljs-core</code>; <code>vael-win32-pe</code> / <code>vael-win32</code> (default) in <code>vaeljs-lite-core</code></div>
  <div class="vael-api-note">Pure-Rust <code>parseVersionInfo</code> works cross-platform including <code>wasm32</code>; file-path helpers require native <code>vjs</code> or <code>vjs-lite</code>.</div>
</div>

## Example

```ts
import { isAvailable, readVersionInfo, verifySignature } from "vael:win32/pe";

const info = await readVersionInfo("./sample.exe");
console.log(info.machineArch, info.strings.ProductVersion);

if (isAvailable()) {
  const sig = await verifySignature("C:\\Windows\\System32\\kernel32.dll");
  console.log(sig.valid, sig.subject, sig.thumbprintSha1);
}
```

<div class="vael-api-toc">
<div class="vael-api-toc-title">API Symbols</div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Functions (7)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#isavailable"><div class="vael-api-toc-name"><code>isAvailable</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Return <code>true</code> when running on Windows where <code>WinVerifyTrust</code> signature verification is available. This gates only signature verification...</div></a>
<a class="vael-api-toc-item" href="#canverifysignature"><div class="vael-api-toc-name"><code>canVerifySignature</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Return <code>true</code> when Authenticode signature verification (<code>verifySignature</code> / <code>verifySignatureSync</code>) is available on this host. Portable pa...</div></a>
<a class="vael-api-toc-item" href="#parseversioninfo"><div class="vael-api-toc-name"><code>parseVersionInfo</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Pure-Rust bounded parser extracting COFF/OptionalHeader fields and <code>VS_VERSIONINFO</code> from an in-memory PE byte slice. Works on all platfor...</div></a>
<a class="vael-api-toc-item" href="#readversioninfo"><div class="vael-api-toc-name"><code>readVersionInfo</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Asynchronously read a PE file from disk (bounded to 64 MiB) and parse its <code>VS_VERSIONINFO</code> metadata. Works on all operating systems.</div></a>
<a class="vael-api-toc-item" href="#readversioninfosync"><div class="vael-api-toc-name"><code>readVersionInfoSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Synchronously read a PE file from disk (bounded to 64 MiB) and parse its <code>VS_VERSIONINFO</code> metadata. Works on all operating systems.</div></a>
<a class="vael-api-toc-item" href="#verifysignature"><div class="vael-api-toc-name"><code>verifySignature</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Asynchronously verify the Authenticode signature of <code>path</code> using <code>WinVerifyTrust</code> and extract signer certificate metadata.</div></a>
<a class="vael-api-toc-item" href="#verifysignaturesync"><div class="vael-api-toc-name"><code>verifySignatureSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Synchronously verify the Authenticode signature of <code>path</code> using <code>WinVerifyTrust</code> and extract signer certificate metadata.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Interfaces (5)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#pefixedfileinfo"><div class="vael-api-toc-name"><code>PeFixedFileInfo</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Binary <code>VS_FIXEDFILEINFO</code> metadata extracted from <code>RT_VERSION</code>.</div></a>
<a class="vael-api-toc-item" href="#pestringtable"><div class="vael-api-toc-name"><code>PeStringTable</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">One language/codepage <code>StringTable</code> block inside <code>StringFileInfo</code>.</div></a>
<a class="vael-api-toc-item" href="#peversioninfo"><div class="vael-api-toc-name"><code>PeVersionInfo</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Parsed PE COFF/OptionalHeader metadata and <code>VS_VERSIONINFO</code> contents.</div></a>
<a class="vael-api-toc-item" href="#verifysignatureoptions"><div class="vael-api-toc-name"><code>VerifySignatureOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Options controlling Authenticode signature verification in <code>verifySignature</code>.</div></a>
<a class="vael-api-toc-item" href="#signatureinfo"><div class="vael-api-toc-name"><code>SignatureInfo</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></span></div><div class="vael-api-toc-desc">Windows Authenticode signature verification outcome and signer metadata.</div></a>
</div></div>
</div>

## Functions

### isAvailable

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> isAvailable(): <span class="vael-tok-kw">boolean</span>;</code></pre>

Return `true` when running on Windows where `WinVerifyTrust` signature
verification is available. This gates only signature verification,
not the portable parsers in this module.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code> — <code>true</code> on Windows, <code>false</code> otherwise.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { isAvailable } from "vael:win32/pe";

console.log(isAvailable());
```

### canVerifySignature

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> canVerifySignature(): <span class="vael-tok-kw">boolean</span>;</code></pre>

Return `true` when Authenticode signature verification
(`verifySignature` / `verifySignatureSync`) is available on this
host. Portable parsing (`parseVersionInfo` / `readVersionInfo`)
never depends on this; prefer this over `isAvailable()` when
guarding signature calls specifically.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code> — <code>true</code> on Windows with host bindings, <code>false</code> otherwise.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { canVerifySignature } from "vael:win32/pe";

console.log(canVerifySignature());
```

### parseVersionInfo

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> parseVersionInfo(bytes: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>): <a class="vael-type-link" href="#peversioninfo">PeVersionInfo</a>;</code></pre>

Pure-Rust bounded parser extracting COFF/OptionalHeader fields and
`VS_VERSIONINFO` from an in-memory PE byte slice. Works on all platforms
including `wasm32`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>bytes</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></td><td>Raw PE32/PE32+ file bytes (up to 64 MiB).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#peversioninfo">PeVersionInfo</a></code> — Parsed PE version metadata.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — if <code>bytes</code> is not a <code>Uint8Array</code>.</li><li><code>Error</code> — with <code>code: &quot;VAEL_WIN32_LIMIT_EXCEEDED&quot;</code> if input or resource exceeds safety limits, <code>&quot;VAEL_WIN32_NOT_FOUND&quot;</code> if no <code>RT_VERSION</code> resource exists, or <code>&quot;VAEL_WIN32_INVALID_ARGUMENT&quot;</code> if PE headers or <code>VS_VERSIONINFO</code> are malformed.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { parseVersionInfo } from "vael:win32/pe";
import { readFileSync } from "vael:fs";

const bytes = readFileSync("./sample.exe");
const info = parseVersionInfo(bytes);
console.log(info.machineArch, info.fixed?.fileVersion);
```

### readVersionInfo

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> readVersionInfo(path: <span class="vael-tok-kw">string</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#peversioninfo">PeVersionInfo</a>&gt;;</code></pre>

Asynchronously read a PE file from disk (bounded to 64 MiB) and parse its
`VS_VERSIONINFO` metadata. Works on all operating systems.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Path to a <code>.exe</code> / <code>.dll</code> PE image.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#peversioninfo">PeVersionInfo</a>&gt;</code> — Parsed PE version metadata.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — if <code>path</code> is not a string.</li><li><code>Error</code> — with <code>code: &quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code> on <code>wasm32</code>/<code>virtual-fs</code>, <code>&quot;VAEL_WIN32_INVALID_ARGUMENT&quot;</code> if <code>path</code> is empty, contains NUL, or is malformed PE data, <code>&quot;VAEL_WIN32_NOT_FOUND&quot;</code> if the file or <code>RT_VERSION</code> resource is missing, <code>&quot;VAEL_WIN32_ACCESS_DENIED&quot;</code> on permission error, <code>&quot;VAEL_WIN32_LIMIT_EXCEEDED&quot;</code> if the file exceeds 64 MiB, or <code>&quot;VAEL_WIN32_SYSTEM&quot;</code> on OS I/O error.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { readVersionInfo } from "vael:win32/pe";

const info = await readVersionInfo("./sample.exe");
console.log(info.strings.CompanyName);
```

### readVersionInfoSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> readVersionInfoSync(path: <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#peversioninfo">PeVersionInfo</a>;</code></pre>

Synchronously read a PE file from disk (bounded to 64 MiB) and parse its
`VS_VERSIONINFO` metadata. Works on all operating systems.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Path to a <code>.exe</code> / <code>.dll</code> PE image.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#peversioninfo">PeVersionInfo</a></code> — Parsed PE version metadata.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — if <code>path</code> is not a string.</li><li><code>Error</code> — with <code>code: &quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code> on <code>wasm32</code>/<code>virtual-fs</code>, <code>&quot;VAEL_WIN32_INVALID_ARGUMENT&quot;</code> if <code>path</code> is empty, contains NUL, or is malformed PE data, <code>&quot;VAEL_WIN32_NOT_FOUND&quot;</code> if the file or <code>RT_VERSION</code> resource is missing, <code>&quot;VAEL_WIN32_ACCESS_DENIED&quot;</code> on permission error, <code>&quot;VAEL_WIN32_LIMIT_EXCEEDED&quot;</code> if the file exceeds 64 MiB, or <code>&quot;VAEL_WIN32_SYSTEM&quot;</code> on OS I/O error.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { readVersionInfoSync } from "vael:win32/pe";

const info = readVersionInfoSync("./sample.exe");
console.log(info.fixed?.productVersion);
```

### verifySignature

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> verifySignature(
  path: <span class="vael-tok-kw">string</span>,
  options?: <a class="vael-type-link" href="#verifysignatureoptions">VerifySignatureOptions</a>,
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#signatureinfo">SignatureInfo</a>&gt;;</code></pre>

Asynchronously verify the Authenticode signature of `path` using
`WinVerifyTrust` and extract signer certificate metadata.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Path to a signed PE image.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#verifysignatureoptions">VerifySignatureOptions</a></code></td><td>Optional verification flags.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#signatureinfo">SignatureInfo</a>&gt;</code> — Signature verification status and signer metadata.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — if <code>path</code> is not a string or <code>options</code> is invalid/a <code>Proxy</code>.</li><li><code>Error</code> — with <code>code: &quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code> on non-Windows hosts or <code>wasm32</code>/<code>virtual-fs</code>, <code>&quot;VAEL_WIN32_INVALID_ARGUMENT&quot;</code> if <code>path</code> is empty or contains NUL, <code>&quot;VAEL_WIN32_NOT_FOUND&quot;</code> if the target file does not exist, <code>&quot;VAEL_WIN32_ACCESS_DENIED&quot;</code> on permission error, or <code>&quot;VAEL_WIN32_SYSTEM&quot;</code> on underlying Win32 trust/crypto API failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { verifySignature } from "vael:win32/pe";

const sig = await verifySignature("C:\\Windows\\System32\\kernel32.dll");
console.log(sig.valid, sig.subject);
```

### verifySignatureSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> verifySignatureSync(
  path: <span class="vael-tok-kw">string</span>,
  options?: <a class="vael-type-link" href="#verifysignatureoptions">VerifySignatureOptions</a>,
): <a class="vael-type-link" href="#signatureinfo">SignatureInfo</a>;</code></pre>

Synchronously verify the Authenticode signature of `path` using
`WinVerifyTrust` and extract signer certificate metadata.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Path to a signed PE image.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#verifysignatureoptions">VerifySignatureOptions</a></code></td><td>Optional verification flags.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#signatureinfo">SignatureInfo</a></code> — Signature verification status and signer metadata.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — if <code>path</code> is not a string or <code>options</code> is invalid/a <code>Proxy</code>.</li><li><code>Error</code> — with <code>code: &quot;VAEL_UNSUPPORTED_PLATFORM&quot;</code> on non-Windows hosts or <code>wasm32</code>/<code>virtual-fs</code>, <code>&quot;VAEL_WIN32_INVALID_ARGUMENT&quot;</code> if <code>path</code> is empty or contains NUL, <code>&quot;VAEL_WIN32_NOT_FOUND&quot;</code> if the target file does not exist, <code>&quot;VAEL_WIN32_ACCESS_DENIED&quot;</code> on permission error, or <code>&quot;VAEL_WIN32_SYSTEM&quot;</code> on underlying Win32 trust/crypto API failure.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { verifySignatureSync } from "vael:win32/pe";

const sig = verifySignatureSync("C:\\Windows\\System32\\kernel32.dll", {
  revocationCheck: false,
});
console.log(sig.valid, sig.thumbprintSha1);
```

## Interfaces

### PeFixedFileInfo

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> PeFixedFileInfo {
  <span class="vael-tok-kw">readonly</span> fileVersion: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> productVersion: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> fileFlags: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> fileOs: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> fileType: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> fileSubtype: <span class="vael-tok-kw">number</span>;
}</code></pre>

Binary `VS_FIXEDFILEINFO` metadata extracted from `RT_VERSION`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>fileVersion</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Dotted binary file version (<code>&quot;major.minor.build.revision&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>productVersion</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Dotted binary product version (<code>&quot;major.minor.build.revision&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>fileFlags</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Raw <code>dwFileFlags</code> bitmask.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>fileOs</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Raw <code>dwFileOS</code> identifier.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>fileType</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Raw <code>dwFileType</code> identifier.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>fileSubtype</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Raw <code>dwFileSubtype</code> identifier.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr></tbody></table></div>

### PeStringTable

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> PeStringTable {
  <span class="vael-tok-kw">readonly</span> languageCodepage: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> entries: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#readonlytype" target="_blank" rel="noopener">Readonly</a>&lt;<a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span>&gt;&gt;;
}</code></pre>

One language/codepage `StringTable` block inside `StringFileInfo`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>languageCodepage</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Eight-hex-digit language + codepage identifier (e.g. <code>&quot;040904B0&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>entries</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#readonlytype" target="_blank" rel="noopener">Readonly</a>&lt;<a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span>&gt;&gt;</code></td><td>Frozen key-value string entries in this table.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr></tbody></table></div>

### PeVersionInfo

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> PeVersionInfo {
  <span class="vael-tok-kw">readonly</span> machine: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> machineArch: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> subsystem: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> fixed: <a class="vael-type-link" href="#pefixedfileinfo">PeFixedFileInfo</a> | <span class="vael-tok-kw">null</span>;
  <span class="vael-tok-kw">readonly</span> strings: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#readonlytype" target="_blank" rel="noopener">Readonly</a>&lt;<a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span>&gt;&gt;;
  <span class="vael-tok-kw">readonly</span> stringTables: <span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#pestringtable">PeStringTable</a>[];
}</code></pre>

Parsed PE COFF/OptionalHeader metadata and `VS_VERSIONINFO` contents.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>machine</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Raw COFF <code>Machine</code> identifier (e.g. <code>0x8664</code> for AMD64).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>machineArch</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Normalized architecture vocabulary (<code>&quot;amd64&quot;</code>, <code>&quot;arm64&quot;</code>, <code>&quot;386&quot;</code>, <code>&quot;arm&quot;</code>, <code>&quot;riscv64&quot;</code>, or <code>&quot;unknown&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>subsystem</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Raw OptionalHeader <code>Subsystem</code> identifier (<code>2</code> = GUI, <code>3</code> = CUI, <code>1</code> = Native).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>fixed</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#pefixedfileinfo">PeFixedFileInfo</a> | <span class="vael-tok-kw">null</span></code></td><td>Parsed <code>VS_FIXEDFILEINFO</code>, or <code>null</code> when absent.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>strings</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#readonlytype" target="_blank" rel="noopener">Readonly</a>&lt;<a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span>&gt;&gt;</code></td><td>Merged <code>StringFileInfo</code> key-value map.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>stringTables</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#pestringtable">PeStringTable</a>[]</code></td><td>Individual language/codepage <code>StringTable</code> blocks.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr></tbody></table></div>

### VerifySignatureOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> VerifySignatureOptions {
  revocationCheck?: <span class="vael-tok-kw">boolean</span>;
  disableWeakHashes?: <span class="vael-tok-kw">boolean</span>;
}</code></pre>

Options controlling Authenticode signature verification in `verifySignature`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>revocationCheck</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Perform certificate chain revocation checks (default: <code>true</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>disableWeakHashes</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Reject weak MD2/MD4 signature hashes (<code>WTD_DISABLE_MD2_MD4</code>, default: <code>true</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr></tbody></table></div>

### SignatureInfo

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.8</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> SignatureInfo {
  <span class="vael-tok-kw">readonly</span> valid: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">readonly</span> statusCode: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> subject: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;
  <span class="vael-tok-kw">readonly</span> issuer: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;
  <span class="vael-tok-kw">readonly</span> thumbprintSha1: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;
}</code></pre>

Windows Authenticode signature verification outcome and signer metadata.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>valid</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><code>true</code> when <code>WinVerifyTrust</code> returned <code>ERROR_SUCCESS</code> (<code>0</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>statusCode</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Raw <code>WinVerifyTrust</code> status code (<code>0</code> = valid).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>subject</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span></code></td><td>Embedded signer certificate subject display name, or <code>null</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>issuer</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span></code></td><td>Embedded signer certificate issuer display name, or <code>null</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr><tr><td><code>thumbprintSha1</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span></code></td><td>Embedded signer certificate lowercase SHA-1 hex thumbprint, or <code>null</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.8</span></td></tr></tbody></table></div>
