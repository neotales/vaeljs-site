---
title: "vael:s3"
description: "Ergonomic S3 object-storage client for AWS S3 and S3-compatible providers (MinIO, Cloudflare R2, Garage, Ceph RGW, Backblaze B2, RustFS..."
---

Ergonomic S3 object-storage client for AWS S3 and S3-compatible providers
(MinIO, Cloudflare R2, Garage, Ceph RGW, Backblaze B2, RustFS, LocalStack,
GCS HMAC). Available in both the `vjs` (`vaeljs`) and `vjs-lite`
(`vaeljs-lite`) runtimes. Never installed on `globalThis` — import
explicitly from `"vael:s3"`.

Security defaults are fail-closed: HTTPS-only endpoints (opt in with
`allowInsecureHttp: true` for local MinIO/LocalStack/RustFS), SSRF blocking
of private/loopback/metadata addresses (opt in with
`allowPrivateIps: true`), no ambient proxy use, no credential leakage in
errors or `Debug` output, and `checksumPolicy: "when-required"` for broad
provider compatibility. Every network operation has both an async
(`Promise`-returning) form and a synchronous `*Sync` form; `presign()` is
always synchronous and local.

<div class="vael-api-header-card">
  <div class="vael-api-header-row">
    <span class="vael-api-spec"><code>import ... from "vael:s3"</code></span>
    <div class="vael-api-pills"><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span> <span class="vael-pill vael-pill-v8">vjs (V8)</span> <span class="vael-pill vael-pill-lite">vjs-lite (QuickJS)</span></div>
  </div>
  <div class="vael-api-feature"><strong>Cargo feature:</strong> <code>vael-s3</code> (enabled by default in <code>vaeljs-core</code> and <code>vaeljs-lite-core</code>)</div>
  <div class="vael-api-note">Native-only S3 client on <code>vjs</code> and <code>vjs-lite</code>; not available on <code>wasm32</code>.</div>
</div>

## Example

```ts
import { S3Client, S3Error } from "vael:s3";

// Credentials, region, and endpoint come from the configured
// environment store; call-site overrides win over stored values.
const client = S3Client.fromEnv({ bucket: "my-bucket" });

try {
  await client.write("hello.txt", "hello from VaelJS");
  const text = await client.file("hello.txt").text();
  const url = client.presign("hello.txt", { expiresIn: 3600 });

  // Streaming reads are incremental and not bounded by maxReadBytes;
  // the reader is always released/cancelled in `finally`.
  const reader = client.file("hello.txt").stream().getReader();
  try {
    for (;;) {
      const { done } = await reader.read();
      if (done) break;
    }
  } finally {
    await reader.cancel();
    reader.releaseLock();
  }

  // Multipart writer: parts flush as they fill; on any failure before
  // end() succeeds the upload is aborted server-side (best-effort).
  // Disposing an unfinished writer likewise aborts it.
  await using writer = client.file("big.bin").writer({ partSize: 1024 });
  await writer.write(new Uint8Array([104, 105]));
  await writer.end();
} catch (err) {
  if (err instanceof S3Error && err.code === "VAEL_S3_NOT_FOUND") {
    // Handle the missing object explicitly.
  }
  throw err;
} finally {
  client.close();
}
```

<div class="vael-api-toc">
<div class="vael-api-toc-title">API Symbols</div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Classes (4)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#s3error"><div class="vael-api-toc-name"><code>S3Error</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">Structured, credential-redacted S3 failure.</div></a>
<a class="vael-api-toc-item" href="#s3multipartwriter"><div class="vael-api-toc-name"><code>S3MultipartWriter</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">Streaming multipart writer with bounded buffering. Obtained from <code>S3File.writer()</code> / <code>S3Client.writer(key)</code>.</div></a>
<a class="vael-api-toc-item" href="#s3file"><div class="vael-api-toc-name"><code>S3File</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">A branded, immutable view of one object (optionally a byte range).</div></a>
<a class="vael-api-toc-item" href="#s3client"><div class="vael-api-toc-name"><code>S3Client</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">Explicit S3 client. Construct with <code>new S3Client(options)</code>.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Interfaces (17)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#s3credentials"><div class="vael-api-toc-name"><code>S3Credentials</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">Credentials returned by a static object or a refreshing provider.</div></a>
<a class="vael-api-toc-item" href="#s3configsnapshotlike"><div class="vael-api-toc-name"><code>S3ConfigSnapshotLike</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">Minimal structural shape of a <code>vael:config</code> snapshot for <code>fromConfig</code>.</div></a>
<a class="vael-api-toc-item" href="#s3clientoptions"><div class="vael-api-toc-name"><code>S3ClientOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">Client construction options.</div></a>
<a class="vael-api-toc-item" href="#s3calloptions"><div class="vael-api-toc-name"><code>S3CallOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">Options shared by most calls.</div></a>
<a class="vael-api-toc-item" href="#s3readoptions"><div class="vael-api-toc-name"><code>S3ReadOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">Options for buffered reads.</div></a>
<a class="vael-api-toc-item" href="#s3writeoptions"><div class="vael-api-toc-name"><code>S3WriteOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">Options for writes.</div></a>
<a class="vael-api-toc-item" href="#s3writeroptions"><div class="vael-api-toc-name"><code>S3WriterOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">Options for the streaming multipart writer.</div></a>
<a class="vael-api-toc-item" href="#s3presignoptions"><div class="vael-api-toc-name"><code>S3PresignOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">Options for presigning.</div></a>
<a class="vael-api-toc-item" href="#s3stat"><div class="vael-api-toc-name"><code>S3Stat</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc"><code>HeadObject</code> result.</div></a>
<a class="vael-api-toc-item" href="#s3writeresult"><div class="vael-api-toc-name"><code>S3WriteResult</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">Successful write result.</div></a>
<a class="vael-api-toc-item" href="#s3copyoptions"><div class="vael-api-toc-name"><code>S3CopyOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">Options for <code>CopyObject</code>.</div></a>
<a class="vael-api-toc-item" href="#s3copyresult"><div class="vael-api-toc-name"><code>S3CopyResult</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">Successful copy result.</div></a>
<a class="vael-api-toc-item" href="#s3listoptions"><div class="vael-api-toc-name"><code>S3ListOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">Options for one <code>ListObjectsV2</code> page.</div></a>
<a class="vael-api-toc-item" href="#s3objectsummary"><div class="vael-api-toc-name"><code>S3ObjectSummary</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">One listed object.</div></a>
<a class="vael-api-toc-item" href="#s3listresult"><div class="vael-api-toc-name"><code>S3ListResult</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">One <code>ListObjectsV2</code> page.</div></a>
<a class="vael-api-toc-item" href="#s3deletemanyoptions"><div class="vael-api-toc-name"><code>S3DeleteManyOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">Options for <code>DeleteObjects</code>.</div></a>
<a class="vael-api-toc-item" href="#s3deletemanyresult"><div class="vael-api-toc-name"><code>S3DeleteManyResult</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc"><code>DeleteObjects</code> result with per-key errors in-band.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Type Aliases (10)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#s3errorcode"><div class="vael-api-toc-name"><code>S3ErrorCode</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">Stable machine-readable <code>VAEL_S3_*</code> error codes exposed on <code>S3Error.code</code>.</div></a>
<a class="vael-api-toc-item" href="#addressingstyle"><div class="vael-api-toc-name"><code>AddressingStyle</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">Addressing strategy for bucket/key URLs.</div></a>
<a class="vael-api-toc-item" href="#checksumalgorithm"><div class="vael-api-toc-name"><code>ChecksumAlgorithm</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">Supported object checksum algorithms.</div></a>
<a class="vael-api-toc-item" href="#checksumpolicy"><div class="vael-api-toc-name"><code>ChecksumPolicy</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">Whether checksums are sent unless explicitly requested per write.</div></a>
<a class="vael-api-toc-item" href="#requestpayer"><div class="vael-api-toc-name"><code>RequestPayer</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">Requester-pays marker.</div></a>
<a class="vael-api-toc-item" href="#s3acl"><div class="vael-api-toc-name"><code>S3Acl</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">Canned ACL values accepted by S3-compatible providers.</div></a>
<a class="vael-api-toc-item" href="#s3storageclass"><div class="vael-api-toc-name"><code>S3StorageClass</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">Storage class label (provider spellings pass through).</div></a>
<a class="vael-api-toc-item" href="#s3secret"><div class="vael-api-toc-name"><code>S3Secret</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">A secret string or a redacted secret holder that can reveal one.</div></a>
<a class="vael-api-toc-item" href="#s3credentialsprovider"><div class="vael-api-toc-name"><code>S3CredentialsProvider</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">Refreshing credential provider. May be sync or async; async results are awaited by async methods. Synchronous (<code>*Sync</code>) methods call the...</div></a>
<a class="vael-api-toc-item" href="#s3writeinput"><div class="vael-api-toc-name"><code>S3WriteInput</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">Accepted write payloads.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Constants (5)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#default_multipart_threshold_bytes"><div class="vael-api-toc-name"><code>DEFAULT_MULTIPART_THRESHOLD_BYTES</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">Default multipart upload threshold in bytes (8 MiB).</div></a>
<a class="vael-api-toc-item" href="#default_part_size_bytes"><div class="vael-api-toc-name"><code>DEFAULT_PART_SIZE_BYTES</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">Default multipart part size in bytes (8 MiB).</div></a>
<a class="vael-api-toc-item" href="#max_part_count"><div class="vael-api-toc-name"><code>MAX_PART_COUNT</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">Maximum number of parts in one multipart upload.</div></a>
<a class="vael-api-toc-item" href="#default_max_read_bytes"><div class="vael-api-toc-name"><code>DEFAULT_MAX_READ_BYTES</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">Default buffered-read limit in bytes (64 MiB).</div></a>
<a class="vael-api-toc-item" href="#default_max_keys"><div class="vael-api-toc-name"><code>DEFAULT_MAX_KEYS</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></span></div><div class="vael-api-toc-desc">Default <code>max-keys</code> for a single list page.</div></a>
</div></div>
</div>

## Classes

### S3Error

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> S3Error <span class="vael-tok-kw">extends</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> {
  <span class="vael-tok-kw">override</span> name: <span class="vael-tok-str">&quot;S3Error&quot;</span>;
  <span class="vael-tok-kw">readonly</span> code: <a class="vael-type-link" href="#s3errorcode">S3ErrorCode</a>;
  <span class="vael-tok-kw">readonly</span> status?: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> s3Code?: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> requestId?: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> hostId?: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> bucket?: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> key?: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> retryable: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">readonly</span> retryAfterMs?: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">constructor</span>(code: <a class="vael-type-link" href="#s3errorcode">S3ErrorCode</a>, message: <span class="vael-tok-kw">string</span>);
}</code></pre>

Structured, credential-redacted S3 failure.

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code><span class="vael-tok-kw">constructor</span>(code: <a class="vael-type-link" href="#s3errorcode">S3ErrorCode</a>, message: <span class="vael-tok-kw">string</span>);</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>code</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#s3errorcode">S3ErrorCode</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>message</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Example</div>

```ts
const error = new S3Error("VAEL_S3_NOT_FOUND", "missing key");
```

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>name</code> </td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;S3Error&quot;</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>code</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#s3errorcode">S3ErrorCode</a></code></td><td>Machine-readable <code>VAEL_S3_*</code> code.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>status</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>HTTP status, when the failure came from a response.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>s3Code</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>S3 XML <code>&lt;Code&gt;</code> value (e.g. <code>&quot;NoSuchKey&quot;</code>), when present.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>requestId</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><code>x-amz-request-id</code> / XML <code>RequestId</code>, when present.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>hostId</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><code>x-amz-id-2</code> / XML <code>HostId</code>, when present.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>bucket</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Bucket involved, when known.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>key</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Key involved, when known.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>retryable</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether retrying may succeed.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>retryAfterMs</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><code>Retry-After</code> hint in milliseconds, when present.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr></tbody></table></div>

### S3MultipartWriter

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> S3MultipartWriter {
  <span class="vael-tok-kw">readonly</span> key: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> bucket: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> bytesWritten: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> partsUploaded: <span class="vael-tok-kw">number</span>;
  write(chunk: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
  flush(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
  end(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#s3writeresult">S3WriteResult</a>&gt;;
  abort(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
  [Symbol.asyncDispose](): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
}</code></pre>

Streaming multipart writer with bounded buffering. Obtained from
`S3File.writer()` / `S3Client.writer(key)`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>key</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>bucket</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>bytesWritten</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>partsUploaded</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### S3MultipartWriter.write

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>write(chunk: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>chunk</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
await file.write("hello");
```

#### S3MultipartWriter.flush

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>flush(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
await writer.flush();
```

#### S3MultipartWriter.end

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>end(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#s3writeresult">S3WriteResult</a>&gt;;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#s3writeresult">S3WriteResult</a>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
const result = await writer.end();
```

#### S3MultipartWriter.abort

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>abort(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
await writer.abort();
```

#### S3MultipartWriter.[Symbol.asyncDispose]

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>[Symbol.asyncDispose](): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
await writer[Symbol.asyncDispose]();
```

### S3File

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> S3File {
  <span class="vael-tok-kw">readonly</span> key: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> bucket: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> range?: { <span class="vael-tok-kw">readonly</span> start: <span class="vael-tok-kw">number</span>; <span class="vael-tok-kw">readonly</span> end?: <span class="vael-tok-kw">number</span> };
  text(options?: <a class="vael-type-link" href="#s3readoptions">S3ReadOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span>&gt;;
  textSync(options?: <a class="vael-type-link" href="#s3readoptions">S3ReadOptions</a>): <span class="vael-tok-kw">string</span>;
  json&lt;T = <span class="vael-tok-kw">unknown</span>&gt;(options?: <a class="vael-type-link" href="#s3readoptions">S3ReadOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;T&gt;;
  jsonSync&lt;T = <span class="vael-tok-kw">unknown</span>&gt;(options?: <a class="vael-type-link" href="#s3readoptions">S3ReadOptions</a>): T;
  bytes(options?: <a class="vael-type-link" href="#s3readoptions">S3ReadOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;;
  bytesSync(options?: <a class="vael-type-link" href="#s3readoptions">S3ReadOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>;
  arrayBuffer(options?: <a class="vael-type-link" href="#s3readoptions">S3ReadOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a>&gt;;
  arrayBufferSync(options?: <a class="vael-type-link" href="#s3readoptions">S3ReadOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a>;
  stream(options?: <a class="vael-type-link" href="#s3readoptions">S3ReadOptions</a>): ReadableStream&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;;
  slice(start?: <span class="vael-tok-kw">number</span>, end?: <span class="vael-tok-kw">number</span>, options?: { <span class="vael-tok-kw">type</span>?: <span class="vael-tok-kw">string</span> }): <a class="vael-type-link" href="#s3file">S3File</a>;
  stat(options?: <a class="vael-type-link" href="#s3calloptions">S3CallOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#s3stat">S3Stat</a>&gt;;
  statSync(options?: <a class="vael-type-link" href="#s3calloptions">S3CallOptions</a>): <a class="vael-type-link" href="#s3stat">S3Stat</a>;
  exists(options?: <a class="vael-type-link" href="#s3calloptions">S3CallOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;;
  existsSync(options?: <a class="vael-type-link" href="#s3calloptions">S3CallOptions</a>): <span class="vael-tok-kw">boolean</span>;
  write(data: <a class="vael-type-link" href="#s3writeinput">S3WriteInput</a>, options?: <a class="vael-type-link" href="#s3writeoptions">S3WriteOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#s3writeresult">S3WriteResult</a>&gt;;
  writeSync(data: <a class="vael-type-link" href="#s3writeinput">S3WriteInput</a>, options?: <a class="vael-type-link" href="#s3writeoptions">S3WriteOptions</a>): <a class="vael-type-link" href="#s3writeresult">S3WriteResult</a>;
  writer(options?: <a class="vael-type-link" href="#s3writeroptions">S3WriterOptions</a>): <a class="vael-type-link" href="#s3multipartwriter">S3MultipartWriter</a>;
  delete(options?: <a class="vael-type-link" href="#s3calloptions">S3CallOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
  deleteSync(options?: <a class="vael-type-link" href="#s3calloptions">S3CallOptions</a>): <span class="vael-tok-kw">void</span>;
  copyTo(
      dest: <span class="vael-tok-kw">string</span> | { <span class="vael-tok-kw">readonly</span> bucket?: <span class="vael-tok-kw">string</span>; <span class="vael-tok-kw">readonly</span> key: <span class="vael-tok-kw">string</span> },
      options?: <a class="vael-type-link" href="#s3copyoptions">S3CopyOptions</a>,
    ): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#s3copyresult">S3CopyResult</a>&gt;;
  copyToSync(
      dest: <span class="vael-tok-kw">string</span> | { <span class="vael-tok-kw">readonly</span> bucket?: <span class="vael-tok-kw">string</span>; <span class="vael-tok-kw">readonly</span> key: <span class="vael-tok-kw">string</span> },
      options?: <a class="vael-type-link" href="#s3copyoptions">S3CopyOptions</a>,
    ): <a class="vael-type-link" href="#s3copyresult">S3CopyResult</a>;
  presign(options?: <a class="vael-type-link" href="#s3presignoptions">S3PresignOptions</a>): <span class="vael-tok-kw">string</span>;
}</code></pre>

A branded, immutable view of one object (optionally a byte range).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>key</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>bucket</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>range</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">{ <span class="vael-tok-kw">readonly</span> start: <span class="vael-tok-kw">number</span>; <span class="vael-tok-kw">readonly</span> end?: <span class="vael-tok-kw">number</span> }</code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### S3File.text

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>text(options?: <a class="vael-type-link" href="#s3readoptions">S3ReadOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span>&gt;;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#s3readoptions">S3ReadOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
const text = await file.text();
```

#### S3File.textSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>textSync(options?: <a class="vael-type-link" href="#s3readoptions">S3ReadOptions</a>): <span class="vael-tok-kw">string</span>;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#s3readoptions">S3ReadOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
const text = file.textSync();
```

#### S3File.json

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>json&lt;T = <span class="vael-tok-kw">unknown</span>&gt;(options?: <a class="vael-type-link" href="#s3readoptions">S3ReadOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;T&gt;;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#s3readoptions">S3ReadOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;T&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
const value = await file.json();
```

#### S3File.jsonSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>jsonSync&lt;T = <span class="vael-tok-kw">unknown</span>&gt;(options?: <a class="vael-type-link" href="#s3readoptions">S3ReadOptions</a>): T;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#s3readoptions">S3ReadOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">T</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
const value = file.jsonSync();
```

#### S3File.bytes

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>bytes(options?: <a class="vael-type-link" href="#s3readoptions">S3ReadOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#s3readoptions">S3ReadOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
const bytes = await file.bytes();
```

#### S3File.bytesSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>bytesSync(options?: <a class="vael-type-link" href="#s3readoptions">S3ReadOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#s3readoptions">S3ReadOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
const bytes = file.bytesSync();
```

#### S3File.arrayBuffer

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>arrayBuffer(options?: <a class="vael-type-link" href="#s3readoptions">S3ReadOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a>&gt;;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#s3readoptions">S3ReadOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
const buffer = await file.arrayBuffer();
```

#### S3File.arrayBufferSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>arrayBufferSync(options?: <a class="vael-type-link" href="#s3readoptions">S3ReadOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a>;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#s3readoptions">S3ReadOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
const buffer = file.arrayBufferSync();
```

#### S3File.stream

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>stream(options?: <a class="vael-type-link" href="#s3readoptions">S3ReadOptions</a>): ReadableStream&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#s3readoptions">S3ReadOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">ReadableStream&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
const stream = file.stream();
```

#### S3File.slice

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>slice(start?: <span class="vael-tok-kw">number</span>, end?: <span class="vael-tok-kw">number</span>, options?: { <span class="vael-tok-kw">type</span>?: <span class="vael-tok-kw">string</span> }): <a class="vael-type-link" href="#s3file">S3File</a>;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>start</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>end</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">{ <span class="vael-tok-kw">type</span>?: <span class="vael-tok-kw">string</span> }</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#s3file">S3File</a></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
const part = file.slice(0, 10);
```

#### S3File.stat

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>stat(options?: <a class="vael-type-link" href="#s3calloptions">S3CallOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#s3stat">S3Stat</a>&gt;;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#s3calloptions">S3CallOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#s3stat">S3Stat</a>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
const stat = await file.stat();
```

#### S3File.statSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>statSync(options?: <a class="vael-type-link" href="#s3calloptions">S3CallOptions</a>): <a class="vael-type-link" href="#s3stat">S3Stat</a>;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#s3calloptions">S3CallOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#s3stat">S3Stat</a></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
const stat = file.statSync();
```

#### S3File.exists

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>exists(options?: <a class="vael-type-link" href="#s3calloptions">S3CallOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#s3calloptions">S3CallOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
const found = await file.exists();
```

#### S3File.existsSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>existsSync(options?: <a class="vael-type-link" href="#s3calloptions">S3CallOptions</a>): <span class="vael-tok-kw">boolean</span>;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#s3calloptions">S3CallOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
const found = file.existsSync();
```

#### S3File.write

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>write(data: <a class="vael-type-link" href="#s3writeinput">S3WriteInput</a>, options?: <a class="vael-type-link" href="#s3writeoptions">S3WriteOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#s3writeresult">S3WriteResult</a>&gt;;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>data</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#s3writeinput">S3WriteInput</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#s3writeoptions">S3WriteOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#s3writeresult">S3WriteResult</a>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
await file.write("hello");
```

#### S3File.writeSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>writeSync(data: <a class="vael-type-link" href="#s3writeinput">S3WriteInput</a>, options?: <a class="vael-type-link" href="#s3writeoptions">S3WriteOptions</a>): <a class="vael-type-link" href="#s3writeresult">S3WriteResult</a>;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>data</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#s3writeinput">S3WriteInput</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#s3writeoptions">S3WriteOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#s3writeresult">S3WriteResult</a></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
file.writeSync("hello");
```

#### S3File.writer

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>writer(options?: <a class="vael-type-link" href="#s3writeroptions">S3WriterOptions</a>): <a class="vael-type-link" href="#s3multipartwriter">S3MultipartWriter</a>;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#s3writeroptions">S3WriterOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#s3multipartwriter">S3MultipartWriter</a></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
const writer = file.writer({ partSize: 1024 });
```

#### S3File.delete

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>delete(options?: <a class="vael-type-link" href="#s3calloptions">S3CallOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#s3calloptions">S3CallOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
await client.delete("a.txt");
```

#### S3File.deleteSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>deleteSync(options?: <a class="vael-type-link" href="#s3calloptions">S3CallOptions</a>): <span class="vael-tok-kw">void</span>;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#s3calloptions">S3CallOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
client.deleteSync("a.txt");
```

#### S3File.copyTo

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>copyTo(
  dest: <span class="vael-tok-kw">string</span> | { <span class="vael-tok-kw">readonly</span> bucket?: <span class="vael-tok-kw">string</span>; <span class="vael-tok-kw">readonly</span> key: <span class="vael-tok-kw">string</span> },
  options?: <a class="vael-type-link" href="#s3copyoptions">S3CopyOptions</a>,
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#s3copyresult">S3CopyResult</a>&gt;;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>dest</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | { <span class="vael-tok-kw">readonly</span> bucket?: <span class="vael-tok-kw">string</span>; <span class="vael-tok-kw">readonly</span> key: <span class="vael-tok-kw">string</span> }</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#s3copyoptions">S3CopyOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#s3copyresult">S3CopyResult</a>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
await file.copyTo("copy.txt");
```

#### S3File.copyToSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>copyToSync(
  dest: <span class="vael-tok-kw">string</span> | { <span class="vael-tok-kw">readonly</span> bucket?: <span class="vael-tok-kw">string</span>; <span class="vael-tok-kw">readonly</span> key: <span class="vael-tok-kw">string</span> },
  options?: <a class="vael-type-link" href="#s3copyoptions">S3CopyOptions</a>,
): <a class="vael-type-link" href="#s3copyresult">S3CopyResult</a>;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>dest</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | { <span class="vael-tok-kw">readonly</span> bucket?: <span class="vael-tok-kw">string</span>; <span class="vael-tok-kw">readonly</span> key: <span class="vael-tok-kw">string</span> }</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#s3copyoptions">S3CopyOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#s3copyresult">S3CopyResult</a></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
file.copyToSync("copy.txt");
```

#### S3File.presign

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>presign(options?: <a class="vael-type-link" href="#s3presignoptions">S3PresignOptions</a>): <span class="vael-tok-kw">string</span>;</code></pre>

Pure local SigV4 presigned URL (zero network I/O). Synchronous.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#s3presignoptions">S3PresignOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
const url = client.presign("hello.txt", { expiresIn: 3600 });
```

### S3Client

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> S3Client {
  <span class="vael-tok-kw">readonly</span> bucket?: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> endpoint: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> region: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> addressingStyle: <a class="vael-type-link" href="#addressingstyle">AddressingStyle</a>;
  <span class="vael-tok-kw">constructor</span>(options: <a class="vael-type-link" href="#s3clientoptions">S3ClientOptions</a>);
  <span class="vael-tok-kw">static</span> fromEnv(overrides?: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#partialtype" target="_blank" rel="noopener">Partial</a>&lt;<a class="vael-type-link" href="#s3clientoptions">S3ClientOptions</a>&gt;): <a class="vael-type-link" href="#s3client">S3Client</a>;
  <span class="vael-tok-kw">static</span> fromConfig(config: <a class="vael-type-link" href="#s3configsnapshotlike">S3ConfigSnapshotLike</a>, prefix?: <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#s3client">S3Client</a>;
  file(key: <span class="vael-tok-kw">string</span>, options?: { <span class="vael-tok-kw">readonly</span> bucket?: <span class="vael-tok-kw">string</span>; <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">type</span>?: <span class="vael-tok-kw">string</span> }): <a class="vael-type-link" href="#s3file">S3File</a>;
  text(key: <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#s3readoptions">S3ReadOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span>&gt;;
  textSync(key: <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#s3readoptions">S3ReadOptions</a>): <span class="vael-tok-kw">string</span>;
  json&lt;T = <span class="vael-tok-kw">unknown</span>&gt;(key: <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#s3readoptions">S3ReadOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;T&gt;;
  jsonSync&lt;T = <span class="vael-tok-kw">unknown</span>&gt;(key: <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#s3readoptions">S3ReadOptions</a>): T;
  bytes(key: <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#s3readoptions">S3ReadOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;;
  bytesSync(key: <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#s3readoptions">S3ReadOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>;
  arrayBuffer(key: <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#s3readoptions">S3ReadOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a>&gt;;
  arrayBufferSync(key: <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#s3readoptions">S3ReadOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a>;
  stream(key: <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#s3readoptions">S3ReadOptions</a>): ReadableStream&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;;
  stat(key: <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#s3calloptions">S3CallOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#s3stat">S3Stat</a>&gt;;
  statSync(key: <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#s3calloptions">S3CallOptions</a>): <a class="vael-type-link" href="#s3stat">S3Stat</a>;
  exists(key: <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#s3calloptions">S3CallOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;;
  existsSync(key: <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#s3calloptions">S3CallOptions</a>): <span class="vael-tok-kw">boolean</span>;
  write(key: <span class="vael-tok-kw">string</span>, data: <a class="vael-type-link" href="#s3writeinput">S3WriteInput</a>, options?: <a class="vael-type-link" href="#s3writeoptions">S3WriteOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#s3writeresult">S3WriteResult</a>&gt;;
  writeSync(key: <span class="vael-tok-kw">string</span>, data: <a class="vael-type-link" href="#s3writeinput">S3WriteInput</a>, options?: <a class="vael-type-link" href="#s3writeoptions">S3WriteOptions</a>): <a class="vael-type-link" href="#s3writeresult">S3WriteResult</a>;
  writer(key: <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#s3writeroptions">S3WriterOptions</a>): <a class="vael-type-link" href="#s3multipartwriter">S3MultipartWriter</a>;
  delete(key: <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#s3calloptions">S3CallOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
  deleteSync(key: <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#s3calloptions">S3CallOptions</a>): <span class="vael-tok-kw">void</span>;
  deleteMany(
      keys: <span class="vael-tok-kw">readonly</span> (<span class="vael-tok-kw">string</span> | { <span class="vael-tok-kw">readonly</span> key: <span class="vael-tok-kw">string</span>; <span class="vael-tok-kw">readonly</span> versionId?: <span class="vael-tok-kw">string</span> })[],
      options?: <a class="vael-type-link" href="#s3deletemanyoptions">S3DeleteManyOptions</a>,
    ): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#s3deletemanyresult">S3DeleteManyResult</a>&gt;;
  deleteManySync(
      keys: <span class="vael-tok-kw">readonly</span> (<span class="vael-tok-kw">string</span> | { <span class="vael-tok-kw">readonly</span> key: <span class="vael-tok-kw">string</span>; <span class="vael-tok-kw">readonly</span> versionId?: <span class="vael-tok-kw">string</span> })[],
      options?: <a class="vael-type-link" href="#s3deletemanyoptions">S3DeleteManyOptions</a>,
    ): <a class="vael-type-link" href="#s3deletemanyresult">S3DeleteManyResult</a>;
  copyObject(
      source: { <span class="vael-tok-kw">readonly</span> bucket?: <span class="vael-tok-kw">string</span>; <span class="vael-tok-kw">readonly</span> key: <span class="vael-tok-kw">string</span> },
      dest: { <span class="vael-tok-kw">readonly</span> bucket?: <span class="vael-tok-kw">string</span>; <span class="vael-tok-kw">readonly</span> key: <span class="vael-tok-kw">string</span> },
      options?: <a class="vael-type-link" href="#s3copyoptions">S3CopyOptions</a>,
    ): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#s3copyresult">S3CopyResult</a>&gt;;
  copyObjectSync(
      source: { <span class="vael-tok-kw">readonly</span> bucket?: <span class="vael-tok-kw">string</span>; <span class="vael-tok-kw">readonly</span> key: <span class="vael-tok-kw">string</span> },
      dest: { <span class="vael-tok-kw">readonly</span> bucket?: <span class="vael-tok-kw">string</span>; <span class="vael-tok-kw">readonly</span> key: <span class="vael-tok-kw">string</span> },
      options?: <a class="vael-type-link" href="#s3copyoptions">S3CopyOptions</a>,
    ): <a class="vael-type-link" href="#s3copyresult">S3CopyResult</a>;
  list(options?: <a class="vael-type-link" href="#s3listoptions">S3ListOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#s3listresult">S3ListResult</a>&gt;;
  listSync(options?: <a class="vael-type-link" href="#s3listoptions">S3ListOptions</a>): <a class="vael-type-link" href="#s3listresult">S3ListResult</a>;
  listAll(
      options?: <a class="vael-type-link" href="#s3listoptions">S3ListOptions</a> &amp; { <span class="vael-tok-kw">readonly</span> maxObjects?: <span class="vael-tok-kw">number</span> },
    ): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Iteration_protocols" target="_blank" rel="noopener">AsyncIterable</a>&lt;<a class="vael-type-link" href="#s3objectsummary">S3ObjectSummary</a>&gt;;
  presign(key: <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#s3presignoptions">S3PresignOptions</a>): <span class="vael-tok-kw">string</span>;
  close(): <span class="vael-tok-kw">void</span>;
  [Symbol.dispose](): <span class="vael-tok-kw">void</span>;
}</code></pre>

Explicit S3 client. Construct with `new S3Client(options)`.

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code><span class="vael-tok-kw">constructor</span>(options: <a class="vael-type-link" href="#s3clientoptions">S3ClientOptions</a>);</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#s3clientoptions">S3ClientOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Example</div>

```ts
const error = new S3Error("VAEL_S3_NOT_FOUND", "missing key");
```

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>bucket</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>endpoint</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>region</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>addressingStyle</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#addressingstyle">AddressingStyle</a></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### S3Client.fromEnv

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-kind">static</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">static</span> fromEnv(overrides?: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#partialtype" target="_blank" rel="noopener">Partial</a>&lt;<a class="vael-type-link" href="#s3clientoptions">S3ClientOptions</a>&gt;): <a class="vael-type-link" href="#s3client">S3Client</a>;</code></pre>

Build from `S3_*` / `AWS_*` environment variables plus overrides.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>overrides</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#partialtype" target="_blank" rel="noopener">Partial</a>&lt;<a class="vael-type-link" href="#s3clientoptions">S3ClientOptions</a>&gt;</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#s3client">S3Client</a></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
const client = S3Client.fromEnv({ bucket: "my-bucket" });
```

#### S3Client.fromConfig

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-kind">static</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">static</span> fromConfig(config: <a class="vael-type-link" href="#s3configsnapshotlike">S3ConfigSnapshotLike</a>, prefix?: <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#s3client">S3Client</a>;</code></pre>

Build from a `vael:config`-style snapshot under `prefix`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>config</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#s3configsnapshotlike">S3ConfigSnapshotLike</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>prefix</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#s3client">S3Client</a></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
const client = S3Client.fromConfig(snapshot, "s3.");
```

#### S3Client.file

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>file(key: <span class="vael-tok-kw">string</span>, options?: { <span class="vael-tok-kw">readonly</span> bucket?: <span class="vael-tok-kw">string</span>; <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">type</span>?: <span class="vael-tok-kw">string</span> }): <a class="vael-type-link" href="#s3file">S3File</a>;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>key</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">{ <span class="vael-tok-kw">readonly</span> bucket?: <span class="vael-tok-kw">string</span>; <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">type</span>?: <span class="vael-tok-kw">string</span> }</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#s3file">S3File</a></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
const file = client.file("hello.txt");
```

#### S3Client.text

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>text(key: <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#s3readoptions">S3ReadOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span>&gt;;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>key</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#s3readoptions">S3ReadOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
const text = await file.text();
```

#### S3Client.textSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>textSync(key: <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#s3readoptions">S3ReadOptions</a>): <span class="vael-tok-kw">string</span>;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>key</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#s3readoptions">S3ReadOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
const text = file.textSync();
```

#### S3Client.json

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>json&lt;T = <span class="vael-tok-kw">unknown</span>&gt;(key: <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#s3readoptions">S3ReadOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;T&gt;;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>key</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#s3readoptions">S3ReadOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;T&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
const value = await file.json();
```

#### S3Client.jsonSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>jsonSync&lt;T = <span class="vael-tok-kw">unknown</span>&gt;(key: <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#s3readoptions">S3ReadOptions</a>): T;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>key</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#s3readoptions">S3ReadOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">T</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
const value = file.jsonSync();
```

#### S3Client.bytes

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>bytes(key: <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#s3readoptions">S3ReadOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>key</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#s3readoptions">S3ReadOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
const bytes = await file.bytes();
```

#### S3Client.bytesSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>bytesSync(key: <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#s3readoptions">S3ReadOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>key</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#s3readoptions">S3ReadOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
const bytes = file.bytesSync();
```

#### S3Client.arrayBuffer

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>arrayBuffer(key: <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#s3readoptions">S3ReadOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a>&gt;;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>key</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#s3readoptions">S3ReadOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
const buffer = await file.arrayBuffer();
```

#### S3Client.arrayBufferSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>arrayBufferSync(key: <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#s3readoptions">S3ReadOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a>;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>key</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#s3readoptions">S3ReadOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
const buffer = file.arrayBufferSync();
```

#### S3Client.stream

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>stream(key: <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#s3readoptions">S3ReadOptions</a>): ReadableStream&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>key</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#s3readoptions">S3ReadOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">ReadableStream&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
const stream = file.stream();
```

#### S3Client.stat

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>stat(key: <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#s3calloptions">S3CallOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#s3stat">S3Stat</a>&gt;;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>key</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#s3calloptions">S3CallOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#s3stat">S3Stat</a>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
const stat = await file.stat();
```

#### S3Client.statSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>statSync(key: <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#s3calloptions">S3CallOptions</a>): <a class="vael-type-link" href="#s3stat">S3Stat</a>;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>key</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#s3calloptions">S3CallOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#s3stat">S3Stat</a></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
const stat = file.statSync();
```

#### S3Client.exists

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>exists(key: <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#s3calloptions">S3CallOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>key</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#s3calloptions">S3CallOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
const found = await file.exists();
```

#### S3Client.existsSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>existsSync(key: <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#s3calloptions">S3CallOptions</a>): <span class="vael-tok-kw">boolean</span>;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>key</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#s3calloptions">S3CallOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
const found = file.existsSync();
```

#### S3Client.write

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>write(key: <span class="vael-tok-kw">string</span>, data: <a class="vael-type-link" href="#s3writeinput">S3WriteInput</a>, options?: <a class="vael-type-link" href="#s3writeoptions">S3WriteOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#s3writeresult">S3WriteResult</a>&gt;;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>key</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>data</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#s3writeinput">S3WriteInput</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#s3writeoptions">S3WriteOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#s3writeresult">S3WriteResult</a>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
await file.write("hello");
```

#### S3Client.writeSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>writeSync(key: <span class="vael-tok-kw">string</span>, data: <a class="vael-type-link" href="#s3writeinput">S3WriteInput</a>, options?: <a class="vael-type-link" href="#s3writeoptions">S3WriteOptions</a>): <a class="vael-type-link" href="#s3writeresult">S3WriteResult</a>;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>key</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>data</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#s3writeinput">S3WriteInput</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#s3writeoptions">S3WriteOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#s3writeresult">S3WriteResult</a></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
file.writeSync("hello");
```

#### S3Client.writer

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>writer(key: <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#s3writeroptions">S3WriterOptions</a>): <a class="vael-type-link" href="#s3multipartwriter">S3MultipartWriter</a>;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>key</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#s3writeroptions">S3WriterOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#s3multipartwriter">S3MultipartWriter</a></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
const writer = file.writer({ partSize: 1024 });
```

#### S3Client.delete

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>delete(key: <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#s3calloptions">S3CallOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>key</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#s3calloptions">S3CallOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
await client.delete("a.txt");
```

#### S3Client.deleteSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>deleteSync(key: <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#s3calloptions">S3CallOptions</a>): <span class="vael-tok-kw">void</span>;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>key</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#s3calloptions">S3CallOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
client.deleteSync("a.txt");
```

#### S3Client.deleteMany

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>deleteMany(
  keys: <span class="vael-tok-kw">readonly</span> (<span class="vael-tok-kw">string</span> | { <span class="vael-tok-kw">readonly</span> key: <span class="vael-tok-kw">string</span>; <span class="vael-tok-kw">readonly</span> versionId?: <span class="vael-tok-kw">string</span> })[],
  options?: <a class="vael-type-link" href="#s3deletemanyoptions">S3DeleteManyOptions</a>,
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#s3deletemanyresult">S3DeleteManyResult</a>&gt;;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>keys</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> (<span class="vael-tok-kw">string</span> | { <span class="vael-tok-kw">readonly</span> key: <span class="vael-tok-kw">string</span>; <span class="vael-tok-kw">readonly</span> versionId?: <span class="vael-tok-kw">string</span> })[]</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#s3deletemanyoptions">S3DeleteManyOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#s3deletemanyresult">S3DeleteManyResult</a>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
await client.deleteMany(["a.txt", "b.txt"]);
```

#### S3Client.deleteManySync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>deleteManySync(
  keys: <span class="vael-tok-kw">readonly</span> (<span class="vael-tok-kw">string</span> | { <span class="vael-tok-kw">readonly</span> key: <span class="vael-tok-kw">string</span>; <span class="vael-tok-kw">readonly</span> versionId?: <span class="vael-tok-kw">string</span> })[],
  options?: <a class="vael-type-link" href="#s3deletemanyoptions">S3DeleteManyOptions</a>,
): <a class="vael-type-link" href="#s3deletemanyresult">S3DeleteManyResult</a>;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>keys</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> (<span class="vael-tok-kw">string</span> | { <span class="vael-tok-kw">readonly</span> key: <span class="vael-tok-kw">string</span>; <span class="vael-tok-kw">readonly</span> versionId?: <span class="vael-tok-kw">string</span> })[]</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#s3deletemanyoptions">S3DeleteManyOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#s3deletemanyresult">S3DeleteManyResult</a></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
client.deleteManySync(["a.txt", "b.txt"]);
```

#### S3Client.copyObject

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>copyObject(
  source: { <span class="vael-tok-kw">readonly</span> bucket?: <span class="vael-tok-kw">string</span>; <span class="vael-tok-kw">readonly</span> key: <span class="vael-tok-kw">string</span> },
  dest: { <span class="vael-tok-kw">readonly</span> bucket?: <span class="vael-tok-kw">string</span>; <span class="vael-tok-kw">readonly</span> key: <span class="vael-tok-kw">string</span> },
  options?: <a class="vael-type-link" href="#s3copyoptions">S3CopyOptions</a>,
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#s3copyresult">S3CopyResult</a>&gt;;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>source</code></td><td><code class="vael-type-inline">{ <span class="vael-tok-kw">readonly</span> bucket?: <span class="vael-tok-kw">string</span>; <span class="vael-tok-kw">readonly</span> key: <span class="vael-tok-kw">string</span> }</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>dest</code></td><td><code class="vael-type-inline">{ <span class="vael-tok-kw">readonly</span> bucket?: <span class="vael-tok-kw">string</span>; <span class="vael-tok-kw">readonly</span> key: <span class="vael-tok-kw">string</span> }</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#s3copyoptions">S3CopyOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#s3copyresult">S3CopyResult</a>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
await client.copyObject({ bucket: "src-bucket", key: "a.txt" }, { bucket: "dst-bucket", key: "b.txt" });
```

#### S3Client.copyObjectSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>copyObjectSync(
  source: { <span class="vael-tok-kw">readonly</span> bucket?: <span class="vael-tok-kw">string</span>; <span class="vael-tok-kw">readonly</span> key: <span class="vael-tok-kw">string</span> },
  dest: { <span class="vael-tok-kw">readonly</span> bucket?: <span class="vael-tok-kw">string</span>; <span class="vael-tok-kw">readonly</span> key: <span class="vael-tok-kw">string</span> },
  options?: <a class="vael-type-link" href="#s3copyoptions">S3CopyOptions</a>,
): <a class="vael-type-link" href="#s3copyresult">S3CopyResult</a>;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>source</code></td><td><code class="vael-type-inline">{ <span class="vael-tok-kw">readonly</span> bucket?: <span class="vael-tok-kw">string</span>; <span class="vael-tok-kw">readonly</span> key: <span class="vael-tok-kw">string</span> }</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>dest</code></td><td><code class="vael-type-inline">{ <span class="vael-tok-kw">readonly</span> bucket?: <span class="vael-tok-kw">string</span>; <span class="vael-tok-kw">readonly</span> key: <span class="vael-tok-kw">string</span> }</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#s3copyoptions">S3CopyOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#s3copyresult">S3CopyResult</a></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
client.copyObjectSync({ bucket: "src-bucket", key: "a.txt" }, { bucket: "dst-bucket", key: "b.txt" });
```

#### S3Client.list

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>list(options?: <a class="vael-type-link" href="#s3listoptions">S3ListOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#s3listresult">S3ListResult</a>&gt;;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#s3listoptions">S3ListOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#s3listresult">S3ListResult</a>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
const page = await client.list({ prefix: "logs/" });
```

#### S3Client.listSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>listSync(options?: <a class="vael-type-link" href="#s3listoptions">S3ListOptions</a>): <a class="vael-type-link" href="#s3listresult">S3ListResult</a>;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#s3listoptions">S3ListOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#s3listresult">S3ListResult</a></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
const page = client.listSync({ prefix: "logs/" });
```

#### S3Client.listAll

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>listAll(
  options?: <a class="vael-type-link" href="#s3listoptions">S3ListOptions</a> &amp; { <span class="vael-tok-kw">readonly</span> maxObjects?: <span class="vael-tok-kw">number</span> },
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Iteration_protocols" target="_blank" rel="noopener">AsyncIterable</a>&lt;<a class="vael-type-link" href="#s3objectsummary">S3ObjectSummary</a>&gt;;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#s3listoptions">S3ListOptions</a> &amp; { <span class="vael-tok-kw">readonly</span> maxObjects?: <span class="vael-tok-kw">number</span> }</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Iteration_protocols" target="_blank" rel="noopener">AsyncIterable</a>&lt;<a class="vael-type-link" href="#s3objectsummary">S3ObjectSummary</a>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
for await (const item of client.listAll({ prefix: "logs/" })) { console.log(item.key); }
```

#### S3Client.presign

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>presign(key: <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#s3presignoptions">S3PresignOptions</a>): <span class="vael-tok-kw">string</span>;</code></pre>

Pure local SigV4 presigned URL (zero network I/O). Synchronous.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>key</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#s3presignoptions">S3PresignOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
const url = client.presign("hello.txt", { expiresIn: 3600 });
```

#### S3Client.close

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>close(): <span class="vael-tok-kw">void</span>;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
client.close();
```

#### S3Client.[Symbol.dispose]

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>[Symbol.dispose](): <span class="vael-tok-kw">void</span>;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
client[Symbol.dispose]();
```

## Interfaces

### S3Credentials

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> S3Credentials {
  <span class="vael-tok-kw">readonly</span> accessKeyId: <a class="vael-type-link" href="#s3secret">S3Secret</a>;
  <span class="vael-tok-kw">readonly</span> secretAccessKey: <a class="vael-type-link" href="#s3secret">S3Secret</a>;
  <span class="vael-tok-kw">readonly</span> sessionToken?: <a class="vael-type-link" href="#s3secret">S3Secret</a>;
  <span class="vael-tok-kw">readonly</span> expiresAt?: <span class="vael-tok-kw">number</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date" target="_blank" rel="noopener">Date</a> | <span class="vael-tok-kw">string</span>;
}</code></pre>

Credentials returned by a static object or a refreshing provider.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>accessKeyId</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#s3secret">S3Secret</a></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>secretAccessKey</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#s3secret">S3Secret</a></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>sessionToken</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#s3secret">S3Secret</a></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>expiresAt</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date" target="_blank" rel="noopener">Date</a> | <span class="vael-tok-kw">string</span></code></td><td>Expiry (epoch ms, <code>Date</code>, or ISO string); cached results are refreshed before expiry (30s skew).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr></tbody></table></div>

### S3ConfigSnapshotLike

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> S3ConfigSnapshotLike {
  get(key: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">unknown</span>;
  getSecret?(key: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">unknown</span>;
}</code></pre>

Minimal structural shape of a `vael:config` snapshot for `fromConfig`.

<div class="vael-api-sublabel">Methods</div>

#### S3ConfigSnapshotLike.get

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>get(key: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">unknown</span>;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>key</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
const bucket = snapshot.get("bucket");
```

#### S3ConfigSnapshotLike.getSecret

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span></div>
<pre class="vael-sig"><code>getSecret?(key: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">unknown</span>;</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>key</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
const secret = snapshot.getSecret("secretAccessKey");
```

### S3ClientOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> S3ClientOptions {
  <span class="vael-tok-kw">readonly</span> bucket?: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> endpoint?: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> region?: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> accessKeyId?: <a class="vael-type-link" href="#s3secret">S3Secret</a>;
  <span class="vael-tok-kw">readonly</span> secretAccessKey?: <a class="vael-type-link" href="#s3secret">S3Secret</a>;
  <span class="vael-tok-kw">readonly</span> sessionToken?: <a class="vael-type-link" href="#s3secret">S3Secret</a>;
  <span class="vael-tok-kw">readonly</span> credentials?: <a class="vael-type-link" href="#s3credentials">S3Credentials</a> | <a class="vael-type-link" href="#s3credentialsprovider">S3CredentialsProvider</a>;
  <span class="vael-tok-kw">readonly</span> anonymous?: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">readonly</span> addressingStyle?: <a class="vael-type-link" href="#addressingstyle">AddressingStyle</a>;
  <span class="vael-tok-kw">readonly</span> virtualHostedStyle?: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">readonly</span> forcePathStyle?: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">readonly</span> requestPayer?: <a class="vael-type-link" href="#requestpayer">RequestPayer</a>;
  <span class="vael-tok-kw">readonly</span> checksumPolicy?: <a class="vael-type-link" href="#checksumpolicy">ChecksumPolicy</a>;
  <span class="vael-tok-kw">readonly</span> checksumAlgorithm?: <a class="vael-type-link" href="#checksumalgorithm">ChecksumAlgorithm</a>;
  <span class="vael-tok-kw">readonly</span> unsignedPayload?: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">readonly</span> allowInsecureHttp?: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">readonly</span> allowPrivateIps?: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">readonly</span> timeoutMs?: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> connectTimeoutMs?: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> maxReadBytes?: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> partSize?: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> multipartThreshold?: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> queueSize?: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> retry?: <span class="vael-tok-kw">number</span>;
}</code></pre>

Client construction options.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>bucket</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Default bucket; may be overridden per call.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>endpoint</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>S3 endpoint URL (e.g. <code>&quot;https://&lt;acct&gt;.r2.cloudflarestorage.com&quot;</code>, <code>&quot;http://127.0.0.1:9000&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>region</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>AWS region or provider region (<code>&quot;auto&quot;</code> for R2).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>accessKeyId</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#s3secret">S3Secret</a></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>secretAccessKey</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#s3secret">S3Secret</a></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>sessionToken</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#s3secret">S3Secret</a></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>credentials</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#s3credentials">S3Credentials</a> | <a class="vael-type-link" href="#s3credentialsprovider">S3CredentialsProvider</a></code></td><td>Static credentials object or refreshing provider function.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>anonymous</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Explicit unauthenticated public-bucket mode.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>addressingStyle</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#addressingstyle">AddressingStyle</a></code></td><td><code>&quot;auto&quot;</code> (default): virtual-hosted on AWS, path-style on custom endpoints.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>virtualHostedStyle</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Alias: <code>true</code> selects virtual-hosted, <code>false</code> path-style.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>forcePathStyle</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Force path-style addressing when <code>true</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>requestPayer</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#requestpayer">RequestPayer</a></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>checksumPolicy</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#checksumpolicy">ChecksumPolicy</a></code></td><td>Default <code>&quot;when-required&quot;</code> for broad provider compatibility.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>checksumAlgorithm</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#checksumalgorithm">ChecksumAlgorithm</a></code></td><td>Default checksum algorithm when sending checksums.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>unsignedPayload</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Sign <code>UNSIGNED-PAYLOAD</code> over HTTPS (default <code>true</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>allowInsecureHttp</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Explicit opt-in for <code>http://</code> endpoints. Default <code>false</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>allowPrivateIps</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Explicit opt-in for loopback/RFC1918/ULA endpoints. Default <code>false</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>timeoutMs</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Per-request timeout in milliseconds (default <code>30_000</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>connectTimeoutMs</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Connect timeout in milliseconds, applied to the transport connect timeout.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>maxReadBytes</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Buffered-read limit in bytes (default <code>67_108_864</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>partSize</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Multipart part size in bytes (default <code>8_388_608</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>multipartThreshold</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Multipart threshold in bytes (default <code>8_388_608</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>queueSize</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Upload concurrency knob (<code>1..=16</code>, default <code>4</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>retry</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Automatic retries for retryable failures (<code>0..=8</code>, default <code>2</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr></tbody></table></div>

### S3CallOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> S3CallOptions {
  <span class="vael-tok-kw">readonly</span> bucket?: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> signal?: AbortSignal;
  <span class="vael-tok-kw">readonly</span> requestPayer?: <a class="vael-type-link" href="#requestpayer">RequestPayer</a>;
  <span class="vael-tok-kw">readonly</span> versionId?: <span class="vael-tok-kw">string</span>;
}</code></pre>

Options shared by most calls.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>bucket</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>signal</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">AbortSignal</code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>requestPayer</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#requestpayer">RequestPayer</a></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>versionId</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr></tbody></table></div>

### S3ReadOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> S3ReadOptions <span class="vael-tok-kw">extends</span> <a class="vael-type-link" href="#s3calloptions">S3CallOptions</a> {
  <span class="vael-tok-kw">readonly</span> maxBytes?: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> ifMatch?: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> ifNoneMatch?: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> ifModifiedSince?: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> ifUnmodifiedSince?: <span class="vael-tok-kw">string</span>;
}</code></pre>

Options for buffered reads.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>maxBytes</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>ifMatch</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>ifNoneMatch</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>ifModifiedSince</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><code>If-Modified-Since</code> precondition (HTTP-date string).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>ifUnmodifiedSince</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><code>If-Unmodified-Since</code> precondition (HTTP-date string).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr></tbody></table></div>

### S3WriteOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> S3WriteOptions <span class="vael-tok-kw">extends</span> <a class="vael-type-link" href="#s3calloptions">S3CallOptions</a> {
  <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">type</span>?: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> contentDisposition?: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> contentEncoding?: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> cacheControl?: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> acl?: <a class="vael-type-link" href="#s3acl">S3Acl</a>;
  <span class="vael-tok-kw">readonly</span> storageClass?: <a class="vael-type-link" href="#s3storageclass">S3StorageClass</a>;
  <span class="vael-tok-kw">readonly</span> metadata?: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span>&gt;;
  <span class="vael-tok-kw">readonly</span> ifMatch?: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> ifNoneMatch?: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> partSize?: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> queueSize?: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> multipartThreshold?: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> checksumAlgorithm?: <a class="vael-type-link" href="#checksumalgorithm">ChecksumAlgorithm</a>;
}</code></pre>

Options for writes.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>type</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>contentDisposition</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>contentEncoding</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>cacheControl</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>acl</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#s3acl">S3Acl</a></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>storageClass</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#s3storageclass">S3StorageClass</a></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>metadata</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span>&gt;</code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>ifMatch</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>ifNoneMatch</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>partSize</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>queueSize</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>multipartThreshold</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>checksumAlgorithm</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#checksumalgorithm">ChecksumAlgorithm</a></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr></tbody></table></div>

### S3WriterOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> S3WriterOptions <span class="vael-tok-kw">extends</span> <a class="vael-type-link" href="#s3writeoptions">S3WriteOptions</a> {
  <span class="vael-tok-kw">readonly</span> abortOnDispose?: <span class="vael-tok-kw">boolean</span>;
}</code></pre>

Options for the streaming multipart writer.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>abortOnDispose</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Abort the multipart upload on dispose if <code>end()</code> has not succeeded (default <code>true</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr></tbody></table></div>

### S3PresignOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> S3PresignOptions {
  <span class="vael-tok-kw">readonly</span> bucket?: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> method?: <span class="vael-tok-str">&quot;GET&quot;</span> | <span class="vael-tok-str">&quot;HEAD&quot;</span> | <span class="vael-tok-str">&quot;PUT&quot;</span> | <span class="vael-tok-str">&quot;DELETE&quot;</span>;
  <span class="vael-tok-kw">readonly</span> expiresIn?: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">type</span>?: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> contentDisposition?: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> acl?: <a class="vael-type-link" href="#s3acl">S3Acl</a>;
  <span class="vael-tok-kw">readonly</span> responseContentType?: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> responseContentDisposition?: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> versionId?: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> query?: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span>&gt;;
}</code></pre>

Options for presigning.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>bucket</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>method</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;GET&quot;</span> | <span class="vael-tok-str">&quot;HEAD&quot;</span> | <span class="vael-tok-str">&quot;PUT&quot;</span> | <span class="vael-tok-str">&quot;DELETE&quot;</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>expiresIn</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Expiry in seconds (<code>1..=604_800</code>, default <code>3600</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>type</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>contentDisposition</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>acl</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#s3acl">S3Acl</a></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>responseContentType</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>responseContentDisposition</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>versionId</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>query</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span>&gt;</code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr></tbody></table></div>

### S3Stat

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> S3Stat {
  <span class="vael-tok-kw">readonly</span> key: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> size: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> etag: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> lastModified: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date" target="_blank" rel="noopener">Date</a>;
  <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">type</span>: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> versionId?: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> storageClass?: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> checksums: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#partialtype" target="_blank" rel="noopener">Partial</a>&lt;<a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<a class="vael-type-link" href="#checksumalgorithm">ChecksumAlgorithm</a>, <span class="vael-tok-kw">string</span>&gt;&gt;;
  <span class="vael-tok-kw">readonly</span> metadata: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#readonlytype" target="_blank" rel="noopener">Readonly</a>&lt;<a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span>&gt;&gt;;
}</code></pre>

`HeadObject` result.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>key</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>size</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>etag</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>lastModified</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date" target="_blank" rel="noopener">Date</a></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>type</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>versionId</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>storageClass</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>checksums</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#partialtype" target="_blank" rel="noopener">Partial</a>&lt;<a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<a class="vael-type-link" href="#checksumalgorithm">ChecksumAlgorithm</a>, <span class="vael-tok-kw">string</span>&gt;&gt;</code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>metadata</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#readonlytype" target="_blank" rel="noopener">Readonly</a>&lt;<a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span>&gt;&gt;</code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr></tbody></table></div>

### S3WriteResult

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> S3WriteResult {
  <span class="vael-tok-kw">readonly</span> key: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> bucket: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> etag: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> size: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> versionId?: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> checksum?: { <span class="vael-tok-kw">readonly</span> algorithm: <a class="vael-type-link" href="#checksumalgorithm">ChecksumAlgorithm</a>; <span class="vael-tok-kw">readonly</span> value: <span class="vael-tok-kw">string</span> };
}</code></pre>

Successful write result.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>key</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>bucket</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>etag</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>size</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>versionId</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>checksum</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">{ <span class="vael-tok-kw">readonly</span> algorithm: <a class="vael-type-link" href="#checksumalgorithm">ChecksumAlgorithm</a>; <span class="vael-tok-kw">readonly</span> value: <span class="vael-tok-kw">string</span> }</code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr></tbody></table></div>

### S3CopyOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> S3CopyOptions <span class="vael-tok-kw">extends</span> <a class="vael-type-link" href="#s3calloptions">S3CallOptions</a> {
  <span class="vael-tok-kw">readonly</span> sourceBucket?: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> sourceKey?: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> sourceVersionId?: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> metadataDirective?: <span class="vael-tok-str">&quot;COPY&quot;</span> | <span class="vael-tok-str">&quot;REPLACE&quot;</span>;
  <span class="vael-tok-kw">readonly</span> metadata?: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span>&gt;;
  <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">type</span>?: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> storageClass?: <a class="vael-type-link" href="#s3storageclass">S3StorageClass</a>;
  <span class="vael-tok-kw">readonly</span> acl?: <a class="vael-type-link" href="#s3acl">S3Acl</a>;
}</code></pre>

Options for `CopyObject`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>sourceBucket</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>sourceKey</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>sourceVersionId</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>metadataDirective</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;COPY&quot;</span> | <span class="vael-tok-str">&quot;REPLACE&quot;</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>metadata</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span>&gt;</code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>type</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>storageClass</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#s3storageclass">S3StorageClass</a></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>acl</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#s3acl">S3Acl</a></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr></tbody></table></div>

### S3CopyResult

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> S3CopyResult {
  <span class="vael-tok-kw">readonly</span> etag: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> lastModified?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date" target="_blank" rel="noopener">Date</a>;
  <span class="vael-tok-kw">readonly</span> versionId?: <span class="vael-tok-kw">string</span>;
}</code></pre>

Successful copy result.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>etag</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>lastModified</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date" target="_blank" rel="noopener">Date</a></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>versionId</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr></tbody></table></div>

### S3ListOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> S3ListOptions <span class="vael-tok-kw">extends</span> <a class="vael-type-link" href="#s3calloptions">S3CallOptions</a> {
  <span class="vael-tok-kw">readonly</span> prefix?: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> delimiter?: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> startAfter?: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> continuationToken?: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> maxKeys?: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> fetchOwner?: <span class="vael-tok-kw">boolean</span>;
}</code></pre>

Options for one `ListObjectsV2` page.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>prefix</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>delimiter</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>startAfter</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>continuationToken</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>maxKeys</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><code>1..=1000</code> (default <code>1000</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>fetchOwner</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr></tbody></table></div>

### S3ObjectSummary

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> S3ObjectSummary {
  <span class="vael-tok-kw">readonly</span> key: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> size: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> etag: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> lastModified: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date" target="_blank" rel="noopener">Date</a>;
  <span class="vael-tok-kw">readonly</span> storageClass?: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> owner?: { <span class="vael-tok-kw">readonly</span> id?: <span class="vael-tok-kw">string</span>; <span class="vael-tok-kw">readonly</span> displayName?: <span class="vael-tok-kw">string</span> };
}</code></pre>

One listed object.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>key</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>size</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>etag</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>lastModified</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date" target="_blank" rel="noopener">Date</a></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>storageClass</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>owner</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">{ <span class="vael-tok-kw">readonly</span> id?: <span class="vael-tok-kw">string</span>; <span class="vael-tok-kw">readonly</span> displayName?: <span class="vael-tok-kw">string</span> }</code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr></tbody></table></div>

### S3ListResult

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> S3ListResult {
  <span class="vael-tok-kw">readonly</span> name: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> prefix?: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> delimiter?: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> maxKeys: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> keyCount: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> isTruncated: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">readonly</span> nextContinuationToken?: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> contents: <span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#s3objectsummary">S3ObjectSummary</a>[];
  <span class="vael-tok-kw">readonly</span> commonPrefixes: <span class="vael-tok-kw">readonly</span> { <span class="vael-tok-kw">readonly</span> prefix: <span class="vael-tok-kw">string</span> }[];
}</code></pre>

One `ListObjectsV2` page.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>name</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>prefix</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>delimiter</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>maxKeys</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>keyCount</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>isTruncated</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>nextContinuationToken</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>contents</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <a class="vael-type-link" href="#s3objectsummary">S3ObjectSummary</a>[]</code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>commonPrefixes</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> { <span class="vael-tok-kw">readonly</span> prefix: <span class="vael-tok-kw">string</span> }[]</code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr></tbody></table></div>

### S3DeleteManyOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> S3DeleteManyOptions <span class="vael-tok-kw">extends</span> <a class="vael-type-link" href="#s3calloptions">S3CallOptions</a> {
  <span class="vael-tok-kw">readonly</span> quiet?: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">readonly</span> sequentialFallback?: <span class="vael-tok-kw">boolean</span>;
}</code></pre>

Options for `DeleteObjects`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>quiet</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>sequentialFallback</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Single-key <code>DeleteObject</code> fallback loop (e.g. for GCS HMAC).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr></tbody></table></div>

### S3DeleteManyResult

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> S3DeleteManyResult {
  <span class="vael-tok-kw">readonly</span> deleted: <span class="vael-tok-kw">readonly</span> {
      <span class="vael-tok-kw">readonly</span> key: <span class="vael-tok-kw">string</span>;
      <span class="vael-tok-kw">readonly</span> versionId?: <span class="vael-tok-kw">string</span>;
      <span class="vael-tok-kw">readonly</span> deleteMarker?: <span class="vael-tok-kw">boolean</span>;
    }[];
  <span class="vael-tok-kw">readonly</span> errors: <span class="vael-tok-kw">readonly</span> { <span class="vael-tok-kw">readonly</span> key: <span class="vael-tok-kw">string</span>; <span class="vael-tok-kw">readonly</span> code: <span class="vael-tok-kw">string</span>; <span class="vael-tok-kw">readonly</span> message: <span class="vael-tok-kw">string</span> }[];
}</code></pre>

`DeleteObjects` result with per-key errors in-band.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>deleted</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> {
      <span class="vael-tok-kw">readonly</span> key: <span class="vael-tok-kw">string</span>;
      <span class="vael-tok-kw">readonly</span> versionId?: <span class="vael-tok-kw">string</span>;
      <span class="vael-tok-kw">readonly</span> deleteMarker?: <span class="vael-tok-kw">boolean</span>;
    }[]</code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr><tr><td><code>errors</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> { <span class="vael-tok-kw">readonly</span> key: <span class="vael-tok-kw">string</span>; <span class="vael-tok-kw">readonly</span> code: <span class="vael-tok-kw">string</span>; <span class="vael-tok-kw">readonly</span> message: <span class="vael-tok-kw">string</span> }[]</code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.19</span></td></tr></tbody></table></div>

## Type Aliases

### S3ErrorCode

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> S3ErrorCode =
  | <span class="vael-tok-str">&quot;VAEL_S3_INVALID_OPTION&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_S3_AUTH&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_S3_NOT_FOUND&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_S3_ACCESS_DENIED&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_S3_PRECONDITION&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_S3_CONFLICT&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_S3_FORBIDDEN&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_S3_RATE_LIMITED&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_S3_HTTP_STATUS&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_S3_SSRF_BLOCKED&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_S3_INSECURE_TRANSPORT&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_S3_DNS_TIMEOUT&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_S3_TIMEOUT&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_S3_NETWORK&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_S3_ABORTED&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_S3_LIMIT&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_S3_SERVICE&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_S3_BODY_TOO_LARGE&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_S3_MALFORMED_RESPONSE&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_S3_CHECKSUM_MISMATCH&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_S3_MULTIPART&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_S3_INVALID_UTF8&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_S3_INVALID_JSON&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_S3_CLOSED&quot;</span>;</code></pre>

Stable machine-readable `VAEL_S3_*` error codes exposed on `S3Error.code`.

### AddressingStyle

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> AddressingStyle = <span class="vael-tok-str">&quot;auto&quot;</span> | <span class="vael-tok-str">&quot;path&quot;</span> | <span class="vael-tok-str">&quot;virtual-hosted&quot;</span>;</code></pre>

Addressing strategy for bucket/key URLs.

### ChecksumAlgorithm

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> ChecksumAlgorithm = <span class="vael-tok-str">&quot;sha256&quot;</span> | <span class="vael-tok-str">&quot;crc32&quot;</span> | <span class="vael-tok-str">&quot;crc32c&quot;</span>;</code></pre>

Supported object checksum algorithms.

### ChecksumPolicy

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> ChecksumPolicy = <span class="vael-tok-str">&quot;when-required&quot;</span> | <span class="vael-tok-str">&quot;always&quot;</span>;</code></pre>

Whether checksums are sent unless explicitly requested per write.

### RequestPayer

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> RequestPayer = <span class="vael-tok-str">&quot;requester&quot;</span>;</code></pre>

Requester-pays marker.

### S3Acl

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> S3Acl =
  | <span class="vael-tok-str">&quot;private&quot;</span>
  | <span class="vael-tok-str">&quot;public-read&quot;</span>
  | <span class="vael-tok-str">&quot;public-read-write&quot;</span>
  | <span class="vael-tok-str">&quot;authenticated-read&quot;</span>
  | <span class="vael-tok-str">&quot;aws-exec-read&quot;</span>
  | <span class="vael-tok-str">&quot;bucket-owner-read&quot;</span>
  | <span class="vael-tok-str">&quot;bucket-owner-full-control&quot;</span>;</code></pre>

Canned ACL values accepted by S3-compatible providers.

### S3StorageClass

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> S3StorageClass =
  | <span class="vael-tok-str">&quot;STANDARD&quot;</span>
  | <span class="vael-tok-str">&quot;STANDARD_IA&quot;</span>
  | <span class="vael-tok-str">&quot;ONEZONE_IA&quot;</span>
  | <span class="vael-tok-str">&quot;INTELLIGENT_TIERING&quot;</span>
  | <span class="vael-tok-str">&quot;GLACIER&quot;</span>
  | <span class="vael-tok-str">&quot;DEEP_ARCHIVE&quot;</span>
  | <span class="vael-tok-str">&quot;GLACIER_IR&quot;</span>
  | <span class="vael-tok-str">&quot;REDUCED_REDUNDANCY&quot;</span>
  | <span class="vael-tok-kw">string</span>;</code></pre>

Storage class label (provider spellings pass through).

### S3Secret

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> S3Secret = <span class="vael-tok-kw">string</span> | { reveal(): <span class="vael-tok-kw">string</span> };</code></pre>

A secret string or a redacted secret holder that can reveal one.

### S3CredentialsProvider

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> S3CredentialsProvider = () =&gt; <a class="vael-type-link" href="#s3credentials">S3Credentials</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#s3credentials">S3Credentials</a>&gt;;</code></pre>

Refreshing credential provider. May be sync or async; async results
are awaited by async methods. Synchronous (`*Sync`) methods call the
provider directly and throw `VAEL_S3_INVALID_OPTION` if it returns a
Promise.

### S3WriteInput

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> S3WriteInput =
  | <span class="vael-tok-kw">string</span>
  | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>
  | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a>
  | Blob
  | ReadableStream&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;;</code></pre>

Accepted write payloads.

## Constants

### DEFAULT_MULTIPART_THRESHOLD_BYTES

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> DEFAULT_MULTIPART_THRESHOLD_BYTES: <span class="vael-tok-num">8388608</span>;</code></pre>

Default multipart upload threshold in bytes (8 MiB).

### DEFAULT_PART_SIZE_BYTES

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> DEFAULT_PART_SIZE_BYTES: <span class="vael-tok-num">8388608</span>;</code></pre>

Default multipart part size in bytes (8 MiB).

### MAX_PART_COUNT

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> MAX_PART_COUNT: <span class="vael-tok-num">10000</span>;</code></pre>

Maximum number of parts in one multipart upload.

### DEFAULT_MAX_READ_BYTES

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> DEFAULT_MAX_READ_BYTES: <span class="vael-tok-num">67108864</span>;</code></pre>

Default buffered-read limit in bytes (64 MiB).

### DEFAULT_MAX_KEYS

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.19</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> DEFAULT_MAX_KEYS: <span class="vael-tok-num">1000</span>;</code></pre>

Default `max-keys` for a single list page.
