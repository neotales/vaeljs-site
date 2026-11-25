---
title: vael:http
description: Go 1.22+ ServeMux HTTP router, middleware, traversal-safe static file serving, cookies, and live HTTP/1.1 server.
---

`vael:http` provides a Go 1.22+ `ServeMux`-style router, immutable request/response types, composable middleware, traversal-safe static file serving, RFC 6265 cookies, zero-socket `.fetch()` testing, and a live HTTP/1.1 server backed by `hyper` and `tokio`.

| Added in | Runtimes | Cargo Feature |
| --- | --- | --- |
| `v0.0.0-alpha.0` | `vjs` (V8 only) | `vael-http` (enabled by default in `vaeljs-core`; absent from `vjs-lite`) |

## Routing & Go 1.22+ Patterns

Create a router with `createRouter()` or `new ServeMux()`. Patterns follow Go 1.22+ `ServeMux` syntax:

- **Method prefix** (optional): `"GET /users/{id}"`, `"POST /items"`. Omitting the method matches any valid HTTP method.
- **Single-segment parameter**: `"/users/{id}"` matches one non-empty path segment (percent-decoded into `ctx.params.id` and `req.param("id")`).
- **Trailing wildcard**: `"/files/{path...}"` matches the remaining path segments as a single parameter.

Precedence is deterministic left-to-right (`literal > {param} > {wildcard...}`), then method-specific over any-method. `GET` routes automatically satisfy `HEAD` requests unless a `HEAD` route matches with equal or higher specificity; matching a path with an unsupported method returns `405 Method Not Allowed` with an `Allow` header.

### Router & Server Entrypoints

| Export | Signature | Description | Since |
| --- | --- | --- | --- |
| `createRouter` | `() => ServeMux` | Create a new Go 1.22+ pattern router. | `0.0.0-alpha.0` |
| `ServeMux` | `new ServeMux()` | Router class supporting Go 1.22+ patterns, middleware, static files, and `.fetch()`. | `0.0.0-alpha.0` |
| `serve` | `(handlerOrMux) => Server` / `(options, handlerOrMux) => Server` | Start a live HTTP/1.1 server backed by `hyper` and `tokio`. | `0.0.0-alpha.0` |

### `ServeMux` Methods

| Method | Signature | Description | Since |
| --- | --- | --- | --- |
| `handle` | `(pattern: string, handler: Handler) => ServeMux` | Register a Go 1.22+ pattern. | `0.0.0-alpha.0` |
| `get` | `(path: string, handler: Handler) => ServeMux` | Register a `GET` (and automatic `HEAD`) route. | `0.0.0-alpha.0` |
| `post` | `(path: string, handler: Handler) => ServeMux` | Register a `POST` route. | `0.0.0-alpha.0` |
| `put` | `(path: string, handler: Handler) => ServeMux` | Register a `PUT` route. | `0.0.0-alpha.0` |
| `patch` | `(path: string, handler: Handler) => ServeMux` | Register a `PATCH` route. | `0.0.0-alpha.0` |
| `delete` | `(path: string, handler: Handler) => ServeMux` | Register a `DELETE` route. | `0.0.0-alpha.0` |
| `use` | `(...middlewares: Middleware[]) => ServeMux` | Attach middleware to this router or active `.group()`. | `0.0.0-alpha.0` |
| `group` | `(prefix: string, fn: (sub: ServeMux) => void) => ServeMux` | Mount a prefixed route group with group-local `.use()`. | `0.0.0-alpha.0` |
| `static` | `(urlPrefix: string, rootDir: string, options?: StaticOptions) => ServeMux` | Serve files from `rootDir` under `urlPrefix`. | `0.0.0-alpha.0` |
| `fetch` | `(input: string \| FetchInput, init?: FetchInit) => Promise<HttpResponse>` | Dispatch an in-memory request with zero sockets. | `0.0.0-alpha.0` |

`static()` rejects `..` traversal, `%2e%2e`, backslashes, NUL/control bytes, colons, encoded slashes (`%2f`), and symlinks escaping `rootDir`. `StaticOptions` accepts `{ index?: string | null }` (defaults to `"index.html"`; `null` disables directory index resolution).

## Requests & Responses

Handlers receive `(req: HttpRequest, ctx: RequestContext)` and return `HttpResponse | Promise<HttpResponse>`. `ctx` exposes `{ params, state, remoteAddr }`.

### `HttpRequest`

| Member | Type / Signature | Description | Since |
| --- | --- | --- | --- |
| `method`, `url`, `path`, `remoteAddr` | `readonly string` | Request method, full URL, path, and peer address. | `0.0.0-alpha.0` |
| `query` | `readonly QueryParams` | Read-only parameter bag (`size`, `get`, `getAll`, `has`, `keys`, `values`, `entries`, `forEach`, `toString`). | `0.0.0-alpha.0` |
| `headers`, `params`, `cookies` | `readonly Readonly<Record<string, string>>` | Collapsed headers, route parameters, and parsed cookies. | `0.0.0-alpha.0` |
| `header(name)` / `param(name)` | `(name: string) => string \| undefined` | Case-insensitive header lookup and route parameter lookup. | `0.0.0-alpha.0` |
| `bodyBytes()` | `() => Uint8Array` | Fresh copy of the raw request body bytes. | `0.0.0-alpha.0` |
| `text()` | `() => Promise<string>` | Strict UTF-8 body decode (throws `HttpError(400)` on invalid UTF-8). | `0.0.0-alpha.0` |
| `json<T>()` | `<T = unknown>() => Promise<T>` | Parse JSON body (throws `HttpError(400)` on invalid UTF-8 or JSON). | `0.0.0-alpha.0` |
| `form()` | `() => Promise<QueryParams>` | Decode `application/x-www-form-urlencoded` body. | `0.0.0-alpha.0` |

### `HttpResponse` & Response Builders

| Export / Member | Signature | Description | Since |
| --- | --- | --- | --- |
| `HttpResponse` | `status`, `headers`, `body`, `header()`, `headerValues()`, `bytes()`, `text()`, `json<T>()` | Immutable HTTP response class. | `0.0.0-alpha.0` |
| `response` | `(body?: string \| Uint8Array \| null, init?: ResponseInit) => HttpResponse` | Construct an immutable response. | `0.0.0-alpha.0` |
| `json` | `(data: unknown, init?: ResponseInit) => HttpResponse` | `content-type: application/json; charset=utf-8`. | `0.0.0-alpha.0` |
| `html` | `(body: string, init?: ResponseInit) => HttpResponse` | `content-type: text/html; charset=utf-8`. | `0.0.0-alpha.0` |
| `text` | `(body: string, init?: ResponseInit) => HttpResponse` | `content-type: text/plain; charset=utf-8`. | `0.0.0-alpha.0` |
| `redirect` | `(location: string, status?: RedirectStatus) => HttpResponse` | Redirect (`301 \| 302 \| 303 \| 307 \| 308`, default `302`). | `0.0.0-alpha.0` |
| `noContent` | `(init?: ResponseInit) => HttpResponse` | `204 No Content`. | `0.0.0-alpha.0` |
| `setCookie` | `(res: HttpResponse, cookie: SetCookieOptions) => HttpResponse` | Return a new `HttpResponse` with a CRLF-safe `Set-Cookie` header appended. | `0.0.0-alpha.0` |

`ResponseInit` accepts `{ status?: number; headers?: HeadersInit }` where `HeadersInit` is a plain object or `[name, value]` pairs validated against RFC 9110 and CRLF-safe rules.

## Errors, Middleware & Cookies

`ServeMux` and `recover()` convert thrown `HttpError` instances into responses: JSON (`{ error, status, code?, details? }`) when the `Accept` header includes `application/json`, or plain text otherwise.

| Category | Export | Signature | Since |
| --- | --- | --- | --- |
| Error class | `HttpError` | `new HttpError(status, message?, code?, details?)` (with optional `headers`) | `0.0.0-alpha.0` |
| Error helpers | `httpError` | `(status, message?, code?, details?) => HttpError` | `0.0.0-alpha.0` |
| Error helpers | `badRequest`, `unauthorized`, `forbidden`, `notFound`, `conflict` | `(message?: string, code?: string) => HttpError` | `0.0.0-alpha.0` |
| Error helper | `methodNotAllowed` | `(allow?: string[], message?: string) => HttpError` | `0.0.0-alpha.0` |
| Middleware | `recover` | `(options?: { onError?: (error, req, ctx) => void }) => Middleware` | `0.0.0-alpha.0` |
| Middleware | `requestId` | `(options?: { headerName?: string; generator?: () => string }) => Middleware` | `0.0.0-alpha.0` |
| Middleware | `logger` | `(options?: { sink?: (entry: LogEntry) => void }) => Middleware` | `0.0.0-alpha.0` |
| Middleware | `securityHeaders` | `(options?: { contentTypeOptions?: string \| false; frameOptions?: string \| false; referrerPolicy?: string \| false }) => Middleware` | `0.0.0-alpha.0` |
| Middleware | `cors` | `(options?: CorsOptions) => Middleware` | `0.0.0-alpha.0` |
| Middleware | `compose` | `(...middlewares: Middleware[]) => Middleware` | `0.0.0-alpha.0` |
| Cookies | `parseCookies` | `(header: string) => Record<string, string>` | `0.0.0-alpha.0` |
| Cookies | `formatSetCookie` | `(options: SetCookieOptions) => string` | `0.0.0-alpha.0` |

`SetCookieOptions` accepts `{ name, value, path?, domain?, maxAge?, httpOnly?, secure?, sameSite?: "Lax" | "Strict" | "None" }`. `CorsOptions` accepts `{ origin?, methods?, allowHeaders?, exposeHeaders?, credentials?, maxAge? }`.

## Live Server (`serve`)

`serve(handlerOrMux)` or `serve(options, handlerOrMux)` starts an HTTP/1.1 server backed by `hyper` and `tokio::net::TcpListener`, returning a `Server` handle.

- **`ServeOptions`**: `host` (default `"127.0.0.1"`), `port` (default `8080`; `0` binds an ephemeral port), `maxBodyBytes` (default `10 MiB`, hard cap `256 MiB`), `signal` (`AbortSignalLike`).

| `Server` Member | Type / Signature | Description | Since |
| --- | --- | --- | --- |
| `host`, `port`, `addr`, `url` | `readonly string` / `readonly number` | Bound listener host, port, `host:port`, and HTTP URL. | `0.0.0-alpha.0` |
| `finished` | `readonly Promise<void>` | Resolves once the listener has stopped accepting and serving. | `0.0.0-alpha.0` |
| `close` | `() => Promise<void>` | Gracefully shut down the server. | `0.0.0-alpha.0` |
| `[Symbol.asyncDispose]` | `() => Promise<void>` | Async disposal hook (`await using`) delegating to `close()`. | `0.0.0-alpha.0` |

## Example

```ts
import {
  badRequest,
  createRouter,
  json,
  logger,
  recover,
  requestId,
  serve,
} from "vael:http";

const app = createRouter();
app.use(recover(), requestId(), logger());

app.get("/health", () => json({ ok: true }));

app.group("/api", (api) => {
  api.get("/users/{id}", (req, ctx) => {
    const id = req.param("id");
    if (!id || id === "0") throw badRequest("invalid user id", "INVALID_ID");
    return json({ id, requestId: ctx.state.requestId });
  });
});

// Zero-socket in-memory request test
const res = await app.fetch("/api/users/42");
console.log(res.status, res.json());

// Live HTTP/1.1 server on an ephemeral port
await using server = serve({ port: 0 }, app);
console.log(`Listening on ${server.url}`);
```
