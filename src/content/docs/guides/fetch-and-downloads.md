---
title: "HTTP Requests & File Downloads (vael:fetch)"
description: Practical guide to SSRF-hardened API calls with fetch/fetchSync, FetchError handling, and atomic SHA-256 verified streaming downloads with download/downloadSync in vael:fetch.
---

[`vael:fetch`](/modules/vael-fetch/) provides an outbound HTTP/HTTPS client (`fetch`, `fetchSync`) and a streaming atomic file downloader (`download`, `downloadSync`). Neither `fetch` nor any Web global is installed on `globalThis` — import explicitly from `"vael:fetch"`.

:::note[Release Scope & `vjs` / `vjs-lite` Parity]
In `v0.0.0-alpha.15`, `vael:fetch` is gated by the default `vael-fetch` Cargo feature on native runtimes and is not available on `wasm32`.

Native alpha.14 also enables streaming WHATWG global `fetch` / `Headers` / `Request` / `Response` without `--node-globals`. Global `fetch` permits private and loopback endpoints. It does **not** inherit `vael:fetch`'s SSRF-hardened defaults or atomic download/progress extensions. The examples below explicitly import `vael:fetch`; keep that import when those protections are required.

- **Both `vjs` (V8) and native `vjs-lite` (QuickJS):** Expose the full async and sync surface — async `fetch()`, async `download()` (with `AbortSignal` and `onProgress`), sync `fetchSync()`, sync `downloadSync()`, and `FetchError`. On `vjs-lite`, async requests run via the zero-Tokio `HostReactor` + `ureq` + `rustls` (zero Tokio/Hyper).
:::

## 1. JSON API Requests (`fetch` / `fetchSync`)

`FetchOptions` includes built-in ergonomics for JSON payloads (`json`), URL-encoded query parameters (`query`), bearer authentication (`bearerToken`), timeouts (`timeoutMs`), and response size bounds (`maxResponseBytes`):

```ts
import { fetch, FetchError } from "vael:fetch";

interface ReleaseAsset {
  readonly id: number;
  readonly tag_name: string;
}

const res = await fetch("https://api.example.com/v1/releases", {
  method: "GET",
  query: { per_page: "10", target: "linux-amd64" },
  bearerToken: "tok_example_from_env",
  timeoutMs: 10_000,
  maxResponseBytes: 4 * 1024 * 1024, // 4 MiB (default 16 MiB, max 256 MiB)
});

if (!res.ok) {
  throw new Error(`API returned HTTP ${res.status} ${res.statusText}`);
}

const releases = res.json<ReleaseAsset[]>();
console.log("Latest tag:", releases[0]?.tag_name);
console.log("Rate limit remaining:", res.header("x-ratelimit-remaining"));
```

For `POST` / `PUT` / `PATCH` JSON requests, pass `json`: `vael:fetch` serializes the payload and sets `Content-Type: application/json; charset=utf-8` automatically when no explicit `Content-Type` header is provided. Specifying both `body` and `json` throws `FetchError` with `code === "VAEL_FETCH_INVALID_OPTION"`.

```ts
import { fetchSync } from "vael:fetch";

// Runs identically in both vjs and vjs-lite
const created = fetchSync("https://api.example.com/v1/events", {
  method: "POST",
  json: { event: "deploy", revision: "a1b2c3d" },
  headers: { "x-idempotency-key": "deploy-001" },
  timeoutMs: 5_000,
});

console.log(created.status, created.redirected, created.url);
```

### Handling `FetchResponse` Safely

- `res.ok` is `true` for `200..=299`. Note that `fetch()` and `fetchSync()` **return** non-2xx responses rather than throwing (unlike `download()`, which rejects on non-2xx).
- `res.text()` decodes strict UTF-8 and throws `FetchError` (`"VAEL_FETCH_INVALID_UTF8"`) on invalid byte sequences.
- `res.json<T>()` throws `FetchError` (`"VAEL_FETCH_INVALID_JSON"`) on malformed JSON.
- `res.header(name)` performs a case-insensitive lookup for the first header value; `res.headerValues(name)` returns all values (useful for multi-value headers like `set-cookie`).
- `res.bytes()` returns a defensive copy of `res.body`.

## 2. SSRF Protection & Redirect Credential Hygiene

`vael:fetch` is hardened by default against Server-Side Request Forgery (SSRF) and credential leaks:

1. **Private IP blocking by default (`allowPrivateIps: false`):** Loopback (`127.0.0.0/8`, `::1`), RFC 1918 private ranges (`10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`), link-local (`169.254.0.0/16`, `fe80::/10`), cloud-metadata endpoints (`169.254.169.254`), and IPv4-mapped IPv6 equivalents are rejected with `FetchError` (`"VAEL_FETCH_SSRF_BLOCKED"`). This check applies to the initial URL **and every redirect target**.
   - Opt in explicitly via `allowPrivateIps: true` only when intentionally calling an internal or local service (such as `http://127.0.0.1:8080`).
2. **No embedded URL credentials:** URLs containing `user:pass@host` are rejected with `"VAEL_FETCH_INVALID_URL"`.
3. **Cross-origin redirect stripping:** If a request follows a `301`/`302`/`303`/`307`/`308` redirect to a different `(scheme, host, port)` origin, `Authorization` (including `bearerToken`) and `Cookie` headers are automatically stripped before contacting the new origin.
4. **Redacted errors:** `FetchError.message` and `FetchError.url` strip query strings, embedded credentials, bearer tokens, and sensitive header values.

### `FetchErrorCode` Reference

| Error Code                                            | Trigger                                                                                                      |
|-------------------------------------------------------|--------------------------------------------------------------------------------------------------------------|
| `VAEL_FETCH_INVALID_URL`                              | Non-`http:`/`https:` URL, malformed URL, or embedded userinfo.                                               |
| `VAEL_FETCH_INVALID_OPTION`                           | Invalid `timeoutMs`, `maxRedirects`, `maxBytes`, `body`+`json` conflict, or `body` on `GET`/`HEAD`.          |
| `VAEL_FETCH_SSRF_BLOCKED`                             | Target or redirect resolved to a private/loopback/link-local/metadata IP while `allowPrivateIps` is `false`. |
| `VAEL_FETCH_DNS_TIMEOUT`                              | DNS resolution exceeded timeout.                                                                             |
| `VAEL_FETCH_TIMEOUT`                                  | Overall request or download deadline (`timeoutMs`) expired.                                                  |
| `VAEL_FETCH_TOO_MANY_REDIRECTS`                       | Redirect chain exceeded `maxRedirects` (default `10`, max `20`).                                             |
| `VAEL_FETCH_BODY_TOO_LARGE`                           | Response exceeded `maxResponseBytes` or download exceeded `maxBytes`.                                        |
| `VAEL_FETCH_HTTP_STATUS`                              | Non-2xx status code during `download()` / `downloadSync()` (`err.status` is set).                            |
| `VAEL_FETCH_CHECKSUM_MISMATCH`                        | Downloaded bytes did not match `expectedSha256` (temp file is deleted, `destPath` untouched).                |
| `VAEL_FETCH_ALREADY_EXISTS`                           | `destPath` already exists and `overwrite` is `false` (default).                                              |
| `VAEL_FETCH_NETWORK` / `VAEL_FETCH_IO`                | Transport/TLS failure or destination directory / atomic rename failure.                                      |
| `VAEL_FETCH_INVALID_UTF8` / `VAEL_FETCH_INVALID_JSON` | Strict UTF-8 or JSON decode failure in `res.text()` / `res.json()`.                                          |

```ts
import { fetch, FetchError } from "vael:fetch";

try {
  await fetch("http://169.254.169.254/latest/meta-data/");
} catch (err) {
  if (err instanceof FetchError && err.code === "VAEL_FETCH_SSRF_BLOCKED") {
    console.error("Blocked private target:", err.url);
  } else {
    throw err;
  }
}
```

## 3. Streaming Atomic SHA-256 Downloads (`download` / `downloadSync`)

Use `download()` or `downloadSync()` (both run on `vjs` and native `vjs-lite`) instead of buffering large files in memory:

- Streams directly to a sibling temporary file in the destination directory (so `destPath` never sees partial bytes).
- Rejects non-2xx HTTP statuses with `VAEL_FETCH_HTTP_STATUS` without creating or modifying `destPath`.
- Enforces `maxBytes` (default `256 MiB`, max `4 GiB`) while streaming.
- Computes SHA-256 incrementally and checks `expectedSha256` (64-char ASCII hex) in constant time **before** atomically renaming the temporary file into `destPath`.
- Reports incremental progress via `onProgress({ bytesWritten, totalBytes })`.
- Fails closed with `VAEL_FETCH_ALREADY_EXISTS` unless `overwrite: true` is set.

```ts
import { download } from "vael:fetch";

// Replace with the 64-char SHA-256 digest for this archive from the release's SHA256SUMS.txt.
const expectedSha256 = "<64-char-hex-digest-from-SHA256SUMS.txt>";

const result = await download(
  "https://github.com/neotales/vaeljs/releases/download/v0.0.0-alpha.15/vjs-v0.0.0-alpha.15-linux-amd64.tar.gz",
  "./artifacts/vjs-v0.0.0-alpha.15-linux-amd64.tar.gz",
  {
    expectedSha256,
    maxBytes: 128 * 1024 * 1024, // 128 MiB cap
    timeoutMs: 120_000,
    overwrite: true,
    onProgress({ bytesWritten, totalBytes }) {
      const pct = totalBytes ? `${Math.round((bytesWritten / totalBytes) * 100)}%` : `${bytesWritten} B`;
      console.log(`Downloading: ${pct}`);
    },
  },
);

console.log(`Saved ${result.bytesWritten} bytes to ${result.path} (sha256: ${result.sha256})`);
```

## 4. Synchronous Scripts (`fetchSync` & `downloadSync`)

For synchronous scripts (or scripts without `async`/`await`), import `fetchSync` and `downloadSync`:

```ts
import { downloadSync, fetchSync } from "vael:fetch";

const meta = fetchSync("https://example.com/manifest.json", { timeoutMs: 5_000 }).json<{
  url: string;
  sha256: string;
}>();

const dl = downloadSync(meta.url, "./bundle.tar.gz", {
  expectedSha256: meta.sha256,
  overwrite: true,
});

console.log("Verified:", dl.path, dl.sha256);
```

See the full [`vael:fetch` API Reference](/modules/vael-fetch/) for every interface and option.
