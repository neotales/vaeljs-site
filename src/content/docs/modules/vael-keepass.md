---
title: "vael:keepass"
description: "`vael:keepass` — headless KeePass KDBX 4.1 vault access."
---

`vael:keepass` — headless KeePass KDBX 4.1 vault access.

Available on native `vjs` and native `vjs-lite`. The module is absent on
`wasm32`. File helpers have the host's filesystem authority, the same as
`vael:fs`; they are not a sandbox. In `virtual-fs` mode the byte helpers
still work and the file helpers throw `VAEL_KEEPASS_UNSUPPORTED`.

Passwords, protected field values, OTP seeds, and key-file bytes are never
snapshot fields. A snapshot carries a protected length and an explicit
`reveal*` method is the only read path. JavaScript strings cannot be
zeroized; the Rust temporary is wiped after the copy, and the JavaScript
string is the copy.

A new database writes KDBX 4.1 with Argon2id, AES-256-CBC, and GZip. An
opened database preserves its captured writer settings unless the caller
passes `preset: "recommended"`. Argon2 runs on the calling thread; the
synchronous methods therefore block the isolate for the whole KDF.

Construct the `Database` class directly: `new Database()` /
`new Database(createOptions)` is an immediately open empty vault, while
`new Database(pathOrBytes, credentials, openOptions?)` is a pending handle
(`opened === false`) that `open()` / `openSync()` (and their `try*`
`vael:results` forms) open in place. Vault methods on a pending handle
throw `VAEL_KEEPASS_INVALID` with the message "KDBX database is not open;
call open() or openSync() first" (distinct from `VAEL_KEEPASS_CLOSED`).
Credentials passed to the constructor, `open`/`openFile`, or any save are
retained only inside the Rust handle table — never on a JS property — and
are zeroized on `close()`, `[Symbol.dispose]()`, `[Symbol.asyncDispose]()`,
or GC. A `keyFilePath` is resolved exactly once into Rust-owned
zeroizing bytes when the credentials are accepted; retained handles
never re-read the key file, so modifying or deleting it afterwards
cannot change the key used by a later `save()` / `toBytes()`.
`save()` writes the bound file path, `saveAs(path)` writes and
rebinds, and `toBytes()` returns the serialized KDBX bytes; each uses
explicit credentials when given (which then become the retained ones on
success) or the retained credentials otherwise. Every async/sync pair has
`try*` twins returning a genuine `vael:results` `Result` (or a frozen
fallback implementing `ok`/`failed`/`status`/`value`/`error`/`tuple`/
`isOk()`/`isFail()`/`valueOrThrow()` when the embedder compiled without
`vael:results` — `vael:results` is feature-gated in `vaeljs-core` and
`vaeljs-lite-core`, it is not enabled by `vael-keepass` alone); genuine
`TypeError`s still throw/reject in the `try*` forms.

Concurrency contract: at most one save-shaped operation (`save`,
`saveAs`, `toBytes`, and their sync/`try*` twins) may be in flight per
handle; an overlapping call on the same handle — in any sync/async
combination — throws/rejects `VAEL_KEEPASS_INVALID` ("KDBX database
save already in progress"). Likewise at most one `open()` may be in
flight per pending handle. Closing a handle (`close()` /
`[Symbol.dispose]()` / `[Symbol.asyncDispose]()`) while an async
open/save is in flight cancels it: the worker checks the closed flag
before writing to disk and again at completion, nothing is written or
installed, and the operation rejects `VAEL_KEEPASS_CLOSED` (the `try*`
forms resolve to `Fail` carrying that error).

<div class="vael-api-header-card">
  <div class="vael-api-header-row">
    <span class="vael-api-spec"><code>import ... from "vael:keepass"</code></span>
    <div class="vael-api-pills"><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.10</span> <span class="vael-pill vael-pill-v8">vjs (V8)</span> <span class="vael-pill vael-pill-lite">vjs-lite (QuickJS)</span></div>
  </div>
  <div class="vael-api-feature"><strong>Cargo feature:</strong> <code>vael-keepass</code> (enabled by default in <code>vaeljs-core</code> and <code>vaeljs-lite-core</code>)</div>
  <div class="vael-api-note">Native <code>vjs</code> and native <code>vjs-lite</code> only (KDBX 3/4 via <code>neotales-keepass</code>); absent on <code>wasm32</code> and from <code>vaeljs-playground-wasm</code>. In <code>virtual-fs</code> mode byte helpers still work and file helpers throw <code>VAEL_KEEPASS_UNSUPPORTED</code>.</div>
</div>

## Example

```ts
import { Database } from "vael:keepass";
const db = new Database("/tmp/vault.kdbx", { password: "pw" });
const opened = await db.tryOpen();
if (opened.ok) {
  await db.save();
}
db.close();
```

```ts
import { Database } from "vael:keepass";
{
  using db = new Database();
  await db.saveAs("/tmp/vault.kdbx", { password: "pw" });
  await db.save();
}
{
  await using db = new Database("/tmp/vault.kdbx", { password: "pw" });
  await db.open();
  const bytes = await db.toBytes();
  void bytes;
}
```

<div class="vael-api-toc">
<div class="vael-api-toc-title">API Symbols</div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Functions (10)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#create"><div class="vael-api-toc-name"><code>create</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></span></div><div class="vael-api-toc-desc">Creates an empty database with a root group named <code>&quot;Root&quot;</code>.</div></a>
<a class="vael-api-toc-item" href="#open"><div class="vael-api-toc-name"><code>open</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></span></div><div class="vael-api-toc-desc">Opens a KDBX byte stream on the blocking worker pool. The returned database retains the credentials in Rust, so <code>db.toBytes()</code> and...</div></a>
<a class="vael-api-toc-item" href="#opensync"><div class="vael-api-toc-name"><code>openSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></span></div><div class="vael-api-toc-desc">Blocking twin of <code>open</code>. Blocks the isolate for the whole KDF.</div></a>
<a class="vael-api-toc-item" href="#openfile"><div class="vael-api-toc-name"><code>openFile</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></span></div><div class="vael-api-toc-desc">Opens a vault file. Native only; throws in <code>virtual-fs</code> mode.</div></a>
<a class="vael-api-toc-item" href="#openfilesync"><div class="vael-api-toc-name"><code>openFileSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></span></div><div class="vael-api-toc-desc">Blocking twin of <code>openFile</code>. Native only.</div></a>
<a class="vael-api-toc-item" href="#parseotpuri"><div class="vael-api-toc-name"><code>parseOtpUri</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></span></div><div class="vael-api-toc-desc">Parses an <code>otpauth://</code> URI. The result has no secret.</div></a>
<a class="vael-api-toc-item" href="#totp"><div class="vael-api-toc-name"><code>totp</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></span></div><div class="vael-api-toc-desc">Generates a TOTP code. <code>timestamp</code> is Unix seconds, not milliseconds.</div></a>
<a class="vael-api-toc-item" href="#hotp"><div class="vael-api-toc-name"><code>hotp</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></span></div><div class="vael-api-toc-desc">Generates an HOTP code without incrementing the counter.</div></a>
<a class="vael-api-toc-item" href="#verifytotp"><div class="vael-api-toc-name"><code>verifyTotp</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></span></div><div class="vael-api-toc-desc">Verifies a TOTP code. <code>timestamp</code> is Unix seconds. The fourth argument is the number of past/future steps to accept, defaults to 1, and i...</div></a>
<a class="vael-api-toc-item" href="#verifyhotp"><div class="vael-api-toc-name"><code>verifyHotp</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></span></div><div class="vael-api-toc-desc">Verifies an HOTP code within a forward lookahead. <code>lookahead</code> defaults to 0 and is at most 10.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Classes (2)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#keepasserror"><div class="vael-api-toc-name"><code>KeePassError</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></span></div><div class="vael-api-toc-desc">Error thrown by <code>vael:keepass</code> operations.</div></a>
<a class="vael-api-toc-item" href="#database"><div class="vael-api-toc-name"><code>Database</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></span></div><div class="vael-api-toc-desc">A KeePass database handle.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Interfaces (24)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#keepasslimitdetail"><div class="vael-api-toc-name"><code>KeePassLimitDetail</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></span></div><div class="vael-api-toc-desc">Numeric details for an Argon2 resource-limit failure.</div></a>
<a class="vael-api-toc-item" href="#keepasscredentials"><div class="vael-api-toc-name"><code>KeePassCredentials</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></span></div><div class="vael-api-toc-desc">Master-key material. At least one of <code>password</code> and <code>keyFile</code> is required.</div></a>
<a class="vael-api-toc-item" href="#keepasssaveoptions"><div class="vael-api-toc-name"><code>KeePassSaveOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></span></div><div class="vael-api-toc-desc">Writer settings. <code>preserve</code> is the default.</div></a>
<a class="vael-api-toc-item" href="#keepasslimits"><div class="vael-api-toc-name"><code>KeePassLimits</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></span></div><div class="vael-api-toc-desc">Partial limit override. Every field may only lower the selected profile.</div></a>
<a class="vael-api-toc-item" href="#openoptions"><div class="vael-api-toc-name"><code>OpenOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></span></div><div class="vael-api-toc-desc">Open options.</div></a>
<a class="vael-api-toc-item" href="#createoptions"><div class="vael-api-toc-name"><code>CreateOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></span></div><div class="vael-api-toc-desc">Create options.</div></a>
<a class="vael-api-toc-item" href="#keepasstimes"><div class="vael-api-toc-name"><code>KeePassTimes</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></span></div><div class="vael-api-toc-desc">KeePass timestamps. Unix milliseconds; KDBX stores seconds, so values are truncated toward zero.</div></a>
<a class="vael-api-toc-item" href="#protectedfield"><div class="vael-api-toc-name"><code>ProtectedField</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></span></div><div class="vael-api-toc-desc">A protected value in a snapshot.</div></a>
<a class="vael-api-toc-item" href="#plainfield"><div class="vael-api-toc-name"><code>PlainField</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></span></div><div class="vael-api-toc-desc">A plain custom field.</div></a>
<a class="vael-api-toc-item" href="#entryinfo"><div class="vael-api-toc-name"><code>EntryInfo</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></span></div><div class="vael-api-toc-desc">A redacted entry snapshot.</div></a>
<a class="vael-api-toc-item" href="#groupinfo"><div class="vael-api-toc-name"><code>GroupInfo</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></span></div><div class="vael-api-toc-desc">A group snapshot.</div></a>
<a class="vael-api-toc-item" href="#databasemeta-1"><div class="vael-api-toc-name"><code>DatabaseMeta</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></span></div><div class="vael-api-toc-desc">Database metadata without secrets.</div></a>
<a class="vael-api-toc-item" href="#entryinput"><div class="vael-api-toc-name"><code>EntryInput</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></span></div><div class="vael-api-toc-desc">Values for a new entry.</div></a>
<a class="vael-api-toc-item" href="#entrypatch"><div class="vael-api-toc-name"><code>EntryPatch</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></span></div><div class="vael-api-toc-desc">Entry patch. Omitted properties keep their stored value.</div></a>
<a class="vael-api-toc-item" href="#groupinput"><div class="vael-api-toc-name"><code>GroupInput</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></span></div><div class="vael-api-toc-desc">Values for a new group.</div></a>
<a class="vael-api-toc-item" href="#deleteoptions"><div class="vael-api-toc-name"><code>DeleteOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></span></div><div class="vael-api-toc-desc">Delete options.</div></a>
<a class="vael-api-toc-item" href="#pathquery"><div class="vael-api-toc-name"><code>PathQuery</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></span></div><div class="vael-api-toc-desc">Path query options.</div></a>
<a class="vael-api-toc-item" href="#listoptions"><div class="vael-api-toc-name"><code>ListOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></span></div><div class="vael-api-toc-desc">List options.</div></a>
<a class="vael-api-toc-item" href="#searchhit"><div class="vael-api-toc-name"><code>SearchHit</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></span></div><div class="vael-api-toc-desc">A non-secret search hit.</div></a>
<a class="vael-api-toc-item" href="#otpconfig"><div class="vael-api-toc-name"><code>OtpConfig</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></span></div><div class="vael-api-toc-desc">Parsed OTP configuration. The secret is not a field.</div></a>
<a class="vael-api-toc-item" href="#totpparams"><div class="vael-api-toc-name"><code>TotpParams</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></span></div><div class="vael-api-toc-desc">TOTP parameters.</div></a>
<a class="vael-api-toc-item" href="#hotpparams"><div class="vael-api-toc-name"><code>HotpParams</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></span></div><div class="vael-api-toc-desc">HOTP parameters.</div></a>
<a class="vael-api-toc-item" href="#keepassok"><div class="vael-api-toc-name"><code>KeePassOk</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.23</span></span></div><div class="vael-api-toc-desc">Successful result returned by the <code>try*</code> methods. Declares exactly the members shared by a genuine <code>vael:results</code> <code>Ok</code> and the frozen fal...</div></a>
<a class="vael-api-toc-item" href="#keepassfail"><div class="vael-api-toc-name"><code>KeePassFail</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.23</span></span></div><div class="vael-api-toc-desc">Failed result returned by the <code>try*</code> methods, carrying a <code>KeePassError</code>. Declares exactly the members shared by a genuine <code>vael:results</code>...</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Type Aliases (12)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#keepasserrorcode"><div class="vael-api-toc-name"><code>KeePassErrorCode</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></span></div><div class="vael-api-toc-desc">Stable machine-readable failure category.</div></a>
<a class="vael-api-toc-item" href="#keepasslimitparameter"><div class="vael-api-toc-name"><code>KeePassLimitParameter</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></span></div><div class="vael-api-toc-desc">Argon2 parameter that exceeded the handle's read budget.</div></a>
<a class="vael-api-toc-item" href="#keepassioreason"><div class="vael-api-toc-name"><code>KeePassIoReason</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></span></div><div class="vael-api-toc-desc">Filesystem failure reason.</div></a>
<a class="vael-api-toc-item" href="#keepasscipher"><div class="vael-api-toc-name"><code>KeePassCipher</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></span></div><div class="vael-api-toc-desc">Outer cipher.</div></a>
<a class="vael-api-toc-item" href="#keepasskdf"><div class="vael-api-toc-name"><code>KeePassKdf</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></span></div><div class="vael-api-toc-desc">Key-derivation function.</div></a>
<a class="vael-api-toc-item" href="#keepasscompression"><div class="vael-api-toc-name"><code>KeePassCompression</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></span></div><div class="vael-api-toc-desc">Payload compression.</div></a>
<a class="vael-api-toc-item" href="#keepasssavepreset"><div class="vael-api-toc-name"><code>KeePassSavePreset</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></span></div><div class="vael-api-toc-desc">Writer preset.</div></a>
<a class="vael-api-toc-item" href="#keepasslimitsprofile"><div class="vael-api-toc-name"><code>KeePassLimitsProfile</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></span></div><div class="vael-api-toc-desc">Read-budget profile. <code>standard</code> is tighter than the crate baseline.</div></a>
<a class="vael-api-toc-item" href="#keepassuuid"><div class="vael-api-toc-name"><code>KeePassUuid</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></span></div><div class="vael-api-toc-desc">Lowercase hex UUID without dashes.</div></a>
<a class="vael-api-toc-item" href="#deletemode"><div class="vael-api-toc-name"><code>DeleteMode</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></span></div><div class="vael-api-toc-desc">Delete mode.</div></a>
<a class="vael-api-toc-item" href="#mergestrategy"><div class="vael-api-toc-name"><code>MergeStrategy</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></span></div><div class="vael-api-toc-desc">Merge strategy.</div></a>
<a class="vael-api-toc-item" href="#keepassresult"><div class="vael-api-toc-name"><code>KeePassResult</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.23</span></span></div><div class="vael-api-toc-desc">Result returned by the <code>try*</code> methods: <code>KeePassOk&lt;T&gt;</code> on success or <code>KeePassFail</code> carrying a <code>KeePassError</code> on failure.</div></a>
</div></div>
</div>

## Functions

### create

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.10</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> create(options?: <a class="vael-type-link" href="#createoptions">CreateOptions</a>): <a class="vael-type-link" href="#database">Database</a>;</code></pre>

Creates an empty database with a root group named `"Root"`.

Does not run a KDF. The selected limits profile is stored on the handle for
the later save.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#createoptions">CreateOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#database">Database</a></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — for an unknown option, accessor, proxy, array, class instance, or wrong primitive.</li><li><code>KeePassError</code> — with <code>VAEL_KEEPASS_RANDOM</code> when the root id cannot be drawn, or <code>VAEL_KEEPASS_INVALID</code> for a limit above the profile.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { create } from "vael:keepass";
const db = create({ name: "vault", profile: "standard" });
const root = db.rootGroup();
db.close();
void root;
```

### open

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.10</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> open(bytes: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>, credentials: <a class="vael-type-link" href="#keepasscredentials">KeePassCredentials</a>, options?: <a class="vael-type-link" href="#openoptions">OpenOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#database">Database</a>&gt;;</code></pre>

Opens a KDBX byte stream on the blocking worker pool. The returned
database retains the credentials in Rust, so `db.toBytes()` and
`db.saveAs(path)` work without re-passing them.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>bytes</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>credentials</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#keepasscredentials">KeePassCredentials</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#openoptions">OpenOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#database">Database</a>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — for a detached or non-<code>Uint8Array</code> input, a missing credential, or an invalid option.</li><li><code>KeePassError</code> — with <code>VAEL_KEEPASS_AUTH</code> for a wrong password, a bad key file, or a tampered header. All three share one message.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { create } from "vael:keepass";
const source = create();
const bytes = source.toBytesSync({ password: "correct horse battery staple" });
const opened = await import("vael:keepass").then((m) => m.open(bytes, { password: "correct horse battery staple" }));
opened.close();
source.close();
```

### openSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.10</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> openSync(bytes: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>, credentials: <a class="vael-type-link" href="#keepasscredentials">KeePassCredentials</a>, options?: <a class="vael-type-link" href="#openoptions">OpenOptions</a>): <a class="vael-type-link" href="#database">Database</a>;</code></pre>

Blocking twin of `open`. Blocks the isolate for the whole KDF.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>bytes</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>credentials</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#keepasscredentials">KeePassCredentials</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#openoptions">OpenOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#database">Database</a></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — for a wrong argument type or count.</li><li><code>KeePassError</code> — with <code>VAEL_KEEPASS_AUTH</code> on a failed authentication.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { create, openSync } from "vael:keepass";
const source = create();
const bytes = source.toBytesSync({ password: "correct horse battery staple" });
const opened = openSync(bytes, { password: "correct horse battery staple" });
opened.close();
source.close();
```

### openFile

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.10</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> openFile(path: <span class="vael-tok-kw">string</span>, credentials: <a class="vael-type-link" href="#keepasscredentials">KeePassCredentials</a>, options?: <a class="vael-type-link" href="#openoptions">OpenOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#database">Database</a>&gt;;</code></pre>

Opens a vault file. Native only; throws in `virtual-fs` mode.

The path has the same filesystem authority as `vael:fs`. A symlink is
refused. The returned database retains the credentials in Rust and binds
the file path, so zero-arg `db.save()` / `db.saveSync()` work immediately.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>credentials</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#keepasscredentials">KeePassCredentials</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#openoptions">OpenOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#database">Database</a>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — for a wrong argument type or count.</li><li><code>KeePassError</code> — with <code>VAEL_KEEPASS_UNSAFE_PATH</code> for a symlink, <code>VAEL_KEEPASS_IO</code> for a filesystem failure, or <code>VAEL_KEEPASS_LIMIT</code> for an oversized file.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { openFile } from "vael:keepass";
const db = await openFile("/tmp/vault.kdbx", { password: "correct horse battery staple" });
db.close();
```

### openFileSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.10</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> openFileSync(path: <span class="vael-tok-kw">string</span>, credentials: <a class="vael-type-link" href="#keepasscredentials">KeePassCredentials</a>, options?: <a class="vael-type-link" href="#openoptions">OpenOptions</a>): <a class="vael-type-link" href="#database">Database</a>;</code></pre>

Blocking twin of `openFile`. Native only.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>credentials</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#keepasscredentials">KeePassCredentials</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#openoptions">OpenOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#database">Database</a></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — for a wrong argument type or count.</li><li><code>KeePassError</code> — with <code>VAEL_KEEPASS_UNSAFE_PATH</code> for a symlink.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { openFileSync } from "vael:keepass";
const db = openFileSync("/tmp/vault.kdbx", { password: "correct horse battery staple" });
db.close();
```

### parseOtpUri

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.10</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> parseOtpUri(uri: <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#otpconfig">OtpConfig</a>;</code></pre>

Parses an `otpauth://` URI. The result has no secret.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>uri</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#otpconfig">OtpConfig</a></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>uri</code> is not a string.</li><li><code>KeePassError</code> — with <code>VAEL_KEEPASS_MALFORMED</code> for an invalid URI. The URI is not echoed.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { parseOtpUri } from "vael:keepass";
const config = parseOtpUri("otpauth://totp/Example:alice?secret=GEZDGNBVGY3TQOJQGEZDGNBVGY3TQOJQ");
void config;
```

### totp

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.10</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> totp(params: <a class="vael-type-link" href="#totpparams">TotpParams</a>, timestamp?: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">string</span>;</code></pre>

Generates a TOTP code. `timestamp` is Unix seconds, not milliseconds.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>params</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#totpparams">TotpParams</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>timestamp</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — for an unknown option.</li><li><code>KeePassError</code> — with <code>VAEL_KEEPASS_INVALID</code> for a zero period or a Steam encoder whose digit count is not five, and <code>VAEL_KEEPASS_MALFORMED</code> for a bad secret.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { totp } from "vael:keepass";
const code = totp({ secret: "GEZDGNBVGY3TQOJQGEZDGNBVGY3TQOJQ" }, 59);
void code;
```

### hotp

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.10</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> hotp(params: <a class="vael-type-link" href="#hotpparams">HotpParams</a>): <span class="vael-tok-kw">string</span>;</code></pre>

Generates an HOTP code without incrementing the counter.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>params</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#hotpparams">HotpParams</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — for a missing counter or an unknown option.</li><li><code>KeePassError</code> — with <code>VAEL_KEEPASS_MALFORMED</code> for a bad secret.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { hotp } from "vael:keepass";
const code = hotp({ secret: "GEZDGNBVGY3TQOJQGEZDGNBVGY3TQOJQ", counter: 0 });
void code;
```

### verifyTotp

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.10</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> verifyTotp(code: <span class="vael-tok-kw">string</span>, params: <a class="vael-type-link" href="#totpparams">TotpParams</a>, timestamp?: <span class="vael-tok-kw">number</span>, window?: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">boolean</span>;</code></pre>

Verifies a TOTP code. `timestamp` is Unix seconds. The fourth argument is the
number of past/future steps to accept, defaults to 1, and is at most 5.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>code</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>params</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#totpparams">TotpParams</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>timestamp</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>window</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when the step count is above 5 or an option is unknown.</li><li><code>KeePassError</code> — with <code>VAEL_KEEPASS_INVALID</code> for a zero period, a Steam encoder whose digit count is not five, or a decoded secret under 16 bytes (128 bits), and <code>VAEL_KEEPASS_MALFORMED</code> for a bad secret.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { verifyTotp } from "vael:keepass";
const params = { secret: "GEZDGNBVGY3TQOJQGEZDGNBVGY3TQOJQ" };
const ok = verifyTotp("287082", params, 59, 1);
void ok;
```

### verifyHotp

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.10</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> verifyHotp(code: <span class="vael-tok-kw">string</span>, params: <a class="vael-type-link" href="#hotpparams">HotpParams</a>, lookahead?: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">boolean</span>;</code></pre>

Verifies an HOTP code within a forward lookahead. `lookahead` defaults to
0 and is at most 10.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>code</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>params</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#hotpparams">HotpParams</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>lookahead</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>lookahead</code> is above 10 or an option is invalid.</li><li><code>KeePassError</code> — with <code>VAEL_KEEPASS_MALFORMED</code> for a bad secret, or <code>VAEL_KEEPASS_INVALID</code> when the decoded secret is under 16 bytes (128 bits).</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { hotp, verifyHotp } from "vael:keepass";
const params = { secret: "GEZDGNBVGY3TQOJQGEZDGNBVGY3TQOJQ", counter: 0 };
const ok = verifyHotp(hotp(params), params, 0);
void ok;
```

## Classes

### KeePassError

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.10</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> KeePassError <span class="vael-tok-kw">extends</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> {
  <span class="vael-tok-kw">readonly</span> code: <a class="vael-type-link" href="#keepasserrorcode">KeePassErrorCode</a>;
  <span class="vael-tok-kw">readonly</span> limit?: <a class="vael-type-link" href="#keepasslimitdetail">KeePassLimitDetail</a>;
  <span class="vael-tok-kw">readonly</span> reason?: <a class="vael-type-link" href="#keepassioreason">KeePassIoReason</a>;
}</code></pre>

Error thrown by `vael:keepass` operations.

<div class="vael-api-sublabel">Example</div>

```ts
import { create } from "vael:keepass";
const db = create();
db.close();
try {
  db.meta();
} catch (error) {
  if (error instanceof Error && "code" in error && error.code === "VAEL_KEEPASS_CLOSED") {
    // expected
  }
}
```

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>code</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#keepasserrorcode">KeePassErrorCode</a></code></td><td>Stable failure category.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></td></tr><tr><td><code>limit</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#keepasslimitdetail">KeePassLimitDetail</a></code></td><td>Argon2 limit details when present.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></td></tr><tr><td><code>reason</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#keepassioreason">KeePassIoReason</a></code></td><td>Filesystem reason on I/O failures.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></td></tr></tbody></table></div>

### Database

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.10</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> Database {
  <span class="vael-tok-kw">constructor</span>(options?: <a class="vael-type-link" href="#createoptions">CreateOptions</a>);
  <span class="vael-tok-kw">constructor</span>(path: <span class="vael-tok-kw">string</span>, credentials: <a class="vael-type-link" href="#keepasscredentials">KeePassCredentials</a>, options?: <a class="vael-type-link" href="#openoptions">OpenOptions</a>);
  <span class="vael-tok-kw">constructor</span>(bytes: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>, credentials: <a class="vael-type-link" href="#keepasscredentials">KeePassCredentials</a>, options?: <a class="vael-type-link" href="#openoptions">OpenOptions</a>);
  <span class="vael-tok-kw">readonly</span> closed: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">readonly</span> opened: <span class="vael-tok-kw">boolean</span>;
  close(): <span class="vael-tok-kw">void</span>;
  [Symbol.dispose](): <span class="vael-tok-kw">void</span>;
  [Symbol.asyncDispose](): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
  open(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
  openSync(): <span class="vael-tok-kw">void</span>;
  tryOpen(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#keepassresult">KeePassResult</a>&lt;<span class="vael-tok-kw">void</span>&gt;&gt;;
  tryOpenSync(): <a class="vael-type-link" href="#keepassresult">KeePassResult</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
  meta(): <a class="vael-type-link" href="#databasemeta-1">DatabaseMeta</a>;
  save(credentials?: <a class="vael-type-link" href="#keepasscredentials">KeePassCredentials</a>, options?: <a class="vael-type-link" href="#keepasssaveoptions">KeePassSaveOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
  saveSync(credentials?: <a class="vael-type-link" href="#keepasscredentials">KeePassCredentials</a>, options?: <a class="vael-type-link" href="#keepasssaveoptions">KeePassSaveOptions</a>): <span class="vael-tok-kw">void</span>;
  trySave(credentials?: <a class="vael-type-link" href="#keepasscredentials">KeePassCredentials</a>, options?: <a class="vael-type-link" href="#keepasssaveoptions">KeePassSaveOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#keepassresult">KeePassResult</a>&lt;<span class="vael-tok-kw">void</span>&gt;&gt;;
  trySaveSync(credentials?: <a class="vael-type-link" href="#keepasscredentials">KeePassCredentials</a>, options?: <a class="vael-type-link" href="#keepasssaveoptions">KeePassSaveOptions</a>): <a class="vael-type-link" href="#keepassresult">KeePassResult</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
  saveAs(path: <span class="vael-tok-kw">string</span>, credentials?: <a class="vael-type-link" href="#keepasscredentials">KeePassCredentials</a>, options?: <a class="vael-type-link" href="#keepasssaveoptions">KeePassSaveOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
  saveAsSync(path: <span class="vael-tok-kw">string</span>, credentials?: <a class="vael-type-link" href="#keepasscredentials">KeePassCredentials</a>, options?: <a class="vael-type-link" href="#keepasssaveoptions">KeePassSaveOptions</a>): <span class="vael-tok-kw">void</span>;
  trySaveAs(path: <span class="vael-tok-kw">string</span>, credentials?: <a class="vael-type-link" href="#keepasscredentials">KeePassCredentials</a>, options?: <a class="vael-type-link" href="#keepasssaveoptions">KeePassSaveOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#keepassresult">KeePassResult</a>&lt;<span class="vael-tok-kw">void</span>&gt;&gt;;
  trySaveAsSync(path: <span class="vael-tok-kw">string</span>, credentials?: <a class="vael-type-link" href="#keepasscredentials">KeePassCredentials</a>, options?: <a class="vael-type-link" href="#keepasssaveoptions">KeePassSaveOptions</a>): <a class="vael-type-link" href="#keepassresult">KeePassResult</a>&lt;<span class="vael-tok-kw">void</span>&gt;;
  toBytes(credentials?: <a class="vael-type-link" href="#keepasscredentials">KeePassCredentials</a>, options?: <a class="vael-type-link" href="#keepasssaveoptions">KeePassSaveOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;;
  toBytesSync(credentials?: <a class="vael-type-link" href="#keepasscredentials">KeePassCredentials</a>, options?: <a class="vael-type-link" href="#keepasssaveoptions">KeePassSaveOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>;
  tryToBytes(credentials?: <a class="vael-type-link" href="#keepasscredentials">KeePassCredentials</a>, options?: <a class="vael-type-link" href="#keepasssaveoptions">KeePassSaveOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#keepassresult">KeePassResult</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;&gt;;
  tryToBytesSync(credentials?: <a class="vael-type-link" href="#keepasscredentials">KeePassCredentials</a>, options?: <a class="vael-type-link" href="#keepasssaveoptions">KeePassSaveOptions</a>): <a class="vael-type-link" href="#keepassresult">KeePassResult</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;;
  rootGroup(): <a class="vael-type-link" href="#groupinfo">GroupInfo</a>;
  findEntryByPath(path: <span class="vael-tok-kw">string</span>, query?: <a class="vael-type-link" href="#pathquery">PathQuery</a>): <a class="vael-type-link" href="#entryinfo">EntryInfo</a> | <span class="vael-tok-kw">null</span>;
  findGroupByPath(path: <span class="vael-tok-kw">string</span>, query?: <a class="vael-type-link" href="#pathquery">PathQuery</a>): <a class="vael-type-link" href="#groupinfo">GroupInfo</a> | <span class="vael-tok-kw">null</span>;
  findByUuid(uuid: <a class="vael-type-link" href="#keepassuuid">KeePassUuid</a>): <a class="vael-type-link" href="#entryinfo">EntryInfo</a> | <a class="vael-type-link" href="#groupinfo">GroupInfo</a> | <span class="vael-tok-kw">null</span>;
  listEntries(options?: <a class="vael-type-link" href="#listoptions">ListOptions</a>): <a class="vael-type-link" href="#entryinfo">EntryInfo</a>[];
  listGroups(options?: <a class="vael-type-link" href="#listoptions">ListOptions</a>): <a class="vael-type-link" href="#groupinfo">GroupInfo</a>[];
  search(query: <span class="vael-tok-kw">string</span>, queryOptions?: <a class="vael-type-link" href="#pathquery">PathQuery</a>): <a class="vael-type-link" href="#searchhit">SearchHit</a>[];
  createGroup(parentUuid: <a class="vael-type-link" href="#keepassuuid">KeePassUuid</a>, input: <a class="vael-type-link" href="#groupinput">GroupInput</a>): <a class="vael-type-link" href="#groupinfo">GroupInfo</a>;
  renameGroup(uuid: <a class="vael-type-link" href="#keepassuuid">KeePassUuid</a>, name: <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#groupinfo">GroupInfo</a>;
  createEntry(groupUuid: <a class="vael-type-link" href="#keepassuuid">KeePassUuid</a>, input: <a class="vael-type-link" href="#entryinput">EntryInput</a>): <a class="vael-type-link" href="#entryinfo">EntryInfo</a>;
  updateEntry(uuid: <a class="vael-type-link" href="#keepassuuid">KeePassUuid</a>, patch: <a class="vael-type-link" href="#entrypatch">EntryPatch</a>): <a class="vael-type-link" href="#entryinfo">EntryInfo</a>;
  setField(uuid: <a class="vael-type-link" href="#keepassuuid">KeePassUuid</a>, field: { key: <span class="vael-tok-kw">string</span>; value: <span class="vael-tok-kw">string</span>; protected?: <span class="vael-tok-kw">boolean</span> }): <span class="vael-tok-kw">void</span>;
  removeField(uuid: <a class="vael-type-link" href="#keepassuuid">KeePassUuid</a>, key: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">void</span>;
  setAttachment(uuid: <a class="vael-type-link" href="#keepassuuid">KeePassUuid</a>, name: <span class="vael-tok-kw">string</span>, data: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>, options?: { protected?: <span class="vael-tok-kw">boolean</span> }): <span class="vael-tok-kw">void</span>;
  removeAttachment(uuid: <a class="vael-type-link" href="#keepassuuid">KeePassUuid</a>, name: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">void</span>;
  revealPassword(uuid: <a class="vael-type-link" href="#keepassuuid">KeePassUuid</a>): <span class="vael-tok-kw">string</span>;
  revealField(uuid: <a class="vael-type-link" href="#keepassuuid">KeePassUuid</a>, key: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span>;
  revealAttachment(uuid: <a class="vael-type-link" href="#keepassuuid">KeePassUuid</a>, name: <span class="vael-tok-kw">string</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>;
  history(uuid: <a class="vael-type-link" href="#keepassuuid">KeePassUuid</a>): <a class="vael-type-link" href="#entryinfo">EntryInfo</a>[];
  restoreHistory(uuid: <a class="vael-type-link" href="#keepassuuid">KeePassUuid</a>, index: <span class="vael-tok-kw">number</span>): <a class="vael-type-link" href="#entryinfo">EntryInfo</a>;
  totp(uuid: <a class="vael-type-link" href="#keepassuuid">KeePassUuid</a>, timestamp?: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">string</span>;
  setOtp(uuid: <a class="vael-type-link" href="#keepassuuid">KeePassUuid</a>, uri: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">void</span>;
  setOtpParams(uuid: <a class="vael-type-link" href="#keepassuuid">KeePassUuid</a>, params: <a class="vael-type-link" href="#totpparams">TotpParams</a> | <a class="vael-type-link" href="#hotpparams">HotpParams</a>): <span class="vael-tok-kw">void</span>;
  clearOtp(uuid: <a class="vael-type-link" href="#keepassuuid">KeePassUuid</a>): <span class="vael-tok-kw">boolean</span>;
  move(uuid: <a class="vael-type-link" href="#keepassuuid">KeePassUuid</a>, newParentUuid: <a class="vael-type-link" href="#keepassuuid">KeePassUuid</a>): <span class="vael-tok-kw">void</span>;
  deleteEntry(uuid: <a class="vael-type-link" href="#keepassuuid">KeePassUuid</a>, options?: <a class="vael-type-link" href="#deleteoptions">DeleteOptions</a>): <span class="vael-tok-kw">void</span>;
  deleteGroup(uuid: <a class="vael-type-link" href="#keepassuuid">KeePassUuid</a>, options?: <a class="vael-type-link" href="#deleteoptions">DeleteOptions</a>): <span class="vael-tok-kw">void</span>;
  emptyRecycleBin(): <span class="vael-tok-kw">number</span>;
  merge(other: <a class="vael-type-link" href="#database">Database</a>, strategy: <a class="vael-type-link" href="#mergestrategy">MergeStrategy</a>): <span class="vael-tok-kw">void</span>;
}</code></pre>

A KeePass database handle.

Construct it with `new Database()` / `new Database(createOptions)` for an
immediately open empty vault, or `new Database(pathOrBytes, credentials,
openOptions?)` for a pending handle to `open()` later. `toString()` and
`toJSON()` return a redacted summary with no titles, usernames, notes,
paths, or secrets.

<div class="vael-api-sublabel">Example</div>

```ts
import { create } from "vael:keepass";
const db = create({ name: "vault" });
const meta = db.meta();
db.close();
void meta;
```

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code><span class="vael-tok-kw">constructor</span>(options?: <a class="vael-type-link" href="#createoptions">CreateOptions</a>);
<span class="vael-tok-kw">constructor</span>(path: <span class="vael-tok-kw">string</span>, credentials: <a class="vael-type-link" href="#keepasscredentials">KeePassCredentials</a>, options?: <a class="vael-type-link" href="#openoptions">OpenOptions</a>);
<span class="vael-tok-kw">constructor</span>(bytes: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>, credentials: <a class="vael-type-link" href="#keepasscredentials">KeePassCredentials</a>, options?: <a class="vael-type-link" href="#openoptions">OpenOptions</a>);</code></pre>

Creates an immediately open empty KDBX 4.1 database (same as `create()`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>new Database(options?)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#createoptions">CreateOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>new Database(path, credentials, options?)</code></div><p>Creates a pending (unopened) handle for a vault file. The credentials are validated eagerly and retained only inside the Rust handle table (zeroized on close/dispose/GC) — never on a JS property. Call <code>open()</code> / <code>openSync()</code> (or <code>tryOpen</code> / <code>tryOpenSync</code>) to open it; vault methods throw <code>VAEL_KEEPASS_INVALID</code> (&quot;KDBX database is not open; call open() or openSync() first&quot;) until then.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>credentials</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#keepasscredentials">KeePassCredentials</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#openoptions">OpenOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 3 — <code>new Database(bytes, credentials, options?)</code></div><p>Creates a pending (unopened) handle for in-memory KDBX bytes. The bytes are cloned into Rust-owned zeroizing storage and wiped on open/close.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>bytes</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>credentials</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#keepasscredentials">KeePassCredentials</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#openoptions">OpenOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { Database } from "vael:keepass";
const db = new Database({ name: "vault" });
db.close();
```

```ts
import { Database } from "vael:keepass";
const db = new Database("/tmp/vault.kdbx", { password: "pw" });
await db.open();
await db.save();
db.close();
```

```ts
import { Database, create } from "vael:keepass";
const source = create();
const bytes = source.toBytesSync({ password: "pw" });
source.close();
const db = new Database(bytes, { password: "pw" });
await db.open();
const out = await db.toBytes();
db.close();
void out;
```

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>closed</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether <code>close()</code> has run.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></td></tr><tr><td><code>opened</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether the vault is open. A pending <code>new Database(path, credentials)</code> handle is <code>opened === false</code> (and <code>closed === false</code>) until <code>open()</code> succeeds; a created/opened database is <code>opened === true</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.23</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### Database.close

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.10</span></div>
<pre class="vael-sig"><code>close(): <span class="vael-tok-kw">void</span>;</code></pre>

Idempotent. Zeroizes the vault, wipes the retained Rust credentials and
any pending input bytes, and rejects later methods with
`VAEL_KEEPASS_CLOSED`. Closing while an async `open()` / `save()` /
`saveAs()` / `toBytes()` is in flight cancels it: no file is written,
nothing is installed on the handle, and the operation rejects with
`VAEL_KEEPASS_CLOSED` (the `try*` forms resolve to `Fail`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — for an invalid argument type, proxy, accessor, or unknown key.</li><li><code>KeePassError</code> — for an operational failure; see its <code>code</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Database } from "vael:keepass";
const db = new Database(); db.close();
```

#### Database.[Symbol.dispose]

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.10</span></div>
<pre class="vael-sig"><code>[Symbol.dispose](): <span class="vael-tok-kw">void</span>;</code></pre>

Releases the database. Same as `close()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Database } from "vael:keepass";
{
  using db = new Database("/tmp/vault.kdbx", { password: "pw" });
  await db.open();
  void db.opened;
}
```

#### Database.[Symbol.asyncDispose]

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.23</span></div>
<pre class="vael-sig"><code>[Symbol.asyncDispose](): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Async disposal: calls `close()` (zeroizing retained credentials) and
returns a resolved promise.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Database } from "vael:keepass";
{
  await using db = new Database("/tmp/vault.kdbx", { password: "pw" });
  await db.open();
  void db.opened;
}
```

#### Database.open

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.23</span></div>
<pre class="vael-sig"><code>open(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Opens a pending database created with `new Database(pathOrBytes, credentials)`.
On success `opened` becomes `true`, the pending bytes are wiped, and the
bound path (file-backed) plus retained credentials are kept for
zero-arg `save()` / `toBytes()`. Rejects with `VAEL_KEEPASS_INVALID`
when already open or when another `open()` is already in flight on
this handle, and `VAEL_KEEPASS_CLOSED` when closed (including a
close that lands while the open is in flight).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — for an invalid argument type or count.</li><li><code>KeePassError</code> — for an operational failure; see its <code>code</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Database } from "vael:keepass";
const db = new Database("/tmp/vault.kdbx", { password: "pw" });
await db.open();
db.close();
```

#### Database.openSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.23</span></div>
<pre class="vael-sig"><code>openSync(): <span class="vael-tok-kw">void</span>;</code></pre>

Blocking twin of `open`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — for an invalid argument type or count.</li><li><code>KeePassError</code> — for an operational failure; see its <code>code</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Database } from "vael:keepass";
const db = new Database("/tmp/vault.kdbx", { password: "pw" });
db.openSync();
db.close();
```

#### Database.tryOpen

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.23</span></div>
<pre class="vael-sig"><code>tryOpen(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#keepassresult">KeePassResult</a>&lt;<span class="vael-tok-kw">void</span>&gt;&gt;;</code></pre>

`try*` form of `open`: resolves to a genuine `vael:results` `Ok` on
success or `Fail` carrying the `KeePassError` (a wrong password stays a
failure — the handle remains pending and unopened). Genuine `TypeError`s
still reject. When `vael:results` is not compiled in, resolves to a
frozen fallback implementing the `KeePassResult` core surface.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#keepassresult">KeePassResult</a>&lt;<span class="vael-tok-kw">void</span>&gt;&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Database } from "vael:keepass";
const db = new Database("/tmp/vault.kdbx", { password: "wrong" });
try {
  const result = await db.tryOpen();
  if (result.ok) {}
} finally { db.close(); }
```

#### Database.tryOpenSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.23</span></div>
<pre class="vael-sig"><code>tryOpenSync(): <a class="vael-type-link" href="#keepassresult">KeePassResult</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Synchronous twin of `tryOpen`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#keepassresult">KeePassResult</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Database } from "vael:keepass";
const db = new Database("/tmp/vault.kdbx", { password: "pw" });
try {
  const result = db.tryOpenSync();
  if (result.ok) {}
} finally { db.close(); }
```

#### Database.meta

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.10</span></div>
<pre class="vael-sig"><code>meta(): <a class="vael-type-link" href="#databasemeta-1">DatabaseMeta</a>;</code></pre>

Returns metadata without secrets.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#databasemeta-1">DatabaseMeta</a></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — for an invalid argument type, proxy, accessor, or unknown key.</li><li><code>KeePassError</code> — for an operational failure; see its <code>code</code>. A pending handle throws <code>VAEL_KEEPASS_INVALID</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { create } from "vael:keepass";
const db = create(); const info = db.meta(); db.close(); void info;
```

#### Database.save

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.23</span></div>
<pre class="vael-sig"><code>save(credentials?: <a class="vael-type-link" href="#keepasscredentials">KeePassCredentials</a>, options?: <a class="vael-type-link" href="#keepasssaveoptions">KeePassSaveOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Saves atomically to the bound file path, using explicit `credentials`
when given or the retained Rust credentials otherwise. Explicit
credentials override for this save and, on success, become the retained
credentials. Throws `VAEL_KEEPASS_INVALID` ("database has no bound
file path; use saveAs() or toBytes()") when there is no bound path.
Saves are serialized per handle: overlapping `save`/`saveAs`/`toBytes`
calls (any sync/async combination) reject/throw
`VAEL_KEEPASS_INVALID` while one is in flight. A failed write never
changes the handle's saved format state.
On Unix the file is `0o600`; on Windows it inherits the directory DACL.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>credentials</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#keepasscredentials">KeePassCredentials</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#keepasssaveoptions">KeePassSaveOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — for an invalid argument type, proxy, accessor, or unknown key.</li><li><code>KeePassError</code> — for an operational failure; see its <code>code</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Database } from "vael:keepass";
const db = new Database("/tmp/vault.kdbx", { password: "pw" });
await db.open();
await db.save();
db.close();
```

#### Database.saveSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.23</span></div>
<pre class="vael-sig"><code>saveSync(credentials?: <a class="vael-type-link" href="#keepasscredentials">KeePassCredentials</a>, options?: <a class="vael-type-link" href="#keepasssaveoptions">KeePassSaveOptions</a>): <span class="vael-tok-kw">void</span>;</code></pre>

Blocking twin of `save`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>credentials</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#keepasscredentials">KeePassCredentials</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#keepasssaveoptions">KeePassSaveOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — for an invalid argument type, proxy, accessor, or unknown key.</li><li><code>KeePassError</code> — for an operational failure; see its <code>code</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Database } from "vael:keepass";
const db = new Database("/tmp/vault.kdbx", { password: "pw" });
db.openSync();
db.saveSync();
db.close();
```

#### Database.trySave

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.23</span></div>
<pre class="vael-sig"><code>trySave(credentials?: <a class="vael-type-link" href="#keepasscredentials">KeePassCredentials</a>, options?: <a class="vael-type-link" href="#keepasssaveoptions">KeePassSaveOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#keepassresult">KeePassResult</a>&lt;<span class="vael-tok-kw">void</span>&gt;&gt;;</code></pre>

`try*` form of `save`: a `vael:results` `Ok`/`Fail` instead of a throw
for `KeePassError`s. Genuine `TypeError`s still throw/reject.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>credentials</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#keepasscredentials">KeePassCredentials</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#keepasssaveoptions">KeePassSaveOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#keepassresult">KeePassResult</a>&lt;<span class="vael-tok-kw">void</span>&gt;&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Database } from "vael:keepass";
const db = new Database("/tmp/vault.kdbx", { password: "pw" });
try {
  await db.open();
  const result = await db.trySave();
  if (result.ok) {}
} finally { db.close(); }
```

#### Database.trySaveSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.23</span></div>
<pre class="vael-sig"><code>trySaveSync(credentials?: <a class="vael-type-link" href="#keepasscredentials">KeePassCredentials</a>, options?: <a class="vael-type-link" href="#keepasssaveoptions">KeePassSaveOptions</a>): <a class="vael-type-link" href="#keepassresult">KeePassResult</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Synchronous twin of `trySave`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>credentials</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#keepasscredentials">KeePassCredentials</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#keepasssaveoptions">KeePassSaveOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#keepassresult">KeePassResult</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Database } from "vael:keepass";
const db = new Database("/tmp/vault.kdbx", { password: "pw" });
try {
  db.openSync();
  const result = db.trySaveSync();
  if (result.ok) {}
} finally { db.close(); }
```

#### Database.saveAs

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.23</span></div>
<pre class="vael-sig"><code>saveAs(path: <span class="vael-tok-kw">string</span>, credentials?: <a class="vael-type-link" href="#keepasscredentials">KeePassCredentials</a>, options?: <a class="vael-type-link" href="#keepasssaveoptions">KeePassSaveOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Saves atomically to an explicit `path` (explicit or retained
credentials; `VAEL_KEEPASS_INVALID` when neither exists) and, on
success, rebinds the bound path so a later zero-arg `save()` writes
there. On Unix the file is `0o600`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>credentials</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#keepasscredentials">KeePassCredentials</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#keepasssaveoptions">KeePassSaveOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — for an invalid argument type, proxy, accessor, or unknown key.</li><li><code>KeePassError</code> — for an operational failure; see its <code>code</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Database } from "vael:keepass";
const db = new Database();
await db.saveAs("/tmp/vault.kdbx", { password: "pw" });
await db.save();
db.close();
```

#### Database.saveAsSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.23</span></div>
<pre class="vael-sig"><code>saveAsSync(path: <span class="vael-tok-kw">string</span>, credentials?: <a class="vael-type-link" href="#keepasscredentials">KeePassCredentials</a>, options?: <a class="vael-type-link" href="#keepasssaveoptions">KeePassSaveOptions</a>): <span class="vael-tok-kw">void</span>;</code></pre>

Blocking twin of `saveAs`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>credentials</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#keepasscredentials">KeePassCredentials</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#keepasssaveoptions">KeePassSaveOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — for an invalid argument type, proxy, accessor, or unknown key.</li><li><code>KeePassError</code> — for an operational failure; see its <code>code</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Database } from "vael:keepass";
const db = new Database();
db.saveAsSync("/tmp/vault.kdbx", { password: "pw" });
db.close();
```

#### Database.trySaveAs

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.23</span></div>
<pre class="vael-sig"><code>trySaveAs(path: <span class="vael-tok-kw">string</span>, credentials?: <a class="vael-type-link" href="#keepasscredentials">KeePassCredentials</a>, options?: <a class="vael-type-link" href="#keepasssaveoptions">KeePassSaveOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#keepassresult">KeePassResult</a>&lt;<span class="vael-tok-kw">void</span>&gt;&gt;;</code></pre>

`try*` form of `saveAs`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>credentials</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#keepasscredentials">KeePassCredentials</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#keepasssaveoptions">KeePassSaveOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#keepassresult">KeePassResult</a>&lt;<span class="vael-tok-kw">void</span>&gt;&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Database } from "vael:keepass";
const db = new Database();
try {
  const result = await db.trySaveAs("/tmp/vault.kdbx", { password: "pw" });
  if (result.ok) {}
} finally { db.close(); }
```

#### Database.trySaveAsSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.23</span></div>
<pre class="vael-sig"><code>trySaveAsSync(path: <span class="vael-tok-kw">string</span>, credentials?: <a class="vael-type-link" href="#keepasscredentials">KeePassCredentials</a>, options?: <a class="vael-type-link" href="#keepasssaveoptions">KeePassSaveOptions</a>): <a class="vael-type-link" href="#keepassresult">KeePassResult</a>&lt;<span class="vael-tok-kw">void</span>&gt;;</code></pre>

Synchronous twin of `trySaveAs`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>credentials</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#keepasscredentials">KeePassCredentials</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#keepasssaveoptions">KeePassSaveOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#keepassresult">KeePassResult</a>&lt;<span class="vael-tok-kw">void</span>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Database } from "vael:keepass";
const db = new Database();
try {
  const result = db.trySaveAsSync("/tmp/vault.kdbx", { password: "pw" });
  if (result.ok) {}
} finally { db.close(); }
```

#### Database.toBytes

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.23</span></div>
<pre class="vael-sig"><code>toBytes(credentials?: <a class="vael-type-link" href="#keepasscredentials">KeePassCredentials</a>, options?: <a class="vael-type-link" href="#keepasssaveoptions">KeePassSaveOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;;</code></pre>

Serializes the vault to KDBX bytes (explicit or retained credentials),
without writing any file.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>credentials</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#keepasscredentials">KeePassCredentials</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#keepasssaveoptions">KeePassSaveOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — for an invalid argument type, proxy, accessor, or unknown key.</li><li><code>KeePassError</code> — for an operational failure; see its <code>code</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Database } from "vael:keepass";
const db = new Database("/tmp/vault.kdbx", { password: "pw" });
await db.open();
const bytes = await db.toBytes();
db.close();
void bytes;
```

#### Database.toBytesSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.23</span></div>
<pre class="vael-sig"><code>toBytesSync(credentials?: <a class="vael-type-link" href="#keepasscredentials">KeePassCredentials</a>, options?: <a class="vael-type-link" href="#keepasssaveoptions">KeePassSaveOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>;</code></pre>

Blocking twin of `toBytes`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>credentials</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#keepasscredentials">KeePassCredentials</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#keepasssaveoptions">KeePassSaveOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — for an invalid argument type, proxy, accessor, or unknown key.</li><li><code>KeePassError</code> — for an operational failure; see its <code>code</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Database } from "vael:keepass";
const db = new Database("/tmp/vault.kdbx", { password: "pw" });
db.openSync();
const bytes = db.toBytesSync();
db.close();
void bytes;
```

#### Database.tryToBytes

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.23</span></div>
<pre class="vael-sig"><code>tryToBytes(credentials?: <a class="vael-type-link" href="#keepasscredentials">KeePassCredentials</a>, options?: <a class="vael-type-link" href="#keepasssaveoptions">KeePassSaveOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#keepassresult">KeePassResult</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;&gt;;</code></pre>

`try*` form of `toBytes`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>credentials</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#keepasscredentials">KeePassCredentials</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#keepasssaveoptions">KeePassSaveOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#keepassresult">KeePassResult</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Database } from "vael:keepass";
const db = new Database();
try {
  const result = await db.tryToBytes({ password: "pw" });
  if (result.ok) {}
} finally { db.close(); }
```

#### Database.tryToBytesSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.23</span></div>
<pre class="vael-sig"><code>tryToBytesSync(credentials?: <a class="vael-type-link" href="#keepasscredentials">KeePassCredentials</a>, options?: <a class="vael-type-link" href="#keepasssaveoptions">KeePassSaveOptions</a>): <a class="vael-type-link" href="#keepassresult">KeePassResult</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;;</code></pre>

Synchronous twin of `tryToBytes`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>credentials</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#keepasscredentials">KeePassCredentials</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#keepasssaveoptions">KeePassSaveOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#keepassresult">KeePassResult</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Database } from "vael:keepass";
const db = new Database();
try {
  const result = db.tryToBytesSync({ password: "pw" });
  if (result.ok) {}
} finally { db.close(); }
```

#### Database.rootGroup

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.10</span></div>
<pre class="vael-sig"><code>rootGroup(): <a class="vael-type-link" href="#groupinfo">GroupInfo</a>;</code></pre>

Returns the root group. Its `parentUuid` is `null`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#groupinfo">GroupInfo</a></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — for an invalid argument type, proxy, accessor, or unknown key.</li><li><code>KeePassError</code> — for an operational failure; see its <code>code</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { create } from "vael:keepass";
const db = create(); const root = db.rootGroup(); db.close(); void root;
```

#### Database.findEntryByPath

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.10</span></div>
<pre class="vael-sig"><code>findEntryByPath(path: <span class="vael-tok-kw">string</span>, query?: <a class="vael-type-link" href="#pathquery">PathQuery</a>): <a class="vael-type-link" href="#entryinfo">EntryInfo</a> | <span class="vael-tok-kw">null</span>;</code></pre>

Finds an entry by root-relative path. Returns `null` when absent.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>query</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#pathquery">PathQuery</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#entryinfo">EntryInfo</a> | <span class="vael-tok-kw">null</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — for an invalid argument type, proxy, accessor, or unknown key.</li><li><code>KeePassError</code> — for an operational failure; see its <code>code</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { create } from "vael:keepass";
const db = create(); const entry = db.findEntryByPath("mail"); db.close(); void entry;
```

#### Database.findGroupByPath

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.10</span></div>
<pre class="vael-sig"><code>findGroupByPath(path: <span class="vael-tok-kw">string</span>, query?: <a class="vael-type-link" href="#pathquery">PathQuery</a>): <a class="vael-type-link" href="#groupinfo">GroupInfo</a> | <span class="vael-tok-kw">null</span>;</code></pre>

Finds a group by root-relative path. An empty path returns the root.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>path</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>query</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#pathquery">PathQuery</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#groupinfo">GroupInfo</a> | <span class="vael-tok-kw">null</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — for an invalid argument type, proxy, accessor, or unknown key.</li><li><code>KeePassError</code> — for an operational failure; see its <code>code</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { create } from "vael:keepass";
const db = create(); const group = db.findGroupByPath(""); db.close(); void group;
```

#### Database.findByUuid

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.10</span></div>
<pre class="vael-sig"><code>findByUuid(uuid: <a class="vael-type-link" href="#keepassuuid">KeePassUuid</a>): <a class="vael-type-link" href="#entryinfo">EntryInfo</a> | <a class="vael-type-link" href="#groupinfo">GroupInfo</a> | <span class="vael-tok-kw">null</span>;</code></pre>

Finds an entry or group by UUID. Entry wins.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>uuid</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#keepassuuid">KeePassUuid</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#entryinfo">EntryInfo</a> | <a class="vael-type-link" href="#groupinfo">GroupInfo</a> | <span class="vael-tok-kw">null</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — for an invalid argument type, proxy, accessor, or unknown key.</li><li><code>KeePassError</code> — for an operational failure; see its <code>code</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { create } from "vael:keepass";
const db = create(); const node = db.findByUuid(db.rootGroup().uuid); db.close(); void node;
```

#### Database.listEntries

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.10</span></div>
<pre class="vael-sig"><code>listEntries(options?: <a class="vael-type-link" href="#listoptions">ListOptions</a>): <a class="vael-type-link" href="#entryinfo">EntryInfo</a>[];</code></pre>

Lists entries in pre-order. Defaults to the root and `recursive: true`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#listoptions">ListOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#entryinfo">EntryInfo</a>[]</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — for an invalid argument type, proxy, accessor, or unknown key.</li><li><code>KeePassError</code> — for an operational failure; see its <code>code</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { create } from "vael:keepass";
const db = create(); const entries = db.listEntries(); db.close(); void entries;
```

#### Database.listGroups

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.10</span></div>
<pre class="vael-sig"><code>listGroups(options?: <a class="vael-type-link" href="#listoptions">ListOptions</a>): <a class="vael-type-link" href="#groupinfo">GroupInfo</a>[];</code></pre>

Lists descendant groups. The starting group is not included.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#listoptions">ListOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#groupinfo">GroupInfo</a>[]</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — for an invalid argument type, proxy, accessor, or unknown key.</li><li><code>KeePassError</code> — for an operational failure; see its <code>code</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { create } from "vael:keepass";
const db = create(); const groups = db.listGroups(); db.close(); void groups;
```

#### Database.search

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.10</span></div>
<pre class="vael-sig"><code>search(query: <span class="vael-tok-kw">string</span>, queryOptions?: <a class="vael-type-link" href="#pathquery">PathQuery</a>): <a class="vael-type-link" href="#searchhit">SearchHit</a>[];</code></pre>

Searches non-secret fields by ASCII case-insensitive substring.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>query</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>queryOptions</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#pathquery">PathQuery</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#searchhit">SearchHit</a>[]</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — for an invalid argument type, proxy, accessor, or unknown key.</li><li><code>KeePassError</code> — for an operational failure; see its <code>code</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { create } from "vael:keepass";
const db = create(); const hits = db.search("mail"); db.close(); void hits;
```

#### Database.createGroup

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.10</span></div>
<pre class="vael-sig"><code>createGroup(parentUuid: <a class="vael-type-link" href="#keepassuuid">KeePassUuid</a>, input: <a class="vael-type-link" href="#groupinput">GroupInput</a>): <a class="vael-type-link" href="#groupinfo">GroupInfo</a>;</code></pre>

Creates a group under `parentUuid`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>parentUuid</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#keepassuuid">KeePassUuid</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>input</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#groupinput">GroupInput</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#groupinfo">GroupInfo</a></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — for an invalid argument type, proxy, accessor, or unknown key.</li><li><code>KeePassError</code> — for an operational failure; see its <code>code</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { create } from "vael:keepass";
const db = create(); const group = db.createGroup(db.rootGroup().uuid, { name: "Work" }); db.close(); void group;
```

#### Database.renameGroup

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.10</span></div>
<pre class="vael-sig"><code>renameGroup(uuid: <a class="vael-type-link" href="#keepassuuid">KeePassUuid</a>, name: <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#groupinfo">GroupInfo</a>;</code></pre>

Renames a group. Rejects `/` in the name.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>uuid</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#keepassuuid">KeePassUuid</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#groupinfo">GroupInfo</a></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — for an invalid argument type, proxy, accessor, or unknown key.</li><li><code>KeePassError</code> — for an operational failure; see its <code>code</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { create } from "vael:keepass";
const db = create(); const group = db.createGroup(db.rootGroup().uuid, { name: "Work" }); db.renameGroup(group.uuid, "Personal"); db.close();
```

#### Database.createEntry

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.10</span></div>
<pre class="vael-sig"><code>createEntry(groupUuid: <a class="vael-type-link" href="#keepassuuid">KeePassUuid</a>, input: <a class="vael-type-link" href="#entryinput">EntryInput</a>): <a class="vael-type-link" href="#entryinfo">EntryInfo</a>;</code></pre>

Creates an entry. The password is stored protected.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>groupUuid</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#keepassuuid">KeePassUuid</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>input</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#entryinput">EntryInput</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#entryinfo">EntryInfo</a></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — for an invalid argument type, proxy, accessor, or unknown key.</li><li><code>KeePassError</code> — for an operational failure; see its <code>code</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { create } from "vael:keepass";
const db = create(); const entry = db.createEntry(db.rootGroup().uuid, { title: "mail", password: "pw" }); db.close(); void entry;
```

#### Database.updateEntry

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.10</span></div>
<pre class="vael-sig"><code>updateEntry(uuid: <a class="vael-type-link" href="#keepassuuid">KeePassUuid</a>, patch: <a class="vael-type-link" href="#entrypatch">EntryPatch</a>): <a class="vael-type-link" href="#entryinfo">EntryInfo</a>;</code></pre>

Updates an entry, pushing one history snapshot when a stored field changes.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>uuid</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#keepassuuid">KeePassUuid</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>patch</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#entrypatch">EntryPatch</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#entryinfo">EntryInfo</a></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — for an invalid argument type, proxy, accessor, or unknown key.</li><li><code>KeePassError</code> — for an operational failure; see its <code>code</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { create } from "vael:keepass";
const db = create(); const entry = db.createEntry(db.rootGroup().uuid, { title: "mail" }); db.updateEntry(entry.uuid, { password: "pw" }); db.close();
```

#### Database.setField

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.10</span></div>
<pre class="vael-sig"><code>setField(uuid: <a class="vael-type-link" href="#keepassuuid">KeePassUuid</a>, field: { key: <span class="vael-tok-kw">string</span>; value: <span class="vael-tok-kw">string</span>; protected?: <span class="vael-tok-kw">boolean</span> }): <span class="vael-tok-kw">void</span>;</code></pre>

Upserts a custom field. Standard keys are rejected.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>uuid</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#keepassuuid">KeePassUuid</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>field</code></td><td><code class="vael-type-inline">{ key: <span class="vael-tok-kw">string</span>; value: <span class="vael-tok-kw">string</span>; protected?: <span class="vael-tok-kw">boolean</span> }</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — for an invalid argument type, proxy, accessor, or unknown key.</li><li><code>KeePassError</code> — for an operational failure; see its <code>code</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { create } from "vael:keepass";
const db = create(); const entry = db.createEntry(db.rootGroup().uuid, { title: "mail" }); db.setField(entry.uuid, { key: "pin", value: "1234", protected: true }); db.close();
```

#### Database.removeField

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.10</span></div>
<pre class="vael-sig"><code>removeField(uuid: <a class="vael-type-link" href="#keepassuuid">KeePassUuid</a>, key: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Removes a custom field.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>uuid</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#keepassuuid">KeePassUuid</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>key</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — for an invalid argument type, proxy, accessor, or unknown key.</li><li><code>KeePassError</code> — for an operational failure; see its <code>code</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { create } from "vael:keepass";
const db = create(); const entry = db.createEntry(db.rootGroup().uuid, { title: "mail" }); db.setField(entry.uuid, { key: "pin", value: "1234", protected: true }); db.removeField(entry.uuid, "pin"); db.close();
```

#### Database.setAttachment

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.10</span></div>
<pre class="vael-sig"><code>setAttachment(uuid: <a class="vael-type-link" href="#keepassuuid">KeePassUuid</a>, name: <span class="vael-tok-kw">string</span>, data: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>, options?: { protected?: <span class="vael-tok-kw">boolean</span> }): <span class="vael-tok-kw">void</span>;</code></pre>

Adds or replaces an attachment. `options.protected` defaults to `true`.

Replacing an existing name does not consume an extra record slot when
compaction or content dedup frees one. History retains the previous
attachment record until that snapshot is trimmed, so the pool can still
grow across edits.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>uuid</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#keepassuuid">KeePassUuid</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>data</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">{ protected?: <span class="vael-tok-kw">boolean</span> }</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — for an invalid argument type, proxy, accessor, or unknown key.</li><li><code>KeePassError</code> — for an operational failure; see its <code>code</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { create } from "vael:keepass";
const db = create(); const entry = db.createEntry(db.rootGroup().uuid, { title: "mail" }); db.setAttachment(entry.uuid, "note.txt", new Uint8Array([1])); db.close();
```

#### Database.removeAttachment

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.10</span></div>
<pre class="vael-sig"><code>removeAttachment(uuid: <a class="vael-type-link" href="#keepassuuid">KeePassUuid</a>, name: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Removes an attachment and compacts the binary pool.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>uuid</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#keepassuuid">KeePassUuid</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — for an invalid argument type, proxy, accessor, or unknown key.</li><li><code>KeePassError</code> — for an operational failure; see its <code>code</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { create } from "vael:keepass";
const db = create(); const entry = db.createEntry(db.rootGroup().uuid, { title: "mail" }); db.setAttachment(entry.uuid, "note.txt", new Uint8Array([1, 2, 3])); db.removeAttachment(entry.uuid, "note.txt"); db.close();
```

#### Database.revealPassword

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.10</span></div>
<pre class="vael-sig"><code>revealPassword(uuid: <a class="vael-type-link" href="#keepassuuid">KeePassUuid</a>): <span class="vael-tok-kw">string</span>;</code></pre>

The only password read.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>uuid</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#keepassuuid">KeePassUuid</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — for an invalid argument type, proxy, accessor, or unknown key.</li><li><code>KeePassError</code> — for an operational failure; see its <code>code</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { create } from "vael:keepass";
const db = create(); const entry = db.createEntry(db.rootGroup().uuid, { title: "mail", password: "pw" }); const pw = db.revealPassword(entry.uuid); db.close(); void pw;
```

#### Database.revealField

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.10</span></div>
<pre class="vael-sig"><code>revealField(uuid: <a class="vael-type-link" href="#keepassuuid">KeePassUuid</a>, key: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span>;</code></pre>

Reads a standard or custom field.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>uuid</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#keepassuuid">KeePassUuid</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>key</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — for an invalid argument type, proxy, accessor, or unknown key.</li><li><code>KeePassError</code> — for an operational failure; see its <code>code</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { create } from "vael:keepass";
const db = create(); const entry = db.createEntry(db.rootGroup().uuid, { title: "mail" }); const title = db.revealField(entry.uuid, "Title"); db.close(); void title;
```

#### Database.revealAttachment

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.10</span></div>
<pre class="vael-sig"><code>revealAttachment(uuid: <a class="vael-type-link" href="#keepassuuid">KeePassUuid</a>, name: <span class="vael-tok-kw">string</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>;</code></pre>

Returns a copy of the attachment bytes.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>uuid</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#keepassuuid">KeePassUuid</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>name</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — for an invalid argument type, proxy, accessor, or unknown key.</li><li><code>KeePassError</code> — for an operational failure; see its <code>code</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { create } from "vael:keepass";
const db = create(); const entry = db.createEntry(db.rootGroup().uuid, { title: "mail" }); db.setAttachment(entry.uuid, "note.txt", new Uint8Array([1])); const bytes = db.revealAttachment(entry.uuid, "note.txt"); db.close(); void bytes;
```

#### Database.history

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.10</span></div>
<pre class="vael-sig"><code>history(uuid: <a class="vael-type-link" href="#keepassuuid">KeePassUuid</a>): <a class="vael-type-link" href="#entryinfo">EntryInfo</a>[];</code></pre>

Returns history snapshots, oldest first, with passwords still redacted.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>uuid</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#keepassuuid">KeePassUuid</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#entryinfo">EntryInfo</a>[]</code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — for an invalid argument type, proxy, accessor, or unknown key.</li><li><code>KeePassError</code> — for an operational failure; see its <code>code</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { create } from "vael:keepass";
const db = create(); const entry = db.createEntry(db.rootGroup().uuid, { title: "mail" }); const past = db.history(entry.uuid); db.close(); void past;
```

#### Database.restoreHistory

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.10</span></div>
<pre class="vael-sig"><code>restoreHistory(uuid: <a class="vael-type-link" href="#keepassuuid">KeePassUuid</a>, index: <span class="vael-tok-kw">number</span>): <a class="vael-type-link" href="#entryinfo">EntryInfo</a>;</code></pre>

Restores a history snapshot and pushes the replaced live entry.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>uuid</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#keepassuuid">KeePassUuid</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>index</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#entryinfo">EntryInfo</a></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — for an invalid argument type, proxy, accessor, or unknown key.</li><li><code>KeePassError</code> — for an operational failure; see its <code>code</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { create } from "vael:keepass";
const db = create(); const entry = db.createEntry(db.rootGroup().uuid, { title: "mail", password: "old" }); db.updateEntry(entry.uuid, { password: "new" }); const restored = db.restoreHistory(entry.uuid, 0); db.close(); void restored;
```

#### Database.totp

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.10</span></div>
<pre class="vael-sig"><code>totp(uuid: <a class="vael-type-link" href="#keepassuuid">KeePassUuid</a>, timestamp?: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">string</span>;</code></pre>

Generates a TOTP code for an entry. Covers KeePassXC and KeePass 2.x fields.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>uuid</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#keepassuuid">KeePassUuid</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>timestamp</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — for an invalid argument type, proxy, accessor, or unknown key.</li><li><code>KeePassError</code> — for an operational failure; see its <code>code</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { create } from "vael:keepass";
const db = create(); const entry = db.createEntry(db.rootGroup().uuid, { title: "mail" }); db.setOtp(entry.uuid, "otpauth://totp/Example:alice?secret=GEZDGNBVGY3TQOJQGEZDGNBVGY3TQOJQ"); const code = db.totp(entry.uuid); db.close(); void code;
```

#### Database.setOtp

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.10</span></div>
<pre class="vael-sig"><code>setOtp(uuid: <a class="vael-type-link" href="#keepassuuid">KeePassUuid</a>, uri: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Stores an `otpauth://` URI as a protected `otp` field.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>uuid</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#keepassuuid">KeePassUuid</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>uri</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — for an invalid argument type, proxy, accessor, or unknown key.</li><li><code>KeePassError</code> — for an operational failure; see its <code>code</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { create } from "vael:keepass";
const db = create(); const entry = db.createEntry(db.rootGroup().uuid, { title: "mail" }); db.setOtp(entry.uuid, "otpauth://totp/Example:alice?secret=GEZDGNBVGY3TQOJQ"); db.close();
```

#### Database.setOtpParams

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.10</span></div>
<pre class="vael-sig"><code>setOtpParams(uuid: <a class="vael-type-link" href="#keepassuuid">KeePassUuid</a>, params: <a class="vael-type-link" href="#totpparams">TotpParams</a> | <a class="vael-type-link" href="#hotpparams">HotpParams</a>): <span class="vael-tok-kw">void</span>;</code></pre>

Builds and stores an OTP URI from parameters. The URI is not returned.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>uuid</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#keepassuuid">KeePassUuid</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>params</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#totpparams">TotpParams</a> | <a class="vael-type-link" href="#hotpparams">HotpParams</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — for an invalid argument type, proxy, accessor, or unknown key.</li><li><code>KeePassError</code> — for an operational failure; see its <code>code</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { create } from "vael:keepass";
const db = create(); const entry = db.createEntry(db.rootGroup().uuid, { title: "mail" }); db.setOtpParams(entry.uuid, { secret: "GEZDGNBVGY3TQOJQ" }); db.close();
```

#### Database.clearOtp

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.10</span></div>
<pre class="vael-sig"><code>clearOtp(uuid: <a class="vael-type-link" href="#keepassuuid">KeePassUuid</a>): <span class="vael-tok-kw">boolean</span>;</code></pre>

Removes every OTP field (`otp`, `TimeOtp-*`, `HmacOtp-*`, `TOTP Seed`,
`TOTP Settings`) from the live entry and from its history snapshots, so a
cleared seed is not saved. `hasOtp` is `false` afterwards.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>uuid</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#keepassuuid">KeePassUuid</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — for an invalid argument type, proxy, accessor, or unknown key.</li><li><code>KeePassError</code> — for an operational failure; see its <code>code</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { create } from "vael:keepass";
const db = create(); const entry = db.createEntry(db.rootGroup().uuid, { title: "mail" }); db.setOtp(entry.uuid, "otpauth://totp/Example:alice?secret=GEZDGNBVGY3TQOJQGEZDGNBVGY3TQOJQ"); const removed = db.clearOtp(entry.uuid); db.close(); void removed;
```

#### Database.move

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.10</span></div>
<pre class="vael-sig"><code>move(uuid: <a class="vael-type-link" href="#keepassuuid">KeePassUuid</a>, newParentUuid: <a class="vael-type-link" href="#keepassuuid">KeePassUuid</a>): <span class="vael-tok-kw">void</span>;</code></pre>

Moves an entry or group. Refuses the root, the recycle bin, and cycles.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>uuid</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#keepassuuid">KeePassUuid</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>newParentUuid</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#keepassuuid">KeePassUuid</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — for an invalid argument type, proxy, accessor, or unknown key.</li><li><code>KeePassError</code> — for an operational failure; see its <code>code</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { create } from "vael:keepass";
const db = create(); const entry = db.createEntry(db.rootGroup().uuid, { title: "mail" }); const group = db.createGroup(db.rootGroup().uuid, { name: "Work" }); db.move(entry.uuid, group.uuid); db.close();
```

#### Database.deleteEntry

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.10</span></div>
<pre class="vael-sig"><code>deleteEntry(uuid: <a class="vael-type-link" href="#keepassuuid">KeePassUuid</a>, options?: <a class="vael-type-link" href="#deleteoptions">DeleteOptions</a>): <span class="vael-tok-kw">void</span>;</code></pre>

Deletes an entry by recycle or purge.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>uuid</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#keepassuuid">KeePassUuid</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#deleteoptions">DeleteOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — for an invalid argument type, proxy, accessor, or unknown key.</li><li><code>KeePassError</code> — for an operational failure; see its <code>code</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { create } from "vael:keepass";
const db = create(); const entry = db.createEntry(db.rootGroup().uuid, { title: "mail" }); db.deleteEntry(entry.uuid, { mode: "purge" }); db.close();
```

#### Database.deleteGroup

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.10</span></div>
<pre class="vael-sig"><code>deleteGroup(uuid: <a class="vael-type-link" href="#keepassuuid">KeePassUuid</a>, options?: <a class="vael-type-link" href="#deleteoptions">DeleteOptions</a>): <span class="vael-tok-kw">void</span>;</code></pre>

Deletes a group by recycle or purge. Refuses the root and the recycle bin.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>uuid</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#keepassuuid">KeePassUuid</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#deleteoptions">DeleteOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — for an invalid argument type, proxy, accessor, or unknown key.</li><li><code>KeePassError</code> — for an operational failure; see its <code>code</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { create } from "vael:keepass";
const db = create(); const group = db.createGroup(db.rootGroup().uuid, { name: "Work" }); db.deleteGroup(group.uuid, { mode: "purge" }); db.close();
```

#### Database.emptyRecycleBin

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.10</span></div>
<pre class="vael-sig"><code>emptyRecycleBin(): <span class="vael-tok-kw">number</span>;</code></pre>

Purges every direct child of the recycle bin and returns the count.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — for an invalid argument type, proxy, accessor, or unknown key.</li><li><code>KeePassError</code> — for an operational failure; see its <code>code</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { create } from "vael:keepass";
const db = create(); const count = db.emptyRecycleBin(); db.close(); void count;
```

#### Database.merge

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.10</span></div>
<pre class="vael-sig"><code>merge(other: <a class="vael-type-link" href="#database">Database</a>, strategy: <a class="vael-type-link" href="#mergestrategy">MergeStrategy</a>): <span class="vael-tok-kw">void</span>;</code></pre>

Merges another vault. Metadata and deleted objects are not merged.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>other</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#database">Database</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>strategy</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#mergestrategy">MergeStrategy</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — for an invalid argument type, proxy, accessor, or unknown key.</li><li><code>KeePassError</code> — for an operational failure; see its <code>code</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { create } from "vael:keepass";
const db = create(); const other = create(); db.merge(other, "keep-target"); other.close(); db.close();
```

## Interfaces

### KeePassLimitDetail

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.10</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> KeePassLimitDetail {
  parameter: <a class="vael-type-link" href="#keepasslimitparameter">KeePassLimitParameter</a>;
  actual: <span class="vael-tok-kw">number</span> | <span class="vael-tok-str">&quot;overflow&quot;</span>;
  maximum: <span class="vael-tok-kw">number</span>;
}</code></pre>

Numeric details for an Argon2 resource-limit failure.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>parameter</code> </td><td><code class="vael-type-inline"><a class="vael-type-link" href="#keepasslimitparameter">KeePassLimitParameter</a></code></td><td>Parameter that exceeded the budget.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></td></tr><tr><td><code>actual</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span> | <span class="vael-tok-str">&quot;overflow&quot;</span></code></td><td>Observed value, or <code>&quot;overflow&quot;</code> above <code>Number.MAX_SAFE_INTEGER</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></td></tr><tr><td><code>maximum</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Configured ceiling.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></td></tr></tbody></table></div>

### KeePassCredentials

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.10</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> KeePassCredentials {
  password?: <span class="vael-tok-kw">string</span>;
  keyFile?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>;
  keyFilePath?: <span class="vael-tok-kw">string</span>;
}</code></pre>

Master-key material. At least one of `password` and `keyFile` is required.

`keyFilePath` is accepted only by the file helpers (`openFile`, `new Database(path, …)`, `save`, and `saveAs`). A 32-byte
`keyFile` is itself the key component. This module does not write XML key
files, and it never returns the derived 32-byte component.

<div class="vael-api-sublabel">Example</div>

```ts
import { create } from "vael:keepass";
const db = create();
const bytes = db.toBytesSync({ password: "correct horse battery staple" });
db.close();
void bytes;
```

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>password</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Master password. An empty string is rejected.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></td></tr><tr><td><code>keyFile</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></td><td>Raw key-file bytes.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></td></tr><tr><td><code>keyFilePath</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Native key-file path. File helpers only.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></td></tr></tbody></table></div>

### KeePassSaveOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.10</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> KeePassSaveOptions {
  preset?: <a class="vael-type-link" href="#keepasssavepreset">KeePassSavePreset</a>;
  cipher?: <a class="vael-type-link" href="#keepasscipher">KeePassCipher</a>;
  kdf?: <a class="vael-type-link" href="#keepasskdf">KeePassKdf</a>;
  compression?: <a class="vael-type-link" href="#keepasscompression">KeePassCompression</a>;
  argon2MemoryKib?: <span class="vael-tok-kw">number</span>;
  argon2Time?: <span class="vael-tok-kw">number</span>;
  argon2Lanes?: <span class="vael-tok-kw">number</span>;
  aesKdfRounds?: <span class="vael-tok-kw">number</span>;
}</code></pre>

Writer settings. `preserve` is the default.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>preset</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#keepasssavepreset">KeePassSavePreset</a></code></td><td><code>preserve</code>: reuse the settings captured at open; a new database uses <code>recommended</code>. <code>recommended</code>: KDBX 4.1, Argon2id, AES-256-CBC, GZip, 64 MiB, time 2, one lane. <code>compatible</code>: AES-KDF, 600 000 rounds, GZip. <code>compatible</code> is weaker and is explicit only.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></td></tr><tr><td><code>cipher</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#keepasscipher">KeePassCipher</a></code></td><td>Outer cipher.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></td></tr><tr><td><code>kdf</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#keepasskdf">KeePassKdf</a></code></td><td>KDF. Argon2d is weaker against side channels.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></td></tr><tr><td><code>compression</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#keepasscompression">KeePassCompression</a></code></td><td>Compression.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></td></tr><tr><td><code>argon2MemoryKib</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Argon2 memory in kibibytes.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></td></tr><tr><td><code>argon2Time</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Argon2 passes.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></td></tr><tr><td><code>argon2Lanes</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Argon2 lanes.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></td></tr><tr><td><code>aesKdfRounds</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>AES-KDF rounds.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></td></tr></tbody></table></div>

### KeePassLimits

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.10</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> KeePassLimits {
  maxInputBytes?: <span class="vael-tok-kw">number</span>;
  maxHeaderBytes?: <span class="vael-tok-kw">number</span>;
  maxAesKdfRounds?: <span class="vael-tok-kw">number</span>;
  maxArgon2MemoryKib?: <span class="vael-tok-kw">number</span>;
  maxArgon2Time?: <span class="vael-tok-kw">number</span>;
  maxArgon2Lanes?: <span class="vael-tok-kw">number</span>;
  maxArgon2WorkKibPasses?: <span class="vael-tok-kw">number</span>;
  maxDecompressedBytes?: <span class="vael-tok-kw">number</span>;
  maxBlocks?: <span class="vael-tok-kw">number</span>;
  maxBlockBytes?: <span class="vael-tok-kw">number</span>;
  maxXmlChars?: <span class="vael-tok-kw">number</span>;
  maxXmlDepth?: <span class="vael-tok-kw">number</span>;
  maxBinaryBytes?: <span class="vael-tok-kw">number</span>;
  maxBinaryRecords?: <span class="vael-tok-kw">number</span>;
  maxEntries?: <span class="vael-tok-kw">number</span>;
}</code></pre>

Partial limit override. Every field may only lower the selected profile.

<div class="vael-api-sublabel">Example</div>

```ts
import { create } from "vael:keepass";
const db = create({ limits: { maxInputBytes: 1024 * 1024 } });
db.close();
```

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>maxInputBytes</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Maximum complete input size, and the maximum saved KDBX output size. <code>setAttachment</code> reserves framing headroom so an accepted pool cannot exceed this cap only after the KDF runs.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></td></tr><tr><td><code>maxHeaderBytes</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Maximum outer-header size.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></td></tr><tr><td><code>maxAesKdfRounds</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Maximum AES-KDF rounds.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></td></tr><tr><td><code>maxArgon2MemoryKib</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Maximum Argon2 memory in kibibytes.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></td></tr><tr><td><code>maxArgon2Time</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Maximum Argon2 time cost.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></td></tr><tr><td><code>maxArgon2Lanes</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Maximum Argon2 lanes.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></td></tr><tr><td><code>maxArgon2WorkKibPasses</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Maximum Argon2 work.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></td></tr><tr><td><code>maxDecompressedBytes</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Maximum decompressed payload bytes.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></td></tr><tr><td><code>maxBlocks</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Maximum block count.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></td></tr><tr><td><code>maxBlockBytes</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Maximum individual block size.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></td></tr><tr><td><code>maxXmlChars</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Maximum XML characters.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></td></tr><tr><td><code>maxXmlDepth</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Maximum XML depth.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></td></tr><tr><td><code>maxBinaryBytes</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Maximum binary-pool bytes.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></td></tr><tr><td><code>maxBinaryRecords</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Maximum binary-pool record count.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></td></tr><tr><td><code>maxEntries</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Maximum groups plus live entries. History snapshots are not counted; they are bounded by <code>historyMaxItems</code> and <code>historyMaxSize</code>. Creating or restoring a node past this cap throws <code>KeePassError</code> with <code>VAEL_KEEPASS_LIMIT</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></td></tr></tbody></table></div>

### OpenOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.10</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> OpenOptions {
  profile?: <a class="vael-type-link" href="#keepasslimitsprofile">KeePassLimitsProfile</a>;
  limits?: <a class="vael-type-link" href="#keepasslimits">KeePassLimits</a>;
}</code></pre>

Open options.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>profile</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#keepasslimitsprofile">KeePassLimitsProfile</a></code></td><td>Default <code>&quot;standard&quot;</code>. <code>&quot;trusted&quot;</code> is the crate ceiling.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></td></tr><tr><td><code>limits</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#keepasslimits">KeePassLimits</a></code></td><td>Lower-only overrides for the selected profile.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></td></tr></tbody></table></div>

### CreateOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.10</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> CreateOptions <span class="vael-tok-kw">extends</span> <a class="vael-type-link" href="#openoptions">OpenOptions</a> {
  name?: <span class="vael-tok-kw">string</span>;
  description?: <span class="vael-tok-kw">string</span>;
}</code></pre>

Create options.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>name</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Database name.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></td></tr><tr><td><code>description</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Database description.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></td></tr></tbody></table></div>

### KeePassTimes

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.10</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> KeePassTimes {
  created: <span class="vael-tok-kw">number</span>;
  modified: <span class="vael-tok-kw">number</span>;
  accessed: <span class="vael-tok-kw">number</span>;
  expires: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span>;
  usageCount: <span class="vael-tok-kw">number</span>;
  locationChanged: <span class="vael-tok-kw">number</span>;
}</code></pre>

KeePass timestamps. Unix milliseconds; KDBX stores seconds, so values are
truncated toward zero.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>created</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Creation time.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></td></tr><tr><td><code>modified</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Last modification time.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></td></tr><tr><td><code>accessed</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Last access time.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></td></tr><tr><td><code>expires</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span></code></td><td>Expiry time, or <code>null</code> when disabled.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></td></tr><tr><td><code>usageCount</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Usage count.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></td></tr><tr><td><code>locationChanged</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Location-change time.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></td></tr></tbody></table></div>

### ProtectedField

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.10</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> ProtectedField {
  protected: <span class="vael-tok-kw">true</span>;
  length: <span class="vael-tok-kw">number</span>;
}</code></pre>

A protected value in a snapshot.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>protected</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">true</span></code></td><td>Always <code>true</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></td></tr><tr><td><code>length</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Plaintext length in bytes.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></td></tr></tbody></table></div>

### PlainField

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.10</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> PlainField {
  key: <span class="vael-tok-kw">string</span>;
  value: <span class="vael-tok-kw">string</span>;
  protected: <span class="vael-tok-kw">false</span>;
}</code></pre>

A plain custom field.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>key</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Field key.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></td></tr><tr><td><code>value</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Field value.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></td></tr><tr><td><code>protected</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">false</span></code></td><td>Always <code>false</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></td></tr></tbody></table></div>

### EntryInfo

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.10</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> EntryInfo {
  kind: <span class="vael-tok-str">&quot;entry&quot;</span>;
  uuid: <a class="vael-type-link" href="#keepassuuid">KeePassUuid</a>;
  parentUuid: <a class="vael-type-link" href="#keepassuuid">KeePassUuid</a>;
  path: <span class="vael-tok-kw">string</span>;
  title: <span class="vael-tok-kw">string</span>;
  username: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;
  password: <a class="vael-type-link" href="#protectedfield">ProtectedField</a>;
  url: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;
  notes: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;
  tags: <span class="vael-tok-kw">string</span>[];
  iconId: <span class="vael-tok-kw">number</span>;
  customIconId: <a class="vael-type-link" href="#keepassuuid">KeePassUuid</a> | <span class="vael-tok-kw">null</span>;
  times: <a class="vael-type-link" href="#keepasstimes">KeePassTimes</a>;
  fields: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" target="_blank" rel="noopener">Array</a>&lt;<a class="vael-type-link" href="#plainfield">PlainField</a> | (<a class="vael-type-link" href="#protectedfield">ProtectedField</a> &amp; { key: <span class="vael-tok-kw">string</span> })&gt;;
  attachments: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" target="_blank" rel="noopener">Array</a>&lt;{ name: <span class="vael-tok-kw">string</span>; protected: <span class="vael-tok-kw">boolean</span>; length: <span class="vael-tok-kw">number</span> }&gt;;
  historyCount: <span class="vael-tok-kw">number</span>;
  hasOtp: <span class="vael-tok-kw">boolean</span>;
  canSaveLosslessly: <span class="vael-tok-kw">boolean</span>;
}</code></pre>

A redacted entry snapshot.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>kind</code> </td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;entry&quot;</span></code></td><td>Always <code>&quot;entry&quot;</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></td></tr><tr><td><code>uuid</code> </td><td><code class="vael-type-inline"><a class="vael-type-link" href="#keepassuuid">KeePassUuid</a></code></td><td>Entry UUID.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></td></tr><tr><td><code>parentUuid</code> </td><td><code class="vael-type-inline"><a class="vael-type-link" href="#keepassuuid">KeePassUuid</a></code></td><td>Parent group UUID.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></td></tr><tr><td><code>path</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Root-relative path using <code>/</code>. Does not repeat the root name.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></td></tr><tr><td><code>title</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Title. <code>&quot;[protected]&quot;</code> when <code>meta.protectTitle</code> is set or the <code>Title</code> field is protected.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></td></tr><tr><td><code>username</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span></code></td><td><code>null</code> when <code>meta.protectUsername</code> is set.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></td></tr><tr><td><code>password</code> </td><td><code class="vael-type-inline"><a class="vael-type-link" href="#protectedfield">ProtectedField</a></code></td><td>Password length only. Read it with <code>revealPassword</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></td></tr><tr><td><code>url</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span></code></td><td><code>null</code> when <code>meta.protectUrl</code> is set.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></td></tr><tr><td><code>notes</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span></code></td><td><code>null</code> when <code>meta.protectNotes</code> is set.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></td></tr><tr><td><code>tags</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span>[]</code></td><td>Tags.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></td></tr><tr><td><code>iconId</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Standard icon id.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></td></tr><tr><td><code>customIconId</code> </td><td><code class="vael-type-inline"><a class="vael-type-link" href="#keepassuuid">KeePassUuid</a> | <span class="vael-tok-kw">null</span></code></td><td>Custom icon UUID or <code>null</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></td></tr><tr><td><code>times</code> </td><td><code class="vael-type-inline"><a class="vael-type-link" href="#keepasstimes">KeePassTimes</a></code></td><td>Timestamps.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></td></tr><tr><td><code>fields</code> </td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" target="_blank" rel="noopener">Array</a>&lt;<a class="vael-type-link" href="#plainfield">PlainField</a> | (<a class="vael-type-link" href="#protectedfield">ProtectedField</a> &amp; { key: <span class="vael-tok-kw">string</span> })&gt;</code></td><td>Custom fields only. Protected values are <code>ProtectedField</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></td></tr><tr><td><code>attachments</code> </td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" target="_blank" rel="noopener">Array</a>&lt;{ name: <span class="vael-tok-kw">string</span>; protected: <span class="vael-tok-kw">boolean</span>; length: <span class="vael-tok-kw">number</span> }&gt;</code></td><td>Attachment metadata. Bytes are available through <code>revealAttachment</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></td></tr><tr><td><code>historyCount</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Number of history snapshots.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></td></tr><tr><td><code>hasOtp</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether fallback OTP reading would find a field.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></td></tr><tr><td><code>canSaveLosslessly</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether the whole vault is losslessly saveable.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></td></tr></tbody></table></div>

### GroupInfo

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.10</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> GroupInfo {
  kind: <span class="vael-tok-str">&quot;group&quot;</span>;
  uuid: <a class="vael-type-link" href="#keepassuuid">KeePassUuid</a>;
  parentUuid: <a class="vael-type-link" href="#keepassuuid">KeePassUuid</a> | <span class="vael-tok-kw">null</span>;
  path: <span class="vael-tok-kw">string</span>;
  name: <span class="vael-tok-kw">string</span>;
  notes: <span class="vael-tok-kw">string</span>;
  tags: <span class="vael-tok-kw">string</span>[];
  iconId: <span class="vael-tok-kw">number</span>;
  customIconId: <a class="vael-type-link" href="#keepassuuid">KeePassUuid</a> | <span class="vael-tok-kw">null</span>;
  isExpanded: <span class="vael-tok-kw">boolean</span>;
  times: <a class="vael-type-link" href="#keepasstimes">KeePassTimes</a>;
  entryCount: <span class="vael-tok-kw">number</span>;
  groupCount: <span class="vael-tok-kw">number</span>;
}</code></pre>

A group snapshot.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>kind</code> </td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;group&quot;</span></code></td><td>Always <code>&quot;group&quot;</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></td></tr><tr><td><code>uuid</code> </td><td><code class="vael-type-inline"><a class="vael-type-link" href="#keepassuuid">KeePassUuid</a></code></td><td>Group UUID.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></td></tr><tr><td><code>parentUuid</code> </td><td><code class="vael-type-inline"><a class="vael-type-link" href="#keepassuuid">KeePassUuid</a> | <span class="vael-tok-kw">null</span></code></td><td>Parent group UUID, or <code>null</code> for the root.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></td></tr><tr><td><code>path</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Root-relative path using <code>/</code>; empty for the root.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></td></tr><tr><td><code>name</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Group name.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></td></tr><tr><td><code>notes</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Group notes.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></td></tr><tr><td><code>tags</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span>[]</code></td><td>Tags.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></td></tr><tr><td><code>iconId</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Standard icon id.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></td></tr><tr><td><code>customIconId</code> </td><td><code class="vael-type-inline"><a class="vael-type-link" href="#keepassuuid">KeePassUuid</a> | <span class="vael-tok-kw">null</span></code></td><td>Custom icon UUID or <code>null</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></td></tr><tr><td><code>isExpanded</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Expansion state.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></td></tr><tr><td><code>times</code> </td><td><code class="vael-type-inline"><a class="vael-type-link" href="#keepasstimes">KeePassTimes</a></code></td><td>Timestamps.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></td></tr><tr><td><code>entryCount</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Direct entry count.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></td></tr><tr><td><code>groupCount</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Direct child group count.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></td></tr></tbody></table></div>

### DatabaseMeta

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.10</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> DatabaseMeta {
  name: <span class="vael-tok-kw">string</span>;
  description: <span class="vael-tok-kw">string</span>;
  generator: <span class="vael-tok-kw">string</span>;
  recycleBinEnabled: <span class="vael-tok-kw">boolean</span>;
  recycleBinUuid: <a class="vael-type-link" href="#keepassuuid">KeePassUuid</a> | <span class="vael-tok-kw">null</span>;
  historyMaxItems: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span>;
  historyMaxSize: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span>;
  protectTitle: <span class="vael-tok-kw">boolean</span>;
  protectUsername: <span class="vael-tok-kw">boolean</span>;
  protectPassword: <span class="vael-tok-kw">boolean</span>;
  protectUrl: <span class="vael-tok-kw">boolean</span>;
  protectNotes: <span class="vael-tok-kw">boolean</span>;
  canSaveLosslessly: <span class="vael-tok-kw">boolean</span>;
  loadedKdf: <a class="vael-type-link" href="#keepasskdf">KeePassKdf</a> | <span class="vael-tok-kw">null</span>;
  loadedCipher: <a class="vael-type-link" href="#keepasscipher">KeePassCipher</a> | <span class="vael-tok-kw">null</span>;
  loadedCompression: <a class="vael-type-link" href="#keepasscompression">KeePassCompression</a> | <span class="vael-tok-kw">null</span>;
  loadedVersion: <span class="vael-tok-str">&quot;3.1&quot;</span> | <span class="vael-tok-str">&quot;4.0&quot;</span> | <span class="vael-tok-str">&quot;4.1&quot;</span> | <span class="vael-tok-kw">null</span>;
}</code></pre>

Database metadata without secrets.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>name</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Database name.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></td></tr><tr><td><code>description</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Database description.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></td></tr><tr><td><code>generator</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Generator string.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></td></tr><tr><td><code>recycleBinEnabled</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether the recycle bin is enabled.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></td></tr><tr><td><code>recycleBinUuid</code> </td><td><code class="vael-type-inline"><a class="vael-type-link" href="#keepassuuid">KeePassUuid</a> | <span class="vael-tok-kw">null</span></code></td><td>Recycle-bin UUID or <code>null</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></td></tr><tr><td><code>historyMaxItems</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span></code></td><td>History item limit, or <code>null</code> for unlimited.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></td></tr><tr><td><code>historyMaxSize</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span></code></td><td>History byte limit, or <code>null</code> for unlimited.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></td></tr><tr><td><code>protectTitle</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether titles are protected in memory.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></td></tr><tr><td><code>protectUsername</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether usernames are protected in memory.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></td></tr><tr><td><code>protectPassword</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether passwords are protected in memory.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></td></tr><tr><td><code>protectUrl</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether URLs are protected in memory.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></td></tr><tr><td><code>protectNotes</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether notes are protected in memory.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></td></tr><tr><td><code>canSaveLosslessly</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether the vault is losslessly saveable.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></td></tr><tr><td><code>loadedKdf</code> </td><td><code class="vael-type-inline"><a class="vael-type-link" href="#keepasskdf">KeePassKdf</a> | <span class="vael-tok-kw">null</span></code></td><td>KDF captured at load, or <code>null</code> for a created vault.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></td></tr><tr><td><code>loadedCipher</code> </td><td><code class="vael-type-inline"><a class="vael-type-link" href="#keepasscipher">KeePassCipher</a> | <span class="vael-tok-kw">null</span></code></td><td>Cipher captured at load, or <code>null</code> for a created vault.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></td></tr><tr><td><code>loadedCompression</code> </td><td><code class="vael-type-inline"><a class="vael-type-link" href="#keepasscompression">KeePassCompression</a> | <span class="vael-tok-kw">null</span></code></td><td>Compression captured at load, or <code>null</code> for a created vault.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></td></tr><tr><td><code>loadedVersion</code> </td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;3.1&quot;</span> | <span class="vael-tok-str">&quot;4.0&quot;</span> | <span class="vael-tok-str">&quot;4.1&quot;</span> | <span class="vael-tok-kw">null</span></code></td><td>Container version captured at open (<code>&quot;3.1&quot;</code>, <code>&quot;4.0&quot;</code>, or <code>&quot;4.1&quot;</code>), or <code>null</code> for a vault created here. <code>preserve</code> on a loaded 3.1 vault saves as KDBX 3.1 instead of upgrading.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></td></tr></tbody></table></div>

### EntryInput

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.10</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> EntryInput {
  title: <span class="vael-tok-kw">string</span>;
  username?: <span class="vael-tok-kw">string</span>;
  password?: <span class="vael-tok-kw">string</span>;
  url?: <span class="vael-tok-kw">string</span>;
  notes?: <span class="vael-tok-kw">string</span>;
  tags?: <span class="vael-tok-kw">string</span>[];
  iconId?: <span class="vael-tok-kw">number</span>;
  expires?: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span>;
  fields?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" target="_blank" rel="noopener">Array</a>&lt;{ key: <span class="vael-tok-kw">string</span>; value: <span class="vael-tok-kw">string</span>; protected?: <span class="vael-tok-kw">boolean</span> }&gt;;
}</code></pre>

Values for a new entry.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>title</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Title.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></td></tr><tr><td><code>username</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Username.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></td></tr><tr><td><code>password</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Password. Stored protected.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></td></tr><tr><td><code>url</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>URL.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></td></tr><tr><td><code>notes</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Notes.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></td></tr><tr><td><code>tags</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span>[]</code></td><td>Tags. Nonempty, no <code>;</code>, no <code>/</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></td></tr><tr><td><code>iconId</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Standard icon id.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></td></tr><tr><td><code>expires</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span></code></td><td>Expiry in Unix milliseconds, or <code>null</code> to disable.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></td></tr><tr><td><code>fields</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array" target="_blank" rel="noopener">Array</a>&lt;{ key: <span class="vael-tok-kw">string</span>; value: <span class="vael-tok-kw">string</span>; protected?: <span class="vael-tok-kw">boolean</span> }&gt;</code></td><td>Custom fields. Standard keys are rejected here.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></td></tr></tbody></table></div>

### EntryPatch

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.10</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> EntryPatch {
  title?: <span class="vael-tok-kw">string</span>;
  username?: <span class="vael-tok-kw">string</span>;
  password?: <span class="vael-tok-kw">string</span>;
  url?: <span class="vael-tok-kw">string</span>;
  notes?: <span class="vael-tok-kw">string</span>;
  tags?: <span class="vael-tok-kw">string</span>[];
  iconId?: <span class="vael-tok-kw">number</span>;
  expires?: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span>;
}</code></pre>

Entry patch. Omitted properties keep their stored value.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>title</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Title.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></td></tr><tr><td><code>username</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Username.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></td></tr><tr><td><code>password</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Password.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></td></tr><tr><td><code>url</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>URL.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></td></tr><tr><td><code>notes</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Notes.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></td></tr><tr><td><code>tags</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span>[]</code></td><td>Tags.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></td></tr><tr><td><code>iconId</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Standard icon id.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></td></tr><tr><td><code>expires</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span></code></td><td>Expiry in Unix milliseconds, or <code>null</code> to disable.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></td></tr></tbody></table></div>

### GroupInput

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.10</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> GroupInput {
  name: <span class="vael-tok-kw">string</span>;
  notes?: <span class="vael-tok-kw">string</span>;
  tags?: <span class="vael-tok-kw">string</span>[];
  iconId?: <span class="vael-tok-kw">number</span>;
}</code></pre>

Values for a new group.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>name</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Name. Nonempty, no <code>/</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></td></tr><tr><td><code>notes</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Notes.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></td></tr><tr><td><code>tags</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span>[]</code></td><td>Tags.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></td></tr><tr><td><code>iconId</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Standard icon id.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></td></tr></tbody></table></div>

### DeleteOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.10</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> DeleteOptions {
  mode?: <a class="vael-type-link" href="#deletemode">DeleteMode</a>;
}</code></pre>

Delete options.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>mode</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#deletemode">DeleteMode</a></code></td><td>Default <code>&quot;recycle&quot;</code> when the recycle bin is enabled and the node is not already in it; otherwise <code>&quot;purge&quot;</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></td></tr></tbody></table></div>

### PathQuery

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.10</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> PathQuery {
  comparison?: <span class="vael-tok-str">&quot;ascii-case-insensitive&quot;</span> | <span class="vael-tok-str">&quot;ordinal&quot;</span>;
}</code></pre>

Path query options.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>comparison</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;ascii-case-insensitive&quot;</span> | <span class="vael-tok-str">&quot;ordinal&quot;</span></code></td><td>Default <code>&quot;ascii-case-insensitive&quot;</code>. <code>&quot;ordinal&quot;</code> is exact UTF-8.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></td></tr></tbody></table></div>

### ListOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.10</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> ListOptions {
  group?: <a class="vael-type-link" href="#keepassuuid">KeePassUuid</a>;
  recursive?: <span class="vael-tok-kw">boolean</span>;
}</code></pre>

List options.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>group</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#keepassuuid">KeePassUuid</a></code></td><td>Starting group, or the root.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></td></tr><tr><td><code>recursive</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Default <code>true</code>; <code>false</code> returns direct children only.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></td></tr></tbody></table></div>

### SearchHit

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.10</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> SearchHit {
  kind: <span class="vael-tok-str">&quot;entry&quot;</span> | <span class="vael-tok-str">&quot;group&quot;</span>;
  uuid: <a class="vael-type-link" href="#keepassuuid">KeePassUuid</a>;
  path: <span class="vael-tok-kw">string</span>;
  field: <span class="vael-tok-str">&quot;title&quot;</span> | <span class="vael-tok-str">&quot;username&quot;</span> | <span class="vael-tok-str">&quot;url&quot;</span> | <span class="vael-tok-str">&quot;notes&quot;</span> | <span class="vael-tok-str">&quot;tag&quot;</span> | <span class="vael-tok-str">&quot;name&quot;</span>;
}</code></pre>

A non-secret search hit.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>kind</code> </td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;entry&quot;</span> | <span class="vael-tok-str">&quot;group&quot;</span></code></td><td>Node kind.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></td></tr><tr><td><code>uuid</code> </td><td><code class="vael-type-inline"><a class="vael-type-link" href="#keepassuuid">KeePassUuid</a></code></td><td>Node UUID.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></td></tr><tr><td><code>path</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Root-relative path.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></td></tr><tr><td><code>field</code> </td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;title&quot;</span> | <span class="vael-tok-str">&quot;username&quot;</span> | <span class="vael-tok-str">&quot;url&quot;</span> | <span class="vael-tok-str">&quot;notes&quot;</span> | <span class="vael-tok-str">&quot;tag&quot;</span> | <span class="vael-tok-str">&quot;name&quot;</span></code></td><td>Which non-secret field matched. Never <code>&quot;password&quot;</code> or a protected field.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></td></tr></tbody></table></div>

### OtpConfig

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.10</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> OtpConfig {
  kind: <span class="vael-tok-str">&quot;totp&quot;</span> | <span class="vael-tok-str">&quot;hotp&quot;</span>;
  account: <span class="vael-tok-kw">string</span>;
  issuer: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;
  algorithm: <span class="vael-tok-str">&quot;SHA1&quot;</span> | <span class="vael-tok-str">&quot;SHA256&quot;</span> | <span class="vael-tok-str">&quot;SHA512&quot;</span>;
  digits: <span class="vael-tok-num">5</span> | <span class="vael-tok-num">6</span> | <span class="vael-tok-num">8</span>;
  encoder: <span class="vael-tok-str">&quot;standard&quot;</span> | <span class="vael-tok-str">&quot;steam&quot;</span>;
  period: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span>;
  counter: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span>;
  secretLength: <span class="vael-tok-kw">number</span>;
}</code></pre>

Parsed OTP configuration. The secret is not a field.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>kind</code> </td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;totp&quot;</span> | <span class="vael-tok-str">&quot;hotp&quot;</span></code></td><td>OTP kind.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></td></tr><tr><td><code>account</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Account label.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></td></tr><tr><td><code>issuer</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span></code></td><td>Issuer label, or <code>null</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></td></tr><tr><td><code>algorithm</code> </td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;SHA1&quot;</span> | <span class="vael-tok-str">&quot;SHA256&quot;</span> | <span class="vael-tok-str">&quot;SHA512&quot;</span></code></td><td>HMAC algorithm.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></td></tr><tr><td><code>digits</code> </td><td><code class="vael-type-inline"><span class="vael-tok-num">5</span> | <span class="vael-tok-num">6</span> | <span class="vael-tok-num">8</span></code></td><td>Code width.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></td></tr><tr><td><code>encoder</code> </td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;standard&quot;</span> | <span class="vael-tok-str">&quot;steam&quot;</span></code></td><td>Output encoder.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></td></tr><tr><td><code>period</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span></code></td><td>TOTP period in seconds, or <code>null</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></td></tr><tr><td><code>counter</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span></code></td><td>HOTP counter, or <code>null</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></td></tr><tr><td><code>secretLength</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Decoded secret length in bytes. The secret is not a field.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></td></tr></tbody></table></div>

### TotpParams

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.10</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> TotpParams {
  secret: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>;
  algorithm?: <span class="vael-tok-str">&quot;SHA1&quot;</span> | <span class="vael-tok-str">&quot;SHA256&quot;</span> | <span class="vael-tok-str">&quot;SHA512&quot;</span>;
  digits?: <span class="vael-tok-num">5</span> | <span class="vael-tok-num">6</span> | <span class="vael-tok-num">8</span>;
  period?: <span class="vael-tok-kw">number</span>;
  encoder?: <span class="vael-tok-str">&quot;standard&quot;</span> | <span class="vael-tok-str">&quot;steam&quot;</span>;
}</code></pre>

TOTP parameters.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>secret</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></td><td>Base32 secret, or raw bytes.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></td></tr><tr><td><code>algorithm</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;SHA1&quot;</span> | <span class="vael-tok-str">&quot;SHA256&quot;</span> | <span class="vael-tok-str">&quot;SHA512&quot;</span></code></td><td>HMAC algorithm. Default <code>&quot;SHA1&quot;</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></td></tr><tr><td><code>digits</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-num">5</span> | <span class="vael-tok-num">6</span> | <span class="vael-tok-num">8</span></code></td><td>Code width. Default <code>6</code>.<br><br><code>5</code> is Steam-only; <code>6</code> and <code>8</code> are the standard encoder.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></td></tr><tr><td><code>period</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Seconds. Default 30. Zero is rejected.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></td></tr><tr><td><code>encoder</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;standard&quot;</span> | <span class="vael-tok-str">&quot;steam&quot;</span></code></td><td>Output encoder. Default <code>&quot;standard&quot;</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></td></tr></tbody></table></div>

### HotpParams

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.10</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> HotpParams {
  secret: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>;
  algorithm?: <span class="vael-tok-str">&quot;SHA1&quot;</span> | <span class="vael-tok-str">&quot;SHA256&quot;</span> | <span class="vael-tok-str">&quot;SHA512&quot;</span>;
  digits?: <span class="vael-tok-num">5</span> | <span class="vael-tok-num">6</span> | <span class="vael-tok-num">8</span>;
  counter: <span class="vael-tok-kw">number</span>;
}</code></pre>

HOTP parameters.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>secret</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></td><td>Base32 secret, or raw bytes.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></td></tr><tr><td><code>algorithm</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;SHA1&quot;</span> | <span class="vael-tok-str">&quot;SHA256&quot;</span> | <span class="vael-tok-str">&quot;SHA512&quot;</span></code></td><td>HMAC algorithm. Default <code>&quot;SHA1&quot;</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></td></tr><tr><td><code>digits</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-num">5</span> | <span class="vael-tok-num">6</span> | <span class="vael-tok-num">8</span></code></td><td>Code width. Default <code>6</code>.<br><br><code>5</code> is Steam-only; <code>6</code> and <code>8</code> are the standard encoder.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></td></tr><tr><td><code>counter</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Counter. Not incremented by <code>hotp</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></td></tr></tbody></table></div>

### KeePassOk

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.23</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> KeePassOk&lt;T&gt; {
  <span class="vael-tok-kw">readonly</span> ok: <span class="vael-tok-kw">true</span>;
  <span class="vael-tok-kw">readonly</span> failed: <span class="vael-tok-kw">false</span>;
  <span class="vael-tok-kw">readonly</span> status: <span class="vael-tok-str">&quot;ok&quot;</span>;
  <span class="vael-tok-kw">readonly</span> value: T;
  <span class="vael-tok-kw">readonly</span> error: <span class="vael-tok-kw">undefined</span>;
  <span class="vael-tok-kw">readonly</span> tuple: <span class="vael-tok-kw">readonly</span> [<span class="vael-tok-kw">null</span>, T];
  isOk(): <span class="vael-tok-kw">true</span>;
  isFail(): <span class="vael-tok-kw">false</span>;
  valueOrThrow(): T;
  valueOr&lt;U&gt;(
      fallback: ((error: <a class="vael-type-link" href="#keepasserror">KeePassError</a>) =&gt; U) | (U <span class="vael-tok-kw">extends</span> (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">unknown</span> ? <span class="vael-tok-kw">never</span> : U),
    ): T;
}</code></pre>

Successful result returned by the `try*` methods. Declares exactly
the members shared by a genuine `vael:results` `Ok` and the frozen
fallback returned when `vael:results` is not compiled in.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>ok</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">true</span></code></td><td>Discriminant boolean (<code>true</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.23</span></td></tr><tr><td><code>failed</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">false</span></code></td><td>Negated discriminant boolean (<code>false</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.23</span></td></tr><tr><td><code>status</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;ok&quot;</span></code></td><td>String status discriminant (<code>&quot;ok&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.23</span></td></tr><tr><td><code>value</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline">T</code></td><td>Contained success value.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.23</span></td></tr><tr><td><code>error</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">undefined</span></code></td><td>Always <code>undefined</code> on success.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.23</span></td></tr><tr><td><code>tuple</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> [<span class="vael-tok-kw">null</span>, T]</code></td><td>Go-style <code>[null, value]</code> tuple.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.23</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### KeePassOk.isOk

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.23</span></div>
<pre class="vael-sig"><code>isOk(): <span class="vael-tok-kw">true</span>;</code></pre>

Whether this result is a success (`true`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">true</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { create } from "vael:keepass";
const db = create();
const result = db.tryToBytesSync({ password: "pw" });
if (result.ok) console.log(result.isOk());
db.close();
```

#### KeePassOk.isFail

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.23</span></div>
<pre class="vael-sig"><code>isFail(): <span class="vael-tok-kw">false</span>;</code></pre>

Whether this result is a failure (`false`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">false</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { create } from "vael:keepass";
const db = create();
const result = db.tryToBytesSync({ password: "pw" });
if (result.ok) console.log(result.isFail());
db.close();
```

#### KeePassOk.valueOrThrow

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.23</span></div>
<pre class="vael-sig"><code>valueOrThrow(): T;</code></pre>

Return the contained value.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">T</code> — The contained value.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { create } from "vael:keepass";
const db = create();
const result = db.tryToBytesSync({ password: "pw" });
if (result.ok) console.log(result.valueOrThrow().length);
db.close();
```

#### KeePassOk.valueOr

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.23</span></div>
<pre class="vael-sig"><code>valueOr&lt;U&gt;(
  fallback: ((error: <a class="vael-type-link" href="#keepasserror">KeePassError</a>) =&gt; U) | (U <span class="vael-tok-kw">extends</span> (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">unknown</span> ? <span class="vael-tok-kw">never</span> : U),
): T;</code></pre>

Return the contained value; `fallback` is ignored on success.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>fallback</code></td><td><code class="vael-type-inline">((error: <a class="vael-type-link" href="#keepasserror">KeePassError</a>) =&gt; U) | (U <span class="vael-tok-kw">extends</span> (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">unknown</span> ? <span class="vael-tok-kw">never</span> : U)</code></td><td>Fallback value or lazy <code>(error) =&gt; U</code> factory.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">T</code> — The contained value.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { create } from "vael:keepass";
const db = create();
const result = db.tryToBytesSync({ password: "pw" });
if (result.ok) console.log(result.valueOr(new Uint8Array()).length);
db.close();
```

### KeePassFail

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.23</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> KeePassFail {
  <span class="vael-tok-kw">readonly</span> ok: <span class="vael-tok-kw">false</span>;
  <span class="vael-tok-kw">readonly</span> failed: <span class="vael-tok-kw">true</span>;
  <span class="vael-tok-kw">readonly</span> status: <span class="vael-tok-str">&quot;error&quot;</span>;
  <span class="vael-tok-kw">readonly</span> value: <span class="vael-tok-kw">never</span>;
  <span class="vael-tok-kw">readonly</span> error: <a class="vael-type-link" href="#keepasserror">KeePassError</a>;
  <span class="vael-tok-kw">readonly</span> tuple: <span class="vael-tok-kw">readonly</span> [<a class="vael-type-link" href="#keepasserror">KeePassError</a>, <span class="vael-tok-kw">undefined</span>];
  isOk(): <span class="vael-tok-kw">false</span>;
  isFail(): <span class="vael-tok-kw">true</span>;
  valueOrThrow(): <span class="vael-tok-kw">never</span>;
  valueOr&lt;U&gt;(
      fallback: ((error: <a class="vael-type-link" href="#keepasserror">KeePassError</a>) =&gt; U) | (U <span class="vael-tok-kw">extends</span> (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">unknown</span> ? <span class="vael-tok-kw">never</span> : U),
    ): U;
}</code></pre>

Failed result returned by the `try*` methods, carrying a
`KeePassError`. Declares exactly the members shared by a genuine
`vael:results` `Fail` and the frozen fallback returned when
`vael:results` is not compiled in.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>ok</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">false</span></code></td><td>Discriminant boolean (<code>false</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.23</span></td></tr><tr><td><code>failed</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">true</span></code></td><td>Negated discriminant boolean (<code>true</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.23</span></td></tr><tr><td><code>status</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;error&quot;</span></code></td><td>String status discriminant (<code>&quot;error&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.23</span></td></tr><tr><td><code>value</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">never</span></code></td><td>Accessing <code>.value</code> on failure throws the contained <code>KeePassError</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.23</span></td></tr><tr><td><code>error</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#keepasserror">KeePassError</a></code></td><td>Contained <code>KeePassError</code> describing the failure.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.23</span></td></tr><tr><td><code>tuple</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> [<a class="vael-type-link" href="#keepasserror">KeePassError</a>, <span class="vael-tok-kw">undefined</span>]</code></td><td>Go-style <code>[error, undefined]</code> tuple.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.23</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### KeePassFail.isOk

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.23</span></div>
<pre class="vael-sig"><code>isOk(): <span class="vael-tok-kw">false</span>;</code></pre>

Whether this result is a success (`false`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">false</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { create } from "vael:keepass";
const db = create();
const result = db.tryToBytesSync({ password: "" });
if (result.failed) console.log(result.isOk());
db.close();
```

#### KeePassFail.isFail

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.23</span></div>
<pre class="vael-sig"><code>isFail(): <span class="vael-tok-kw">true</span>;</code></pre>

Whether this result is a failure (`true`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">true</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { create } from "vael:keepass";
const db = create();
const result = db.tryToBytesSync({ password: "" });
if (result.failed) console.log(result.isFail(), result.error.code);
db.close();
```

#### KeePassFail.valueOrThrow

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.23</span></div>
<pre class="vael-sig"><code>valueOrThrow(): <span class="vael-tok-kw">never</span>;</code></pre>

Throw the contained `KeePassError`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">never</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>KeePassError</code> — unconditionally.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { create } from "vael:keepass";
const db = create();
const result = db.tryToBytesSync({ password: "" });
try {
  if (result.failed) result.valueOrThrow();
} catch (error) {
  console.log(error instanceof Error ? error.message : String(error));
}
db.close();
```

#### KeePassFail.valueOr

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.23</span></div>
<pre class="vael-sig"><code>valueOr&lt;U&gt;(
  fallback: ((error: <a class="vael-type-link" href="#keepasserror">KeePassError</a>) =&gt; U) | (U <span class="vael-tok-kw">extends</span> (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">unknown</span> ? <span class="vael-tok-kw">never</span> : U),
): U;</code></pre>

Return `fallback`, invoking `fallback(error)` lazily when it is a
function.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>fallback</code></td><td><code class="vael-type-inline">((error: <a class="vael-type-link" href="#keepasserror">KeePassError</a>) =&gt; U) | (U <span class="vael-tok-kw">extends</span> (...args: <span class="vael-tok-kw">any</span>[]) =&gt; <span class="vael-tok-kw">unknown</span> ? <span class="vael-tok-kw">never</span> : U)</code></td><td>Fallback value or lazy <code>(error) =&gt; U</code> factory.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">U</code> — Fallback value.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { create } from "vael:keepass";
const db = create();
const result = db.tryToBytesSync({ password: "" });
if (result.failed) console.log(result.valueOr(new Uint8Array()).length);
db.close();
```

## Type Aliases

### KeePassErrorCode

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.10</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> KeePassErrorCode =
  | <span class="vael-tok-str">&quot;VAEL_KEEPASS_TRUNCATED&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_KEEPASS_MALFORMED&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_KEEPASS_UNSUPPORTED&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_KEEPASS_LIMIT&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_KEEPASS_AUTH&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_KEEPASS_INVALID&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_KEEPASS_IO&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_KEEPASS_CANCELLED&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_KEEPASS_CLOSED&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_KEEPASS_NOT_FOUND&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_KEEPASS_LOSSY&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_KEEPASS_CYCLE&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_KEEPASS_UNSAFE_PATH&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_KEEPASS_RANDOM&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_KEEPASS_INTERNAL&quot;</span>;</code></pre>

Stable machine-readable failure category.

### KeePassLimitParameter

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.10</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> KeePassLimitParameter =
  | <span class="vael-tok-str">&quot;argon2Memory&quot;</span>
  | <span class="vael-tok-str">&quot;argon2Time&quot;</span>
  | <span class="vael-tok-str">&quot;argon2Lanes&quot;</span>
  | <span class="vael-tok-str">&quot;argon2Work&quot;</span>;</code></pre>

Argon2 parameter that exceeded the handle's read budget.

### KeePassIoReason

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.10</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> KeePassIoReason =
  | <span class="vael-tok-str">&quot;not-found&quot;</span>
  | <span class="vael-tok-str">&quot;permission&quot;</span>
  | <span class="vael-tok-str">&quot;is-directory&quot;</span>
  | <span class="vael-tok-str">&quot;io&quot;</span>;</code></pre>

Filesystem failure reason.

### KeePassCipher

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.10</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> KeePassCipher = <span class="vael-tok-str">&quot;aes&quot;</span> | <span class="vael-tok-str">&quot;chacha20&quot;</span>;</code></pre>

Outer cipher.

### KeePassKdf

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.10</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> KeePassKdf = <span class="vael-tok-str">&quot;argon2id&quot;</span> | <span class="vael-tok-str">&quot;argon2d&quot;</span> | <span class="vael-tok-str">&quot;aes&quot;</span>;</code></pre>

Key-derivation function.

### KeePassCompression

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.10</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> KeePassCompression = <span class="vael-tok-str">&quot;gzip&quot;</span> | <span class="vael-tok-str">&quot;none&quot;</span>;</code></pre>

Payload compression.

### KeePassSavePreset

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.10</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> KeePassSavePreset = <span class="vael-tok-str">&quot;recommended&quot;</span> | <span class="vael-tok-str">&quot;compatible&quot;</span> | <span class="vael-tok-str">&quot;preserve&quot;</span> | <span class="vael-tok-str">&quot;kdbx3&quot;</span>;</code></pre>

Writer preset.

### KeePassLimitsProfile

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.10</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> KeePassLimitsProfile = <span class="vael-tok-str">&quot;standard&quot;</span> | <span class="vael-tok-str">&quot;trusted&quot;</span>;</code></pre>

Read-budget profile. `standard` is tighter than the crate baseline.

`"trusted"` raises the ceilings to the crate maximum: up to 1 GiB of
Argon2 memory, 100 million AES-KDF rounds, and 64 MiB of decompressed XML.
Use it only for vaults you control locally; an untrusted script can spend
that much work.

### KeePassUuid

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.10</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> KeePassUuid = <span class="vael-tok-kw">string</span>;</code></pre>

Lowercase hex UUID without dashes.

### DeleteMode

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.10</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> DeleteMode = <span class="vael-tok-str">&quot;recycle&quot;</span> | <span class="vael-tok-str">&quot;purge&quot;</span>;</code></pre>

Delete mode.

### MergeStrategy

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.10</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> MergeStrategy = <span class="vael-tok-str">&quot;keep-target&quot;</span> | <span class="vael-tok-str">&quot;prefer-source&quot;</span> | <span class="vael-tok-str">&quot;newest&quot;</span>;</code></pre>

Merge strategy.

### KeePassResult

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.23</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> KeePassResult&lt;T&gt; = <a class="vael-type-link" href="#keepassok">KeePassOk</a>&lt;T&gt; | <a class="vael-type-link" href="#keepassfail">KeePassFail</a>;</code></pre>

Result returned by the `try*` methods: `KeePassOk<T>` on success or
`KeePassFail` carrying a `KeePassError` on failure.

The members declared on `KeePassOk` / `KeePassFail` (`ok`, `failed`,
`status`, `value`, `error`, `tuple`, `isOk()`, `isFail()`,
`valueOrThrow()`, `valueOr()`) are implemented identically by BOTH
the genuine `vael:results` `Result<T, KeePassError>` (`Ok` / `Fail`)
returned when `vael:results` is compiled in AND the frozen fallback
object returned when an embedder compiled `vael:keepass` without
`vael:results`, so callers can rely on the guaranteed
`KeePassResult<T>` members in any feature configuration.

When `vael:results` is enabled, the returned instance is a genuine
`Ok` / `Fail` (`isResult(r) === true` for
`import("vael:results").isResult`) with the full `Result`
combinators (`map`, `flatMap`, `match`, `recover`, ...). Callers who
want `Result<T, KeePassError>` combinators can narrow via `isResult`
(or branch on `ok` / `isOk()` and call the `vael:results` helpers);
callers that only need the guaranteed members above can use this
type directly in any feature configuration.
