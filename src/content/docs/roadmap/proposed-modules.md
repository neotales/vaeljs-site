---
title: "Proposed Modules & API Contracts"
description: Status badges and draft TypeScript API contracts for proposed VaelJS modules (vael:os v2, vael:os/dirs, vael:ansi, vael:fmt, vael:ssh v2, vael:fs/acl, vael:exec, vael:archive, vael:fetch, vael:crypto v2, vael:db v2, messaging clients, vjs lsp, and Vaelhoard).
---

This page publishes the draft TypeScript API contracts for proposed `vael:*` modules and ecosystem tooling on the VaelJS roadmap. Contracts marked **Draft Contract** or **Planned** are subject to refinement before shipping; **Gated** items depend on upstream platform milestones.

<div class="vael-api-header-card">
  <div class="vael-api-header-row">
    <span class="vael-api-spec"><code>Roadmap Status Key</code></span>
    <div class="vael-api-pills">
      <span class="vael-pill vael-pill-both">Draft Contract</span>
      <span class="vael-pill vael-pill-since">Planned</span>
      <span class="vael-pill vael-pill-kind">Gated</span>
    </div>
  </div>
  <div class="vael-api-feature">Every heavier module remains compile-time opt-outable via Cargo features so minimal <code>vjs</code> and <code>vjs-lite</code> embeddings stay lean.</div>
</div>

## `vael:os` v2

<div class="vael-api-meta">
  <span class="vael-pill vael-pill-both">Draft Contract</span>
  <span class="vael-pill vael-pill-v8">vjs</span>
  <span class="vael-pill vael-pill-lite">vjs-lite</span>
</div>

Extends the build-target constants in [`vael:os`](/modules/vael-os/) with normalized host OS release metadata across Linux (`/etc/os-release`, fallback `/usr/lib/os-release`), Windows (`RtlGetVersion` + `GetProductInfo`, avoiding manifest-skewed `GetVersionEx`), and macOS (`SystemVersion.plist`).

```ts
declare module "vael:os" {
  export type OsVariant = "desktop" | "server" | "domain-controller" | (string & {});

  export interface OsReleaseInfo {
    readonly id: string;           // e.g. "ubuntu", "alpine", "windows", "macos"
    readonly name: string;         // e.g. "Ubuntu", "Windows Server 2025", "macOS"
    readonly prettyName: string;
    readonly version: string | null;
    readonly versionId: string | null;
    readonly codename: string | null;
    readonly build: string | null;
    readonly edition: string | null; // e.g. "Enterprise", "LTSC", "ServerStandard"
    readonly variant: OsVariant | null;
  }

  export function release(): OsReleaseInfo;
}
```

## `vael:os/dirs`

<div class="vael-api-meta">
  <span class="vael-pill vael-pill-since">Planned</span>
  <span class="vael-pill vael-pill-v8">vjs</span>
  <span class="vael-pill vael-pill-lite">vjs-lite</span>
</div>

Cross-platform standard directories combining `.NET Environment.SpecialFolder` semantics (Windows KnownFolders / macOS `~/Library`) with first-class **XDG Base Directory Specification** support on Unix. Returns `string | null` without creating directories implicitly.

```ts
declare module "vael:os/dirs" {
  export interface XdgDirectories {
    readonly configHome: string | null;
    readonly dataHome: string | null;
    readonly cacheHome: string | null;
    readonly stateHome: string | null;
    readonly runtimeDir: string | null;
    readonly configDirs: readonly string[];
    readonly dataDirs: readonly string[];
  }

  export function homeDir(): string | null;
  export function configDir(): string | null;
  export function dataDir(): string | null;
  export function localDataDir(): string | null;
  export function cacheDir(): string | null;
  export function stateDir(): string | null;
  export function runtimeDir(): string | null;
  export function tempDir(): string;
  export function desktopDir(): string | null;
  export function documentsDir(): string | null;
  export function downloadsDir(): string | null;
  export function xdgDirs(): XdgDirectories;
}
```

## `vael:ansi`

<div class="vael-api-meta">
  <span class="vael-pill vael-pill-both">Draft Contract</span>
  <span class="vael-pill vael-pill-v8">vjs</span>
  <span class="vael-pill vael-pill-lite">vjs-lite</span>
</div>

Zero-dependency ECMA-48 / xterm ANSI module covering SGR styling (16 standard/bright colors, 256-color, 24-bit TrueColor), `NO_COLOR` / `FORCE_COLOR` / `COLORTERM` / `TERM` capability detection, cursor movement and shape control, screen/line erasing and alternate-screen scrolling, OSC 8 hyperlinks, DEC mode 2026 synchronized output, and ANSI/wide-Unicode-aware text inspection and wrapping (replacing the userland helper in [ANSI Colors & Terminal Output](/guides/ansi-and-terminal/)).

```ts
declare module "vael:ansi" {
  export type ColorLevel = 0 | 1 | 2 | 3;
  export type CursorShape = "block" | "bar" | "underline";

  export type AnsiNamedColor =
    | "black" | "red" | "green" | "yellow" | "blue" | "magenta" | "cyan" | "white" | "gray"
    | "brightBlack" | "brightRed" | "brightGreen" | "brightYellow"
    | "brightBlue" | "brightMagenta" | "brightCyan" | "brightWhite";

  export type AnsiColor =
    | AnsiNamedColor
    | number
    | { readonly r: number; readonly g: number; readonly b: number }
    | `#${string}`;

  export interface StyleOptions {
    bold?: boolean;
    dim?: boolean;
    italic?: boolean;
    underline?: boolean;
    strikethrough?: boolean;
    inverse?: boolean;
    hidden?: boolean;
    fg?: AnsiColor;
    bg?: AnsiColor;
    force?: boolean;
  }

  export interface TruncateOptions {
    ellipsis?: string;
    position?: "end" | "start" | "middle";
  }

  export interface WrapOptions {
    hard?: boolean;
    trim?: boolean;
    wordWrap?: boolean;
  }

  // Color capability detection (`NO_COLOR` / `FORCE_COLOR` / `COLORTERM` / `TERM`)
  export function detectColorLevel(stream?: "stdout" | "stderr"): ColorLevel;
  export function supportsColor(stream?: "stdout" | "stderr"): boolean;

  // SGR styling & modifiers
  export function style(text: string, options: StyleOptions): string;
  export function bold(text: string): string;
  export function dim(text: string): string;
  export function italic(text: string): string;
  export function underline(text: string): string;
  export function strikethrough(text: string): string;
  export function inverse(text: string): string;
  export function hidden(text: string): string;
  export function reset(text?: string): string;

  // 16 standard + bright foreground colors
  export function black(text: string): string;
  export function red(text: string): string;
  export function green(text: string): string;
  export function yellow(text: string): string;
  export function blue(text: string): string;
  export function magenta(text: string): string;
  export function cyan(text: string): string;
  export function white(text: string): string;
  export function brightBlack(text: string): string;
  export function brightRed(text: string): string;
  export function brightGreen(text: string): string;
  export function brightYellow(text: string): string;
  export function brightBlue(text: string): string;
  export function brightMagenta(text: string): string;
  export function brightCyan(text: string): string;
  export function brightWhite(text: string): string;

  // Generic, 256-color, and 24-bit TrueColor helpers
  export function fg(color: AnsiColor, text: string): string;
  export function bg(color: AnsiColor, text: string): string;
  export function ansi256(code: number, text: string): string;
  export function ansi256(code: number): (text: string) => string;
  export function bgAnsi256(code: number, text: string): string;
  export function bgAnsi256(code: number): (text: string) => string;
  export function rgb(r: number, g: number, b: number, text: string): string;
  export function rgb(r: number, g: number, b: number): (text: string) => string;
  export function bgRgb(r: number, g: number, b: number, text: string): string;
  export function bgRgb(r: number, g: number, b: number): (text: string) => string;
  export function hex(color: string, text: string): string;
  export function hex(color: string): (text: string) => string;
  export function bgHex(color: string, text: string): string;
  export function bgHex(color: string): (text: string) => string;

  // Cursor movement & state (0-based coordinates for `cursorTo`)
  export function cursorTo(x: number, y?: number): string;
  export function cursorMove(dx: number, dy?: number): string;
  export function cursorUp(n?: number): string;
  export function cursorDown(n?: number): string;
  export function cursorForward(n?: number): string;
  export function cursorBack(n?: number): string;
  export function cursorNextLine(n?: number): string;
  export function cursorPrevLine(n?: number): string;
  export const cursorLeft: string;
  export const cursorSave: string;
  export const cursorRestore: string;
  export const cursorShow: string;
  export const cursorHide: string;
  export function cursorShape(shape: CursorShape, blink?: boolean): string;

  // Erase, screen & scroll
  export const eraseLine: string;
  export const eraseLineEnd: string;
  export const eraseLineStart: string;
  export function eraseLines(count: number): string;
  export const eraseScreen: string;
  export const eraseDown: string;
  export const eraseUp: string;
  export const clearScreen: string;
  export function scrollUp(n?: number): string;
  export function scrollDown(n?: number): string;
  export const enterAltScreen: string;
  export const exitAltScreen: string;

  // OSC & flicker-free synchronized output (DEC mode 2026)
  export function hyperlink(label: string, url: string): string;
  export function setTitle(title: string): string;
  export const bell: string;
  export const syncOutputStart: string;
  export const syncOutputEnd: string;

  // ANSI & wide-Unicode / emoji inspection and wrapping
  export function stripAnsi(text: string): string;
  export function visibleWidth(text: string): number;
  export function truncate(text: string, maxWidth: number, options?: TruncateOptions): string;
  export function wrap(text: string, columns: number, options?: WrapOptions): string;
}
```

## `vael:fmt`

<div class="vael-api-meta">
  <span class="vael-pill vael-pill-both">Draft Contract</span>
  <span class="vael-pill vael-pill-v8">vjs</span>
  <span class="vael-pill vael-pill-lite">vjs-lite</span>
</div>

Go-style string formatting and human-readable CLI output utilities: positional formatting verbs (`%s`, `%d`, `%i`, `%f`, `%x`, `%X`, `%o`, `%q`, `%v`, `%+v`, `%#v`, `%T`, `%%`), stdout/stderr helpers, bounded `inspect()` with circular-reference safety, unit formatters (`formatBytes`, `formatDuration`), and ANSI-width-aware terminal tables.

```ts
declare module "vael:fmt" {
  export interface InspectOptions {
    /** Maximum nesting depth before collapsing. Defaults to `4`. */
    depth?: number;
    /** Override colorization (defaults to `NO_COLOR` / `FORCE_COLOR` / TTY detection). */
    colors?: boolean;
    showHidden?: boolean;
    compact?: boolean;
    breakLength?: number;
    maxArrayLength?: number;
    maxStringLength?: number;
  }

  export interface FormatBytesOptions {
    /** `"binary"` uses 1024-based units (`KiB`, `MiB`); `"decimal"` uses 1000-based (`KB`, `MB`). Defaults to `"binary"`. */
    standard?: "binary" | "decimal";
    decimals?: number;
  }

  export interface FormatDurationOptions {
    style?: "short" | "long";
    maxUnits?: number;
  }

  export interface TableColumn {
    readonly key: string;
    readonly header?: string;
    readonly align?: "left" | "right" | "center";
    readonly maxWidth?: number;
  }

  export interface TableOptions {
    columns?: readonly (string | TableColumn)[];
    border?: "unicode" | "ascii" | "none";
    header?: boolean;
    padding?: number;
  }

  /** Format with Go-style verbs (`%s`, `%d`, `%i`, `%f`, `%x`, `%X`, `%o`, `%q`, `%v`, `%+v`, `%#v`, `%T`, `%%`). */
  export function sprintf(format: string, ...args: unknown[]): string;

  /** Format and write to stdout without a trailing newline. */
  export function printf(format: string, ...args: unknown[]): void;
  /** Write space-separated formatted values to stdout followed by `\n`. */
  export function println(...args: unknown[]): void;
  /** Format and write to stderr without a trailing newline. */
  export function eprintf(format: string, ...args: unknown[]): void;
  /** Write space-separated formatted values to stderr followed by `\n`. */
  export function eprintln(...args: unknown[]): void;

  /** Structured pretty-printing with depth bounds, optional colors, and `[Circular]` reference handling. */
  export function inspect(value: unknown, options?: InspectOptions): string;
  export function formatBytes(bytes: number, options?: FormatBytesOptions): string;
  export function formatDuration(ms: number, options?: FormatDurationOptions): string;
  export function table(
    rows: readonly Record<string, unknown>[] | readonly (readonly unknown[])[],
    options?: TableOptions,
  ): string;
}
```

## `vael:ssh` v2

<div class="vael-api-meta">
  <span class="vael-pill vael-pill-since">Planned</span>
  <span class="vael-pill vael-pill-v8">vjs</span>
  <span class="vael-pill vael-pill-lite">vjs-lite</span>
</div>

Extends [`vael:ssh`](/modules/vael-ssh/) with native SFTP file/directory operations on `SshConnection`, an explicit `agentSocket` path override, and Windows OpenSSH named-pipe agent support (`\\.\pipe\openssh-ssh-agent`).

```ts
declare module "vael:ssh" {
  export interface SftpEntry {
    readonly name: string;
    readonly size: number;
    readonly isFile: boolean;
    readonly isDirectory: boolean;
    readonly isSymlink: boolean;
    readonly modifiedMs: number | null;
    readonly mode: number | null;
  }

  export interface SftpTransferOptions {
    overwrite?: boolean;
    mode?: number;
    preserveMtime?: boolean;
  }

  export interface SshAgentOptionsV2 {
    agent: true;
    /** Explicit Unix socket path or Windows `\\.\pipe\openssh-ssh-agent`. */
    agentSocket?: string;
  }

  export interface SftpClient {
    upload(localPath: string, remotePath: string, options?: SftpTransferOptions): void;
    download(remotePath: string, localPath: string, options?: SftpTransferOptions): void;
    stat(remotePath: string): SftpEntry;
    readDir(remotePath: string): SftpEntry[];
    mkdir(remotePath: string, options?: { recursive?: boolean; mode?: number }): void;
    remove(remotePath: string, options?: { recursive?: boolean }): void;
    close(): void;
  }

  export interface SshConnection {
    sftp(): SftpClient;
  }
}
```

## `vael:fs/acl`

<div class="vael-api-meta">
  <span class="vael-pill vael-pill-since">Planned</span>
  <span class="vael-pill vael-pill-v8">vjs</span>
  <span class="vael-pill vael-pill-lite">vjs-lite</span>
</div>

Explicit platform-honest access-control inspection and mutation: Windows DACL/ACE + SID/account resolution alongside POSIX mode bits, POSIX.1e ACLs, and extended attributes (`xattr`), failing explicitly with `VAEL_ACL_UNSUPPORTED` rather than faking `chmod` semantics on Windows.

```ts
declare module "vael:fs/acl" {
  export type AclErrorCode =
    | "VAEL_ACL_NOT_FOUND"
    | "VAEL_ACL_PERMISSION_DENIED"
    | "VAEL_ACL_INVALID_PRINCIPAL"
    | "VAEL_ACL_UNSUPPORTED"
    | "VAEL_ACL_IO";

  export interface WindowsAce {
    readonly kind: "allow" | "deny";
    readonly sid: string;
    readonly principal?: string;
    readonly rights: readonly string[];
    readonly inherited: boolean;
  }

  export interface PosixPermissions {
    readonly mode: number;
    readonly uid: number;
    readonly gid: number;
  }

  export function getWindowsDacl(path: string): WindowsAce[];
  export function setWindowsDacl(path: string, aces: readonly WindowsAce[]): void;
  export function grantWindowsAccess(path: string, principal: string, rights: readonly string[]): void;
  export function revokeWindowsAccess(path: string, principal: string): void;
  export function getPosixMode(path: string): PosixPermissions;
  export function setPosixMode(path: string, mode: number): void;
  export function getXattr(path: string, name: string): Uint8Array | null;
  export function setXattr(path: string, name: string, value: Uint8Array): void;
}
```

## `vael:exec`

<div class="vael-api-meta">
  <span class="vael-pill vael-pill-since">Planned</span>
  <span class="vael-pill vael-pill-v8">vjs (streaming)</span>
  <span class="vael-pill vael-pill-lite">vjs-lite (sync exec)</span>
</div>

Structured, argv-only subprocess execution (never invoking a shell), supporting bounded synchronous `execSync()`, streaming async `spawn()` with `AbortSignal` timeouts in `vjs`, and explicit `SIGINT` / `SIGTERM` / `SIGKILL` signaling.

```ts
declare module "vael:exec" {
  export type Signal = "SIGINT" | "SIGTERM" | "SIGKILL" | "SIGHUP";

  export interface ExecOptions {
    cwd?: string;
    env?: Record<string, string>;
    clearEnv?: boolean;
    stdin?: Uint8Array | string | "inherit" | "null" | "piped";
    stdout?: "piped" | "inherit" | "null";
    stderr?: "piped" | "inherit" | "null";
    timeoutMs?: number;
    maxOutputBytes?: number;
    signal?: AbortSignal;
  }

  export interface ExecResult {
    readonly status: number | null;
    readonly signal: string | null;
    readonly stdout: Uint8Array;
    readonly stderr: Uint8Array;
    readonly timedOut: boolean;
  }

  export interface ChildProcess {
    readonly pid: number;
    readonly stdout: AsyncIterable<Uint8Array> | null;
    readonly stderr: AsyncIterable<Uint8Array> | null;
    writeStdin(chunk: Uint8Array | string): Promise<void>;
    closeStdin(): Promise<void>;
    kill(signal?: Signal): void;
    readonly exited: Promise<ExecResult>;
  }

  export function execSync(program: string, args?: readonly string[], options?: ExecOptions): ExecResult;
  export function spawn(program: string, args?: readonly string[], options?: ExecOptions): ChildProcess;
}
```

## `vael:archive`

<div class="vael-api-meta">
  <span class="vael-pill vael-pill-since">Planned</span>
  <span class="vael-pill vael-pill-v8">vjs</span>
  <span class="vael-pill vael-pill-lite">vjs-lite</span>
</div>

Safe-by-default archive creation, inspection, and extraction (`tar`, `tar.gz`, `tar.zst`, `zip`) sharing the zero-`unsafe` bounded parser architecture from `vaeljs-npm` — rejecting `..` path traversal, symlink/hardlink root escapes, and decompression bombs by default.

```ts
declare module "vael:archive" {
  export type ArchiveFormat = "tar" | "tar.gz" | "tar.zst" | "zip";

  export interface ExtractOptions {
    format?: ArchiveFormat;
    maxEntries?: number;
    maxEntryBytes?: number;
    maxTotalBytes?: number;
    overwrite?: boolean;
    stripComponents?: number;
  }

  export interface ArchiveEntryInfo {
    readonly path: string;
    readonly size: number;
    readonly isDirectory: boolean;
    readonly mode: number | null;
  }

  export function listArchive(archivePath: string, options?: Pick<ExtractOptions, "format" | "maxEntries">): ArchiveEntryInfo[];
  export function extractArchive(archivePath: string, destDir: string, options?: ExtractOptions): number;
  export function createArchive(
    destPath: string,
    sourceDir: string,
    options?: { format?: ArchiveFormat; deterministic?: boolean },
  ): void;
}
```

## `vael:crypto` v2

<div class="vael-api-meta">
  <span class="vael-pill vael-pill-since">Planned</span>
  <span class="vael-pill vael-pill-v8">vjs (sync + async)</span>
  <span class="vael-pill vael-pill-lite">vjs-lite (sync)</span>
</div>

Extends [`vael:crypto`](/modules/vael-crypto/) inside engine-neutral `vaeljs-crypto-core` with SIMD-accelerated **BLAKE3** (standard hash, keyed MAC, KDF `deriveKey`, XOF output) and **BLAKE2** (`blake2b`, `blake2s`).

```ts
declare module "vael:crypto" {
  export function blake3(data: Uint8Array | string): Uint8Array;
  export function blake3(data: Uint8Array | string, encoding: DigestEncoding): string;

  export function blake3Mac(key32: Uint8Array, data: Uint8Array | string): Uint8Array;
  export function blake3DeriveKey(context: string, keyMaterial: Uint8Array, length: number): Uint8Array;
  export function blake3Xof(data: Uint8Array | string, length: number): Uint8Array;

  export function blake2b(data: Uint8Array | string, length?: number): Uint8Array;
  export function blake2s(data: Uint8Array | string, length?: number): Uint8Array;
}
```

## `vael:fetch`

<div class="vael-api-meta">
  <span class="vael-pill vael-pill-both">Draft Contract</span>
  <span class="vael-pill vael-pill-v8">vjs</span>
  <span class="vael-pill vael-pill-lite">vjs-lite</span>
  <span class="vael-pill vael-pill-kind">Opt-outable Cargo feature</span>
</div>

Planned outbound HTTP/HTTPS client for API calls and safe streaming file downloads across both `vjs` and `vjs-lite` behind a compile-time opt-outable Cargo feature. Designed for explicit module imports while keeping `globalThis` clean (no implicit global `fetch`). In `vjs-lite`, `fetchSync()` and `downloadSync()` reuse the already-linked blocking `ureq` + `rustls` stack with zero Tokio or Hyper overhead. `download()` / `downloadSync()` stream to a temporary file, enforce `maxBytes`, optionally verify `expectedSha256`, report progress via `onProgress`, and atomically rename into `destPath`. Redirect handling strips `Authorization` and `Cookie` headers on cross-origin redirects, and `allowPrivateIps` defaults to `false` for SSRF safety.

```ts
declare module "vael:fetch" {
  export type FetchErrorCode =
    | "VAEL_FETCH_URL"
    | "VAEL_FETCH_TIMEOUT"
    | "VAEL_FETCH_REDIRECT"
    | "VAEL_FETCH_LIMIT"
    | "VAEL_FETCH_SSRF"
    | "VAEL_FETCH_TLS"
    | "VAEL_FETCH_CHECKSUM"
    | "VAEL_FETCH_IO"
    | "VAEL_FETCH_NETWORK";

  export interface FetchOptions {
    method?: string;
    headers?: Record<string, string> | readonly (readonly [string, string])[];
    /** URL query parameters encoded and appended to the request URL. */
    query?: Record<string, string>;
    /** Sets `Authorization: Bearer <token>` (stripped automatically on cross-origin redirects). */
    bearerToken?: string;
    /** Serializes a JSON request body and sets `Content-Type: application/json` (mutually exclusive with `body`). */
    json?: unknown;
    body?: string | Uint8Array;
    timeoutMs?: number;
    maxResponseBytes?: number;
    maxRedirects?: number;
    followRedirects?: boolean;
    /** Defaults to `false` to block loopback, link-local, and private network targets (SSRF safety). */
    allowPrivateIps?: boolean;
    /** Cancellation signal (`vjs` async `fetch()` only). */
    signal?: AbortSignal;
  }

  export interface FetchResponse {
    readonly status: number;
    readonly statusText: string;
    readonly ok: boolean;
    readonly url: string;
    readonly headers: Record<string, string>;
    bytes(): Uint8Array;
    text(): string;
    json<T = unknown>(): T;
  }

  export interface DownloadProgress {
    readonly bytesWritten: number;
    readonly totalBytes: number | null;
  }

  export interface DownloadOptions {
    headers?: Record<string, string> | readonly (readonly [string, string])[];
    query?: Record<string, string>;
    bearerToken?: string;
    timeoutMs?: number;
    /** Maximum bytes to stream before aborting and cleaning up the temp file. */
    maxBytes?: number;
    maxRedirects?: number;
    followRedirects?: boolean;
    /** Defaults to `false` to block loopback, link-local, and private network targets (SSRF safety). */
    allowPrivateIps?: boolean;
    /** Expected hex SHA-256 digest verified on the streamed temp file before atomic rename. */
    expectedSha256?: string;
    overwrite?: boolean;
    mode?: number;
    onProgress?: (progress: DownloadProgress) => void;
    /** Cancellation signal (`vjs` async `download()` only). */
    signal?: AbortSignal;
  }

  export interface DownloadResult {
    readonly path: string;
    readonly status: number;
    readonly url: string;
    readonly bytesWritten: number;
    readonly sha256: string;
  }

  /** Async outbound HTTP/HTTPS request (`vjs` only). */
  export function fetch(url: string, options?: FetchOptions): Promise<FetchResponse>;

  /** Synchronous outbound HTTP/HTTPS request (`vjs` and `vjs-lite`). */
  export function fetchSync(url: string, options?: FetchOptions): FetchResponse;

  /** Stream a file to a temp file, verify bounds/`expectedSha256`, and atomically rename to `destPath` (`vjs` only). */
  export function download(url: string, destPath: string, options?: DownloadOptions): Promise<DownloadResult>;

  /** Synchronous streaming file download with temp-file staging, optional SHA-256 verification, and atomic rename (`vjs` and `vjs-lite`). */
  export function downloadSync(url: string, destPath: string, options?: DownloadOptions): DownloadResult;
}
```

## `vael:db` v2 (Multi-Driver SQL)

<div class="vael-api-meta">
  <span class="vael-pill vael-pill-since">Planned (`alpha.3`)</span>
  <span class="vael-pill vael-pill-v8">vjs only</span>
</div>

Links opt-in PostgreSQL, MySQL/MariaDB, and Microsoft SQL Server providers behind the existing strict `NetworkDbConfig` validation and `@name` / `?` lexical binding compiler already documented in [Database API (`vaeljs-dbapi`)](/architecture/db-api/).

```ts
declare module "vael:db" {
  export interface PostgresDbConfig extends NetworkDbConfig {
    driver: "postgres";
    sslMode?: "disable" | "prefer" | "require" | "verify-ca" | "verify-full";
  }

  export interface MysqlDbConfig extends NetworkDbConfig {
    driver: "mysql";
    sslMode?: "disabled" | "preferred" | "required" | "verify-ca" | "verify-identity";
  }

  export interface MssqlDbConfig extends NetworkDbConfig {
    driver: "mssql";
    encrypt?: boolean;
    trustServerCertificate?: boolean;
  }

  export function openPostgres(config: Omit<PostgresDbConfig, "driver">): Promise<Database>;
  export function openMysql(config: Omit<MysqlDbConfig, "driver">): Promise<Database>;
  export function openMssql(config: Omit<MssqlDbConfig, "driver">): Promise<Database>;
}
```

## Messaging & Data Clients (`vael:redis`, `vael:nats`, `vael:amqp`)

<div class="vael-api-meta">
  <span class="vael-pill vael-pill-since">Planned (`alpha.3+`)</span>
  <span class="vael-pill vael-pill-v8">vjs only (opt-in Cargo features)</span>
</div>

Feature-gated Tokio clients for caching, pub/sub, and message queues with explicit TLS and redacted errors:

```ts
declare module "vael:redis" {
  export interface RedisClient {
    get(key: string): Promise<Uint8Array | null>;
    set(key: string, value: Uint8Array | string, options?: { pxMs?: number; nx?: boolean }): Promise<boolean>;
    del(...keys: string[]): Promise<number>;
    publish(channel: string, message: Uint8Array | string): Promise<number>;
    close(): Promise<void>;
  }
  export function connect(config: { url: string; connectTimeoutMs?: number }): Promise<RedisClient>;
}

declare module "vael:nats" {
  export interface NatsMessage {
    readonly subject: string;
    readonly data: Uint8Array;
    readonly reply?: string;
  }
  export interface NatsClient {
    publish(subject: string, data: Uint8Array | string): Promise<void>;
    request(subject: string, data: Uint8Array | string, timeoutMs?: number): Promise<NatsMessage>;
    subscribe(subject: string): AsyncIterable<NatsMessage>;
    close(): Promise<void>;
  }
  export function connect(config: { servers: string | readonly string[]; token?: string }): Promise<NatsClient>;
}

declare module "vael:amqp" {
  export interface AmqpClient {
    publish(exchange: string, routingKey: string, body: Uint8Array | string): Promise<void>;
    consume(queue: string): AsyncIterable<{ body: Uint8Array; ack(): Promise<void>; nack(requeue?: boolean): Promise<void> }>;
    close(): Promise<void>;
  }
  export function connect(config: { url: string; connectTimeoutMs?: number }): Promise<AmqpClient>;
}
```

## `vjs lsp` & `Vaelhoard` Registry

### `vjs lsp` (Pure-Rust Language Server)

<div class="vael-api-meta">
  <span class="vael-pill vael-pill-since">Planned (`alpha.2`)</span>
  <span class="vael-pill vael-pill-both">Draft Contract</span>
</div>

`vjs lsp` runs as a pure-Rust stdio JSON-RPC server (`vaeljs-lsp`) sharing `vaeljs-manifest`, `vaeljs-module-policy`, `vaeljs-dts`, and offline `vaeljs-remote` cache lookups so IDE diagnostics match runtime resolution 1:1 without booting V8 or running guest JavaScript. Pluggable semantic TypeScript checking delegates out-of-process over `TypeCheckerBackend` (`tsgo --lsp --stdio` or `tsrs --lsp --stdio`) using profile-matched virtual URIs (`vjs` vs `vjs-lite`).

```ts
// LSP initializationOptions contract
export interface VaelLspInitOptions {
  profile?: "vjs" | "vjs-lite";
  nodeCompat?: boolean;
  typeChecker?: "auto" | "tsgo" | "tsrs" | "off";
}
```

### `Vaelhoard` (`vaelhoard.com` Private & Self-Hosted Registry)

<div class="vael-api-meta">
  <span class="vael-pill vael-pill-kind">Gated on Vaelspire + Vaelguard</span>
</div>

Clean-room JSR-wire-compatible + OCI/binary artifact registry (`vael:@scope/pkg`, `jsr:@scope/pkg`, `npm:`, OCI images, signed binaries) designed for both single-binary SQLite deployments and Cloudflare R2 + D1 edge hosting. Integration into `vaeljs` remains **explicitly gated** until **[Vaelspire](https://vaelspire.com)** (OIDC/OAuth2/RBAC/workload identity) and **[Vaelguard](https://vaelguard.com)** (secrets custody and envelope encryption) ship the underlying identity and key-custody primitives:

```ts
// Future vael.jsonc registry routing & scoped package form (gated)
// import { helper } from "vael:@my-org/ops-utils@^1.0.0";
export interface VaelhoardRegistryConfig {
  vaelRegistry?: string; // HTTPS-only registry origin, e.g. "https://vaelhoard.internal"
  jsrRegistry?: string;  // Optional private JSR-compatible mirror
}
```
