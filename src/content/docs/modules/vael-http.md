---
title: "vael:http"
description: "Go-style HTTP/1.1 server, ServeMux router, middleware, and immutable request/response types."
---

Go-style HTTP/1.1 server, ServeMux router, middleware, and immutable request/response types.

Available in the `vjs` (`vaeljs`) runtime only; absent in `vjs-lite`.
Provides Go 1.22+ `ServeMux` pattern routing, composable middleware,
immutable `HttpRequest` / `HttpResponse` objects, zero-socket `.fetch()`
dispatch, and a `hyper` / `tokio` HTTP/1.1 server via `serve()`.

<div class="vael-api-header-card">
  <div class="vael-api-header-row">
    <span class="vael-api-spec"><code>import ... from "vael:http"</code></span>
    <div class="vael-api-pills"><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span> <span class="vael-pill vael-pill-v8">vjs (V8)</span></div>
  </div>
  <div class="vael-api-feature"><strong>Cargo feature:</strong> <code>vael-http</code> (enabled by default in <code>vaeljs-core</code>; absent in <code>vaeljs-lite-core</code>)</div>

</div>

## Example

```ts
import { createRouter, json, recover, requestId } from "vael:http";

const router = createRouter();
router.use(recover(), requestId());
router.get("/users/{id}", (req) => {
  return json({ id: req.param("id") });
});

const res = await router.fetch("/users/42");
console.log(res.status, res.json());
```

<div class="vael-api-toc">
<div class="vael-api-toc-title">API Symbols</div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Functions (24)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#createrouter"><div class="vael-api-toc-name"><code>createRouter</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Create a new <code>ServeMux</code> router instance.</div></a>
<a class="vael-api-toc-item" href="#response"><div class="vael-api-toc-name"><code>response</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Create an immutable <code>HttpResponse</code>.</div></a>
<a class="vael-api-toc-item" href="#json"><div class="vael-api-toc-name"><code>json</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Create an immutable JSON <code>HttpResponse</code> (<code>content-type: application/json; charset=utf-8</code>).</div></a>
<a class="vael-api-toc-item" href="#html"><div class="vael-api-toc-name"><code>html</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Create an immutable HTML <code>HttpResponse</code> (<code>content-type: text/html; charset=utf-8</code>).</div></a>
<a class="vael-api-toc-item" href="#text"><div class="vael-api-toc-name"><code>text</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Create an immutable plain-text <code>HttpResponse</code> (<code>content-type: text/plain; charset=utf-8</code>).</div></a>
<a class="vael-api-toc-item" href="#redirect"><div class="vael-api-toc-name"><code>redirect</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Create an immutable redirect <code>HttpResponse</code> (default <code>302</code>).</div></a>
<a class="vael-api-toc-item" href="#nocontent"><div class="vael-api-toc-name"><code>noContent</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Create an immutable <code>204 No Content</code> <code>HttpResponse</code>.</div></a>
<a class="vael-api-toc-item" href="#setcookie"><div class="vael-api-toc-name"><code>setCookie</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Return a new <code>HttpResponse</code> with an RFC 6265 / CRLF-safe <code>Set-Cookie</code> header appended.</div></a>
<a class="vael-api-toc-item" href="#httperror"><div class="vael-api-toc-name"><code>httpError</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Construct an <code>HttpError</code>.</div></a>
<a class="vael-api-toc-item" href="#badrequest"><div class="vael-api-toc-name"><code>badRequest</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Construct a <code>400 Bad Request</code> <code>HttpError</code>.</div></a>
<a class="vael-api-toc-item" href="#unauthorized"><div class="vael-api-toc-name"><code>unauthorized</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Construct a <code>401 Unauthorized</code> <code>HttpError</code>.</div></a>
<a class="vael-api-toc-item" href="#forbidden"><div class="vael-api-toc-name"><code>forbidden</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Construct a <code>403 Forbidden</code> <code>HttpError</code>.</div></a>
<a class="vael-api-toc-item" href="#notfound"><div class="vael-api-toc-name"><code>notFound</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Construct a <code>404 Not Found</code> <code>HttpError</code>.</div></a>
<a class="vael-api-toc-item" href="#conflict"><div class="vael-api-toc-name"><code>conflict</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Construct a <code>409 Conflict</code> <code>HttpError</code>.</div></a>
<a class="vael-api-toc-item" href="#methodnotallowed"><div class="vael-api-toc-name"><code>methodNotAllowed</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Construct a <code>405 Method Not Allowed</code> <code>HttpError</code> with optional <code>Allow</code> methods.</div></a>
<a class="vael-api-toc-item" href="#recover"><div class="vael-api-toc-name"><code>recover</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Middleware that converts <code>HttpError</code> to its response and unexpected throws to <code>500</code>.</div></a>
<a class="vael-api-toc-item" href="#requestid"><div class="vael-api-toc-name"><code>requestId</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Middleware that propagates or generates a safe <code>x-request-id</code> on <code>ctx.state.requestId</code> and the response.</div></a>
<a class="vael-api-toc-item" href="#logger"><div class="vael-api-toc-name"><code>logger</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Middleware that logs request method, path, status, and duration.</div></a>
<a class="vael-api-toc-item" href="#securityheaders"><div class="vael-api-toc-name"><code>securityHeaders</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Middleware that attaches <code>x-content-type-options</code>, <code>x-frame-options</code>, and <code>referrer-policy</code> defaults.</div></a>
<a class="vael-api-toc-item" href="#cors"><div class="vael-api-toc-name"><code>cors</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Middleware that handles CORS preflight requests and <code>Access-Control-*</code> response headers.</div></a>
<a class="vael-api-toc-item" href="#compose"><div class="vael-api-toc-name"><code>compose</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Compose middleware functions left-to-right into a single <code>Middleware</code>.</div></a>
<a class="vael-api-toc-item" href="#serve"><div class="vael-api-toc-name"><code>serve</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Start a live HTTP/1.1 server backed by <code>hyper</code> and <code>tokio::net::TcpListener</code>.</div></a>
<a class="vael-api-toc-item" href="#parsecookies"><div class="vael-api-toc-name"><code>parseCookies</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Parse an HTTP <code>Cookie</code> request header into <code>{ name: value }</code> pairs.</div></a>
<a class="vael-api-toc-item" href="#formatsetcookie"><div class="vael-api-toc-name"><code>formatSetCookie</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Format and validate an RFC 6265 / CRLF-safe <code>Set-Cookie</code> header value.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Classes (4)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#httprequest"><div class="vael-api-toc-name"><code>HttpRequest</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Immutable incoming HTTP request passed to handlers and middleware.</div></a>
<a class="vael-api-toc-item" href="#httpresponse"><div class="vael-api-toc-name"><code>HttpResponse</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Immutable HTTP response descriptor returned by handlers and response builders.</div></a>
<a class="vael-api-toc-item" href="#httperror-1"><div class="vael-api-toc-name"><code>HttpError</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Structured HTTP error converted into an HTTP response by <code>ServeMux</code> and <code>recover()</code>.</div></a>
<a class="vael-api-toc-item" href="#servemux"><div class="vael-api-toc-name"><code>ServeMux</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Go 1.22+ <code>ServeMux</code>-style HTTP router with middleware, route groups, traversal-safe static file serving, and zero-socket <code>.fetch()</code> testing.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Interfaces (16)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#queryparams"><div class="vael-api-toc-name"><code>QueryParams</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Read-only URL query or <code>application/x-www-form-urlencoded</code> parameter bag.</div></a>
<a class="vael-api-toc-item" href="#abortsignallike"><div class="vael-api-toc-name"><code>AbortSignalLike</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Minimal abort-signal contract accepted by <code>serve({ signal })</code>.</div></a>
<a class="vael-api-toc-item" href="#responseinit"><div class="vael-api-toc-name"><code>ResponseInit</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Options accepted by <code>response</code>, <code>json</code>, <code>html</code>, <code>text</code>, and <code>noContent</code>.</div></a>
<a class="vael-api-toc-item" href="#setcookieoptions"><div class="vael-api-toc-name"><code>SetCookieOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Options accepted by <code>setCookie</code> and <code>formatSetCookie</code>.</div></a>
<a class="vael-api-toc-item" href="#requestcontext"><div class="vael-api-toc-name"><code>RequestContext</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Per-request context passed alongside <code>HttpRequest</code> to handlers and middleware.</div></a>
<a class="vael-api-toc-item" href="#staticoptions"><div class="vael-api-toc-name"><code>StaticOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Options accepted by <code>ServeMux.static(urlPrefix, rootDir, options)</code>.</div></a>
<a class="vael-api-toc-item" href="#fetchinput"><div class="vael-api-toc-name"><code>FetchInput</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Request input accepted by <code>ServeMux.fetch(input, init)</code>.</div></a>
<a class="vael-api-toc-item" href="#fetchinit"><div class="vael-api-toc-name"><code>FetchInit</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Request init overrides accepted by <code>ServeMux.fetch(input, init)</code>.</div></a>
<a class="vael-api-toc-item" href="#recoveroptions"><div class="vael-api-toc-name"><code>RecoverOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Options accepted by <code>recover()</code>.</div></a>
<a class="vael-api-toc-item" href="#requestidoptions"><div class="vael-api-toc-name"><code>RequestIdOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Options accepted by <code>requestId()</code>.</div></a>
<a class="vael-api-toc-item" href="#logentry"><div class="vael-api-toc-name"><code>LogEntry</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Structured request log record passed to <code>logger({ sink })</code>.</div></a>
<a class="vael-api-toc-item" href="#loggeroptions"><div class="vael-api-toc-name"><code>LoggerOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Options accepted by <code>logger()</code>.</div></a>
<a class="vael-api-toc-item" href="#securityheadersoptions"><div class="vael-api-toc-name"><code>SecurityHeadersOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Options accepted by <code>securityHeaders()</code>.</div></a>
<a class="vael-api-toc-item" href="#corsoptions"><div class="vael-api-toc-name"><code>CorsOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Options accepted by <code>cors()</code>.</div></a>
<a class="vael-api-toc-item" href="#serveoptions"><div class="vael-api-toc-name"><code>ServeOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Options accepted by <code>serve(options, handlerOrMux)</code>.</div></a>
<a class="vael-api-toc-item" href="#server"><div class="vael-api-toc-name"><code>Server</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Running HTTP/1.1 server handle returned by <code>serve()</code>.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Type Aliases (5)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#headersinit"><div class="vael-api-toc-name"><code>HeadersInit</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">HTTP header collection input: either a plain object or ordered <code>[name, value]</code> pairs.</div></a>
<a class="vael-api-toc-item" href="#redirectstatus"><div class="vael-api-toc-name"><code>RedirectStatus</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Supported HTTP redirect status codes.</div></a>
<a class="vael-api-toc-item" href="#samesitepolicy"><div class="vael-api-toc-name"><code>SameSitePolicy</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc"><code>Set-Cookie</code> <code>SameSite</code> policy attribute.</div></a>
<a class="vael-api-toc-item" href="#handler"><div class="vael-api-toc-name"><code>Handler</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">HTTP handler returning an <code>HttpResponse</code> or a Web <code>Response</code> (synchronously or as a <code>Promise</code>).</div></a>
<a class="vael-api-toc-item" href="#middleware"><div class="vael-api-toc-name"><code>Middleware</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Composable middleware wrapping a downstream <code>Handler</code>.</div></a>
</div></div>
</div>

## Functions

### createRouter

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> createRouter(): <a class="vael-type-link" href="#servemux">ServeMux</a>;</code></pre>

Create a new `ServeMux` router instance.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#servemux">ServeMux</a></code> — New empty <code>ServeMux</code> router.</div></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { createRouter, json } from "vael:http";

const router = createRouter();
router.get("/", () => json({ hello: "vael" }));
const res = await router.fetch("/");
console.log(res.json());
```

```ts
import { createRouter, json, recover, requestId } from "vael:http";

const router = createRouter();
router.use(recover(), requestId());
router.group("/v1", (v1) => {
  v1.get("/status", () => json({ ok: true }));
});
```

### response

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> response(body?: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">null</span>, init?: <a class="vael-type-link" href="#responseinit">ResponseInit</a>): <a class="vael-type-link" href="#httpresponse">HttpResponse</a>;</code></pre>

Create an immutable `HttpResponse`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>body</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">null</span></code></td><td>Optional response body string, bytes, or <code>null</code>.</td></tr><tr><td><code>init</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#responseinit">ResponseInit</a></code></td><td>Optional status code and headers.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#httpresponse">HttpResponse</a></code> — Immutable <code>HttpResponse</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>init</code> is not an object or <code>body</code> is not a string, <code>Uint8Array</code>, or <code>null</code>.</li><li><code>RangeError</code> — when <code>status</code> is not an integer between <code>100</code> and <code>599</code> or is <code>1xx</code>.</li><li><code>Error</code> — (<code>&quot;VAEL_HTTP_INVALID_HEADER&quot;</code>) when a header name or value fails validation.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { response } from "vael:http";

const res = response("Created", {
  status: 201,
  headers: { "content-type": "text/plain; charset=utf-8" },
});
console.log(res.status, res.text());
```

### json

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> json(data: <span class="vael-tok-kw">unknown</span>, init?: <a class="vael-type-link" href="#responseinit">ResponseInit</a>): <a class="vael-type-link" href="#httpresponse">HttpResponse</a>;</code></pre>

Create an immutable JSON `HttpResponse` (`content-type: application/json; charset=utf-8`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>data</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td>JSON-serializable value.</td></tr><tr><td><code>init</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#responseinit">ResponseInit</a></code></td><td>Optional status code and headers.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#httpresponse">HttpResponse</a></code> — Immutable JSON <code>HttpResponse</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — if <code>data</code> is not JSON-serializable (<code>undefined</code>, cycles, <code>BigInt</code>, functions) or <code>init</code> is not an object.</li><li><code>RangeError</code> — when <code>init.status</code> is not an integer between <code>100</code> and <code>599</code> or is <code>1xx</code>.</li><li><code>Error</code> — (<code>&quot;VAEL_HTTP_INVALID_HEADER&quot;</code>) when a header name or value fails validation.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { json } from "vael:http";

const res = json({ ok: true }, { status: 201 });
console.log(res.status, res.text());
```

### html

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> html(body: <span class="vael-tok-kw">string</span>, init?: <a class="vael-type-link" href="#responseinit">ResponseInit</a>): <a class="vael-type-link" href="#httpresponse">HttpResponse</a>;</code></pre>

Create an immutable HTML `HttpResponse` (`content-type: text/html; charset=utf-8`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>body</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>HTML body string.</td></tr><tr><td><code>init</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#responseinit">ResponseInit</a></code></td><td>Optional status code and headers.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#httpresponse">HttpResponse</a></code> — Immutable HTML <code>HttpResponse</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>body</code> is not a string or <code>init</code> is invalid.</li><li><code>RangeError</code> — when <code>init.status</code> is outside <code>200..=599</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { html } from "vael:http";

const res = html("<h1>Welcome</h1>");
console.log(res.status, res.header("content-type"));
```

### text

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> text(body: <span class="vael-tok-kw">string</span>, init?: <a class="vael-type-link" href="#responseinit">ResponseInit</a>): <a class="vael-type-link" href="#httpresponse">HttpResponse</a>;</code></pre>

Create an immutable plain-text `HttpResponse` (`content-type: text/plain; charset=utf-8`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>body</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Plain-text body string.</td></tr><tr><td><code>init</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#responseinit">ResponseInit</a></code></td><td>Optional status code and headers.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#httpresponse">HttpResponse</a></code> — Immutable plain-text <code>HttpResponse</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>body</code> is not a string or <code>init</code> is invalid.</li><li><code>RangeError</code> — when <code>init.status</code> is outside <code>200..=599</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { text } from "vael:http";

const res = text("pong");
console.log(res.status, res.text());
```

### redirect

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> redirect(location: <span class="vael-tok-kw">string</span>, status?: <a class="vael-type-link" href="#redirectstatus">RedirectStatus</a>): <a class="vael-type-link" href="#httpresponse">HttpResponse</a>;</code></pre>

Create an immutable redirect `HttpResponse` (default `302`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>location</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Target <code>Location</code> header URL or path (CRLF-free).</td></tr><tr><td><code>status</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#redirectstatus">RedirectStatus</a></code></td><td>Redirect status code (<code>301</code>, <code>302</code>, <code>303</code>, <code>307</code>, or <code>308</code>, default <code>302</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#httpresponse">HttpResponse</a></code> — Immutable redirect <code>HttpResponse</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>location</code> is not a non-empty string.</li><li><code>RangeError</code> — when <code>status</code> is not <code>301</code>, <code>302</code>, <code>303</code>, <code>307</code>, or <code>308</code>.</li><li><code>Error</code> — (<code>&quot;VAEL_HTTP_INVALID_HEADER&quot;</code>) when <code>location</code> contains forbidden header bytes.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { redirect } from "vael:http";

const res = redirect("/login", 303);
console.log(res.status, res.header("location"));
```

### noContent

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> noContent(init?: <a class="vael-type-link" href="#responseinit">ResponseInit</a>): <a class="vael-type-link" href="#httpresponse">HttpResponse</a>;</code></pre>

Create an immutable `204 No Content` `HttpResponse`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>init</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#responseinit">ResponseInit</a></code></td><td>Optional headers and status override (<code>204</code>, <code>205</code>, or <code>304</code>; default <code>204</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#httpresponse">HttpResponse</a></code> — Immutable empty <code>HttpResponse</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>init</code> is not an object.</li><li><code>RangeError</code> — when <code>init.status</code> is not <code>204</code>, <code>205</code>, or <code>304</code>.</li><li><code>Error</code> — (<code>&quot;VAEL_HTTP_INVALID_HEADER&quot;</code>) when a header name or value fails validation.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { noContent } from "vael:http";

const res = noContent({ headers: { "x-deleted": "true" } });
console.log(res.status, res.body.byteLength); // 204 0
```

### setCookie

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> setCookie(res: <a class="vael-type-link" href="#httpresponse">HttpResponse</a>, cookie: <a class="vael-type-link" href="#setcookieoptions">SetCookieOptions</a>): <a class="vael-type-link" href="#httpresponse">HttpResponse</a>;</code></pre>

Return a new `HttpResponse` with an RFC 6265 / CRLF-safe `Set-Cookie` header appended.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>res</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#httpresponse">HttpResponse</a></code></td><td>Base immutable <code>HttpResponse</code>.</td></tr><tr><td><code>cookie</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#setcookieoptions">SetCookieOptions</a></code></td><td>Cookie name, value, and attributes.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#httpresponse">HttpResponse</a></code> — New <code>HttpResponse</code> with the <code>Set-Cookie</code> header appended.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>res</code> is not an <code>HttpResponse</code>, or cookie options, name, value, or attribute types are invalid.</li><li><code>RangeError</code> — when <code>maxAge</code> is not a finite integer.</li><li><code>Error</code> — (<code>&quot;VAEL_HTTP_INVALID_COOKIE&quot;</code>) when the cookie name, value, or attributes fail RFC 6265 validation.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { json, setCookie } from "vael:http";

const res = setCookie(json({ signedIn: true }), {
  name: "session",
  value: "tok_123",
  path: "/",
  httpOnly: true,
  sameSite: "Lax",
});
```

### httpError

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> httpError(status: <span class="vael-tok-kw">number</span>, message?: <span class="vael-tok-kw">string</span>, code?: <span class="vael-tok-kw">string</span>, details?: <span class="vael-tok-kw">unknown</span>): <a class="vael-type-link" href="#httperror-1">HttpError</a>;</code></pre>

Construct an `HttpError`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>status</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>HTTP status code (<code>400..=599</code>).</td></tr><tr><td><code>message</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Optional error message.</td></tr><tr><td><code>code</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Optional machine-readable error code.</td></tr><tr><td><code>details</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td>Optional structured error details.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#httperror-1">HttpError</a></code> — New <code>HttpError</code> instance.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>RangeError</code> — when <code>status</code> is not an integer between <code>400</code> and <code>599</code>.</li><li><code>TypeError</code> — when <code>code</code> is supplied and not a string.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { httpError } from "vael:http";

throw httpError(429, "Rate limit exceeded", "RATE_LIMITED", { retryAfter: 60 });
```

### badRequest

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> badRequest(message?: <span class="vael-tok-kw">string</span>, code?: <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#httperror-1">HttpError</a>;</code></pre>

Construct a `400 Bad Request` `HttpError`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>message</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Optional error message.</td></tr><tr><td><code>code</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Optional machine-readable error code.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#httperror-1">HttpError</a></code> — <code>HttpError</code> with <code>status = 400</code>.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { badRequest } from "vael:http";

throw badRequest("Missing query parameter 'id'", "MISSING_ID");
```

### unauthorized

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> unauthorized(message?: <span class="vael-tok-kw">string</span>, code?: <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#httperror-1">HttpError</a>;</code></pre>

Construct a `401 Unauthorized` `HttpError`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>message</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Optional error message.</td></tr><tr><td><code>code</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Optional machine-readable error code.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#httperror-1">HttpError</a></code> — <code>HttpError</code> with <code>status = 401</code>.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { unauthorized } from "vael:http";

throw unauthorized("Authentication required", "AUTH_REQUIRED");
```

### forbidden

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> forbidden(message?: <span class="vael-tok-kw">string</span>, code?: <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#httperror-1">HttpError</a>;</code></pre>

Construct a `403 Forbidden` `HttpError`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>message</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Optional error message.</td></tr><tr><td><code>code</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Optional machine-readable error code.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#httperror-1">HttpError</a></code> — <code>HttpError</code> with <code>status = 403</code>.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { forbidden } from "vael:http";

throw forbidden("Admin role required", "FORBIDDEN");
```

### notFound

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> notFound(message?: <span class="vael-tok-kw">string</span>, code?: <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#httperror-1">HttpError</a>;</code></pre>

Construct a `404 Not Found` `HttpError`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>message</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Optional error message.</td></tr><tr><td><code>code</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Optional machine-readable error code.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#httperror-1">HttpError</a></code> — <code>HttpError</code> with <code>status = 404</code>.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { notFound } from "vael:http";

throw notFound("User not found", "USER_NOT_FOUND");
```

### conflict

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> conflict(message?: <span class="vael-tok-kw">string</span>, code?: <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#httperror-1">HttpError</a>;</code></pre>

Construct a `409 Conflict` `HttpError`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>message</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Optional error message.</td></tr><tr><td><code>code</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Optional machine-readable error code.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#httperror-1">HttpError</a></code> — <code>HttpError</code> with <code>status = 409</code>.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { conflict } from "vael:http";

throw conflict("Email already registered", "EMAIL_TAKEN");
```

### methodNotAllowed

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> methodNotAllowed(allow?: <span class="vael-tok-kw">string</span>[], message?: <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#httperror-1">HttpError</a>;</code></pre>

Construct a `405 Method Not Allowed` `HttpError` with optional `Allow` methods.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>allow</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span>[]</code></td><td>Optional list of allowed HTTP methods for the <code>Allow</code> header.</td></tr><tr><td><code>message</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Optional error message.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#httperror-1">HttpError</a></code> — <code>HttpError</code> with <code>status = 405</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>allow</code> is provided and not an array of non-empty strings.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { methodNotAllowed } from "vael:http";

throw methodNotAllowed(["GET", "HEAD"]);
```

### recover

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> recover(options?: <a class="vael-type-link" href="#recoveroptions">RecoverOptions</a>): <a class="vael-type-link" href="#middleware">Middleware</a>;</code></pre>

Middleware that converts `HttpError` to its response and unexpected throws to `500`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#recoveroptions">RecoverOptions</a></code></td><td>Optional <code>{ onError }</code> observer.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#middleware">Middleware</a></code> — Composable <code>Middleware</code> function.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>options</code> is not an object or <code>options.onError</code> is not a function.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createRouter, recover } from "vael:http";

const router = createRouter();
router.use(recover({ onError: (err, req) => console.error(req.path, err) }));
```

### requestId

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> requestId(options?: <a class="vael-type-link" href="#requestidoptions">RequestIdOptions</a>): <a class="vael-type-link" href="#middleware">Middleware</a>;</code></pre>

Middleware that propagates or generates a safe `x-request-id` on `ctx.state.requestId` and the response.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#requestidoptions">RequestIdOptions</a></code></td><td>Optional <code>{ headerName, generator }</code> configuration.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#middleware">Middleware</a></code> — Composable <code>Middleware</code> function.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>options</code>, <code>options.headerName</code>, or <code>options.generator</code> has an invalid type.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createRouter, json, requestId } from "vael:http";

const router = createRouter();
router.use(requestId());
router.get("/", (_req, ctx) => json({ requestId: ctx.state.requestId }));
```

### logger

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> logger(options?: <a class="vael-type-link" href="#loggeroptions">LoggerOptions</a>): <a class="vael-type-link" href="#middleware">Middleware</a>;</code></pre>

Middleware that logs request method, path, status, and duration.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#loggeroptions">LoggerOptions</a></code></td><td>Optional <code>{ sink }</code> configuration.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#middleware">Middleware</a></code> — Composable <code>Middleware</code> function.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>options</code> is not an object or <code>options.sink</code> is not a function.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createRouter, logger } from "vael:http";

const router = createRouter();
router.use(logger({ sink: (entry) => console.log(JSON.stringify(entry)) }));
```

### securityHeaders

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> securityHeaders(options?: <a class="vael-type-link" href="#securityheadersoptions">SecurityHeadersOptions</a>): <a class="vael-type-link" href="#middleware">Middleware</a>;</code></pre>

Middleware that attaches `x-content-type-options`, `x-frame-options`, and `referrer-policy` defaults.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#securityheadersoptions">SecurityHeadersOptions</a></code></td><td>Optional header overrides or <code>false</code> flags to disable individual headers.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#middleware">Middleware</a></code> — Composable <code>Middleware</code> function.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>options</code> is not an object or any header override is neither a string nor <code>false</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createRouter, securityHeaders } from "vael:http";

const router = createRouter();
router.use(securityHeaders({ frameOptions: "SAMEORIGIN" }));
```

### cors

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> cors(options?: <a class="vael-type-link" href="#corsoptions">CorsOptions</a>): <a class="vael-type-link" href="#middleware">Middleware</a>;</code></pre>

Middleware that handles CORS preflight requests and `Access-Control-*` response headers.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#corsoptions">CorsOptions</a></code></td><td>Optional CORS policy configuration.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#middleware">Middleware</a></code> — Composable <code>Middleware</code> function.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on invalid option types or combining <code>origin: &quot;*&quot;</code> with <code>credentials: true</code>.</li><li><code>RangeError</code> — when <code>options.maxAge</code> is not a non-negative integer.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { cors, createRouter } from "vael:http";

const router = createRouter();
router.use(cors({ origin: ["https://app.example.com"], credentials: true }));
```

### compose

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> compose(...middlewares: <a class="vael-type-link" href="#middleware">Middleware</a>[]): <a class="vael-type-link" href="#middleware">Middleware</a>;</code></pre>

Compose middleware functions left-to-right into a single `Middleware`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>...middlewares</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#middleware">Middleware</a>[]</code></td><td>Middleware functions to compose.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#middleware">Middleware</a></code> — Combined <code>Middleware</code> function.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — if any argument is not a function.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { compose, createRouter, logger, recover, requestId } from "vael:http";

const standardStack = compose(recover(), requestId(), logger());
const router = createRouter();
router.use(standardStack);
```

### serve

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> serve(handlerOrMux: <a class="vael-type-link" href="#handler">Handler</a> | <a class="vael-type-link" href="#servemux">ServeMux</a>): <a class="vael-type-link" href="#server">Server</a>;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> serve(options: <a class="vael-type-link" href="#serveoptions">ServeOptions</a>, handlerOrMux: <a class="vael-type-link" href="#handler">Handler</a> | <a class="vael-type-link" href="#servemux">ServeMux</a>): <a class="vael-type-link" href="#server">Server</a>;</code></pre>

Start a live HTTP/1.1 server backed by `hyper` and `tokio::net::TcpListener`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>serve(handlerOrMux)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>handlerOrMux</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#handler">Handler</a> | <a class="vael-type-link" href="#servemux">ServeMux</a></code></td><td>Request handler function or <code>ServeMux</code> router instance.</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#server">Server</a></code> — Running <code>Server</code> handle.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>serve(options, handlerOrMux)</code></div><p>Start a live HTTP/1.1 server backed by <code>hyper</code> and <code>tokio::net::TcpListener</code> with explicit options.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#serveoptions">ServeOptions</a></code></td><td>Server bind host, port, body limit, and optional abort signal.</td></tr><tr><td><code>handlerOrMux</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#handler">Handler</a> | <a class="vael-type-link" href="#servemux">ServeMux</a></code></td><td>Request handler function or <code>ServeMux</code> router instance.</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#server">Server</a></code> — Running <code>Server</code> handle.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on invalid handler/router.<br><br>on invalid options or handler/router.</li><li><code>Error</code> — (<code>&quot;VAEL_HTTP_BIND&quot;</code>, <code>&quot;VAEL_HTTP_LIMIT&quot;</code>, <code>&quot;VAEL_HTTP_NO_EXECUTOR&quot;</code>) on bind or runtime failure.</li><li><code>RangeError</code> — when <code>port</code>, <code>maxBodyBytes</code>, <code>maxAggregateBodyBytes</code>, <code>writeTimeoutMs</code>, or <code>shutdownTimeoutMs</code> is out of range.</li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { serve, text } from "vael:http";

await using server = serve((req) => text(`Hello ${req.path}`));
console.log(server.url);
```

```ts
import { createRouter, serve, text } from "vael:http";

const router = createRouter();
router.get("/", () => text("ok"));
const ac = new AbortController();
const server = serve({ host: "127.0.0.1", port: 0, signal: ac.signal }, router);
console.log(server.url);
ac.abort();
await server.finished;
```

### parseCookies

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> parseCookies(header: <span class="vael-tok-kw">string</span>): <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span>&gt;;</code></pre>

Parse an HTTP `Cookie` request header into `{ name: value }` pairs.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>header</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Raw <code>Cookie</code> header value.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span>&gt;</code> — Record mapping cookie names to decoded string values.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>header</code> is not a string.</li><li><code>Error</code> — (<code>&quot;VAEL_HTTP_INVALID_COOKIE&quot;</code>) when cookie syntax or bounds fail validation.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { parseCookies } from "vael:http";

const cookies = parseCookies("sid=abc123; theme=dark");
console.log(cookies.sid, cookies.theme);
```

### formatSetCookie

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> formatSetCookie(options: <a class="vael-type-link" href="#setcookieoptions">SetCookieOptions</a>): <span class="vael-tok-kw">string</span>;</code></pre>

Format and validate an RFC 6265 / CRLF-safe `Set-Cookie` header value.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#setcookieoptions">SetCookieOptions</a></code></td><td>Cookie name, value, and attributes.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Formatted <code>Set-Cookie</code> header string.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when cookie options, name, value, or attribute types are invalid.</li><li><code>RangeError</code> — when <code>maxAge</code> is not a finite integer.</li><li><code>Error</code> — (<code>&quot;VAEL_HTTP_INVALID_COOKIE&quot;</code>) when the cookie name, value, or attributes fail RFC 6265 validation.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { formatSetCookie } from "vael:http";

const header = formatSetCookie({
  name: "sid",
  value: "abc123",
  httpOnly: true,
  secure: true,
  sameSite: "Strict",
});
console.log(header);
```

## Classes

### HttpRequest

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> HttpRequest {
  private <span class="vael-tok-kw">constructor</span>();
  <span class="vael-tok-kw">readonly</span> method: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> url: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> path: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> query: <a class="vael-type-link" href="#queryparams">QueryParams</a>;
  <span class="vael-tok-kw">readonly</span> headers: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#readonlytype" target="_blank" rel="noopener">Readonly</a>&lt;<a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span>&gt;&gt;;
  <span class="vael-tok-kw">readonly</span> params: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#readonlytype" target="_blank" rel="noopener">Readonly</a>&lt;<a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span>&gt;&gt;;
  <span class="vael-tok-kw">readonly</span> cookies: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#readonlytype" target="_blank" rel="noopener">Readonly</a>&lt;<a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span>&gt;&gt;;
  <span class="vael-tok-kw">readonly</span> remoteAddr: <span class="vael-tok-kw">string</span>;
  header(name: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">undefined</span>;
  headerValues(name: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[];
  param(name: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">undefined</span>;
  bodyBytes(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>;
  text(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span>&gt;;
  json&lt;T = <span class="vael-tok-kw">unknown</span>&gt;(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;T&gt;;
  form(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#queryparams">QueryParams</a>&gt;;
}</code></pre>

Immutable incoming HTTP request passed to handlers and middleware.

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code>private <span class="vael-tok-kw">constructor</span>();</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>method</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Uppercase HTTP request method (for example <code>&quot;GET&quot;</code> or <code>&quot;POST&quot;</code>). Live and <code>.fetch()</code> requests are uppercased.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>url</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Raw request URL or path+query string.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>path</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Normalized request pathname without query string.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>query</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#queryparams">QueryParams</a></code></td><td>Parsed read-only URL query parameters.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>headers</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#readonlytype" target="_blank" rel="noopener">Readonly</a>&lt;<a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span>&gt;&gt;</code></td><td>Lowercased frozen header map.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>params</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#readonlytype" target="_blank" rel="noopener">Readonly</a>&lt;<a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span>&gt;&gt;</code></td><td>Matched route path parameters (for example <code>{ id: &quot;42&quot; }</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>cookies</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#readonlytype" target="_blank" rel="noopener">Readonly</a>&lt;<a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span>&gt;&gt;</code></td><td>Parsed request <code>Cookie</code> header map.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>remoteAddr</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Remote peer address string (for example <code>&quot;127.0.0.1:54321&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### HttpRequest.header

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>header(name: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">undefined</span>;</code></pre>

Case-insensitive header lookup.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Header field name.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">undefined</span></code> — Header value, or <code>undefined</code> if not present.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createRouter, text } from "vael:http";

const router = createRouter();
router.get("/ua", (req) => text(req.header("User-Agent") ?? "unknown"));
const res = await router.fetch("/ua", { headers: { "user-agent": "vael-test" } });
console.log(res.text()); // "vael-test"
```

#### HttpRequest.headerValues

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.20</span></div>
<pre class="vael-sig"><code>headerValues(name: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[];</code></pre>

All values for a request header, including duplicates.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Header field name.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[]</code> — Values in arrival order. Empty when the header is absent.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createRouter, text } from "vael:http";

const router = createRouter();
router.get("/echo", (req) => text(req.headerValues("x-trace").join(",")));
const res = await router.fetch("/echo", { headers: [["x-trace", "a"], ["x-trace", "b"]] });
console.log(res.text());
```

#### HttpRequest.param

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>param(name: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">undefined</span>;</code></pre>

Route path parameter lookup.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Route wildcard parameter name.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">undefined</span></code> — Captured parameter string, or <code>undefined</code> if absent.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createRouter, json } from "vael:http";

const router = createRouter();
router.get("/users/{id}", (req) => json({ id: req.param("id") }));
const res = await router.fetch("/users/42");
console.log(res.json()); // { id: "42" }
```

#### HttpRequest.bodyBytes

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>bodyBytes(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>;</code></pre>

Return a fresh copy of the raw request body bytes.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code> — Fresh <code>Uint8Array</code> copy of the request body.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createRouter, json } from "vael:http";

const router = createRouter();
router.post("/upload", (req) => json({ bytes: req.bodyBytes().byteLength }));
const res = await router.fetch("/upload", { method: "POST", body: "abc" });
console.log(res.json()); // { bytes: 3 }
```

#### HttpRequest.text

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>text(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span>&gt;;</code></pre>

Decode the request body as strict UTF-8 text.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span>&gt;</code> — Promise resolving to the UTF-8 request body string.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>HttpError</code> — with <code>status = 400</code> on invalid UTF-8 bytes.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createRouter, text } from "vael:http";

const router = createRouter();
router.post("/echo", async (req) => text(await req.text()));
const res = await router.fetch("/echo", { method: "POST", body: "hello" });
console.log(res.text()); // "hello"
```

#### HttpRequest.json

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>json&lt;T = <span class="vael-tok-kw">unknown</span>&gt;(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;T&gt;;</code></pre>

Decode and parse a JSON request body.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;T&gt;</code> — Promise resolving to the parsed JSON value.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>HttpError</code> — with <code>status = 400</code> on invalid UTF-8 or malformed JSON.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createRouter, json } from "vael:http";

const router = createRouter();
router.post("/users", async (req) => {
  const body = await req.json<{ name: string }>();
  return json({ created: body.name }, { status: 201 });
});
```

#### HttpRequest.form

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>form(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#queryparams">QueryParams</a>&gt;;</code></pre>

Decode an `application/x-www-form-urlencoded` body into `QueryParams`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#queryparams">QueryParams</a>&gt;</code> — Promise resolving to parsed form parameters.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>HttpError</code> — with <code>status = 400</code> on invalid UTF-8 or malformed form data.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createRouter, json } from "vael:http";

const router = createRouter();
router.post("/login", async (req) => {
  const form = await req.form();
  return json({ user: form.get("username") });
});
```

### HttpResponse

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> HttpResponse {
  private <span class="vael-tok-kw">constructor</span>();
  <span class="vael-tok-kw">readonly</span> status: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> headers: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#readonlytype" target="_blank" rel="noopener">Readonly</a>&lt;<a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span>&gt;&gt;;
  <span class="vael-tok-kw">readonly</span> body: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>;
  header(name: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">undefined</span>;
  headerValues(name: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span>[];
  withHeader(name: <span class="vael-tok-kw">string</span>, value: <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#httpresponse">HttpResponse</a>;
  withHeaders(headers: <a class="vael-type-link" href="#headersinit">HeadersInit</a>): <a class="vael-type-link" href="#httpresponse">HttpResponse</a>;
  bytes(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>;
  text(): <span class="vael-tok-kw">string</span>;
  json&lt;T = <span class="vael-tok-kw">unknown</span>&gt;(): T;
}</code></pre>

Immutable HTTP response descriptor returned by handlers and response builders.

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code>private <span class="vael-tok-kw">constructor</span>();</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>status</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>HTTP status code (<code>200..=599</code>; 1xx is rejected).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>headers</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#readonlytype" target="_blank" rel="noopener">Readonly</a>&lt;<a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span>&gt;&gt;</code></td><td>Lowercased frozen response header map.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>body</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></td><td>Immutable response body bytes.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### HttpResponse.header

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>header(name: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">undefined</span>;</code></pre>

Case-insensitive lookup for the collapsed header value.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Header field name.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">undefined</span></code> — Header value, or <code>undefined</code> if absent.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { json } from "vael:http";

const res = json({ ok: true });
console.log(res.header("Content-Type"));
```

#### HttpResponse.headerValues

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>headerValues(name: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span>[];</code></pre>

Case-insensitive lookup returning all header values for `name` (e.g. `set-cookie`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Header field name.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span>[]</code> — Array of header values in emission order.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { noContent, setCookie } from "vael:http";

let res = setCookie(noContent(), { name: "sid", value: "abc", httpOnly: true });
res = setCookie(res, { name: "theme", value: "dark" });
console.log(res.headerValues("set-cookie").length); // 2
```

#### HttpResponse.withHeader

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.20</span></div>
<pre class="vael-sig"><code>withHeader(name: <span class="vael-tok-kw">string</span>, value: <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#httpresponse">HttpResponse</a>;</code></pre>

Return a new response with one extra header and the same body buffer.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>value</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#httpresponse">HttpResponse</a></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { text } from "vael:http";

const res = text("ok").withHeader("x-trace", "1");
console.log(res.header("x-trace"));
```

#### HttpResponse.withHeaders

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.20</span></div>
<pre class="vael-sig"><code>withHeaders(headers: <a class="vael-type-link" href="#headersinit">HeadersInit</a>): <a class="vael-type-link" href="#httpresponse">HttpResponse</a>;</code></pre>

Return a new response with extra headers and the same body buffer.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>headers</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#headersinit">HeadersInit</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#httpresponse">HttpResponse</a></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { text } from "vael:http";

const res = text("ok").withHeaders({ "x-trace": "1" });
console.log(res.header("x-trace"));
```

#### HttpResponse.bytes

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>bytes(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>;</code></pre>

Return a fresh copy of the response body bytes.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code> — Fresh <code>Uint8Array</code> copy of the response body.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { text } from "vael:http";

const res = text("hello");
console.log(res.bytes().byteLength); // 5
```

#### HttpResponse.text

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>text(): <span class="vael-tok-kw">string</span>;</code></pre>

Decode the response body as strict UTF-8 text.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — UTF-8 decoded response body string.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — if the response body is not valid UTF-8.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createRouter, text } from "vael:http";

const router = createRouter();
router.get("/hi", () => text("hello"));
const res = await router.fetch("/hi");
console.log(res.text()); // "hello"
```

#### HttpResponse.json

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>json&lt;T = <span class="vael-tok-kw">unknown</span>&gt;(): T;</code></pre>

Decode and parse the response body as JSON.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">T</code> — Parsed JSON value.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>SyntaxError</code> — if the body is not valid JSON.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createRouter, json } from "vael:http";

const router = createRouter();
router.get("/health", () => json({ ok: true }));
const res = await router.fetch("/health");
console.log(res.json<{ ok: boolean }>().ok); // true
```

### HttpError

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> HttpError <span class="vael-tok-kw">extends</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> {
  <span class="vael-tok-kw">override</span> name: <span class="vael-tok-str">&quot;HttpError&quot;</span>;
  status: <span class="vael-tok-kw">number</span>;
  code?: <span class="vael-tok-kw">string</span>;
  details?: <span class="vael-tok-kw">unknown</span>;
  headers?: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#readonlytype" target="_blank" rel="noopener">Readonly</a>&lt;<a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span>&gt;&gt;;
  <span class="vael-tok-kw">constructor</span>(status: <span class="vael-tok-kw">number</span>, message?: <span class="vael-tok-kw">string</span>, code?: <span class="vael-tok-kw">string</span>, details?: <span class="vael-tok-kw">unknown</span>);
}</code></pre>

Structured HTTP error converted into an HTTP response by `ServeMux` and `recover()`.

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code><span class="vael-tok-kw">constructor</span>(status: <span class="vael-tok-kw">number</span>, message?: <span class="vael-tok-kw">string</span>, code?: <span class="vael-tok-kw">string</span>, details?: <span class="vael-tok-kw">unknown</span>);</code></pre>

Construct an `HttpError`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>status</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>HTTP status code.</td></tr><tr><td><code>message</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Optional error message.</td></tr><tr><td><code>code</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Optional machine-readable error code.</td></tr><tr><td><code>details</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td>Optional structured error details.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>RangeError</code> — when <code>status</code> is not an integer between <code>400</code> and <code>599</code>.</li><li><code>TypeError</code> — when <code>code</code> is supplied and not a string.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { HttpError } from "vael:http";

throw new HttpError(422, "Invalid payload", "VALIDATION_FAILED", {
  field: "email",
});
```

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>name</code> </td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;HttpError&quot;</span></code></td><td>Error name (<code>&quot;HttpError&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>status</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>HTTP status code (<code>400..=599</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>code</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Optional machine-readable error code.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>details</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">unknown</span></code></td><td>Optional structured error details.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>headers</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#readonlytype" target="_blank" rel="noopener">Readonly</a>&lt;<a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span>&gt;&gt;</code></td><td>Optional extra response headers (for example <code>Allow</code> on <code>405</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr></tbody></table></div>

### ServeMux

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> ServeMux {
  <span class="vael-tok-kw">constructor</span>();
  handle(pattern: <span class="vael-tok-kw">string</span>, handler: <a class="vael-type-link" href="#handler">Handler</a>): <a class="vael-type-link" href="#servemux">ServeMux</a>;
  get(path: <span class="vael-tok-kw">string</span>, handler: <a class="vael-type-link" href="#handler">Handler</a>): <a class="vael-type-link" href="#servemux">ServeMux</a>;
  post(path: <span class="vael-tok-kw">string</span>, handler: <a class="vael-type-link" href="#handler">Handler</a>): <a class="vael-type-link" href="#servemux">ServeMux</a>;
  put(path: <span class="vael-tok-kw">string</span>, handler: <a class="vael-type-link" href="#handler">Handler</a>): <a class="vael-type-link" href="#servemux">ServeMux</a>;
  patch(path: <span class="vael-tok-kw">string</span>, handler: <a class="vael-type-link" href="#handler">Handler</a>): <a class="vael-type-link" href="#servemux">ServeMux</a>;
  delete(path: <span class="vael-tok-kw">string</span>, handler: <a class="vael-type-link" href="#handler">Handler</a>): <a class="vael-type-link" href="#servemux">ServeMux</a>;
  use(...middlewares: <a class="vael-type-link" href="#middleware">Middleware</a>[]): <a class="vael-type-link" href="#servemux">ServeMux</a>;
  group(prefix: <span class="vael-tok-kw">string</span>, fn: (sub: <a class="vael-type-link" href="#servemux">ServeMux</a>) =&gt; <span class="vael-tok-kw">void</span>): <a class="vael-type-link" href="#servemux">ServeMux</a>;
  <span class="vael-tok-kw">static</span>(urlPrefix: <span class="vael-tok-kw">string</span>, rootDir: <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#staticoptions">StaticOptions</a>): <a class="vael-type-link" href="#servemux">ServeMux</a>;
  close(): <span class="vael-tok-kw">void</span>;
  [Symbol.dispose](): <span class="vael-tok-kw">void</span>;
  fetch(input: <span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#fetchinput">FetchInput</a>, init?: <a class="vael-type-link" href="#fetchinit">FetchInit</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#httpresponse">HttpResponse</a>&gt;;
}</code></pre>

Go 1.22+ `ServeMux`-style HTTP router with middleware, route groups,
traversal-safe static file serving, and zero-socket `.fetch()` testing.

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code><span class="vael-tok-kw">constructor</span>();</code></pre>

Create an empty `ServeMux` router.

<div class="vael-api-sublabel">Example</div>

```ts
import { ServeMux, text } from "vael:http";

const mux = new ServeMux();
mux.get("/health", () => text("ok"));
```

<div class="vael-api-sublabel">Methods</div>

#### ServeMux.handle

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>handle(pattern: <span class="vael-tok-kw">string</span>, handler: <a class="vael-type-link" href="#handler">Handler</a>): <a class="vael-type-link" href="#servemux">ServeMux</a>;</code></pre>

Register a Go 1.22+ pattern (`"GET /users/{id}"`, `"/files/{path...}"`, etc.).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>pattern</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Route pattern string (optional method prefix + path with <code>{param}</code> or <code>{rest...}</code> wildcards).</td></tr><tr><td><code>handler</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#handler">Handler</a></code></td><td>Route handler function.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#servemux">ServeMux</a></code> — <code>this</code> for chaining.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>pattern</code> is not a string or <code>handler</code> is not a function.</li><li><code>Error</code> — (<code>&quot;VAEL_HTTP_INVALID_PATTERN&quot;</code>, <code>&quot;VAEL_HTTP_ROUTE_CONFLICT&quot;</code>, <code>&quot;VAEL_HTTP_ROUTE_LIMIT_EXCEEDED&quot;</code>, <code>&quot;VAEL_HTTP_CLOSED&quot;</code>) when the pattern is invalid, conflicts, exceeds the route limit, or the router is closed.<br><br>when called on a closed route group.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createRouter, json, text } from "vael:http";

const router = createRouter()
  .handle("GET /users/{id}", (req) => json({ id: req.param("id") }))
  .handle("/files/{path...}", (req) => text(req.param("path") ?? ""));
```

#### ServeMux.get

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>get(path: <span class="vael-tok-kw">string</span>, handler: <a class="vael-type-link" href="#handler">Handler</a>): <a class="vael-type-link" href="#servemux">ServeMux</a>;</code></pre>

Register a `GET` (and automatic `HEAD`) route.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Route path pattern.</td></tr><tr><td><code>handler</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#handler">Handler</a></code></td><td>Route handler function.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#servemux">ServeMux</a></code> — <code>this</code> for chaining.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>path</code> is invalid or <code>handler</code> is not a function.</li><li><code>Error</code> — (<code>&quot;VAEL_HTTP_INVALID_PATTERN&quot;</code>, <code>&quot;VAEL_HTTP_ROUTE_CONFLICT&quot;</code>, <code>&quot;VAEL_HTTP_ROUTE_LIMIT_EXCEEDED&quot;</code>, <code>&quot;VAEL_HTTP_CLOSED&quot;</code>) on invalid/conflicting route or closed router/group.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createRouter, json } from "vael:http";

const router = createRouter();
router.get("/items/{id}", (req) => json({ id: req.param("id") }));
```

#### ServeMux.post

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>post(path: <span class="vael-tok-kw">string</span>, handler: <a class="vael-type-link" href="#handler">Handler</a>): <a class="vael-type-link" href="#servemux">ServeMux</a>;</code></pre>

Register a `POST` route.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Route path pattern.</td></tr><tr><td><code>handler</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#handler">Handler</a></code></td><td>Route handler function.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#servemux">ServeMux</a></code> — <code>this</code> for chaining.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>path</code> is invalid or <code>handler</code> is not a function.</li><li><code>Error</code> — (<code>&quot;VAEL_HTTP_INVALID_PATTERN&quot;</code>, <code>&quot;VAEL_HTTP_ROUTE_CONFLICT&quot;</code>, <code>&quot;VAEL_HTTP_ROUTE_LIMIT_EXCEEDED&quot;</code>, <code>&quot;VAEL_HTTP_CLOSED&quot;</code>) on invalid/conflicting route or closed router/group.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createRouter, json } from "vael:http";

const router = createRouter();
router.post("/items", async (req) => json(await req.json(), { status: 201 }));
```

#### ServeMux.put

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>put(path: <span class="vael-tok-kw">string</span>, handler: <a class="vael-type-link" href="#handler">Handler</a>): <a class="vael-type-link" href="#servemux">ServeMux</a>;</code></pre>

Register a `PUT` route.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Route path pattern.</td></tr><tr><td><code>handler</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#handler">Handler</a></code></td><td>Route handler function.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#servemux">ServeMux</a></code> — <code>this</code> for chaining.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>path</code> is invalid or <code>handler</code> is not a function.</li><li><code>Error</code> — (<code>&quot;VAEL_HTTP_INVALID_PATTERN&quot;</code>, <code>&quot;VAEL_HTTP_ROUTE_CONFLICT&quot;</code>, <code>&quot;VAEL_HTTP_ROUTE_LIMIT_EXCEEDED&quot;</code>, <code>&quot;VAEL_HTTP_CLOSED&quot;</code>) on invalid/conflicting route or closed router/group.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createRouter, json } from "vael:http";

const router = createRouter();
router.put("/items/{id}", async (req) => json({ id: req.param("id"), body: await req.json() }));
```

#### ServeMux.patch

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>patch(path: <span class="vael-tok-kw">string</span>, handler: <a class="vael-type-link" href="#handler">Handler</a>): <a class="vael-type-link" href="#servemux">ServeMux</a>;</code></pre>

Register a `PATCH` route.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Route path pattern.</td></tr><tr><td><code>handler</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#handler">Handler</a></code></td><td>Route handler function.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#servemux">ServeMux</a></code> — <code>this</code> for chaining.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>path</code> is invalid or <code>handler</code> is not a function.</li><li><code>Error</code> — (<code>&quot;VAEL_HTTP_INVALID_PATTERN&quot;</code>, <code>&quot;VAEL_HTTP_ROUTE_CONFLICT&quot;</code>, <code>&quot;VAEL_HTTP_ROUTE_LIMIT_EXCEEDED&quot;</code>, <code>&quot;VAEL_HTTP_CLOSED&quot;</code>) on invalid/conflicting route or closed router/group.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createRouter, json } from "vael:http";

const router = createRouter();
router.patch("/items/{id}", async (req) => json({ id: req.param("id"), patch: await req.json() }));
```

#### ServeMux.delete

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>delete(path: <span class="vael-tok-kw">string</span>, handler: <a class="vael-type-link" href="#handler">Handler</a>): <a class="vael-type-link" href="#servemux">ServeMux</a>;</code></pre>

Register a `DELETE` route.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Route path pattern.</td></tr><tr><td><code>handler</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#handler">Handler</a></code></td><td>Route handler function.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#servemux">ServeMux</a></code> — <code>this</code> for chaining.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>path</code> is invalid or <code>handler</code> is not a function.</li><li><code>Error</code> — (<code>&quot;VAEL_HTTP_INVALID_PATTERN&quot;</code>, <code>&quot;VAEL_HTTP_ROUTE_CONFLICT&quot;</code>, <code>&quot;VAEL_HTTP_ROUTE_LIMIT_EXCEEDED&quot;</code>, <code>&quot;VAEL_HTTP_CLOSED&quot;</code>) on invalid/conflicting route or closed router/group.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createRouter, noContent } from "vael:http";

const router = createRouter();
router.delete("/items/{id}", () => noContent());
```

#### ServeMux.use

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>use(...middlewares: <a class="vael-type-link" href="#middleware">Middleware</a>[]): <a class="vael-type-link" href="#servemux">ServeMux</a>;</code></pre>

Attach middleware to this router (or current route group).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>...middlewares</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#middleware">Middleware</a>[]</code></td><td>Middleware functions applied in left-to-right order.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#servemux">ServeMux</a></code> — <code>this</code> for chaining.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — if any middleware argument is not a function.</li><li><code>Error</code> — if called on a closed route group.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createRouter, logger, recover, requestId } from "vael:http";

const router = createRouter();
router.use(recover(), requestId(), logger());
```

#### ServeMux.group

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>group(prefix: <span class="vael-tok-kw">string</span>, fn: (sub: <a class="vael-type-link" href="#servemux">ServeMux</a>) =&gt; <span class="vael-tok-kw">void</span>): <a class="vael-type-link" href="#servemux">ServeMux</a>;</code></pre>

Mount a prefixed route group with optional group-local `.use()` middleware.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>prefix</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Path prefix for all routes registered inside <code>fn</code>.</td></tr><tr><td><code>fn</code></td><td><code class="vael-type-inline">(sub: <a class="vael-type-link" href="#servemux">ServeMux</a>) =&gt; <span class="vael-tok-kw">void</span></code></td><td>Builder callback receiving the scoped <code>ServeMux</code> group.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#servemux">ServeMux</a></code> — <code>this</code> for chaining.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>prefix</code> does not start with <code>'/'</code> or contains whitespace/<code>?</code>/<code>#</code>, or <code>fn</code> is not a function.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createRouter, json } from "vael:http";

const router = createRouter();
router.group("/api", (api) => {
  api.get("/health", () => json({ ok: true }));
});
```

#### ServeMux.static

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">static</span>(urlPrefix: <span class="vael-tok-kw">string</span>, rootDir: <span class="vael-tok-kw">string</span>, options?: <a class="vael-type-link" href="#staticoptions">StaticOptions</a>): <a class="vael-type-link" href="#servemux">ServeMux</a>;</code></pre>

Serve static files from `rootDir` under `urlPrefix` with traversal/symlink protection.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>urlPrefix</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>URL mount prefix (for example <code>&quot;/assets&quot;</code>).</td></tr><tr><td><code>rootDir</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Local filesystem directory root.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#staticoptions">StaticOptions</a></code></td><td>Optional static serving options (<code>{ index }</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#servemux">ServeMux</a></code> — <code>this</code> for chaining.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on invalid <code>urlPrefix</code>, <code>rootDir</code>, or <code>options</code>.</li><li><code>Error</code> — (<code>&quot;VAEL_HTTP_INVALID_PATH&quot;</code>, <code>&quot;VAEL_HTTP_INVALID_PATTERN&quot;</code>, <code>&quot;VAEL_HTTP_ROUTE_CONFLICT&quot;</code>, <code>&quot;VAEL_HTTP_ROUTE_LIMIT_EXCEEDED&quot;</code>, <code>&quot;VAEL_HTTP_CLOSED&quot;</code>) on path/route validation failure or closed router.</li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { createRouter } from "vael:http";

const router = createRouter();
router.static("/assets", "./public");
```

```ts
import { createRouter } from "vael:http";

const router = createRouter();
router.static("/downloads", "./files", { index: null });
```

#### ServeMux.close

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.20</span></div>
<pre class="vael-sig"><code>close(): <span class="vael-tok-kw">void</span>;</code></pre>

Release the router's native slot. Idempotent.

Abandoned muxes are also closed by a `FinalizationRegistry` backstop.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createRouter } from "vael:http";

const router = createRouter();
router.close();
```

#### ServeMux.[Symbol.dispose]

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.20</span></div>
<pre class="vael-sig"><code>[Symbol.dispose](): <span class="vael-tok-kw">void</span>;</code></pre>

Sync disposal hook delegating to `close()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createRouter } from "vael:http";

{
  using router = createRouter();
  router.get("/", () => undefined as never);
}
```

#### ServeMux.fetch

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>fetch(input: <span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#fetchinput">FetchInput</a>, init?: <a class="vael-type-link" href="#fetchinit">FetchInit</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#httpresponse">HttpResponse</a>&gt;;</code></pre>

Dispatch a direct in-memory request through the router with zero sockets.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>input</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#fetchinput">FetchInput</a></code></td><td>Request URL string or <code>FetchInput</code> descriptor.</td></tr><tr><td><code>init</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#fetchinit">FetchInit</a></code></td><td>Optional request method, headers, body, and remote address overrides.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#httpresponse">HttpResponse</a>&gt;</code> — Promise resolving to the produced <code>HttpResponse</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — on invalid <code>input</code> URL/object or <code>init</code> options.</li><li><code>Error</code> — (<code>&quot;VAEL_HTTP_CLOSED&quot;</code>, <code>&quot;VAEL_HTTP_INVALID_HEADER&quot;</code>, <code>&quot;VAEL_HTTP_LIMIT&quot;</code>, <code>&quot;VAEL_HTTP_INTERNAL&quot;</code>) when the router is closed or request headers/dispatch fail.</li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { createRouter, text } from "vael:http";

const router = createRouter();
router.get("/ping", () => text("pong"));
const res = await router.fetch("/ping");
console.log(res.status, res.text());
```

```ts
import { createRouter, json } from "vael:http";

const router = createRouter();
router.post("/echo", async (req) => json(await req.json()));
const res = await router.fetch("/echo", {
  method: "POST",
  headers: { "content-type": "application/json" },
  body: JSON.stringify({ hello: "world" }),
});
console.log(res.json());
```

## Interfaces

### QueryParams

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> QueryParams {
  <span class="vael-tok-kw">readonly</span> size: <span class="vael-tok-kw">number</span>;
  get(name: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;
  getAll(name: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span>[];
  has(name: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">boolean</span>;
  keys(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator" target="_blank" rel="noopener">IterableIterator</a>&lt;<span class="vael-tok-kw">string</span>&gt;;
  values(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator" target="_blank" rel="noopener">IterableIterator</a>&lt;<span class="vael-tok-kw">string</span>&gt;;
  entries(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator" target="_blank" rel="noopener">IterableIterator</a>&lt;[<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span>]&gt;;
  [Symbol.iterator](): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator" target="_blank" rel="noopener">IterableIterator</a>&lt;[<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span>]&gt;;
  forEach(callback: (value: <span class="vael-tok-kw">string</span>, key: <span class="vael-tok-kw">string</span>, parent: <a class="vael-type-link" href="#queryparams">QueryParams</a>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">void</span>;
  toString(): <span class="vael-tok-kw">string</span>;
}</code></pre>

Read-only URL query or `application/x-www-form-urlencoded` parameter bag.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>size</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Number of parameter entries.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### QueryParams.get

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>get(name: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;</code></pre>

Return the first value associated with `name`, or `null` if absent.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Parameter name.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span></code> — First parameter value, or <code>null</code>.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createRouter, text } from "vael:http";

const router = createRouter();
router.get("/search", (req) => text(req.query.get("q") ?? ""));
const res = await router.fetch("/search?q=vael");
console.log(res.text()); // "vael"
```

#### QueryParams.getAll

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>getAll(name: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span>[];</code></pre>

Return all values associated with `name` in insertion order.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Parameter name.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span>[]</code> — Array of matching parameter values.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createRouter, json } from "vael:http";

const router = createRouter();
router.get("/items", (req) => json(req.query.getAll("tag")));
const res = await router.fetch("/items?tag=a&tag=b");
console.log(res.json()); // ["a", "b"]
```

#### QueryParams.has

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>has(name: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">boolean</span>;</code></pre>

Return `true` if `name` is present at least once.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Parameter name.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code> — <code>true</code> if <code>name</code> exists.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createRouter, json } from "vael:http";

const router = createRouter();
router.get("/items", (req) => json({ debug: req.query.has("debug") }));
const res = await router.fetch("/items?debug=1");
console.log(res.json()); // { debug: true }
```

#### QueryParams.keys

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>keys(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator" target="_blank" rel="noopener">IterableIterator</a>&lt;<span class="vael-tok-kw">string</span>&gt;;</code></pre>

Iterate parameter names in insertion order.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator" target="_blank" rel="noopener">IterableIterator</a>&lt;<span class="vael-tok-kw">string</span>&gt;</code> — Iterator over parameter names.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createRouter, json } from "vael:http";

const router = createRouter();
router.get("/echo", (req) => json([...req.query.keys()]));
const res = await router.fetch("/echo?a=1&b=2");
console.log(res.json()); // ["a", "b"]
```

#### QueryParams.values

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>values(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator" target="_blank" rel="noopener">IterableIterator</a>&lt;<span class="vael-tok-kw">string</span>&gt;;</code></pre>

Iterate parameter values in insertion order.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator" target="_blank" rel="noopener">IterableIterator</a>&lt;<span class="vael-tok-kw">string</span>&gt;</code> — Iterator over parameter values.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createRouter, json } from "vael:http";

const router = createRouter();
router.get("/echo", (req) => json([...req.query.values()]));
const res = await router.fetch("/echo?a=1&b=2");
console.log(res.json()); // ["1", "2"]
```

#### QueryParams.entries

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>entries(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator" target="_blank" rel="noopener">IterableIterator</a>&lt;[<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span>]&gt;;</code></pre>

Iterate `[name, value]` pairs in insertion order.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator" target="_blank" rel="noopener">IterableIterator</a>&lt;[<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span>]&gt;</code> — Iterator over <code>[name, value]</code> entries.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createRouter, json } from "vael:http";

const router = createRouter();
router.get("/echo", (req) => json([...req.query.entries()]));
const res = await router.fetch("/echo?a=1");
console.log(res.json()); // [["a", "1"]]
```

#### QueryParams.[Symbol.iterator]

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>[Symbol.iterator](): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator" target="_blank" rel="noopener">IterableIterator</a>&lt;[<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span>]&gt;;</code></pre>

Default iterator yielding `[name, value]` pairs in insertion order.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator" target="_blank" rel="noopener">IterableIterator</a>&lt;[<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span>]&gt;</code> — Iterator over <code>[name, value]</code> entries.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createRouter, json } from "vael:http";

const router = createRouter();
router.get("/echo", (req) => json(Object.fromEntries(req.query)));
const res = await router.fetch("/echo?a=1&b=2");
console.log(res.json()); // { a: "1", b: "2" }
```

#### QueryParams.forEach

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>forEach(callback: (value: <span class="vael-tok-kw">string</span>, key: <span class="vael-tok-kw">string</span>, parent: <a class="vael-type-link" href="#queryparams">QueryParams</a>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Invoke `callback` once for each `[name, value]` entry in insertion order.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>callback</code></td><td><code class="vael-type-inline">(value: <span class="vael-tok-kw">string</span>, key: <span class="vael-tok-kw">string</span>, parent: <a class="vael-type-link" href="#queryparams">QueryParams</a>) =&gt; <span class="vael-tok-kw">void</span></code></td><td>Callback receiving <code>(value, key, parent)</code>.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createRouter, text } from "vael:http";

const router = createRouter();
router.get("/log", (req) => {
  req.query.forEach((value, key) => console.log(key, value));
  return text("ok");
});
```

#### QueryParams.toString

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>toString(): <span class="vael-tok-kw">string</span>;</code></pre>

Serialize all parameters as a URL-encoded query string.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — URL-encoded query string without a leading <code>&quot;?&quot;</code>.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createRouter, text } from "vael:http";

const router = createRouter();
router.get("/qs", (req) => text(req.query.toString()));
const res = await router.fetch("/qs?a=1&b=hello+world");
console.log(res.text());
```

### AbortSignalLike

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> AbortSignalLike {
  <span class="vael-tok-kw">readonly</span> aborted: <span class="vael-tok-kw">boolean</span>;
  addEventListener(<span class="vael-tok-kw">type</span>: <span class="vael-tok-str">&quot;abort&quot;</span>, listener: () =&gt; <span class="vael-tok-kw">void</span>, options?: { once?: <span class="vael-tok-kw">boolean</span> }): <span class="vael-tok-kw">void</span>;
  removeEventListener?(<span class="vael-tok-kw">type</span>: <span class="vael-tok-str">&quot;abort&quot;</span>, listener: () =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">void</span>;
}</code></pre>

Minimal abort-signal contract accepted by `serve({ signal })`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>aborted</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether the signal has already been aborted.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### AbortSignalLike.addEventListener

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>addEventListener(<span class="vael-tok-kw">type</span>: <span class="vael-tok-str">&quot;abort&quot;</span>, listener: () =&gt; <span class="vael-tok-kw">void</span>, options?: { once?: <span class="vael-tok-kw">boolean</span> }): <span class="vael-tok-kw">void</span>;</code></pre>

Register an `"abort"` listener.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>type</code></td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;abort&quot;</span></code></td><td>Event type (<code>&quot;abort&quot;</code>).</td></tr><tr><td><code>listener</code></td><td><code class="vael-type-inline">() =&gt; <span class="vael-tok-kw">void</span></code></td><td>Callback invoked upon abort.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">{ once?: <span class="vael-tok-kw">boolean</span> }</code></td><td>Optional listener options (<code>{ once }</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { serve, text } from "vael:http";

const ac = new AbortController();
ac.signal.addEventListener("abort", () => console.log("shutting down"), { once: true });
const server = serve({ port: 0, signal: ac.signal }, () => text("ok"));
ac.abort();
await server.finished;
```

#### AbortSignalLike.removeEventListener

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>removeEventListener?(<span class="vael-tok-kw">type</span>: <span class="vael-tok-str">&quot;abort&quot;</span>, listener: () =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Unregister a previously registered `"abort"` listener.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>type</code></td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;abort&quot;</span></code></td><td>Event type (<code>&quot;abort&quot;</code>).</td></tr><tr><td><code>listener</code></td><td><code class="vael-type-inline">() =&gt; <span class="vael-tok-kw">void</span></code></td><td>Listener callback to remove.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import type { AbortSignalLike } from "vael:http";

function detach(signal: AbortSignalLike, onAbort: () => void) {
  signal.removeEventListener?.("abort", onAbort);
}
```

### ResponseInit

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> ResponseInit {
  status?: <span class="vael-tok-kw">number</span>;
  headers?: <a class="vael-type-link" href="#headersinit">HeadersInit</a>;
}</code></pre>

Options accepted by `response`, `json`, `html`, `text`, and `noContent`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>status</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>HTTP status code (<code>200..=599</code>, default <code>200</code>; informational <code>1xx</code> is rejected).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>headers</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#headersinit">HeadersInit</a></code></td><td>HTTP response headers, validated against RFC 9110 and CRLF-safe rules.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr></tbody></table></div>

### SetCookieOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> SetCookieOptions {
  name: <span class="vael-tok-kw">string</span>;
  value: <span class="vael-tok-kw">string</span>;
  path?: <span class="vael-tok-kw">string</span>;
  domain?: <span class="vael-tok-kw">string</span>;
  maxAge?: <span class="vael-tok-kw">number</span>;
  httpOnly?: <span class="vael-tok-kw">boolean</span>;
  secure?: <span class="vael-tok-kw">boolean</span>;
  sameSite?: <a class="vael-type-link" href="#samesitepolicy">SameSitePolicy</a>;
}</code></pre>

Options accepted by `setCookie` and `formatSetCookie`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>name</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Cookie name (RFC 6265 token, no whitespace or separators).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>value</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Cookie value (CRLF-free).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>path</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Optional <code>Path</code> cookie attribute.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>domain</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Optional <code>Domain</code> cookie attribute.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>maxAge</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Optional <code>Max-Age</code> attribute in whole seconds.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>httpOnly</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether to include the <code>HttpOnly</code> attribute (default <code>true</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>secure</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether to include the <code>Secure</code> attribute (default <code>false</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>sameSite</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#samesitepolicy">SameSitePolicy</a></code></td><td>Optional <code>SameSite</code> attribute (<code>&quot;Lax&quot;</code>, <code>&quot;Strict&quot;</code>, or <code>&quot;None&quot;</code>; default <code>&quot;Lax&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr></tbody></table></div>

### RequestContext

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> RequestContext {
  <span class="vael-tok-kw">readonly</span> params: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#readonlytype" target="_blank" rel="noopener">Readonly</a>&lt;<a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span>&gt;&gt;;
  <span class="vael-tok-kw">readonly</span> state: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;;
  <span class="vael-tok-kw">readonly</span> remoteAddr: <span class="vael-tok-kw">string</span>;
}</code></pre>

Per-request context passed alongside `HttpRequest` to handlers and middleware.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>params</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#readonlytype" target="_blank" rel="noopener">Readonly</a>&lt;<a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span>&gt;&gt;</code></td><td>Matched route path parameters.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>state</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;</code></td><td>Mutable per-request state bag shared across middleware and handler.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>remoteAddr</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Remote peer address string.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr></tbody></table></div>

### StaticOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> StaticOptions {
  index?: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;
  dotfiles?: <span class="vael-tok-kw">boolean</span>;
}</code></pre>

Options accepted by `ServeMux.static(urlPrefix, rootDir, options)`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>index</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span></code></td><td>Directory index filename (default <code>&quot;index.html&quot;</code>, or <code>null</code> to disable directory index).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>dotfiles</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether dotfile path components (names starting with <code>.</code>) may be served. Default <code>false</code>; when false every component, including the index file, must be non-dotfile, and symlinks/reparse points are always refused.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.20</span></td></tr></tbody></table></div>

### FetchInput

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> FetchInput {
  url: <span class="vael-tok-kw">string</span>;
  method?: <span class="vael-tok-kw">string</span>;
  headers?: <a class="vael-type-link" href="#headersinit">HeadersInit</a>;
  body?: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">null</span>;
  remoteAddr?: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> timeoutMs?: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> signal?: AbortSignal;
}</code></pre>

Request input accepted by `ServeMux.fetch(input, init)`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>url</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Request URL or path+query string.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>method</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>HTTP method (default <code>&quot;GET&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>headers</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#headersinit">HeadersInit</a></code></td><td>Request headers.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>body</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">null</span></code></td><td>Request body string, bytes, or <code>null</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>remoteAddr</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Synthetic remote address string for testing.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>timeoutMs</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Overall deadline for the dispatch, in milliseconds: an integer between <code>1</code> and <code>600000</code>. Default <code>30000</code> (30s), the read timeout applied to streaming response bodies. The deadline is absolute from the start of the call (handler and middleware time counts against it, never added back); expiry rejects the returned promise with a <code>RangeError</code> and cancels any in-flight body read.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>signal</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">AbortSignal</code></td><td><code>AbortSignal</code> cancelling the dispatch: aborting rejects the returned promise and cancels any in-flight streaming body read instead of leaving the call pending.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr></tbody></table></div>

### FetchInit

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> FetchInit {
  method?: <span class="vael-tok-kw">string</span>;
  headers?: <a class="vael-type-link" href="#headersinit">HeadersInit</a>;
  body?: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">null</span>;
  remoteAddr?: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> timeoutMs?: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> signal?: AbortSignal;
}</code></pre>

Request init overrides accepted by `ServeMux.fetch(input, init)`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>method</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>HTTP method override (default <code>&quot;GET&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>headers</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#headersinit">HeadersInit</a></code></td><td>Request headers override.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>body</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">null</span></code></td><td>Request body override.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>remoteAddr</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Synthetic remote address override.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>timeoutMs</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Overall dispatch deadline in milliseconds: an integer between <code>1</code> and <code>600000</code>, absolute from the start of the call (default <code>30000</code>, the streaming read timeout). Expiry rejects with a <code>RangeError</code> and cancels any in-flight body read. Overrides <code>FetchInput.timeoutMs</code> when both are supplied.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>signal</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">AbortSignal</code></td><td><code>AbortSignal</code> cancelling the dispatch: aborting rejects the returned promise and cancels any in-flight streaming body read. Overrides <code>FetchInput.signal</code> when both are supplied.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr></tbody></table></div>

### RecoverOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> RecoverOptions {
  onError?: (error: <span class="vael-tok-kw">unknown</span>, req: <a class="vael-type-link" href="#httprequest">HttpRequest</a>, ctx: <a class="vael-type-link" href="#requestcontext">RequestContext</a>) =&gt; <span class="vael-tok-kw">void</span>;
}</code></pre>

Options accepted by `recover()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>onError</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">(error: <span class="vael-tok-kw">unknown</span>, req: <a class="vael-type-link" href="#httprequest">HttpRequest</a>, ctx: <a class="vael-type-link" href="#requestcontext">RequestContext</a>) =&gt; <span class="vael-tok-kw">void</span></code></td><td>Optional error observer invoked when a downstream handler throws or rejects.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr></tbody></table></div>

### RequestIdOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> RequestIdOptions {
  headerName?: <span class="vael-tok-kw">string</span>;
  generator?: () =&gt; <span class="vael-tok-kw">string</span>;
}</code></pre>

Options accepted by `requestId()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>headerName</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Request/response header name (default <code>&quot;x-request-id&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>generator</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">() =&gt; <span class="vael-tok-kw">string</span></code></td><td>Custom ID generator invoked when no valid incoming request ID header is present.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr></tbody></table></div>

### LogEntry

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> LogEntry {
  <span class="vael-tok-kw">readonly</span> method: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> path: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> status: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> durationMs: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> requestId: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">undefined</span>;
}</code></pre>

Structured request log record passed to `logger({ sink })`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>method</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>HTTP method.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>path</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Request pathname.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>status</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Response HTTP status code.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>durationMs</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Request handling duration in milliseconds.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>requestId</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">undefined</span></code></td><td>Request ID from <code>ctx.state.requestId</code>, if set.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr></tbody></table></div>

### LoggerOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> LoggerOptions {
  sink?: (entry: <a class="vael-type-link" href="#logentry">LogEntry</a>, line: <span class="vael-tok-kw">string</span>) =&gt; <span class="vael-tok-kw">void</span>;
}</code></pre>

Options accepted by `logger()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>sink</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">(entry: <a class="vael-type-link" href="#logentry">LogEntry</a>, line: <span class="vael-tok-kw">string</span>) =&gt; <span class="vael-tok-kw">void</span></code></td><td>Custom sink receiving each <code>LogEntry</code> and its sanitized log line (defaults to <code>console.info</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr></tbody></table></div>

### SecurityHeadersOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> SecurityHeadersOptions {
  contentTypeOptions?: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">false</span>;
  frameOptions?: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">false</span>;
  referrerPolicy?: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">false</span>;
}</code></pre>

Options accepted by `securityHeaders()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>contentTypeOptions</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">false</span></code></td><td><code>X-Content-Type-Options</code> value (default <code>&quot;nosniff&quot;</code>, or <code>false</code> to omit).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>frameOptions</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">false</span></code></td><td><code>X-Frame-Options</code> value (default <code>&quot;DENY&quot;</code>, or <code>false</code> to omit).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>referrerPolicy</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">false</span></code></td><td><code>Referrer-Policy</code> value (default <code>&quot;no-referrer&quot;</code>, or <code>false</code> to omit).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr></tbody></table></div>

### CorsOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> CorsOptions {
  origin?: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">string</span>[] | ((origin: <span class="vael-tok-kw">string</span>, req: <a class="vael-type-link" href="#httprequest">HttpRequest</a>) =&gt; <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">boolean</span> | <span class="vael-tok-kw">null</span> | <span class="vael-tok-kw">undefined</span>);
  methods?: <span class="vael-tok-kw">string</span>[];
  allowHeaders?: <span class="vael-tok-kw">string</span>[];
  exposeHeaders?: <span class="vael-tok-kw">string</span>[];
  credentials?: <span class="vael-tok-kw">boolean</span>;
  maxAge?: <span class="vael-tok-kw">number</span>;
}</code></pre>

Options accepted by `cors()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>origin</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">string</span>[] | ((origin: <span class="vael-tok-kw">string</span>, req: <a class="vael-type-link" href="#httprequest">HttpRequest</a>) =&gt; <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">boolean</span> | <span class="vael-tok-kw">null</span> | <span class="vael-tok-kw">undefined</span>)</code></td><td>Allowed origin string, list of origins, or dynamic predicate callback.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>methods</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span>[]</code></td><td>Allowed HTTP methods for preflight responses.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>allowHeaders</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span>[]</code></td><td>Allowed request headers for preflight responses.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>exposeHeaders</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span>[]</code></td><td>Response headers exposed to browser clients.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>credentials</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether to emit <code>Access-Control-Allow-Credentials: true</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>maxAge</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Preflight cache duration (<code>Access-Control-Max-Age</code>) in seconds.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr></tbody></table></div>

### ServeOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> ServeOptions {
  host?: <span class="vael-tok-kw">string</span>;
  port?: <span class="vael-tok-kw">number</span>;
  maxBodyBytes?: <span class="vael-tok-kw">number</span>;
  signal?: <a class="vael-type-link" href="#abortsignallike">AbortSignalLike</a>;
  maxAggregateBodyBytes?: <span class="vael-tok-kw">number</span>;
  writeTimeoutMs?: <span class="vael-tok-kw">number</span>;
  shutdownTimeoutMs?: <span class="vael-tok-kw">number</span>;
  onError?: (
      error: <span class="vael-tok-kw">unknown</span>,
      req?: <a class="vael-type-link" href="#httprequest">HttpRequest</a>,
    ) =&gt;
      | <a class="vael-type-link" href="#httpresponse">HttpResponse</a>
      | Response
      | <span class="vael-tok-kw">void</span>
      | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#httpresponse">HttpResponse</a> | Response | <span class="vael-tok-kw">void</span>&gt;;
}</code></pre>

Options accepted by `serve(options, handlerOrMux)`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>host</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Bind host IP or hostname (default <code>&quot;127.0.0.1&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>port</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Bind port (<code>0..=65535</code>, default <code>8080</code>; <code>0</code> selects an ephemeral OS port).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>maxBodyBytes</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Maximum accepted request body size in bytes (default <code>10 MiB</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>signal</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#abortsignallike">AbortSignalLike</a></code></td><td>Optional abort signal that closes the server when aborted.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>maxAggregateBodyBytes</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Aggregate in-flight request-body budget in bytes. Default 64 MiB. Maximum 256 MiB. Exhaustion fails the request with 503.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.20</span></td></tr><tr><td><code>writeTimeoutMs</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Response write stall deadline in milliseconds. Default 30000. Maximum 600000.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.20</span></td></tr><tr><td><code>shutdownTimeoutMs</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Bound for <code>close()</code> / <code>finished</code> handler drain. Default 5000.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.20</span></td></tr><tr><td><code>onError</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">(
      error: <span class="vael-tok-kw">unknown</span>,
      req?: <a class="vael-type-link" href="#httprequest">HttpRequest</a>,
    ) =&gt;
      | <a class="vael-type-link" href="#httpresponse">HttpResponse</a>
      | Response
      | <span class="vael-tok-kw">void</span>
      | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#httpresponse">HttpResponse</a> | Response | <span class="vael-tok-kw">void</span>&gt;</code></td><td>Observes unexpected handler failures (expected <code>HttpError</code>s are mapped directly and do not invoke this hook). May return an <code>HttpResponse</code> or Web <code>Response</code> replacement.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.20</span></td></tr></tbody></table></div>

### Server

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> Server {
  <span class="vael-tok-kw">readonly</span> host: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> port: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">readonly</span> addr: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> url: <span class="vael-tok-kw">string</span>;
  close(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
  <span class="vael-tok-kw">readonly</span> finished: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
  [Symbol.asyncDispose](): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
}</code></pre>

Running HTTP/1.1 server handle returned by `serve()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>host</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Bound host address string.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>port</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Bound TCP port (resolved ephemeral port when started with <code>port: 0</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>addr</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Bound <code>host:port</code> socket string.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>url</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Base HTTP URL (for example <code>&quot;http://127.0.0.1:8080&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>finished</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></td><td>Promise that resolves once the server has stopped.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### Server.close

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>close(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Gracefully stop accepting connections and close the HTTP server.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code> — Promise resolving once shutdown finishes.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { serve, text } from "vael:http";

const server = serve({ port: 0 }, () => text("ok"));
console.log("Listening on", server.url);
await server.close();
```

#### Server.[Symbol.asyncDispose]

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>[Symbol.asyncDispose](): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Async disposal hook (`await using`) delegating to `close()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code> — Promise resolving once the server has closed.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { serve, text } from "vael:http";

await using server = serve({ port: 0 }, () => text("ok"));
console.log(server.port);
```

## Type Aliases

### HeadersInit

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> HeadersInit = <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">undefined</span>&gt; | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" target="_blank" rel="noopener">ReadonlyArray</a>&lt;<span class="vael-tok-kw">readonly</span> [<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">string</span>]&gt;;</code></pre>

HTTP header collection input: either a plain object or ordered `[name, value]` pairs.

### RedirectStatus

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> RedirectStatus = <span class="vael-tok-num">301</span> | <span class="vael-tok-num">302</span> | <span class="vael-tok-num">303</span> | <span class="vael-tok-num">307</span> | <span class="vael-tok-num">308</span>;</code></pre>

Supported HTTP redirect status codes.

### SameSitePolicy

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> SameSitePolicy = <span class="vael-tok-str">&quot;Lax&quot;</span> | <span class="vael-tok-str">&quot;Strict&quot;</span> | <span class="vael-tok-str">&quot;None&quot;</span>;</code></pre>

`Set-Cookie` `SameSite` policy attribute.

### Handler

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> Handler = (
  req: <a class="vael-type-link" href="#httprequest">HttpRequest</a>,
  ctx: <a class="vael-type-link" href="#requestcontext">RequestContext</a>,
) =&gt; <a class="vael-type-link" href="#httpresponse">HttpResponse</a> | Response | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#httpresponse">HttpResponse</a> | Response&gt;;</code></pre>

HTTP handler returning an `HttpResponse` or a Web `Response` (synchronously or as a `Promise`).

Returning a Web `Response` converts it into an immutable `HttpResponse`;
opaque/network-error responses with `status === 0` and non-empty bodies on
`204`, `205`, or `304` are rejected.

### Middleware

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> Middleware = (next: <a class="vael-type-link" href="#handler">Handler</a>) =&gt; <a class="vael-type-link" href="#handler">Handler</a>;</code></pre>

Composable middleware wrapping a downstream `Handler`.
