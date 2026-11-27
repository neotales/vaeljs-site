---
title: "Proposed Modules & API Contracts"
description: Status badges and draft TypeScript API contracts for proposed VaelJS modules (vael:os v2, vael:os/dirs, vael:ansi, vael:ssh v2, vael:fs/acl, vael:proc, vael:archive, vael:fetch, vael:crypto v2, vael:db v2, messaging clients, vjs lsp, and Vaelhoard).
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

Zero-dependency ANSI styling, terminal cursor helpers, `NO_COLOR` / `FORCE_COLOR` / `TERM=dumb` detection, ANSI-aware width measurement, and escape stripping (replacing the userland helper in [ANSI Colors & Terminal Output](/guides/ansi-and-terminal/)).

```ts
declare module "vael:ansi" {
  export type AnsiColor =
    | "black" | "red" | "green" | "yellow" | "blue" | "magenta" | "cyan" | "white" | "gray"
    | { readonly r: number; readonly g: number; readonly b: number };

  export interface StyleOptions {
    bold?: boolean;
    dim?: boolean;
    italic?: boolean;
    underline?: boolean;
    fg?: AnsiColor;
    bg?: AnsiColor;
    force?: boolean;
  }

  export function style(text: string, options: StyleOptions): string;
  export function bold(text: string): string;
  export function dim(text: string): string;
  export function fg(color: AnsiColor, text: string): string;
  export function bg(color: AnsiColor, text: string): string;
  export function stripAnsi(text: string): string;
  export function visibleWidth(text: string): number;
  export function supportsColor(stream?: "stdout" | "stderr"): boolean;
  export function clearLine(mode?: "entire" | "left" | "right"): string;
  export function cursorTo(x: number, y?: number): string;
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

## `vael:proc`

<div class="vael-api-meta">
  <span class="vael-pill vael-pill-since">Planned</span>
  <span class="vael-pill vael-pill-v8">vjs (streaming)</span>
  <span class="vael-pill vael-pill-lite">vjs-lite (sync exec)</span>
</div>

Structured, argv-only subprocess execution (never invoking a shell), supporting bounded synchronous `exec()`, streaming async `spawn()` with `AbortSignal` timeouts in `vjs`, and explicit `SIGINT` / `SIGTERM` / `SIGKILL` signaling.

```ts
declare module "vael:proc" {
  export type Signal = "SIGINT" | "SIGTERM" | "SIGKILL" | "SIGHUP";

  export interface ProcOptions {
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

  export interface ProcResult {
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
    readonly exited: Promise<ProcResult>;
  }

  export function execSync(program: string, args?: readonly string[], options?: ProcOptions): ProcResult;
  export function spawn(program: string, args?: readonly string[], options?: ProcOptions): ChildProcess;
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

Planned outbound HTTP/HTTPS client for both `vjs` and `vjs-lite` behind a compile-time opt-outable Cargo feature. Designed for explicit module imports while keeping `globalThis` clean (no implicit global `fetch`). In `vjs-lite`, `fetchSync()` reuses the already-linked blocking `ureq` + `rustls` stack with zero Tokio or Hyper overhead. Redirect handling strips `Authorization` and `Cookie` headers on cross-origin redirects, and `allowPrivateIps` defaults to `false` for SSRF safety.

```ts
declare module "vael:fetch" {
  export type FetchErrorCode =
    | "VAEL_FETCH_URL"
    | "VAEL_FETCH_TIMEOUT"
    | "VAEL_FETCH_REDIRECT"
    | "VAEL_FETCH_LIMIT"
    | "VAEL_FETCH_SSRF"
    | "VAEL_FETCH_TLS"
    | "VAEL_FETCH_NETWORK";

  export interface FetchOptions {
    method?: string;
    headers?: Record<string, string> | readonly (readonly [string, string])[];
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

  /** Async outbound HTTP/HTTPS request (`vjs` only). */
  export function fetch(url: string, options?: FetchOptions): Promise<FetchResponse>;

  /** Synchronous outbound HTTP/HTTPS request (`vjs` and `vjs-lite`). */
  export function fetchSync(url: string, options?: FetchOptions): FetchResponse;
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
