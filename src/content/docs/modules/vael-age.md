---
title: "vael:age"
description: "Post-quantum hybrid (`mlkem768x25519`) and classical (`X25519`) binary age v1 encryption, decryption, header inspection, and keypair util..."
---

Post-quantum hybrid (`mlkem768x25519`) and classical (`X25519`) binary age v1
encryption, decryption, header inspection, and keypair utilities.

Available in the `vjs` (`vaeljs`) runtime only; absent in `vjs-lite`.
Supports single-recipient binary age v1 encryption and authenticated
decryption up to 8 MiB of plaintext.

<div class="vael-api-header-card">
  <div class="vael-api-header-row">
    <span class="vael-api-spec"><code>import ... from "vael:age"</code></span>
    <div class="vael-api-pills"><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span> <span class="vael-pill vael-pill-v8">vjs (V8)</span></div>
  </div>
  <div class="vael-api-feature"><strong>Cargo feature:</strong> Always enabled in <code>vaeljs-core</code> (absent in <code>vaeljs-lite-core</code>)</div>

</div>

## Example

```ts
import { decrypt, encrypt, generateIdentity, inspect } from "vael:age";

const { identity, recipient } = generateIdentity();
const plaintext = new Uint8Array([115, 101, 99, 114, 101, 116]);
const ciphertext = encrypt(recipient, plaintext);
const header = inspect(ciphertext);
const recovered = decrypt(identity, ciphertext);
console.log(header.isPostQuantum, recovered.length === plaintext.length);
```

<div class="vael-api-toc">
<div class="vael-api-toc-title">API Symbols</div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Functions (5)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#generateidentity"><div class="vael-api-toc-name"><code>generateIdentity</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Generate a new age identity and its matching recipient using the OS CSPRNG.</div></a>
<a class="vael-api-toc-item" href="#identitytorecipient"><div class="vael-api-toc-name"><code>identityToRecipient</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Derive the Bech32 recipient (<code>age1pq1...</code> or <code>age1...</code>) for an <code>AGE-SECRET-KEY-PQ-1...</code> or <code>AGE-SECRET-KEY-1...</code> identity.</div></a>
<a class="vael-api-toc-item" href="#encrypt"><div class="vael-api-toc-name"><code>encrypt</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Synchronously encrypt <code>plaintext</code> to one <code>mlkem768x25519</code> (<code>age1pq1...</code>) or <code>X25519</code> (<code>age1...</code>) <code>recipient</code> as a binary age v1 file.</div></a>
<a class="vael-api-toc-item" href="#decrypt"><div class="vael-api-toc-name"><code>decrypt</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Synchronously verify and decrypt a binary age v1 file using one <code>mlkem768x25519</code> or <code>X25519</code> <code>identity</code>.</div></a>
<a class="vael-api-toc-item" href="#inspect"><div class="vael-api-toc-name"><code>inspect</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></span></div><div class="vael-api-toc-desc">Synchronously inspect the header of a binary age v1 file without decrypting its payload.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Interfaces (3)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#agegenerateidentityoptions"><div class="vael-api-toc-name"><code>AgeGenerateIdentityOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></span></div><div class="vael-api-toc-desc">Options accepted by generateIdentity.</div></a>
<a class="vael-api-toc-item" href="#ageidentity"><div class="vael-api-toc-name"><code>AgeIdentity</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Generated age keypair in standard Bech32 text form.</div></a>
<a class="vael-api-toc-item" href="#ageheaderinspection"><div class="vael-api-toc-name"><code>AgeHeaderInspection</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></span></div><div class="vael-api-toc-desc">Metadata parsed from a binary age v1 file header without decrypting the payload.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Type Aliases (3)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#agegeneratealgorithm"><div class="vael-api-toc-name"><code>AgeGenerateAlgorithm</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></span></div><div class="vael-api-toc-desc">Key-generation algorithm accepted by generateIdentity.</div></a>
<a class="vael-api-toc-item" href="#agepostquantumstatus"><div class="vael-api-toc-name"><code>AgePostQuantumStatus</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></span></div><div class="vael-api-toc-desc">Post-quantum assessment of an age file header returned by inspect.</div></a>
<a class="vael-api-toc-item" href="#ageerrorcode"><div class="vael-api-toc-name"><code>AgeErrorCode</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Error codes thrown by <code>vael:age</code> operations on <code>Error.code</code>.</div></a>
</div></div>
</div>

## Functions

### generateIdentity

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> generateIdentity(options?: <a class="vael-type-link" href="#agegenerateidentityoptions">AgeGenerateIdentityOptions</a>): <a class="vael-type-link" href="#ageidentity">AgeIdentity</a>;</code></pre>

Generate a new age identity and its matching recipient using the OS CSPRNG.

Defaults to post-quantum hybrid ML-KEM-768 + X25519
(`AGE-SECRET-KEY-PQ-1...` / `age1pq1...`). Pass `{ algorithm: "x25519" }`
to generate a legacy X25519 keypair (`AGE-SECRET-KEY-1...` / `age1...`).

Keep the identity secret. The returned strings are ordinary JavaScript
strings held in the V8 heap, so they cannot be zeroized in place; the
module stores no keys, does not derive or rotate them for the caller, and
does not promise zeroization.

This function is synchronous and runs on the calling thread. Large follow-on
`encrypt`/`decrypt` payloads (near the 8 MiB cap) should be offloaded to a
`Worker` (`node:worker_threads`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#agegenerateidentityoptions">AgeGenerateIdentityOptions</a></code></td><td>Optional plain-object key-generation options (<code>{ algorithm?: &quot;mlkem768x25519&quot; | &quot;x25519&quot; }</code>). Enumerable string data properties only; no getters, symbols, or unknown keys.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#ageidentity">AgeIdentity</a></code> — A <code>{ identity, recipient }</code> pair.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>options</code> is not a plain object, has getters/symbols/unknown keys, or <code>algorithm</code> is not <code>&quot;mlkem768x25519&quot;</code> or <code>&quot;x25519&quot;</code>.</li><li><code>Error</code> — with <code>code = &quot;VAEL_AGE_RANDOM&quot;</code> when the OS CSPRNG fails, or <code>&quot;VAEL_AGE_INTERNAL&quot;</code> when identity generation fails for another reason (including <code>&quot;allocation failed&quot;</code>).</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { generateIdentity } from "vael:age";

const pq = generateIdentity();
const legacy = generateIdentity({ algorithm: "x25519" });
console.log(
  pq.recipient.startsWith("age1pq1"),
  legacy.recipient.startsWith("age1") && !legacy.recipient.startsWith("age1pq1"),
);
```

### identityToRecipient

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> identityToRecipient(identity: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span>;</code></pre>

Derive the Bech32 recipient (`age1pq1...` or `age1...`) for an
`AGE-SECRET-KEY-PQ-1...` or `AGE-SECRET-KEY-1...` identity.

Leading and trailing whitespace is trimmed; input is bounded to 4096 bytes.
Recognized unsupported key formats — SSH/PEM text beginning with
`-----BEGIN `, and `AGE-SECRET-KEY-` HRPs other than `AGE-SECRET-KEY-` and
`AGE-SECRET-KEY-PQ-` — fail with `VAEL_AGE_UNSUPPORTED`. Unrecognized text
fails with `VAEL_AGE_IDENTITY`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>identity</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Bech32 <code>mlkem768x25519</code> or <code>X25519</code> identity string (max 4096 bytes).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — The corresponding <code>age1pq1...</code> or <code>age1...</code> Bech32 public recipient string.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>identity</code> is not a string or arity is wrong.</li><li><code>Error</code> — with <code>code</code> <code>&quot;VAEL_AGE_IDENTITY&quot;</code>, <code>&quot;VAEL_AGE_UNSUPPORTED&quot;</code>, or <code>&quot;VAEL_AGE_INTERNAL&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { generateIdentity, identityToRecipient } from "vael:age";

const { identity, recipient } = generateIdentity();
console.log(identityToRecipient(identity) === recipient);
```

### encrypt

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> encrypt(recipient: <span class="vael-tok-kw">string</span>, plaintext: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>;</code></pre>

Synchronously encrypt `plaintext` to one `mlkem768x25519` (`age1pq1...`)
or `X25519` (`age1...`) `recipient` as a binary age v1 file.

Limits: `plaintext` is at most 8 MiB (`8_388_608` bytes), ciphertext at
most 9 MiB (`9_437_184` bytes), and recipient text at most 4096 bytes.
ASCII armor, passphrases, and tagged recipients are not supported. Other
`age1*` HRPs (separator is the last `1`) and OpenSSH recipient lines
(`ssh-ed25519 `, `ssh-rsa `, `ecdsa-sha2-`) fail with `VAEL_AGE_UNSUPPORTED`
rather than `VAEL_AGE_RECIPIENT`.

A recipient whose X25519 public key is a low-order point cannot produce a
usable shared secret and is rejected with `VAEL_AGE_RECIPIENT`. That check
covers both classical `age1...` recipients and the trailing X25519 share of
an `age1pq1...` hybrid recipient.

Synchronous. A payload near the 8 MiB cap blocks the calling thread; offload
it to a `Worker` (`node:worker_threads`).

Security: the backend draws the file key and payload nonce from the
operating system CSPRNG and throws `VAEL_AGE_RANDOM` on failure with no
weaker fallback. The plaintext and ciphertext are `Uint8Array`s in the V8
heap and cannot be zeroized in place; the module does not store keys or
promise zeroization.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>recipient</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Bech32 <code>mlkem768x25519</code> (<code>age1pq1...</code>) or <code>X25519</code> (<code>age1...</code>) recipient string.</td></tr><tr><td><code>plaintext</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></td><td>Attached <code>Uint8Array</code> of at most 8 MiB.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code> — Binary age v1 ciphertext bytes.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when an argument has the wrong type or arity is wrong.</li><li><code>Error</code> — with <code>code</code> <code>&quot;VAEL_AGE_RECIPIENT&quot;</code>, <code>&quot;VAEL_AGE_UNSUPPORTED&quot;</code>, <code>&quot;VAEL_AGE_LIMIT&quot;</code>, <code>&quot;VAEL_AGE_RANDOM&quot;</code>, <code>&quot;VAEL_AGE_DETACHED&quot;</code>, or <code>&quot;VAEL_AGE_INTERNAL&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { encrypt, generateIdentity } from "vael:age";

const { recipient } = generateIdentity();
const ciphertext = encrypt(recipient, new Uint8Array([1, 2, 3, 4]));
console.log(ciphertext.byteLength > 0);
```

### decrypt

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> decrypt(identity: <span class="vael-tok-kw">string</span>, ciphertext: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>;</code></pre>

Synchronously verify and decrypt a binary age v1 file using one
`mlkem768x25519` or `X25519` `identity`.

Authenticates the header MAC and every payload chunk tag before returning
plaintext. Limits: `ciphertext` is at most 9 MiB, recovered plaintext
at most 8 MiB, and identity text at most 4096 bytes.

The recovered plaintext is a `Uint8Array` in the V8 heap and cannot be
zeroized in place; the module does not store keys or promise zeroization.

Hybrid low-order pre-screen is fail-closed for the whole file: if any
`mlkem768x25519` stanza carries a low-order X25519 share, decryption returns
`VAEL_AGE_FORMAT` before stanza selection. A second, otherwise valid stanza
in the same header does not bypass that rejection.

Synchronous. A payload near the 8 MiB cap blocks the calling thread; offload
it to a `Worker` (`node:worker_threads`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>identity</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Bech32 <code>AGE-SECRET-KEY-PQ-1...</code> or <code>AGE-SECRET-KEY-1...</code> identity string.</td></tr><tr><td><code>ciphertext</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></td><td>Attached <code>Uint8Array</code> containing a binary age v1 file.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code> — Authenticated plaintext bytes.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when an argument has the wrong type or arity is wrong.</li><li><code>Error</code> — with <code>code</code> <code>&quot;VAEL_AGE_AUTH&quot;</code>, <code>&quot;VAEL_AGE_FORMAT&quot;</code>, <code>&quot;VAEL_AGE_IDENTITY&quot;</code>, <code>&quot;VAEL_AGE_IDENTITY_MISMATCH&quot;</code>, <code>&quot;VAEL_AGE_LIMIT&quot;</code>, <code>&quot;VAEL_AGE_DETACHED&quot;</code>, <code>&quot;VAEL_AGE_UNSUPPORTED&quot;</code>, or <code>&quot;VAEL_AGE_INTERNAL&quot;</code>. <code>VAEL_AGE_UNSUPPORTED</code> is thrown when <code>identity</code> is a recognized identity format this module will not use (for example an SSH/PEM private key, or a Bech32 identity whose HRP starts with <code>AGE-SECRET-KEY-</code> but neither the X25519 nor the hybrid HRP). Unsupported encrypted file shapes are <code>VAEL_AGE_FORMAT</code>, not <code>VAEL_AGE_UNSUPPORTED</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { decrypt, encrypt, generateIdentity } from "vael:age";

const { identity, recipient } = generateIdentity();
const sealed = encrypt(recipient, new Uint8Array([42]));
const plain = decrypt(identity, sealed);
console.log(plain[0]);
```

### inspect

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.10</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> inspect(ciphertext: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>): <a class="vael-type-link" href="#ageheaderinspection">AgeHeaderInspection</a>;</code></pre>

Synchronously inspect the header of a binary age v1 file without decrypting
its payload.

`inspect()` parses the header **without verifying the header MAC**. Its
result is unauthenticated metadata that an attacker can forge; it is not a
substitute for `decrypt()`, which verifies the header MAC and every payload
chunk tag. The `postQuantumStatus` label follows age's recipient label
classifier, so a lone `scrypt` passphrase stanza reports `"yes"` even
though `decrypt()` still rejects `scrypt` with `VAEL_AGE_FORMAT`.

Rejects ASCII armor and malformed headers with `"VAEL_AGE_FORMAT"`, and
enforces the module's ciphertext (9 MiB), header (64 KiB), stanza count
(1024), and stanza body (64 KiB) limits with `"VAEL_AGE_LIMIT"`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>ciphertext</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></td><td>Attached <code>Uint8Array</code> containing a binary age v1 file.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#ageheaderinspection">AgeHeaderInspection</a></code> — Parsed header stanza types and post-quantum status.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>ciphertext</code> is not a <code>Uint8Array</code> or arity is wrong.</li><li><code>Error</code> — with <code>code</code> <code>&quot;VAEL_AGE_FORMAT&quot;</code>, <code>&quot;VAEL_AGE_LIMIT&quot;</code>, <code>&quot;VAEL_AGE_DETACHED&quot;</code>, or <code>&quot;VAEL_AGE_INTERNAL&quot;</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { encrypt, generateIdentity, inspect } from "vael:age";

const { recipient } = generateIdentity();
const sealed = encrypt(recipient, new Uint8Array([1, 2, 3]));
const info = inspect(sealed);
console.log(info.postQuantumStatus, info.stanzaTypes);
```

## Interfaces

### AgeGenerateIdentityOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.10</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> AgeGenerateIdentityOptions {
  algorithm?: <a class="vael-type-link" href="#agegeneratealgorithm">AgeGenerateAlgorithm</a>;
}</code></pre>

Options accepted by generateIdentity.

The runtime accepts a plain object with enumerable string data properties
only: no getters, setters, symbol keys, or unknown keys, and either
`Object.prototype` or a null prototype. Class instances and objects created
with a custom prototype are rejected. `algorithm` must be the lowercase
string `"mlkem768x25519"` or `"x25519"`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>algorithm</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#agegeneratealgorithm">AgeGenerateAlgorithm</a></code></td><td>Key-generation algorithm. Defaults to <code>&quot;mlkem768x25519&quot;</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></td></tr></tbody></table></div>

### AgeIdentity

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> AgeIdentity {
  identity: <span class="vael-tok-kw">string</span>;
  recipient: <span class="vael-tok-kw">string</span>;
}</code></pre>

Generated age keypair in standard Bech32 text form.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>identity</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Secret identity string (<code>AGE-SECRET-KEY-PQ-1...</code> or <code>AGE-SECRET-KEY-1...</code>). Keep confidential.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>recipient</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Public recipient string (<code>age1pq1...</code> or <code>age1...</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr></tbody></table></div>

### AgeHeaderInspection

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.10</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> AgeHeaderInspection {
  postQuantumStatus: <a class="vael-type-link" href="#agepostquantumstatus">AgePostQuantumStatus</a>;
  isPostQuantum: <span class="vael-tok-kw">boolean</span>;
  stanzaTypes: <span class="vael-tok-kw">string</span>[];
  stanzaCount: <span class="vael-tok-kw">number</span>;
}</code></pre>

Metadata parsed from a binary age v1 file header without decrypting the payload.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>postQuantumStatus</code> </td><td><code class="vael-type-inline"><a class="vael-type-link" href="#agepostquantumstatus">AgePostQuantumStatus</a></code></td><td>Whether every non-grease recipient stanza uses a known post-quantum construction.<br><br>This value comes from the same label classifier used by age: a header whose only non-grease stanza is a <code>scrypt</code> passphrase stanza reports <code>&quot;yes&quot;</code>, because <code>scrypt</code> is not a classical public-key construction. <code>decrypt()</code> nevertheless rejects <code>scrypt</code> with <code>VAEL_AGE_FORMAT</code>; treat <code>&quot;yes&quot;</code> as &quot;no classical public-key recipient was seen&quot;, not as proof that this module can decrypt the file.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></td></tr><tr><td><code>isPostQuantum</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Convenience boolean (<code>true</code> iff <code>postQuantumStatus === &quot;yes&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></td></tr><tr><td><code>stanzaTypes</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span>[]</code></td><td>Recipient stanza types in header order.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></td></tr><tr><td><code>stanzaCount</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Total number of recipient stanzas (<code>stanzaTypes.length</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.10</span></td></tr></tbody></table></div>

## Type Aliases

### AgeGenerateAlgorithm

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.10</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> AgeGenerateAlgorithm = <span class="vael-tok-str">&quot;mlkem768x25519&quot;</span> | <span class="vael-tok-str">&quot;x25519&quot;</span>;</code></pre>

Key-generation algorithm accepted by generateIdentity.

- `"mlkem768x25519"` (default): post-quantum hybrid ML-KEM-768 + X25519
  (`AGE-SECRET-KEY-PQ-1...` / `age1pq1...`).
- `"x25519"`: legacy classical X25519 (`AGE-SECRET-KEY-1...` / `age1...`).

### AgePostQuantumStatus

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.10</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> AgePostQuantumStatus = <span class="vael-tok-str">&quot;yes&quot;</span> | <span class="vael-tok-str">&quot;no&quot;</span> | <span class="vael-tok-str">&quot;unknown&quot;</span>;</code></pre>

Post-quantum assessment of an age file header returned by inspect.

### AgeErrorCode

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> AgeErrorCode =
  | <span class="vael-tok-str">&quot;VAEL_AGE_IDENTITY&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_AGE_RECIPIENT&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_AGE_UNSUPPORTED&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_AGE_FORMAT&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_AGE_IDENTITY_MISMATCH&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_AGE_AUTH&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_AGE_DETACHED&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_AGE_LIMIT&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_AGE_RANDOM&quot;</span>
  | <span class="vael-tok-str">&quot;VAEL_AGE_INTERNAL&quot;</span>;</code></pre>

Error codes thrown by `vael:age` operations on `Error.code`.
