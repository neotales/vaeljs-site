---
title: "node:crypto"
description: "Node-compatible cryptographic hashes, HMACs, CSPRNG, PBKDF2, and constant-time comparison."
---

Node-compatible cryptographic hashes, HMACs, CSPRNG, PBKDF2, and constant-time comparison.

Available in both `vjs` and `vjs-lite` runtimes. Enabled by default unless
`--no-node-compat` is passed.

Supported digest algorithms are `"sha256"`, `"sha384"`, and `"sha512"`
(case-insensitive). Legacy algorithms such as MD5 and SHA-1 are intentionally
rejected with `ERR_CRYPTO_HASH_UNKNOWN` / `ERR_CRYPTO_INVALID_DIGEST`.

<div class="vael-api-header-card">
  <div class="vael-api-header-row">
    <span class="vael-api-spec"><code>import ... from "node:crypto"</code></span>
    <div class="vael-api-pills"><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span> <span class="vael-pill vael-pill-v8">vjs (V8)</span> <span class="vael-pill vael-pill-lite">vjs-lite (QuickJS)</span></div>
  </div>
  <div class="vael-api-feature"><strong>Cargo feature:</strong> <code>node-compat</code> (enabled by default; disable with <code>--no-node-compat</code>)</div>
  <div class="vael-api-note">Sync, asymmetric WebCrypto (<code>ECDSA</code>, <code>Ed25519</code>, <code>RSA-PSS</code>, <code>RSASSA-PKCS1-v1_5</code>, <code>ECDH</code>, <code>X25519</code>), <code>KeyObject</code> / <code>generateKeyPair</code> / <code>sign</code> / <code>verify</code>, and callback-async (<code>scrypt</code>, <code>hkdf</code>, <code>pbkdf2</code>, <code>randomFill</code>) APIs run on both <code>vjs</code> and native <code>vjs-lite</code> (<code>HostReactor</code>); not available on <code>wasm32</code>. A native WebCrypto subset stays enabled with <code>--no-node-compat</code> (requires <code>vael-crypto</code> or <code>node-compat</code> on Lite). HMAC accepts SHA-1 for RFC 4226/6238 HOTP/TOTP interoperability.</div>
</div>

## Example

```ts
import { createHash, createHmac, randomBytes, timingSafeEqual } from "node:crypto";

const digest = createHash("sha256").update("hello").digest("hex");
const mac = createHmac("sha256", "secret").update("hello").digest();
const token = randomBytes(16);
console.log(digest, mac.byteLength, token.byteLength);
console.log(timingSafeEqual(mac, mac));
```

<div class="vael-api-toc">
<div class="vael-api-toc-title">API Symbols</div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Functions (30)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#randombytes"><div class="vael-api-toc-name"><code>randomBytes</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Generate <code>size</code> cryptographically strong pseudo-random bytes.</div></a>
<a class="vael-api-toc-item" href="#randomuuid"><div class="vael-api-toc-name"><code>randomUUID</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Generate a random RFC 4122/9562 version 4 UUID string.</div></a>
<a class="vael-api-toc-item" href="#createhash"><div class="vael-api-toc-name"><code>createHash</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Create an incremental <code>Hash</code> instance for <code>algorithm</code>.</div></a>
<a class="vael-api-toc-item" href="#createhmac"><div class="vael-api-toc-name"><code>createHmac</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Create an incremental <code>Hmac</code> instance for <code>algorithm</code> and <code>key</code>.</div></a>
<a class="vael-api-toc-item" href="#pbkdf2sync"><div class="vael-api-toc-name"><code>pbkdf2Sync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Synchronously derive a key using PBKDF2-HMAC.</div></a>
<a class="vael-api-toc-item" href="#timingsafeequal"><div class="vael-api-toc-name"><code>timingSafeEqual</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Constant-time equality comparison for equal-length byte buffers.</div></a>
<a class="vael-api-toc-item" href="#createcipheriv"><div class="vael-api-toc-name"><code>createCipheriv</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Create a symmetric <code>Cipher</code> object using <code>algorithm</code>, <code>key</code>, and <code>iv</code>.</div></a>
<a class="vael-api-toc-item" href="#createdecipheriv"><div class="vael-api-toc-name"><code>createDecipheriv</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Create a symmetric <code>Decipher</code> object using <code>algorithm</code>, <code>key</code>, and <code>iv</code>.</div></a>
<a class="vael-api-toc-item" href="#scryptsync"><div class="vael-api-toc-name"><code>scryptSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Synchronously derive a key using <code>scrypt</code>.</div></a>
<a class="vael-api-toc-item" href="#scrypt"><div class="vael-api-toc-name"><code>scrypt</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Asynchronously derive a key using <code>scrypt</code> and invoke <code>callback</code>.</div></a>
<a class="vael-api-toc-item" href="#hkdfsync"><div class="vael-api-toc-name"><code>hkdfSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Synchronously derive a key using HKDF (RFC 5869).</div></a>
<a class="vael-api-toc-item" href="#hkdf"><div class="vael-api-toc-name"><code>hkdf</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Asynchronously derive a key using HKDF (RFC 5869) and invoke <code>callback</code>.</div></a>
<a class="vael-api-toc-item" href="#pbkdf2"><div class="vael-api-toc-name"><code>pbkdf2</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Asynchronously derive a key using PBKDF2-HMAC and invoke <code>callback</code>.</div></a>
<a class="vael-api-toc-item" href="#hash"><div class="vael-api-toc-name"><code>hash</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">One-shot cryptographic hash returning an encoded string (default <code>&quot;hex&quot;</code>).</div></a>
<a class="vael-api-toc-item" href="#randomint"><div class="vael-api-toc-name"><code>randomInt</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Return a cryptographically random integer <code>n</code> in <code>0 &lt;= n &lt; max</code>.</div></a>
<a class="vael-api-toc-item" href="#randomfillsync"><div class="vael-api-toc-name"><code>randomFillSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Synchronously fill <code>buffer</code> (or sub-range <code>[offset, offset + size)</code>) with random bytes.</div></a>
<a class="vael-api-toc-item" href="#randomfill"><div class="vael-api-toc-name"><code>randomFill</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Asynchronously fill <code>buffer</code> with cryptographically strong random bytes.</div></a>
<a class="vael-api-toc-item" href="#gethashes"><div class="vael-api-toc-name"><code>getHashes</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Return an array of supported hash algorithm names.</div></a>
<a class="vael-api-toc-item" href="#createsecretkey"><div class="vael-api-toc-name"><code>createSecretKey</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Create a secret <code>KeyObject</code>.</div></a>
<a class="vael-api-toc-item" href="#createprivatekey"><div class="vael-api-toc-name"><code>createPrivateKey</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Create a private key from unencrypted PEM, DER or JWK.</div></a>
<a class="vael-api-toc-item" href="#createpublickey"><div class="vael-api-toc-name"><code>createPublicKey</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Import a public key or derive one from private key material.</div></a>
<a class="vael-api-toc-item" href="#createsign"><div class="vael-api-toc-name"><code>createSign</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Create an incremental RSA or ECDSA signer.</div></a>
<a class="vael-api-toc-item" href="#createverify"><div class="vael-api-toc-name"><code>createVerify</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Create an incremental RSA or ECDSA verifier.</div></a>
<a class="vael-api-toc-item" href="#sign"><div class="vael-api-toc-name"><code>sign</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Sign a message. Pass <code>null</code> for Ed25519, or a digest name for RSA/ECDSA.</div></a>
<a class="vael-api-toc-item" href="#verify"><div class="vael-api-toc-name"><code>verify</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Verify a message signature. Pass <code>null</code> for Ed25519.</div></a>
<a class="vael-api-toc-item" href="#publicencrypt"><div class="vael-api-toc-name"><code>publicEncrypt</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Encrypt with RSA-OAEP (default) or RSA PKCS#1 v1.5.</div></a>
<a class="vael-api-toc-item" href="#privatedecrypt"><div class="vael-api-toc-name"><code>privateDecrypt</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Decrypt RSA ciphertext. PKCS#1 v1.5 implicit rejection can return synthetic plaintext.</div></a>
<a class="vael-api-toc-item" href="#generatekeypairsync"><div class="vael-api-toc-name"><code>generateKeyPairSync</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Generate a key pair, returning handles unless an encoding is requested.</div></a>
<a class="vael-api-toc-item" href="#generatekeypair"><div class="vael-api-toc-name"><code>generateKeyPair</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Generate an Ed25519 or X25519 key pair with default options.</div></a>
<a class="vael-api-toc-item" href="#diffiehellman"><div class="vael-api-toc-name"><code>diffieHellman</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Derive an EC or X25519 shared secret from compatible keys.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Classes (1)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#keyobject"><div class="vael-api-toc-name"><code>KeyObject</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Node <code>KeyObject</code> (<code>secret</code>, <code>private</code>, or <code>public</code>).</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Interfaces (14)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#hash-1"><div class="vael-api-toc-name"><code>Hash</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Incremental cryptographic hash object returned by <code>createHash</code>.</div></a>
<a class="vael-api-toc-item" href="#hmac"><div class="vael-api-toc-name"><code>Hmac</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Incremental cryptographic HMAC object returned by <code>createHmac</code>.</div></a>
<a class="vael-api-toc-item" href="#cipheroptions"><div class="vael-api-toc-name"><code>CipherOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Options accepted by <code>createCipheriv</code> and <code>createDecipheriv</code>.</div></a>
<a class="vael-api-toc-item" href="#cipher"><div class="vael-api-toc-name"><code>Cipher</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Symmetric encryption cipher instance returned by <code>createCipheriv</code>.</div></a>
<a class="vael-api-toc-item" href="#decipher"><div class="vael-api-toc-name"><code>Decipher</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Symmetric decryption decipher instance returned by <code>createDecipheriv</code>.</div></a>
<a class="vael-api-toc-item" href="#scryptoptions"><div class="vael-api-toc-name"><code>ScryptOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Cost parameters accepted by <code>scrypt()</code> and <code>scryptSync()</code>.</div></a>
<a class="vael-api-toc-item" href="#webcryptokey"><div class="vael-api-toc-name"><code>WebCryptoKey</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Cryptographic key descriptor used by <code>webcrypto.subtle</code>.</div></a>
<a class="vael-api-toc-item" href="#webcryptokeypair"><div class="vael-api-toc-name"><code>WebCryptoKeyPair</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Key pair returned by <code>webcrypto.subtle.generateKey</code> for asymmetric algorithms.</div></a>
<a class="vael-api-toc-item" href="#websubtlecrypto"><div class="vael-api-toc-name"><code>WebSubtleCrypto</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">WebCrypto <code>SubtleCrypto</code> interface exposed on <code>webcrypto.subtle</code>.</div></a>
<a class="vael-api-toc-item" href="#webcrypto"><div class="vael-api-toc-name"><code>WebCrypto</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Web Cryptography API object exposed as <code>crypto.webcrypto</code>.</div></a>
<a class="vael-api-toc-item" href="#keyexportoptions"><div class="vael-api-toc-name"><code>KeyExportOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Unencrypted key export options.</div></a>
<a class="vael-api-toc-item" href="#sign-1"><div class="vael-api-toc-name"><code>Sign</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Incremental signer; <code>sign()</code> finalizes the instance.</div></a>
<a class="vael-api-toc-item" href="#verify-1"><div class="vael-api-toc-name"><code>Verify</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Incremental verifier; <code>verify()</code> finalizes the instance.</div></a>
<a class="vael-api-toc-item" href="#keypairoptions"><div class="vael-api-toc-name"><code>KeyPairOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">RSA generation accepts 2048–4096 bits; EC generation requires a named curve.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Type Aliases (13)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#digestencoding"><div class="vael-api-toc-name"><code>DigestEncoding</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Supported digest output encodings.</div></a>
<a class="vael-api-toc-item" href="#hmacalgorithm"><div class="vael-api-toc-name"><code>HmacAlgorithm</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">HMAC algorithms. SHA-1 is available only for legacy MAC interoperability.</div></a>
<a class="vael-api-toc-item" href="#webcryptohmachash"><div class="vael-api-toc-name"><code>WebCryptoHmacHash</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">WebCrypto HMAC hashes. SHA-1 HMAC keys have no supported JWK representation.</div></a>
<a class="vael-api-toc-item" href="#binarylike"><div class="vael-api-toc-name"><code>BinaryLike</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Binary or string input accepted by <code>Hash</code>, <code>Hmac</code>, and <code>pbkdf2Sync</code>.</div></a>
<a class="vael-api-toc-item" href="#webkeyformat"><div class="vael-api-toc-name"><code>WebKeyFormat</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Key encodings understood by SubtleCrypto.</div></a>
<a class="vael-api-toc-item" href="#cryptoconstants"><div class="vael-api-toc-name"><code>CryptoConstants</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Cryptographic constants exposed on <code>crypto.constants</code>.</div></a>
<a class="vael-api-toc-item" href="#jsonwebkey"><div class="vael-api-toc-name"><code>JsonWebKey</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">JWK object with RFC 7517 member names.</div></a>
<a class="vael-api-toc-item" href="#asymmetrickeyencoding"><div class="vael-api-toc-name"><code>AsymmetricKeyEncoding</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">ASN.1 schema used for PEM or DER.</div></a>
<a class="vael-api-toc-item" href="#asymmetrickeyinput"><div class="vael-api-toc-name"><code>AsymmetricKeyInput</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Key handles and unencrypted PEM, DER or JWK options. DER requires <code>type</code>.</div></a>
<a class="vael-api-toc-item" href="#signaturekey"><div class="vael-api-toc-name"><code>SignatureKey</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Signature padding, PSS salt length, and ECDSA signature encoding.</div></a>
<a class="vael-api-toc-item" href="#rsaencryptionkey"><div class="vael-api-toc-name"><code>RsaEncryptionKey</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">RSA encryption padding and OAEP digest/label.</div></a>
<a class="vael-api-toc-item" href="#keypairtype"><div class="vael-api-toc-name"><code>KeyPairType</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Algorithms supported for generating key pairs.</div></a>
<a class="vael-api-toc-item" href="#generatedkey"><div class="vael-api-toc-name"><code>GeneratedKey</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Generated key or encoded output when an encoding is requested.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Constants (2)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#webcrypto-1"><div class="vael-api-toc-name"><code>webcrypto</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Web Cryptography API interface (<code>subtle</code>, <code>getRandomValues</code>, <code>randomUUID</code>).</div></a>
<a class="vael-api-toc-item" href="#constants-1"><div class="vael-api-toc-name"><code>constants</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Cryptographic constants map.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Default Export (1)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#default-export-1"><div class="vael-api-toc-name"><code>default export</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></span></div><div class="vael-api-toc-desc">Default export object providing all <code>node:crypto</code> functions.</div></a>
</div></div>
</div>

## Functions

### randomBytes

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> randomBytes(size: <span class="vael-tok-kw">number</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>;</code></pre>

Generate `size` cryptographically strong pseudo-random bytes.

Backed by the operating system CSPRNG and bounded to 8 MiB per call.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>size</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Number of random bytes to generate (<code>0</code> to <code>8_388_608</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code> — Newly allocated <code>Buffer</code> (<code>Uint8Array</code> subclass) filled with random bytes.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>RangeError</code> — when <code>size</code> is negative, not an integer, or exceeds 8 MiB (<code>VAEL_CRYPTO_LIMIT</code>).</li><li><code>Error</code> — if the operating system CSPRNG fails.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Buffer } from "node:buffer";
import { randomBytes } from "node:crypto";

const nonce = randomBytes(12);
console.log(Buffer.from(nonce).toString("hex"));
```

### randomUUID

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> randomUUID(): <span class="vael-tok-kw">string</span>;</code></pre>

Generate a random RFC 4122/9562 version 4 UUID string.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Lowercase hyphenated UUID v4 string (36 characters).</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>Error</code> — with <code>code = &quot;ERR_UNAVAILABLE&quot;</code> if the operating system CSPRNG fails.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { randomUUID } from "node:crypto";

const id = randomUUID();
console.log(id);
```

### createHash

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> createHash(algorithm: <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#hash-1">Hash</a>;</code></pre>

Create an incremental `Hash` instance for `algorithm`.

Supports `"sha256"`, `"sha384"`, and `"sha512"` (case-insensitive). Up to
1024 digest handles may be open simultaneously.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>algorithm</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Hash algorithm name (<code>&quot;sha256&quot;</code>, <code>&quot;sha384&quot;</code>, or <code>&quot;sha512&quot;</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#hash-1">Hash</a></code> — Incremental <code>Hash</code> instance.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>algorithm</code> is not a string.</li><li><code>Error</code> — with <code>code = &quot;ERR_CRYPTO_HASH_UNKNOWN&quot;</code> when <code>algorithm</code> is unsupported.</li><li><code>RangeError</code> — with <code>code = &quot;ERR_CRYPTO_TOO_MANY_OBJECTS&quot;</code> if more than 1024 digest handles are open.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createHash } from "node:crypto";

const hex = createHash("sha256").update("vaeljs", "utf8").digest("hex");
console.log(hex);
```

### createHmac

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> createHmac(algorithm: <a class="vael-type-link" href="#hmacalgorithm">HmacAlgorithm</a>, key: <a class="vael-type-link" href="#binarylike">BinaryLike</a> | <a class="vael-type-link" href="#keyobject">KeyObject</a>): <a class="vael-type-link" href="#hmac">Hmac</a>;</code></pre>

Create an incremental `Hmac` instance for `algorithm` and `key`.

Supports `"sha1"`, `"sha256"`, `"sha384"`, and `"sha512"` (case-insensitive), with
keys up to 1 MiB. Up to 1024 digest handles may be open simultaneously.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>algorithm</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#hmacalgorithm">HmacAlgorithm</a></code></td><td>HMAC algorithm name; use <code>&quot;sha1&quot;</code> only for legacy interoperability.</td></tr><tr><td><code>key</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#binarylike">BinaryLike</a> | <a class="vael-type-link" href="#keyobject">KeyObject</a></code></td><td>Secret HMAC key (UTF-8 string or byte view, max 1 MiB).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#hmac">Hmac</a></code> — Incremental <code>Hmac</code> instance.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>algorithm</code> is not a string or <code>key</code> has an invalid type.</li><li><code>Error</code> — with <code>code = &quot;ERR_CRYPTO_HASH_UNKNOWN&quot;</code> when <code>algorithm</code> is unsupported.</li><li><code>RangeError</code> — with <code>code = &quot;VAEL_CRYPTO_LIMIT&quot;</code> if <code>key</code> exceeds 1 MiB, or <code>&quot;ERR_CRYPTO_TOO_MANY_OBJECTS&quot;</code> if too many handles are open.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createHmac } from "node:crypto";

const tag = createHmac("sha256", "signing-key").update("payload").digest("base64url");
console.log(tag);
```

### pbkdf2Sync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> pbkdf2Sync(
  password: <a class="vael-type-link" href="#binarylike">BinaryLike</a>,
  salt: <a class="vael-type-link" href="#binarylike">BinaryLike</a>,
  iterations: <span class="vael-tok-kw">number</span>,
  keylen: <span class="vael-tok-kw">number</span>,
  digest: <span class="vael-tok-kw">string</span>,
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>;</code></pre>

Synchronously derive a key using PBKDF2-HMAC.

Supports `"sha256"`, `"sha384"`, and `"sha512"` digests. Bounded to
`1..=1_000_000` iterations, `keylen <= 1024`, and 1 MiB max password/salt.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>password</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#binarylike">BinaryLike</a></code></td><td>Input password bytes or UTF-8 string (max 1 MiB).</td></tr><tr><td><code>salt</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#binarylike">BinaryLike</a></code></td><td>Cryptographic salt bytes or UTF-8 string (max 1 MiB).</td></tr><tr><td><code>iterations</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Iteration count (<code>1</code> to <code>1_000_000</code>).</td></tr><tr><td><code>keylen</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Derived key length in bytes (<code>0</code> to <code>1024</code>).</td></tr><tr><td><code>digest</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Hash algorithm name (<code>&quot;sha256&quot;</code>, <code>&quot;sha384&quot;</code>, or <code>&quot;sha512&quot;</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code> — Derived key bytes as a <code>Buffer</code> (<code>Uint8Array</code> subclass).</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — with <code>code = &quot;ERR_CRYPTO_INVALID_DIGEST&quot;</code> when <code>digest</code> is unsupported, or on invalid argument types.</li><li><code>RangeError</code> — when <code>iterations</code>, <code>keylen</code>, <code>password</code>, or <code>salt</code> is out of bounds.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Buffer } from "node:buffer";
import { pbkdf2Sync } from "node:crypto";

const key = pbkdf2Sync("passphrase", "salt-value", 10000, 32, "sha256");
console.log(Buffer.from(key).toString("hex"));
```

### timingSafeEqual

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> timingSafeEqual(a: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a>, b: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a>): <span class="vael-tok-kw">boolean</span>;</code></pre>

Constant-time equality comparison for equal-length byte buffers.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>a</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a></code></td><td>First <code>TypedArray</code> or <code>DataView</code> to compare.</td></tr><tr><td><code>b</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a></code></td><td>Second <code>TypedArray</code> or <code>DataView</code> to compare (must have the same <code>byteLength</code> as <code>a</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code> — <code>true</code> if <code>a</code> and <code>b</code> contain identical bytes, otherwise <code>false</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>a</code> or <code>b</code> is not an <code>ArrayBufferView</code>.</li><li><code>RangeError</code> — with <code>code = &quot;ERR_CRYPTO_TIMING_SAFE_EQUAL_LENGTH&quot;</code> when <code>a.byteLength !== b.byteLength</code>.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Buffer } from "node:buffer";
import { timingSafeEqual } from "node:crypto";

const left = Buffer.from("secret", "utf8");
const right = Buffer.from("secret", "utf8");
console.log(timingSafeEqual(left, right)); // true
```

### createCipheriv

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> createCipheriv(
  algorithm: <span class="vael-tok-kw">string</span>,
  key: <a class="vael-type-link" href="#binarylike">BinaryLike</a>,
  iv: <a class="vael-type-link" href="#binarylike">BinaryLike</a> | <span class="vael-tok-kw">null</span>,
  options?: <a class="vael-type-link" href="#cipheroptions">CipherOptions</a>,
): <a class="vael-type-link" href="#cipher">Cipher</a>;</code></pre>

Create a symmetric `Cipher` object using `algorithm`, `key`, and `iv`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>algorithm</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Cipher algorithm name (for example <code>&quot;aes-256-gcm&quot;</code> or <code>&quot;aes-256-cbc&quot;</code>).</td></tr><tr><td><code>key</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#binarylike">BinaryLike</a></code></td><td>Raw key bytes or UTF-8 string.</td></tr><tr><td><code>iv</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#binarylike">BinaryLike</a> | <span class="vael-tok-kw">null</span></code></td><td>Initialization vector (or <code>null</code> for ECB modes).</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#cipheroptions">CipherOptions</a></code></td><td>Optional cipher configuration (<code>authTagLength</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#cipher">Cipher</a></code> — Symmetric <code>Cipher</code> instance.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createCipheriv, randomBytes } from "node:crypto";

const cipher = createCipheriv("aes-256-gcm", randomBytes(32), randomBytes(12));
const ct = cipher.update("hello", "utf8", "hex") + cipher.final("hex");
console.log(ct, cipher.getAuthTag?.().byteLength);
```

### createDecipheriv

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> createDecipheriv(
  algorithm: <span class="vael-tok-kw">string</span>,
  key: <a class="vael-type-link" href="#binarylike">BinaryLike</a>,
  iv: <a class="vael-type-link" href="#binarylike">BinaryLike</a> | <span class="vael-tok-kw">null</span>,
  options?: <a class="vael-type-link" href="#cipheroptions">CipherOptions</a>,
): <a class="vael-type-link" href="#decipher">Decipher</a>;</code></pre>

Create a symmetric `Decipher` object using `algorithm`, `key`, and `iv`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>algorithm</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Cipher algorithm name (for example <code>&quot;aes-256-gcm&quot;</code> or <code>&quot;aes-256-cbc&quot;</code>).</td></tr><tr><td><code>key</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#binarylike">BinaryLike</a></code></td><td>Raw key bytes or UTF-8 string.</td></tr><tr><td><code>iv</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#binarylike">BinaryLike</a> | <span class="vael-tok-kw">null</span></code></td><td>Initialization vector (or <code>null</code> for ECB modes).</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#cipheroptions">CipherOptions</a></code></td><td>Optional cipher configuration (<code>authTagLength</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#decipher">Decipher</a></code> — Symmetric <code>Decipher</code> instance.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createCipheriv, createDecipheriv, randomBytes } from "node:crypto";

const key = randomBytes(32);
const iv = randomBytes(16);
const enc = createCipheriv("aes-256-cbc", key, iv);
const hex = enc.update("secret", "utf8", "hex") + enc.final("hex");
const dec = createDecipheriv("aes-256-cbc", key, iv);
console.log(dec.update(hex, "hex", "utf8") + dec.final("utf8")); // "secret"
```

### scryptSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> scryptSync(
  password: <a class="vael-type-link" href="#binarylike">BinaryLike</a>,
  salt: <a class="vael-type-link" href="#binarylike">BinaryLike</a>,
  keylen: <span class="vael-tok-kw">number</span>,
  options?: <a class="vael-type-link" href="#scryptoptions">ScryptOptions</a>,
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>;</code></pre>

Synchronously derive a key using `scrypt`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>password</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#binarylike">BinaryLike</a></code></td><td>Input password bytes or UTF-8 string.</td></tr><tr><td><code>salt</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#binarylike">BinaryLike</a></code></td><td>Salt bytes or UTF-8 string.</td></tr><tr><td><code>keylen</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Derived key length in bytes.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#scryptoptions">ScryptOptions</a></code></td><td>Optional cost parameters (<code>N</code>, <code>r</code>, <code>p</code>, <code>maxmem</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code> — Derived key bytes as a <code>Buffer</code> (<code>Uint8Array</code> subclass).</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Buffer } from "node:buffer";
import { scryptSync } from "node:crypto";

const key = scryptSync("password", "salt", 32, { N: 16384, r: 8, p: 1 });
console.log(Buffer.from(key).toString("hex"));
```

### scrypt

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> scrypt(
  password: <a class="vael-type-link" href="#binarylike">BinaryLike</a>,
  salt: <a class="vael-type-link" href="#binarylike">BinaryLike</a>,
  keylen: <span class="vael-tok-kw">number</span>,
  callback: (err: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, derivedKey: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>) =&gt; <span class="vael-tok-kw">void</span>,
): <span class="vael-tok-kw">void</span>;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> scrypt(
  password: <a class="vael-type-link" href="#binarylike">BinaryLike</a>,
  salt: <a class="vael-type-link" href="#binarylike">BinaryLike</a>,
  keylen: <span class="vael-tok-kw">number</span>,
  options: <a class="vael-type-link" href="#scryptoptions">ScryptOptions</a>,
  callback: (err: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, derivedKey: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>) =&gt; <span class="vael-tok-kw">void</span>,
): <span class="vael-tok-kw">void</span>;</code></pre>

Asynchronously derive a key using `scrypt` and invoke `callback`.

Available in both `vjs` and native `vjs-lite` runtimes.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>scrypt(password, salt, keylen, callback)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>password</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#binarylike">BinaryLike</a></code></td><td>Input password bytes or UTF-8 string.</td></tr><tr><td><code>salt</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#binarylike">BinaryLike</a></code></td><td>Salt bytes or UTF-8 string.</td></tr><tr><td><code>keylen</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Derived key length in bytes.</td></tr><tr><td><code>callback</code></td><td><code class="vael-type-inline">(err: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, derivedKey: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>) =&gt; <span class="vael-tok-kw">void</span></code></td><td>Callback receiving <code>(err, derivedKey)</code>.</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>scrypt(password, salt, keylen, options, callback)</code></div><p>Asynchronously derive a key using <code>scrypt</code> with <code>options</code> and invoke <code>callback</code>.<br><br>Available in both <code>vjs</code> and native <code>vjs-lite</code> runtimes.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>password</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#binarylike">BinaryLike</a></code></td><td>Input password bytes or UTF-8 string.</td></tr><tr><td><code>salt</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#binarylike">BinaryLike</a></code></td><td>Salt bytes or UTF-8 string.</td></tr><tr><td><code>keylen</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Derived key length in bytes.</td></tr><tr><td><code>options</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#scryptoptions">ScryptOptions</a></code></td><td>Cost parameters (<code>N</code>, <code>r</code>, <code>p</code>, <code>maxmem</code>).</td></tr><tr><td><code>callback</code></td><td><code class="vael-type-inline">(err: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, derivedKey: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>) =&gt; <span class="vael-tok-kw">void</span></code></td><td>Callback receiving <code>(err, derivedKey)</code>.</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { scrypt } from "node:crypto";

scrypt("password", "salt", 32, (err, derivedKey) => {
  if (!err) console.log(derivedKey.byteLength); // 32
});
```

```ts
import { scrypt } from "node:crypto";

scrypt("password", "salt", 32, { N: 16384, r: 8, p: 1 }, (err, key) => {
  if (!err) console.log(key.byteLength); // 32
});
```

### hkdfSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> hkdfSync(
  digest: <span class="vael-tok-kw">string</span>,
  ikm: <a class="vael-type-link" href="#binarylike">BinaryLike</a>,
  salt: <a class="vael-type-link" href="#binarylike">BinaryLike</a>,
  info: <a class="vael-type-link" href="#binarylike">BinaryLike</a>,
  keylen: <span class="vael-tok-kw">number</span>,
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a>;</code></pre>

Synchronously derive a key using HKDF (RFC 5869).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>digest</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Hash algorithm name (<code>&quot;sha256&quot;</code>, <code>&quot;sha384&quot;</code>, or <code>&quot;sha512&quot;</code>).</td></tr><tr><td><code>ikm</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#binarylike">BinaryLike</a></code></td><td>Input keying material.</td></tr><tr><td><code>salt</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#binarylike">BinaryLike</a></code></td><td>Salt bytes or UTF-8 string.</td></tr><tr><td><code>info</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#binarylike">BinaryLike</a></code></td><td>Context/application-specific info bytes or UTF-8 string.</td></tr><tr><td><code>keylen</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Derived key length in bytes.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a></code> — <code>ArrayBuffer</code> containing the derived key.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { hkdfSync } from "node:crypto";

const key = hkdfSync("sha256", "ikm-secret", "salt", "app-info", 32);
console.log(key.byteLength); // 32
```

### hkdf

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> hkdf(
  digest: <span class="vael-tok-kw">string</span>,
  ikm: <a class="vael-type-link" href="#binarylike">BinaryLike</a>,
  salt: <a class="vael-type-link" href="#binarylike">BinaryLike</a>,
  info: <a class="vael-type-link" href="#binarylike">BinaryLike</a>,
  keylen: <span class="vael-tok-kw">number</span>,
  callback: (err: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, derivedKey: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a>) =&gt; <span class="vael-tok-kw">void</span>,
): <span class="vael-tok-kw">void</span>;</code></pre>

Asynchronously derive a key using HKDF (RFC 5869) and invoke `callback`.

Available in both `vjs` and native `vjs-lite` runtimes.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>digest</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Hash algorithm name (<code>&quot;sha256&quot;</code>, <code>&quot;sha384&quot;</code>, or <code>&quot;sha512&quot;</code>).</td></tr><tr><td><code>ikm</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#binarylike">BinaryLike</a></code></td><td>Input keying material.</td></tr><tr><td><code>salt</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#binarylike">BinaryLike</a></code></td><td>Salt bytes or UTF-8 string.</td></tr><tr><td><code>info</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#binarylike">BinaryLike</a></code></td><td>Context/application-specific info bytes or UTF-8 string.</td></tr><tr><td><code>keylen</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Derived key length in bytes.</td></tr><tr><td><code>callback</code></td><td><code class="vael-type-inline">(err: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, derivedKey: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a>) =&gt; <span class="vael-tok-kw">void</span></code></td><td>Callback receiving <code>(err, derivedKey)</code>.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { hkdf } from "node:crypto";

hkdf("sha256", "ikm-secret", "salt", "app-info", 32, (err, derivedKey) => {
  if (!err) console.log(derivedKey.byteLength); // 32
});
```

### pbkdf2

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> pbkdf2(
  password: <a class="vael-type-link" href="#binarylike">BinaryLike</a>,
  salt: <a class="vael-type-link" href="#binarylike">BinaryLike</a>,
  iterations: <span class="vael-tok-kw">number</span>,
  keylen: <span class="vael-tok-kw">number</span>,
  digest: <span class="vael-tok-kw">string</span>,
  callback: (err: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, derivedKey: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>) =&gt; <span class="vael-tok-kw">void</span>,
): <span class="vael-tok-kw">void</span>;</code></pre>

Asynchronously derive a key using PBKDF2-HMAC and invoke `callback`.

Available in both `vjs` and native `vjs-lite` runtimes.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>password</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#binarylike">BinaryLike</a></code></td><td>Input password bytes or UTF-8 string.</td></tr><tr><td><code>salt</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#binarylike">BinaryLike</a></code></td><td>Cryptographic salt bytes or UTF-8 string.</td></tr><tr><td><code>iterations</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Iteration count.</td></tr><tr><td><code>keylen</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Derived key length in bytes.</td></tr><tr><td><code>digest</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Hash algorithm name (<code>&quot;sha256&quot;</code>, <code>&quot;sha384&quot;</code>, or <code>&quot;sha512&quot;</code>).</td></tr><tr><td><code>callback</code></td><td><code class="vael-type-inline">(err: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, derivedKey: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>) =&gt; <span class="vael-tok-kw">void</span></code></td><td>Callback receiving <code>(err, derivedKey)</code>.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { pbkdf2 } from "node:crypto";

pbkdf2("passphrase", "salt", 10000, 32, "sha256", (err, derivedKey) => {
  if (!err) console.log(derivedKey.byteLength); // 32
});
```

### hash

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> hash(
  algorithm: <span class="vael-tok-kw">string</span>,
  data: <a class="vael-type-link" href="#binarylike">BinaryLike</a>,
  outputEncoding?: <a class="vael-type-link" href="#digestencoding">DigestEncoding</a>,
): <span class="vael-tok-kw">string</span>;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> hash(
  algorithm: <span class="vael-tok-kw">string</span>,
  data: <a class="vael-type-link" href="#binarylike">BinaryLike</a>,
  outputEncoding: <span class="vael-tok-str">&quot;buffer&quot;</span>,
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>;</code></pre>

One-shot cryptographic hash returning an encoded string (default `"hex"`).

One-shot cryptographic hash returning raw digest bytes (`outputEncoding: "buffer"`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>algorithm</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Hash algorithm name (<code>&quot;sha256&quot;</code>, <code>&quot;sha384&quot;</code>, or <code>&quot;sha512&quot;</code>).</td></tr><tr><td><code>data</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#binarylike">BinaryLike</a></code></td><td>Input bytes or UTF-8 string.</td></tr><tr><td><code>outputEncoding</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#digestencoding">DigestEncoding</a> | <span class="vael-tok-str">&quot;buffer&quot;</span></code></td><td>Output encoding (default <code>&quot;hex&quot;</code>).<br><br><code>&quot;buffer&quot;</code>.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><ul class="vael-api-throws"><li><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Encoded digest string.</li><li><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code> — Raw digest bytes as a <code>Buffer</code> (<code>Uint8Array</code> subclass).</li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { hash } from "node:crypto";

console.log(hash("sha256", "hello", "hex"));
```

```ts
import { hash } from "node:crypto";

const raw = hash("sha256", "hello", "buffer");
console.log(raw.byteLength); // 32
```

### randomInt

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> randomInt(max: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">number</span>;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> randomInt(min: <span class="vael-tok-kw">number</span>, max: <span class="vael-tok-kw">number</span>): <span class="vael-tok-kw">number</span>;</code></pre>

Return a cryptographically random integer `n` in `0 <= n < max`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>randomInt(max)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>max</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Exclusive upper bound.</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code> — Uniformly distributed random integer.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>randomInt(min, max)</code></div><p>Return a cryptographically random integer <code>n</code> in <code>min &lt;= n &lt; max</code>.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>min</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Inclusive lower bound.</td></tr><tr><td><code>max</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Exclusive upper bound.</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code> — Uniformly distributed random integer.</div></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { randomInt } from "node:crypto";

console.log(randomInt(100));
```

```ts
import { randomInt } from "node:crypto";

console.log(randomInt(10, 20));
```

### randomFillSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> randomFillSync&lt;T <span class="vael-tok-kw">extends</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a>&gt;(
  buffer: T,
  offset?: <span class="vael-tok-kw">number</span>,
  size?: <span class="vael-tok-kw">number</span>,
): T;</code></pre>

Synchronously fill `buffer` (or sub-range `[offset, offset + size)`) with random bytes.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>buffer</code></td><td><code class="vael-type-inline">T</code></td><td>Destination <code>ArrayBufferView</code>.</td></tr><tr><td><code>offset</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Element/byte offset to start filling (default <code>0</code>).</td></tr><tr><td><code>size</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Number of elements/bytes to fill.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">T</code> — The mutated <code>buffer</code>.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { randomFillSync } from "node:crypto";

const buf = new Uint8Array(16);
randomFillSync(buf, 4, 8);
console.log(buf.byteLength); // 16
```

### randomFill

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> randomFill&lt;T <span class="vael-tok-kw">extends</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a>&gt;(
  buffer: T,
  callback: (err: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, buf: T) =&gt; <span class="vael-tok-kw">void</span>,
): <span class="vael-tok-kw">void</span>;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> randomFill&lt;T <span class="vael-tok-kw">extends</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a>&gt;(
  buffer: T,
  offset: <span class="vael-tok-kw">number</span>,
  callback: (err: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, buf: T) =&gt; <span class="vael-tok-kw">void</span>,
): <span class="vael-tok-kw">void</span>;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> randomFill&lt;T <span class="vael-tok-kw">extends</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a>&gt;(
  buffer: T,
  offset: <span class="vael-tok-kw">number</span>,
  size: <span class="vael-tok-kw">number</span>,
  callback: (err: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, buf: T) =&gt; <span class="vael-tok-kw">void</span>,
): <span class="vael-tok-kw">void</span>;</code></pre>

Asynchronously fill `buffer` with cryptographically strong random bytes.

Available in both `vjs` and native `vjs-lite` runtimes.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>randomFill(buffer, callback)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>buffer</code></td><td><code class="vael-type-inline">T</code></td><td>Destination <code>ArrayBufferView</code>.</td></tr><tr><td><code>callback</code></td><td><code class="vael-type-inline">(err: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, buf: T) =&gt; <span class="vael-tok-kw">void</span></code></td><td>Callback receiving <code>(err, buf)</code>.</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>randomFill(buffer, offset, callback)</code></div><p>Asynchronously fill <code>buffer</code> starting at <code>offset</code> with random bytes.<br><br>Available in both <code>vjs</code> and native <code>vjs-lite</code> runtimes.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>buffer</code></td><td><code class="vael-type-inline">T</code></td><td>Destination <code>ArrayBufferView</code>.</td></tr><tr><td><code>offset</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Byte/element offset.</td></tr><tr><td><code>callback</code></td><td><code class="vael-type-inline">(err: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, buf: T) =&gt; <span class="vael-tok-kw">void</span></code></td><td>Callback receiving <code>(err, buf)</code>.</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 3 — <code>randomFill(buffer, offset, size, callback)</code></div><p>Asynchronously fill <code>size</code> units of <code>buffer</code> starting at <code>offset</code> with random bytes.<br><br>Available in both <code>vjs</code> and native <code>vjs-lite</code> runtimes.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>buffer</code></td><td><code class="vael-type-inline">T</code></td><td>Destination <code>ArrayBufferView</code>.</td></tr><tr><td><code>offset</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Byte/element offset.</td></tr><tr><td><code>size</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Number of elements/bytes to fill.</td></tr><tr><td><code>callback</code></td><td><code class="vael-type-inline">(err: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, buf: T) =&gt; <span class="vael-tok-kw">void</span></code></td><td>Callback receiving <code>(err, buf)</code>.</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { randomFill } from "node:crypto";

randomFill(new Uint8Array(16), (err, buf) => {
  if (!err) console.log(buf.byteLength); // 16
});
```

```ts
import { randomFill } from "node:crypto";

randomFill(new Uint8Array(16), 4, 8, (err, buf) => {
  if (!err) console.log(buf.byteLength); // 16
});
```

### getHashes

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> getHashes(): <span class="vael-tok-kw">string</span>[];</code></pre>

Return an array of supported hash algorithm names.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span>[]</code> — Array of hash algorithm identifiers (such as <code>[&quot;sha256&quot;, &quot;sha384&quot;, &quot;sha512&quot;]</code>).</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { getHashes } from "node:crypto";

console.log(getHashes());
```

### createSecretKey

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> createSecretKey(key: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">string</span>, encoding?: <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#keyobject">KeyObject</a>;</code></pre>

Create a secret `KeyObject`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>key</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">string</span></code></td><td>Raw key bytes, or a string when <code>encoding</code> is set.</td></tr><tr><td><code>encoding</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Encoding used when <code>key</code> is a string.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#keyobject">KeyObject</a></code> — Secret key.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createHmac, createSecretKey } from "node:crypto";

const key = createSecretKey(new Uint8Array([1, 2, 3, 4]));
console.log(createHmac("sha256", key).update("payload").digest("hex"));
```

### createPrivateKey

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> createPrivateKey(key: <a class="vael-type-link" href="#asymmetrickeyinput">AsymmetricKeyInput</a>): <a class="vael-type-link" href="#keyobject">KeyObject</a>;</code></pre>

Create a private key from unencrypted PEM, DER or JWK.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>key</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#asymmetrickeyinput">AsymmetricKeyInput</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#keyobject">KeyObject</a></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createPrivateKey, generateKeyPairSync } from "node:crypto";
const { privateKey } = generateKeyPairSync("ed25519");
const pem = privateKey.export({ format: "pem", type: "pkcs8" });
const restored = createPrivateKey(pem);
```

### createPublicKey

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> createPublicKey(key: <a class="vael-type-link" href="#asymmetrickeyinput">AsymmetricKeyInput</a>): <a class="vael-type-link" href="#keyobject">KeyObject</a>;</code></pre>

Import a public key or derive one from private key material.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>key</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#asymmetrickeyinput">AsymmetricKeyInput</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#keyobject">KeyObject</a></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createPublicKey, generateKeyPairSync } from "node:crypto";
const { privateKey } = generateKeyPairSync("ed25519");
console.log(createPublicKey(privateKey).type); // public
```

### createSign

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> createSign(algorithm: <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#sign-1">Sign</a>;</code></pre>

Create an incremental RSA or ECDSA signer.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>algorithm</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#sign-1">Sign</a></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createSign, generateKeyPairSync } from "node:crypto";
const { privateKey } = generateKeyPairSync("ec", { namedCurve: "P-256" });
const signature = createSign("sha256").update("hello").sign(privateKey);
```

### createVerify

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> createVerify(algorithm: <span class="vael-tok-kw">string</span>): <a class="vael-type-link" href="#verify-1">Verify</a>;</code></pre>

Create an incremental RSA or ECDSA verifier.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>algorithm</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#verify-1">Verify</a></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createVerify, generateKeyPairSync, sign } from "node:crypto";
const { privateKey, publicKey } = generateKeyPairSync("ec", { namedCurve: "P-256" });
const verified = createVerify("sha256").update("hello").verify(publicKey, sign("sha256", "hello", privateKey));
```

### sign

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> sign(algorithm: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>, data: <a class="vael-type-link" href="#binarylike">BinaryLike</a>, key: <a class="vael-type-link" href="#signaturekey">SignatureKey</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> sign(algorithm: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>, data: <a class="vael-type-link" href="#binarylike">BinaryLike</a>, key: <a class="vael-type-link" href="#signaturekey">SignatureKey</a>, callback: (err: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, signature: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Sign a message. Pass `null` for Ed25519, or a digest name for RSA/ECDSA.

Sign and deliver the result to a callback.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>algorithm</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>data</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#binarylike">BinaryLike</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>key</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#signaturekey">SignatureKey</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>callback</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">(err: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, signature: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><ul class="vael-api-throws"><li><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></li><li><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { generateKeyPairSync, sign } from "node:crypto";
const { privateKey } = generateKeyPairSync("ed25519");
const signature = sign(null, "hello", privateKey);
```

```ts
import { generateKeyPairSync, sign } from "node:crypto";
const { privateKey } = generateKeyPairSync("ed25519");
sign(null, "hello", privateKey, (err, signature) => {
  if (err) throw err;
  console.log(signature.byteLength);
});
```

### verify

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> verify(algorithm: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>, data: <a class="vael-type-link" href="#binarylike">BinaryLike</a>, key: <a class="vael-type-link" href="#signaturekey">SignatureKey</a>, signature: <a class="vael-type-link" href="#binarylike">BinaryLike</a>): <span class="vael-tok-kw">boolean</span>;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> verify(algorithm: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>, data: <a class="vael-type-link" href="#binarylike">BinaryLike</a>, key: <a class="vael-type-link" href="#signaturekey">SignatureKey</a>, signature: <a class="vael-type-link" href="#binarylike">BinaryLike</a>, callback: (err: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, valid: <span class="vael-tok-kw">boolean</span>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Verify a message signature. Pass `null` for Ed25519.

Verify and deliver the result to a callback.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>algorithm</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>data</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#binarylike">BinaryLike</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>key</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#signaturekey">SignatureKey</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>signature</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#binarylike">BinaryLike</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>callback</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">(err: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, valid: <span class="vael-tok-kw">boolean</span>) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><ul class="vael-api-throws"><li><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></li><li><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { generateKeyPairSync, sign, verify } from "node:crypto";
const { privateKey, publicKey } = generateKeyPairSync("ed25519");
console.log(verify(null, "hello", publicKey, sign(null, "hello", privateKey)));
```

```ts
import { generateKeyPairSync, sign, verify } from "node:crypto";
const { privateKey, publicKey } = generateKeyPairSync("ed25519");
verify(null, "hello", publicKey, sign(null, "hello", privateKey), (err, valid) => {
  if (err) throw err;
  console.log(valid);
});
```

### publicEncrypt

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> publicEncrypt(key: <a class="vael-type-link" href="#rsaencryptionkey">RsaEncryptionKey</a>, buffer: <a class="vael-type-link" href="#binarylike">BinaryLike</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>;</code></pre>

Encrypt with RSA-OAEP (default) or RSA PKCS#1 v1.5.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>key</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#rsaencryptionkey">RsaEncryptionKey</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>buffer</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#binarylike">BinaryLike</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { generateKeyPairSync, publicEncrypt } from "node:crypto";
const { publicKey } = generateKeyPairSync("rsa", { modulusLength: 2048 });
const ciphertext = publicEncrypt({ key: publicKey, oaepHash: "sha256" }, "hello");
```

### privateDecrypt

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> privateDecrypt(key: <a class="vael-type-link" href="#rsaencryptionkey">RsaEncryptionKey</a>, buffer: <a class="vael-type-link" href="#binarylike">BinaryLike</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>;</code></pre>

Decrypt RSA ciphertext. PKCS#1 v1.5 implicit rejection can return synthetic plaintext.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>key</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#rsaencryptionkey">RsaEncryptionKey</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>buffer</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#binarylike">BinaryLike</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { generateKeyPairSync, publicEncrypt, privateDecrypt } from "node:crypto";
const { privateKey, publicKey } = generateKeyPairSync("rsa", { modulusLength: 2048 });
const ciphertext = publicEncrypt({ key: publicKey, oaepHash: "sha256" }, "hello");
const plaintext = privateDecrypt({ key: privateKey, oaepHash: "sha256" }, ciphertext);
```

### generateKeyPairSync

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> generateKeyPairSync(<span class="vael-tok-kw">type</span>: <a class="vael-type-link" href="#keypairtype">KeyPairType</a>, options?: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#omittype-keys" target="_blank" rel="noopener">Omit</a>&lt;<a class="vael-type-link" href="#keypairoptions">KeyPairOptions</a>, <span class="vael-tok-str">&quot;publicKeyEncoding&quot;</span> | <span class="vael-tok-str">&quot;privateKeyEncoding&quot;</span>&gt; &amp; {
  publicKeyEncoding?: <span class="vael-tok-kw">never</span>;
  privateKeyEncoding?: <span class="vael-tok-kw">never</span>;
}): { publicKey: <a class="vael-type-link" href="#keyobject">KeyObject</a>; privateKey: <a class="vael-type-link" href="#keyobject">KeyObject</a> };
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> generateKeyPairSync(<span class="vael-tok-kw">type</span>: <a class="vael-type-link" href="#keypairtype">KeyPairType</a>, options: <a class="vael-type-link" href="#keypairoptions">KeyPairOptions</a>): { publicKey: <a class="vael-type-link" href="#generatedkey">GeneratedKey</a>; privateKey: <a class="vael-type-link" href="#generatedkey">GeneratedKey</a> };</code></pre>

Generate a key pair, returning handles unless an encoding is requested.

Generate a key pair and apply the requested export encodings.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>type</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#keypairtype">KeyPairType</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#omittype-keys" target="_blank" rel="noopener">Omit</a>&lt;<a class="vael-type-link" href="#keypairoptions">KeyPairOptions</a>, <span class="vael-tok-str">&quot;publicKeyEncoding&quot;</span> | <span class="vael-tok-str">&quot;privateKeyEncoding&quot;</span>&gt; &amp; {
    publicKeyEncoding?: <span class="vael-tok-kw">never</span>;
    privateKeyEncoding?: <span class="vael-tok-kw">never</span>;
  } | <a class="vael-type-link" href="#keypairoptions">KeyPairOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><ul class="vael-api-throws"><li><code class="vael-type-inline">{ publicKey: <a class="vael-type-link" href="#keyobject">KeyObject</a>; privateKey: <a class="vael-type-link" href="#keyobject">KeyObject</a> }</code></li><li><code class="vael-type-inline">{ publicKey: <a class="vael-type-link" href="#generatedkey">GeneratedKey</a>; privateKey: <a class="vael-type-link" href="#generatedkey">GeneratedKey</a> }</code></li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { generateKeyPairSync } from "node:crypto";
const { publicKey } = generateKeyPairSync("ec", { namedCurve: "P-256" });
```

```ts
import { generateKeyPairSync } from "node:crypto";
const { publicKey } = generateKeyPairSync("ed25519", { publicKeyEncoding: { format: "pem", type: "spki" } });
```

### generateKeyPair

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> generateKeyPair(<span class="vael-tok-kw">type</span>: <span class="vael-tok-str">&quot;ed25519&quot;</span> | <span class="vael-tok-str">&quot;x25519&quot;</span>, callback: (err: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, publicKey: <a class="vael-type-link" href="#keyobject">KeyObject</a>, privateKey: <a class="vael-type-link" href="#keyobject">KeyObject</a>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">void</span>;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> generateKeyPair(<span class="vael-tok-kw">type</span>: <a class="vael-type-link" href="#keypairtype">KeyPairType</a>, options: <a class="vael-type-link" href="#keypairoptions">KeyPairOptions</a>, callback: (err: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, publicKey: <a class="vael-type-link" href="#generatedkey">GeneratedKey</a>, privateKey: <a class="vael-type-link" href="#generatedkey">GeneratedKey</a>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Generate an Ed25519 or X25519 key pair with default options.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>generateKeyPair(type, callback)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>type</code></td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;ed25519&quot;</span> | <span class="vael-tok-str">&quot;x25519&quot;</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>callback</code></td><td><code class="vael-type-inline">(err: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, publicKey: <a class="vael-type-link" href="#keyobject">KeyObject</a>, privateKey: <a class="vael-type-link" href="#keyobject">KeyObject</a>) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>generateKeyPair(type, options, callback)</code></div><p>Generate a key pair and deliver the result to a callback.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>type</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#keypairtype">KeyPairType</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#keypairoptions">KeyPairOptions</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>callback</code></td><td><code class="vael-type-inline">(err: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, publicKey: <a class="vael-type-link" href="#generatedkey">GeneratedKey</a>, privateKey: <a class="vael-type-link" href="#generatedkey">GeneratedKey</a>) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { generateKeyPair } from "node:crypto";
generateKeyPair("x25519", (err, publicKey) => {
  if (err) throw err;
  console.log(publicKey.asymmetricKeyType);
});
```

```ts
import { generateKeyPair } from "node:crypto";
generateKeyPair("ec", { namedCurve: "P-256" }, (err, publicKey) => {
  if (err) throw err;
  console.log(publicKey);
});
```

### diffieHellman

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> diffieHellman(options: { privateKey: <a class="vael-type-link" href="#keyobject">KeyObject</a>; publicKey: <a class="vael-type-link" href="#keyobject">KeyObject</a> }): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>;</code></pre>

Derive an EC or X25519 shared secret from compatible keys.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code></td><td><code class="vael-type-inline">{ privateKey: <a class="vael-type-link" href="#keyobject">KeyObject</a>; publicKey: <a class="vael-type-link" href="#keyobject">KeyObject</a> }</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { diffieHellman, generateKeyPairSync } from "node:crypto";
const alice = generateKeyPairSync("x25519");
const bob = generateKeyPairSync("x25519");
const shared = diffieHellman({ privateKey: alice.privateKey, publicKey: bob.publicKey });
```

## Classes

### KeyObject

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> KeyObject {
  private <span class="vael-tok-kw">constructor</span>();
  <span class="vael-tok-kw">static</span> from(key: <a class="vael-type-link" href="#webcryptokey">WebCryptoKey</a>): <a class="vael-type-link" href="#keyobject">KeyObject</a>;
  toCryptoKey(algorithm: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;, extractable: <span class="vael-tok-kw">boolean</span>, keyUsages: <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[]): <a class="vael-type-link" href="#webcryptokey">WebCryptoKey</a>;
  <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">type</span>: <span class="vael-tok-str">&quot;secret&quot;</span> | <span class="vael-tok-str">&quot;private&quot;</span> | <span class="vael-tok-str">&quot;public&quot;</span>;
  <span class="vael-tok-kw">readonly</span> asymmetricKeyType?: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">readonly</span> asymmetricKeyDetails?: {
      modulusLength?: <span class="vael-tok-kw">number</span>;
      publicExponent?: <span class="vael-tok-kw">bigint</span>;
      namedCurve?: <span class="vael-tok-kw">string</span>;
      hashAlgorithm?: <span class="vael-tok-kw">string</span>;
      mgf1HashAlgorithm?: <span class="vael-tok-kw">string</span>;
      saltLength?: <span class="vael-tok-kw">number</span>;
    };
  <span class="vael-tok-kw">readonly</span> symmetricKeySize?: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-kw">export</span>(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">export</span>(options: { format: <span class="vael-tok-str">&quot;jwk&quot;</span> }): <a class="vael-type-link" href="#jsonwebkey">JsonWebKey</a>;
  <span class="vael-tok-kw">export</span>(options: { format: <span class="vael-tok-str">&quot;der&quot;</span>; <span class="vael-tok-kw">type</span>: <a class="vael-type-link" href="#asymmetrickeyencoding">AsymmetricKeyEncoding</a> }): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>;
  <span class="vael-tok-kw">export</span>(options: { format: <span class="vael-tok-str">&quot;pem&quot;</span>; <span class="vael-tok-kw">type</span>?: <a class="vael-type-link" href="#asymmetrickeyencoding">AsymmetricKeyEncoding</a> }): <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-kw">export</span>(options: <a class="vael-type-link" href="#keyexportoptions">KeyExportOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#jsonwebkey">JsonWebKey</a>;
  equals(other: <a class="vael-type-link" href="#keyobject">KeyObject</a>): <span class="vael-tok-kw">boolean</span>;
}</code></pre>

Node `KeyObject` (`secret`, `private`, or `public`).

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code>private <span class="vael-tok-kw">constructor</span>();</code></pre>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>type</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;secret&quot;</span> | <span class="vael-tok-str">&quot;private&quot;</span> | <span class="vael-tok-str">&quot;public&quot;</span></code></td><td><code>&quot;secret&quot;</code>, <code>&quot;private&quot;</code>, or <code>&quot;public&quot;</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>asymmetricKeyType</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Asymmetric algorithm name, or <code>undefined</code> for secret keys.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>asymmetricKeyDetails</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">{
      modulusLength?: <span class="vael-tok-kw">number</span>;
      publicExponent?: <span class="vael-tok-kw">bigint</span>;
      namedCurve?: <span class="vael-tok-kw">string</span>;
      hashAlgorithm?: <span class="vael-tok-kw">string</span>;
      mgf1HashAlgorithm?: <span class="vael-tok-kw">string</span>;
      saltLength?: <span class="vael-tok-kw">number</span>;
    }</code></td><td>Asymmetric details when known.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>symmetricKeySize</code> <span class="vael-pill vael-pill-opt">readonly</span> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Secret key size in bytes, or <code>undefined</code> for asymmetric keys.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### KeyObject.from

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-kind">static</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">static</span> from(key: <a class="vael-type-link" href="#webcryptokey">WebCryptoKey</a>): <a class="vael-type-link" href="#keyobject">KeyObject</a>;</code></pre>

Convert an extractable, engine-owned Web Crypto key to a Node KeyObject.
Throws `ERR_CRYPTO_INVALID_KEY_OBJECT` if the key is non-extractable.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>key</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#webcryptokey">WebCryptoKey</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#keyobject">KeyObject</a></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { KeyObject, webcrypto, type WebCryptoKeyPair } from "node:crypto";
const pair = await webcrypto.subtle.generateKey("Ed25519", true, ["sign", "verify"]) as WebCryptoKeyPair;
const key = KeyObject.from(pair.publicKey);
```

#### KeyObject.toCryptoKey

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>toCryptoKey(algorithm: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;, extractable: <span class="vael-tok-kw">boolean</span>, keyUsages: <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[]): <a class="vael-type-link" href="#webcryptokey">WebCryptoKey</a>;</code></pre>

Bind this key material to a Web Crypto algorithm and usage policy.
Symmetric keys from `KeyObject.from()` keep their original algorithm
binding and can only narrow their Web Crypto usages.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>algorithm</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>extractable</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>keyUsages</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[]</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#webcryptokey">WebCryptoKey</a></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { generateKeyPairSync } from "node:crypto";
const { publicKey } = generateKeyPairSync("ed25519");
const key = publicKey.toCryptoKey("Ed25519", true, ["verify"]);
```

#### KeyObject.export

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span>(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">string</span>;
<span class="vael-tok-kw">export</span>(options: { format: <span class="vael-tok-str">&quot;jwk&quot;</span> }): <a class="vael-type-link" href="#jsonwebkey">JsonWebKey</a>;
<span class="vael-tok-kw">export</span>(options: { format: <span class="vael-tok-str">&quot;der&quot;</span>; <span class="vael-tok-kw">type</span>: <a class="vael-type-link" href="#asymmetrickeyencoding">AsymmetricKeyEncoding</a> }): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>;
<span class="vael-tok-kw">export</span>(options: { format: <span class="vael-tok-str">&quot;pem&quot;</span>; <span class="vael-tok-kw">type</span>?: <a class="vael-type-link" href="#asymmetrickeyencoding">AsymmetricKeyEncoding</a> }): <span class="vael-tok-kw">string</span>;
<span class="vael-tok-kw">export</span>(options: <a class="vael-type-link" href="#keyexportoptions">KeyExportOptions</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#jsonwebkey">JsonWebKey</a>;</code></pre>

Export key material.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">{ format: <span class="vael-tok-str">&quot;jwk&quot;</span> } | { format: <span class="vael-tok-str">&quot;der&quot;</span>; <span class="vael-tok-kw">type</span>: <a class="vael-type-link" href="#asymmetrickeyencoding">AsymmetricKeyEncoding</a> } | { format: <span class="vael-tok-str">&quot;pem&quot;</span>; <span class="vael-tok-kw">type</span>?: <a class="vael-type-link" href="#asymmetrickeyencoding">AsymmetricKeyEncoding</a> } | <a class="vael-type-link" href="#keyexportoptions">KeyExportOptions</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><ul class="vael-api-throws"><li><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">string</span></code> — Secret bytes, or PEM text for asymmetric keys.</li><li><code class="vael-type-inline"><a class="vael-type-link" href="#jsonwebkey">JsonWebKey</a></code></li><li><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></li><li><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></li><li><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#jsonwebkey">JsonWebKey</a></code></li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createSecretKey } from "node:crypto";

const key = createSecretKey(new Uint8Array([1, 2, 3, 4]));
console.log(key.export().byteLength);
```

#### KeyObject.equals

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>equals(other: <a class="vael-type-link" href="#keyobject">KeyObject</a>): <span class="vael-tok-kw">boolean</span>;</code></pre>

Compare this key with `other`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>other</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#keyobject">KeyObject</a></code></td><td>Another <code>KeyObject</code>.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code> — <code>true</code> when type and material match.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createSecretKey } from "node:crypto";

const key = createSecretKey(new Uint8Array([1, 2, 3, 4]));
console.log(key.equals(key));
```

## Interfaces

### Hash

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> Hash {
  update(data: <a class="vael-type-link" href="#binarylike">BinaryLike</a>, inputEncoding?: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">this</span>;
  digest(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>;
  digest(encoding: <a class="vael-type-link" href="#digestencoding">DigestEncoding</a>): <span class="vael-tok-kw">string</span>;
}</code></pre>

Incremental cryptographic hash object returned by `createHash`.

<div class="vael-api-sublabel">Methods</div>

#### Hash.update

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>update(data: <a class="vael-type-link" href="#binarylike">BinaryLike</a>, inputEncoding?: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">this</span>;</code></pre>

Update hash content with `data`.

May be called repeatedly before `digest()` up to 16 MiB total input per
digest object. Fails after `digest()` has been called.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>data</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#binarylike">BinaryLike</a></code></td><td>Input bytes or string to feed into the hash state.</td></tr><tr><td><code>inputEncoding</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Encoding used when <code>data</code> is a string (default <code>&quot;utf8&quot;</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code> — <code>this</code> for method chaining.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>Error</code> — if <code>digest()</code> was already called, or with <code>code = &quot;VAEL_CRYPTO_LIMIT&quot;</code> if cumulative input exceeds 16 MiB.</li><li><code>TypeError</code> — when <code>data</code> has an invalid type or <code>inputEncoding</code> is unknown (<code>ERR_UNKNOWN_ENCODING</code>).</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createHash } from "node:crypto";

const h = createHash("sha256");
h.update("part-1").update("part-2");
console.log(h.digest("hex"));
```

#### Hash.digest

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>digest(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>;
digest(encoding: <a class="vael-type-link" href="#digestencoding">DigestEncoding</a>): <span class="vael-tok-kw">string</span>;</code></pre>

Compute raw digest bytes.

Finalizes the hash state; subsequent `update()` or `digest()` calls throw.

Compute encoded digest string.

Finalizes the hash state; subsequent `update()` or `digest()` calls throw.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>encoding</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#digestencoding">DigestEncoding</a></code></td><td>Output string encoding (<code>&quot;hex&quot;</code>, <code>&quot;base64&quot;</code>, <code>&quot;base64url&quot;</code>, <code>&quot;latin1&quot;</code>, or <code>&quot;binary&quot;</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><ul class="vael-api-throws"><li><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code> — Raw digest bytes as a <code>Buffer</code> (<code>Uint8Array</code> subclass).</li><li><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Encoded digest string.</li></ul></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>Error</code> — if <code>digest()</code> was already called.</li><li><code>TypeError</code> — with <code>code = &quot;ERR_UNKNOWN_ENCODING&quot;</code> when <code>encoding</code> is unsupported.</li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { createHash } from "node:crypto";

const raw = createHash("sha256").update("hello").digest();
console.log(raw.byteLength); // 32
```

```ts
import { createHash } from "node:crypto";

const hex = createHash("sha256").update("hello").digest("hex");
console.log(hex.length); // 64
```

### Hmac

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> Hmac {
  update(data: <a class="vael-type-link" href="#binarylike">BinaryLike</a>, inputEncoding?: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">this</span>;
  digest(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>;
  digest(encoding: <a class="vael-type-link" href="#digestencoding">DigestEncoding</a>): <span class="vael-tok-kw">string</span>;
}</code></pre>

Incremental cryptographic HMAC object returned by `createHmac`.

<div class="vael-api-sublabel">Methods</div>

#### Hmac.update

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>update(data: <a class="vael-type-link" href="#binarylike">BinaryLike</a>, inputEncoding?: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">this</span>;</code></pre>

Update HMAC content with `data`.

May be called repeatedly before `digest()` up to 16 MiB total input per
HMAC object. Fails after `digest()` has been called.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>data</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#binarylike">BinaryLike</a></code></td><td>Input bytes or string to authenticate.</td></tr><tr><td><code>inputEncoding</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Encoding used when <code>data</code> is a string (default <code>&quot;utf8&quot;</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code> — <code>this</code> for method chaining.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>Error</code> — if <code>digest()</code> was already called, or with <code>code = &quot;VAEL_CRYPTO_LIMIT&quot;</code> if cumulative input exceeds 16 MiB.</li><li><code>TypeError</code> — when <code>data</code> has an invalid type or <code>inputEncoding</code> is unknown (<code>ERR_UNKNOWN_ENCODING</code>).</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createHmac } from "node:crypto";

const mac = createHmac("sha256", "secret").update("header.").update("body");
console.log(mac.digest("hex"));
```

#### Hmac.digest

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>digest(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>;
digest(encoding: <a class="vael-type-link" href="#digestencoding">DigestEncoding</a>): <span class="vael-tok-kw">string</span>;</code></pre>

Compute raw digest bytes.

Finalizes the HMAC state; subsequent `update()` or `digest()` calls throw.

Compute encoded digest string.

Finalizes the HMAC state; subsequent `update()` or `digest()` calls throw.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>encoding</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#digestencoding">DigestEncoding</a></code></td><td>Output string encoding (<code>&quot;hex&quot;</code>, <code>&quot;base64&quot;</code>, <code>&quot;base64url&quot;</code>, <code>&quot;latin1&quot;</code>, or <code>&quot;binary&quot;</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><ul class="vael-api-throws"><li><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code> — Raw HMAC tag bytes as a <code>Buffer</code> (<code>Uint8Array</code> subclass).</li><li><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Encoded HMAC tag string.</li></ul></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>Error</code> — if <code>digest()</code> was already called.</li><li><code>TypeError</code> — with <code>code = &quot;ERR_UNKNOWN_ENCODING&quot;</code> when <code>encoding</code> is unsupported.</li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { createHmac } from "node:crypto";

const tag = createHmac("sha256", "key").update("msg").digest();
console.log(tag.byteLength); // 32
```

```ts
import { createHmac } from "node:crypto";

const b64 = createHmac("sha256", "key").update("msg").digest("base64url");
console.log(b64);
```

### CipherOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> CipherOptions {
  authTagLength?: <span class="vael-tok-kw">number</span>;
}</code></pre>

Options accepted by `createCipheriv` and `createDecipheriv`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>authTagLength</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Authentication tag byte length for AEAD ciphers (for example <code>16</code> for GCM).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

### Cipher

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> Cipher {
  update(data: <a class="vael-type-link" href="#binarylike">BinaryLike</a>, inputEncoding?: <span class="vael-tok-kw">string</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>;
  update(
      data: <a class="vael-type-link" href="#binarylike">BinaryLike</a>,
      inputEncoding: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">undefined</span>,
      outputEncoding: <a class="vael-type-link" href="#digestencoding">DigestEncoding</a>,
    ): <span class="vael-tok-kw">string</span>;
  final(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>;
  final(outputEncoding: <a class="vael-type-link" href="#digestencoding">DigestEncoding</a>): <span class="vael-tok-kw">string</span>;
  setAutoPadding(autoPadding?: <span class="vael-tok-kw">boolean</span>): <span class="vael-tok-kw">this</span>;
  setAAD?(buffer: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a>, options?: { plaintextLength?: <span class="vael-tok-kw">number</span> }): <span class="vael-tok-kw">this</span>;
  getAuthTag?(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>;
}</code></pre>

Symmetric encryption cipher instance returned by `createCipheriv`.

<div class="vael-api-sublabel">Methods</div>

#### Cipher.update

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>update(data: <a class="vael-type-link" href="#binarylike">BinaryLike</a>, inputEncoding?: <span class="vael-tok-kw">string</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>;
update(
  data: <a class="vael-type-link" href="#binarylike">BinaryLike</a>,
  inputEncoding: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">undefined</span>,
  outputEncoding: <a class="vael-type-link" href="#digestencoding">DigestEncoding</a>,
): <span class="vael-tok-kw">string</span>;</code></pre>

Encrypt `data` as raw bytes.

Encrypt `data` and encode ciphertext as a string.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>data</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#binarylike">BinaryLike</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>inputEncoding</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">undefined</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>outputEncoding</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#digestencoding">DigestEncoding</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><ul class="vael-api-throws"><li><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></li><li><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { createCipheriv, randomBytes } from "node:crypto";

const cipher = createCipheriv("aes-256-gcm", randomBytes(32), randomBytes(12));
const chunk = cipher.update("secret payload", "utf8");
console.log(chunk.byteLength);
```

```ts
import { createCipheriv, randomBytes } from "node:crypto";

const cipher = createCipheriv("aes-256-cbc", randomBytes(32), randomBytes(16));
const hex = cipher.update("hello", "utf8", "hex") + cipher.final("hex");
console.log(hex);
```

#### Cipher.final

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>final(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>;
final(outputEncoding: <a class="vael-type-link" href="#digestencoding">DigestEncoding</a>): <span class="vael-tok-kw">string</span>;</code></pre>

Finalize encryption and return remaining ciphertext bytes.

Finalize encryption and encode remaining ciphertext as a string.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>outputEncoding</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#digestencoding">DigestEncoding</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><ul class="vael-api-throws"><li><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></li><li><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { createCipheriv, randomBytes } from "node:crypto";

const cipher = createCipheriv("aes-256-gcm", randomBytes(32), randomBytes(12));
const tail = cipher.final();
console.log(tail.byteLength);
```

```ts
import { createCipheriv, randomBytes } from "node:crypto";

const cipher = createCipheriv("aes-256-cbc", randomBytes(32), randomBytes(16));
cipher.update("data", "utf8", "base64");
const tail = cipher.final("base64");
console.log(tail);
```

#### Cipher.setAutoPadding

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>setAutoPadding(autoPadding?: <span class="vael-tok-kw">boolean</span>): <span class="vael-tok-kw">this</span>;</code></pre>

Enable or disable PKCS#7 automatic padding for block ciphers.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>autoPadding</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createCipheriv, randomBytes } from "node:crypto";

const cipher = createCipheriv("aes-256-cbc", randomBytes(32), randomBytes(16));
cipher.setAutoPadding(false);
console.log(cipher.update(new Uint8Array(16)).byteLength); // 16
```

#### Cipher.setAAD

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>setAAD?(buffer: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a>, options?: { plaintextLength?: <span class="vael-tok-kw">number</span> }): <span class="vael-tok-kw">this</span>;</code></pre>

Supply additional authenticated data (AAD) for AEAD ciphers (GCM).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>buffer</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">{ plaintextLength?: <span class="vael-tok-kw">number</span> }</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Buffer } from "node:buffer";
import { createCipheriv, randomBytes } from "node:crypto";

const cipher = createCipheriv("aes-256-gcm", randomBytes(32), randomBytes(12));
cipher.setAAD?.(Buffer.from("header-v1"));
cipher.update("body");
cipher.final();
```

#### Cipher.getAuthTag

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>getAuthTag?(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>;</code></pre>

Return the AEAD authentication tag after `final()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createCipheriv, randomBytes } from "node:crypto";

const cipher = createCipheriv("aes-256-gcm", randomBytes(32), randomBytes(12));
cipher.update("secret");
cipher.final();
console.log(cipher.getAuthTag?.().byteLength); // 16
```

### Decipher

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> Decipher {
  update(data: <a class="vael-type-link" href="#binarylike">BinaryLike</a>, inputEncoding?: <span class="vael-tok-kw">string</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>;
  update(
      data: <a class="vael-type-link" href="#binarylike">BinaryLike</a>,
      inputEncoding: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">undefined</span>,
      outputEncoding: <span class="vael-tok-kw">string</span>,
    ): <span class="vael-tok-kw">string</span>;
  final(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>;
  final(outputEncoding: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span>;
  setAutoPadding(autoPadding?: <span class="vael-tok-kw">boolean</span>): <span class="vael-tok-kw">this</span>;
  setAAD?(buffer: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a>, options?: { plaintextLength?: <span class="vael-tok-kw">number</span> }): <span class="vael-tok-kw">this</span>;
  setAuthTag?(buffer: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a>): <span class="vael-tok-kw">this</span>;
}</code></pre>

Symmetric decryption decipher instance returned by `createDecipheriv`.

<div class="vael-api-sublabel">Methods</div>

#### Decipher.update

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>update(data: <a class="vael-type-link" href="#binarylike">BinaryLike</a>, inputEncoding?: <span class="vael-tok-kw">string</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>;
update(
  data: <a class="vael-type-link" href="#binarylike">BinaryLike</a>,
  inputEncoding: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">undefined</span>,
  outputEncoding: <span class="vael-tok-kw">string</span>,
): <span class="vael-tok-kw">string</span>;</code></pre>

Decrypt `data` as raw bytes.

Decrypt `data` and decode plaintext as a string.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>data</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#binarylike">BinaryLike</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>inputEncoding</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">undefined</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>outputEncoding</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><ul class="vael-api-throws"><li><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></li><li><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { createCipheriv, createDecipheriv, randomBytes } from "node:crypto";

const key = randomBytes(32);
const iv = randomBytes(16);
const enc = createCipheriv("aes-256-cbc", key, iv);
const ct = enc.update("secret", "utf8");
const dec = createDecipheriv("aes-256-cbc", key, iv);
console.log(dec.update(ct).byteLength + dec.final().byteLength);
```

```ts
import { createCipheriv, createDecipheriv, randomBytes } from "node:crypto";

const key = randomBytes(32);
const iv = randomBytes(16);
const enc = createCipheriv("aes-256-cbc", key, iv);
const hex = enc.update("hi", "utf8", "hex") + enc.final("hex");
const dec = createDecipheriv("aes-256-cbc", key, iv);
console.log(dec.update(hex, "hex", "utf8") + dec.final("utf8")); // "hi"
```

#### Decipher.final

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>final(): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>;
final(outputEncoding: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span>;</code></pre>

Finalize decryption and return remaining plaintext bytes.

Finalize decryption and decode remaining plaintext as a string.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>outputEncoding</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><ul class="vael-api-throws"><li><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></li><li><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { createCipheriv, createDecipheriv, randomBytes } from "node:crypto";

const key = randomBytes(32);
const iv = randomBytes(16);
const enc = createCipheriv("aes-256-cbc", key, iv);
const ct = Uint8Array.from([...enc.update("hello"), ...enc.final()]);
const dec = createDecipheriv("aes-256-cbc", key, iv);
console.log(dec.update(ct).byteLength + dec.final().byteLength);
```

```ts
import { createCipheriv, createDecipheriv, randomBytes } from "node:crypto";

const key = randomBytes(32);
const iv = randomBytes(16);
const enc = createCipheriv("aes-256-cbc", key, iv);
const b64 = enc.update("hello", "utf8", "base64") + enc.final("base64");
const dec = createDecipheriv("aes-256-cbc", key, iv);
console.log(dec.update(b64, "base64", "utf8") + dec.final("utf8")); // "hello"
```

#### Decipher.setAutoPadding

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>setAutoPadding(autoPadding?: <span class="vael-tok-kw">boolean</span>): <span class="vael-tok-kw">this</span>;</code></pre>

Enable or disable PKCS#7 automatic padding for block ciphers.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>autoPadding</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createDecipheriv, randomBytes } from "node:crypto";

const dec = createDecipheriv("aes-256-cbc", randomBytes(32), randomBytes(16));
dec.setAutoPadding(false);
```

#### Decipher.setAAD

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>setAAD?(buffer: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a>, options?: { plaintextLength?: <span class="vael-tok-kw">number</span> }): <span class="vael-tok-kw">this</span>;</code></pre>

Supply additional authenticated data (AAD) for AEAD ciphers (GCM).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>buffer</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">{ plaintextLength?: <span class="vael-tok-kw">number</span> }</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Buffer } from "node:buffer";
import { createDecipheriv, randomBytes } from "node:crypto";

const dec = createDecipheriv("aes-256-gcm", randomBytes(32), randomBytes(12));
dec.setAAD?.(Buffer.from("header-v1"));
```

#### Decipher.setAuthTag

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>setAuthTag?(buffer: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a>): <span class="vael-tok-kw">this</span>;</code></pre>

Set the expected AEAD authentication tag before calling `final()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>buffer</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createCipheriv, createDecipheriv, randomBytes } from "node:crypto";

const key = randomBytes(32);
const iv = randomBytes(12);
const enc = createCipheriv("aes-256-gcm", key, iv);
const ct = enc.update("msg");
enc.final();
const dec = createDecipheriv("aes-256-gcm", key, iv);
dec.setAuthTag?.(enc.getAuthTag!());
dec.update(ct);
dec.final();
```

### ScryptOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> ScryptOptions {
  N?: <span class="vael-tok-kw">number</span>;
  cost?: <span class="vael-tok-kw">number</span>;
  r?: <span class="vael-tok-kw">number</span>;
  blockSize?: <span class="vael-tok-kw">number</span>;
  p?: <span class="vael-tok-kw">number</span>;
  parallelization?: <span class="vael-tok-kw">number</span>;
  maxmem?: <span class="vael-tok-kw">number</span>;
}</code></pre>

Cost parameters accepted by `scrypt()` and `scryptSync()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>N</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>CPU/memory cost parameter (power of two, default <code>16384</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>cost</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Alias for <code>N</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>r</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Block size parameter (default <code>8</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>blockSize</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Alias for <code>r</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>p</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Parallelization parameter (default <code>1</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>parallelization</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Alias for <code>p</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>maxmem</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Upper memory limit in bytes (default <code>32 * 1024 * 1024</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

### WebCryptoKey

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> WebCryptoKey {
  <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">type</span>: <span class="vael-tok-str">&quot;secret&quot;</span> | <span class="vael-tok-str">&quot;private&quot;</span> | <span class="vael-tok-str">&quot;public&quot;</span>;
  <span class="vael-tok-kw">readonly</span> extractable: <span class="vael-tok-kw">boolean</span>;
  <span class="vael-tok-kw">readonly</span> algorithm: <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;;
  <span class="vael-tok-kw">readonly</span> usages: <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[];
}</code></pre>

Cryptographic key descriptor used by `webcrypto.subtle`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>type</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;secret&quot;</span> | <span class="vael-tok-str">&quot;private&quot;</span> | <span class="vael-tok-str">&quot;public&quot;</span></code></td><td>Key type (<code>&quot;secret&quot;</code>, <code>&quot;private&quot;</code>, or <code>&quot;public&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>extractable</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Whether raw key material can be exported.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>algorithm</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;</code></td><td>Algorithm metadata associated with this key.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>usages</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[]</code></td><td>Permitted key usages (<code>&quot;encrypt&quot;</code>, <code>&quot;decrypt&quot;</code>, <code>&quot;sign&quot;</code>, <code>&quot;verify&quot;</code>, etc.).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

### WebCryptoKeyPair

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> WebCryptoKeyPair {
  <span class="vael-tok-kw">readonly</span> publicKey: <a class="vael-type-link" href="#webcryptokey">WebCryptoKey</a>;
  <span class="vael-tok-kw">readonly</span> privateKey: <a class="vael-type-link" href="#webcryptokey">WebCryptoKey</a>;
}</code></pre>

Key pair returned by `webcrypto.subtle.generateKey` for asymmetric algorithms.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>publicKey</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#webcryptokey">WebCryptoKey</a></code></td><td>Public key handle.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>privateKey</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#webcryptokey">WebCryptoKey</a></code></td><td>Private key handle.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

### WebSubtleCrypto

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> WebSubtleCrypto {
  digest(algorithm: <span class="vael-tok-kw">string</span> | { name: <span class="vael-tok-kw">string</span> }, data: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a>&gt;;
  encrypt(
      algorithm: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;,
      key: <a class="vael-type-link" href="#webcryptokey">WebCryptoKey</a>,
      data: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a>,
    ): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a>&gt;;
  decrypt(
      algorithm: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;,
      key: <a class="vael-type-link" href="#webcryptokey">WebCryptoKey</a>,
      data: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a>,
    ): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a>&gt;;
  sign(
      algorithm: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;,
      key: <a class="vael-type-link" href="#webcryptokey">WebCryptoKey</a>,
      data: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a>,
    ): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a>&gt;;
  verify(
      algorithm: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;,
      key: <a class="vael-type-link" href="#webcryptokey">WebCryptoKey</a>,
      signature: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a>,
      data: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a>,
    ): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;;
  deriveBits(
      algorithm: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;,
      baseKey: <a class="vael-type-link" href="#webcryptokey">WebCryptoKey</a>,
      length?: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span>,
    ): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a>&gt;;
  deriveKey(
      algorithm: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;,
      baseKey: <a class="vael-type-link" href="#webcryptokey">WebCryptoKey</a>,
      derivedKeyType: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;,
      extractable: <span class="vael-tok-kw">boolean</span>,
      keyUsages: <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[],
    ): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#webcryptokey">WebCryptoKey</a>&gt;;
  generateKey(
      algorithm: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;,
      extractable: <span class="vael-tok-kw">boolean</span>,
      keyUsages: <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[],
    ): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#webcryptokey">WebCryptoKey</a> | <a class="vael-type-link" href="#webcryptokeypair">WebCryptoKeyPair</a>&gt;;
  importKey(
      format: <span class="vael-tok-str">&quot;raw&quot;</span> | <span class="vael-tok-str">&quot;pkcs8&quot;</span> | <span class="vael-tok-str">&quot;spki&quot;</span> | <span class="vael-tok-str">&quot;jwk&quot;</span>,
      keyData: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a> | <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;,
      algorithm: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;,
      extractable: <span class="vael-tok-kw">boolean</span>,
      keyUsages: <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[],
    ): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#webcryptokey">WebCryptoKey</a>&gt;;
  exportKey(format: <span class="vael-tok-str">&quot;raw&quot;</span> | <span class="vael-tok-str">&quot;pkcs8&quot;</span> | <span class="vael-tok-str">&quot;spki&quot;</span>, key: <a class="vael-type-link" href="#webcryptokey">WebCryptoKey</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a>&gt;;
  exportKey(format: <span class="vael-tok-str">&quot;jwk&quot;</span>, key: <a class="vael-type-link" href="#webcryptokey">WebCryptoKey</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;&gt;;
  wrapKey(format: <a class="vael-type-link" href="#webkeyformat">WebKeyFormat</a>, key: <a class="vael-type-link" href="#webcryptokey">WebCryptoKey</a>, wrappingKey: <a class="vael-type-link" href="#webcryptokey">WebCryptoKey</a>, algorithm: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a>&gt;;
  unwrapKey(format: <a class="vael-type-link" href="#webkeyformat">WebKeyFormat</a>, wrappedKey: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a>, unwrappingKey: <a class="vael-type-link" href="#webcryptokey">WebCryptoKey</a>,
      algorithm: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;, unwrappedKeyAlgorithm: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;,
      extractable: <span class="vael-tok-kw">boolean</span>, keyUsages: <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[]): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#webcryptokey">WebCryptoKey</a>&gt;;
}</code></pre>

WebCrypto `SubtleCrypto` interface exposed on `webcrypto.subtle`.

<div class="vael-api-sublabel">Methods</div>

#### WebSubtleCrypto.digest

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>digest(algorithm: <span class="vael-tok-kw">string</span> | { name: <span class="vael-tok-kw">string</span> }, data: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a>&gt;;</code></pre>

Compute an unkeyed SHA-256, SHA-384, or SHA-512 digest.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>algorithm</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | { name: <span class="vael-tok-kw">string</span> }</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>data</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { webcrypto } from "node:crypto";

const bytes = new TextEncoder().encode("hello");
const sum = await webcrypto.subtle.digest("SHA-256", bytes);
console.log(sum.byteLength); // 32
```

#### WebSubtleCrypto.encrypt

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>encrypt(
  algorithm: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;,
  key: <a class="vael-type-link" href="#webcryptokey">WebCryptoKey</a>,
  data: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a>,
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a>&gt;;</code></pre>

Encrypt data using `key` and `algorithm`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>algorithm</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>key</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#webcryptokey">WebCryptoKey</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>data</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { webcrypto, type WebCryptoKey } from "node:crypto";

const key = (await webcrypto.subtle.generateKey({ name: "AES-GCM", length: 256 }, false, ["encrypt"])) as WebCryptoKey;
const iv = webcrypto.getRandomValues(new Uint8Array(12));
const ct = await webcrypto.subtle.encrypt({ name: "AES-GCM", iv }, key, new TextEncoder().encode("hi"));
console.log(ct.byteLength);
```

#### WebSubtleCrypto.decrypt

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>decrypt(
  algorithm: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;,
  key: <a class="vael-type-link" href="#webcryptokey">WebCryptoKey</a>,
  data: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a>,
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a>&gt;;</code></pre>

Decrypt data using `key` and `algorithm`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>algorithm</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>key</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#webcryptokey">WebCryptoKey</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>data</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { webcrypto, type WebCryptoKey } from "node:crypto";

const key = (await webcrypto.subtle.generateKey({ name: "AES-GCM", length: 256 }, false, ["encrypt", "decrypt"])) as WebCryptoKey;
const iv = webcrypto.getRandomValues(new Uint8Array(12));
const ct = await webcrypto.subtle.encrypt({ name: "AES-GCM", iv }, key, new TextEncoder().encode("hi"));
const pt = await webcrypto.subtle.decrypt({ name: "AES-GCM", iv }, key, ct);
console.log(new TextDecoder().decode(pt)); // "hi"
```

#### WebSubtleCrypto.sign

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>sign(
  algorithm: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;,
  key: <a class="vael-type-link" href="#webcryptokey">WebCryptoKey</a>,
  data: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a>,
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a>&gt;;</code></pre>

Generate a digital signature.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>algorithm</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>key</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#webcryptokey">WebCryptoKey</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>data</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { webcrypto, type WebCryptoKey } from "node:crypto";

const key = (await webcrypto.subtle.generateKey({ name: "HMAC", hash: "SHA-256" }, false, ["sign"])) as WebCryptoKey;
const sig = await webcrypto.subtle.sign("HMAC", key, new TextEncoder().encode("payload"));
console.log(sig.byteLength); // 32
```

#### WebSubtleCrypto.verify

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>verify(
  algorithm: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;,
  key: <a class="vael-type-link" href="#webcryptokey">WebCryptoKey</a>,
  signature: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a>,
  data: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a>,
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;;</code></pre>

Verify a digital signature.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>algorithm</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>key</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#webcryptokey">WebCryptoKey</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>signature</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>data</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">boolean</span>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { webcrypto, type WebCryptoKey } from "node:crypto";

const key = (await webcrypto.subtle.generateKey({ name: "HMAC", hash: "SHA-256" }, false, ["sign", "verify"])) as WebCryptoKey;
const msg = new TextEncoder().encode("payload");
const sig = await webcrypto.subtle.sign("HMAC", key, msg);
console.log(await webcrypto.subtle.verify("HMAC", key, sig, msg)); // true
```

#### WebSubtleCrypto.deriveBits

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>deriveBits(
  algorithm: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;,
  baseKey: <a class="vael-type-link" href="#webcryptokey">WebCryptoKey</a>,
  length?: <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span>,
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a>&gt;;</code></pre>

Derive raw bits from a base key.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>algorithm</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>baseKey</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#webcryptokey">WebCryptoKey</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>length</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">null</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { webcrypto } from "node:crypto";

const base = await webcrypto.subtle.importKey("raw", new TextEncoder().encode("pw"), "PBKDF2", false, ["deriveBits"]);
const bits = await webcrypto.subtle.deriveBits({ name: "PBKDF2", salt: new Uint8Array(16), iterations: 1000, hash: "SHA-256" }, base, 256);
console.log(bits.byteLength); // 32
```

#### WebSubtleCrypto.deriveKey

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>deriveKey(
  algorithm: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;,
  baseKey: <a class="vael-type-link" href="#webcryptokey">WebCryptoKey</a>,
  derivedKeyType: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;,
  extractable: <span class="vael-tok-kw">boolean</span>,
  keyUsages: <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[],
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#webcryptokey">WebCryptoKey</a>&gt;;</code></pre>

Derive a `WebCryptoKey` from a base key.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>algorithm</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>baseKey</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#webcryptokey">WebCryptoKey</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>derivedKeyType</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>extractable</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>keyUsages</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[]</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#webcryptokey">WebCryptoKey</a>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { webcrypto } from "node:crypto";

const base = await webcrypto.subtle.importKey("raw", new TextEncoder().encode("pw"), "PBKDF2", false, ["deriveKey"]);
const aesKey = await webcrypto.subtle.deriveKey({ name: "PBKDF2", salt: new Uint8Array(16), iterations: 1000, hash: "SHA-256" }, base, { name: "AES-GCM", length: 256 }, false, ["encrypt"]);
console.log(aesKey.type); // "secret"
```

#### WebSubtleCrypto.generateKey

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>generateKey(
  algorithm: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;,
  extractable: <span class="vael-tok-kw">boolean</span>,
  keyUsages: <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[],
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#webcryptokey">WebCryptoKey</a> | <a class="vael-type-link" href="#webcryptokeypair">WebCryptoKeyPair</a>&gt;;</code></pre>

Generate a symmetric key or asymmetric key pair.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>algorithm</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>extractable</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>keyUsages</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[]</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#webcryptokey">WebCryptoKey</a> | <a class="vael-type-link" href="#webcryptokeypair">WebCryptoKeyPair</a>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { webcrypto, type WebCryptoKey } from "node:crypto";

const key = (await webcrypto.subtle.generateKey({ name: "AES-GCM", length: 256 }, true, ["encrypt", "decrypt"])) as WebCryptoKey;
console.log(key.extractable); // true
```

#### WebSubtleCrypto.importKey

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>importKey(
  format: <span class="vael-tok-str">&quot;raw&quot;</span> | <span class="vael-tok-str">&quot;pkcs8&quot;</span> | <span class="vael-tok-str">&quot;spki&quot;</span> | <span class="vael-tok-str">&quot;jwk&quot;</span>,
  keyData: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a> | <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;,
  algorithm: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;,
  extractable: <span class="vael-tok-kw">boolean</span>,
  keyUsages: <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[],
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#webcryptokey">WebCryptoKey</a>&gt;;</code></pre>

Import raw, PKCS#8, SPKI, or JWK key material.
Raw HMAC imports accept SHA-1 for interoperability; SHA-1 HMAC JWK is not supported.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>format</code></td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;raw&quot;</span> | <span class="vael-tok-str">&quot;pkcs8&quot;</span> | <span class="vael-tok-str">&quot;spki&quot;</span> | <span class="vael-tok-str">&quot;jwk&quot;</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>keyData</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a> | <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>algorithm</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>extractable</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>keyUsages</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[]</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#webcryptokey">WebCryptoKey</a>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { randomBytes, webcrypto } from "node:crypto";

const key = await webcrypto.subtle.importKey("raw", randomBytes(32), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
console.log(key.type); // "secret"
```

#### WebSubtleCrypto.exportKey

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>exportKey(format: <span class="vael-tok-str">&quot;raw&quot;</span> | <span class="vael-tok-str">&quot;pkcs8&quot;</span> | <span class="vael-tok-str">&quot;spki&quot;</span>, key: <a class="vael-type-link" href="#webcryptokey">WebCryptoKey</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a>&gt;;
exportKey(format: <span class="vael-tok-str">&quot;jwk&quot;</span>, key: <a class="vael-type-link" href="#webcryptokey">WebCryptoKey</a>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;&gt;;</code></pre>

Export key material in raw, PKCS#8, SPKI, or JWK format.

Export key material in JWK format.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>format</code></td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;raw&quot;</span> | <span class="vael-tok-str">&quot;pkcs8&quot;</span> | <span class="vael-tok-str">&quot;spki&quot;</span> | <span class="vael-tok-str">&quot;jwk&quot;</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>key</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#webcryptokey">WebCryptoKey</a></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><ul class="vael-api-throws"><li><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a>&gt;</code></li><li><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;&gt;</code></li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { webcrypto, type WebCryptoKey } from "node:crypto";

const key = (await webcrypto.subtle.generateKey({ name: "AES-GCM", length: 256 }, true, ["encrypt"])) as WebCryptoKey;
const raw = await webcrypto.subtle.exportKey("raw", key);
console.log(raw.byteLength); // 32
```

```ts
import { webcrypto, type WebCryptoKey } from "node:crypto";

const key = (await webcrypto.subtle.generateKey({ name: "AES-GCM", length: 256 }, true, ["encrypt"])) as WebCryptoKey;
const jwk = await webcrypto.subtle.exportKey("jwk", key);
console.log(jwk.kty);
```

#### WebSubtleCrypto.wrapKey

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>wrapKey(format: <a class="vael-type-link" href="#webkeyformat">WebKeyFormat</a>, key: <a class="vael-type-link" href="#webcryptokey">WebCryptoKey</a>, wrappingKey: <a class="vael-type-link" href="#webcryptokey">WebCryptoKey</a>, algorithm: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a>&gt;;</code></pre>

Export and encrypt a key using a key with `wrapKey` usage.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>format</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#webkeyformat">WebKeyFormat</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>key</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#webcryptokey">WebCryptoKey</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>wrappingKey</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#webcryptokey">WebCryptoKey</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>algorithm</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { webcrypto, type WebCryptoKey } from "node:crypto";
const s = webcrypto.subtle;
const kek = await s.generateKey({ name: "AES-KW", length: 128 }, false, ["wrapKey"]) as WebCryptoKey;
const key = await s.generateKey({ name: "AES-GCM", length: 128 }, true, ["encrypt"]) as WebCryptoKey;
const wrapped = await s.wrapKey("raw", key, kek, "AES-KW");
```

#### WebSubtleCrypto.unwrapKey

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>unwrapKey(format: <a class="vael-type-link" href="#webkeyformat">WebKeyFormat</a>, wrappedKey: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a>, unwrappingKey: <a class="vael-type-link" href="#webcryptokey">WebCryptoKey</a>,
  algorithm: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;, unwrappedKeyAlgorithm: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;,
  extractable: <span class="vael-tok-kw">boolean</span>, keyUsages: <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[]): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#webcryptokey">WebCryptoKey</a>&gt;;</code></pre>

Decrypt and import a key using a key with `unwrapKey` usage.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>format</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#webkeyformat">WebKeyFormat</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>wrappedKey</code></td><td><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>unwrappingKey</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#webcryptokey">WebCryptoKey</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>algorithm</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>unwrappedKeyAlgorithm</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;</code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>extractable</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>keyUsages</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[]</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<a class="vael-type-link" href="#webcryptokey">WebCryptoKey</a>&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { webcrypto, type WebCryptoKey } from "node:crypto";
const s = webcrypto.subtle;
const kek = await s.generateKey({ name: "AES-KW", length: 128 }, false, ["wrapKey", "unwrapKey"]) as WebCryptoKey;
const key = await s.generateKey({ name: "AES-GCM", length: 128 }, true, ["encrypt"]) as WebCryptoKey;
const wrapped = await s.wrapKey("raw", key, kek, "AES-KW");
const restored = await s.unwrapKey("raw", wrapped, kek, "AES-KW", "AES-GCM", false, ["encrypt"]);
```

### WebCrypto

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> WebCrypto {
  <span class="vael-tok-kw">readonly</span> subtle: <a class="vael-type-link" href="#websubtlecrypto">WebSubtleCrypto</a>;
  getRandomValues&lt;T <span class="vael-tok-kw">extends</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a>&gt;(typedArray: T): T;
  randomUUID(): <span class="vael-tok-kw">string</span>;
}</code></pre>

Web Cryptography API object exposed as `crypto.webcrypto`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>subtle</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#websubtlecrypto">WebSubtleCrypto</a></code></td><td>Subtle cryptographic primitives interface.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

<div class="vael-api-sublabel">Methods</div>

#### WebCrypto.getRandomValues

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>getRandomValues&lt;T <span class="vael-tok-kw">extends</span> <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a>&gt;(typedArray: T): T;</code></pre>

Fill `typedArray` with cryptographically strong random values.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>typedArray</code></td><td><code class="vael-type-inline">T</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">T</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { webcrypto } from "node:crypto";

const buf = webcrypto.getRandomValues(new Uint8Array(16));
console.log(buf.byteLength); // 16
```

#### WebCrypto.randomUUID

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>randomUUID(): <span class="vael-tok-kw">string</span>;</code></pre>

Generate a random RFC 4122/9562 v4 UUID string.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { webcrypto } from "node:crypto";

console.log(webcrypto.randomUUID());
```

### KeyExportOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> KeyExportOptions {
  format?: <span class="vael-tok-str">&quot;pem&quot;</span> | <span class="vael-tok-str">&quot;der&quot;</span> | <span class="vael-tok-str">&quot;jwk&quot;</span> | <span class="vael-tok-str">&quot;buffer&quot;</span>;
  <span class="vael-tok-kw">type</span>?: <a class="vael-type-link" href="#asymmetrickeyencoding">AsymmetricKeyEncoding</a>;
  encoding?: <span class="vael-tok-kw">string</span>;
}</code></pre>

Unencrypted key export options.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>format</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;pem&quot;</span> | <span class="vael-tok-str">&quot;der&quot;</span> | <span class="vael-tok-str">&quot;jwk&quot;</span> | <span class="vael-tok-str">&quot;buffer&quot;</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>type</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#asymmetrickeyencoding">AsymmetricKeyEncoding</a></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>encoding</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr></tbody></table></div>

### Sign

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> Sign {
  update(data: <a class="vael-type-link" href="#binarylike">BinaryLike</a>, encoding?: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">this</span>;
  sign(key: <a class="vael-type-link" href="#signaturekey">SignatureKey</a>, encoding?: <span class="vael-tok-str">&quot;buffer&quot;</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>;
  sign(key: <a class="vael-type-link" href="#signaturekey">SignatureKey</a>, encoding: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span>;
}</code></pre>

Incremental signer; `sign()` finalizes the instance.

<div class="vael-api-sublabel">Methods</div>

#### Sign.update

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>update(data: <a class="vael-type-link" href="#binarylike">BinaryLike</a>, encoding?: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">this</span>;</code></pre>

Append message data.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>data</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#binarylike">BinaryLike</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>encoding</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createSign } from "node:crypto";
const signer = createSign("sha256").update("first").update("second");
```

#### Sign.sign

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>sign(key: <a class="vael-type-link" href="#signaturekey">SignatureKey</a>, encoding?: <span class="vael-tok-str">&quot;buffer&quot;</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a>;
sign(key: <a class="vael-type-link" href="#signaturekey">SignatureKey</a>, encoding: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">string</span>;</code></pre>

Return a signature as bytes.

Return the signature as an encoded string.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>key</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#signaturekey">SignatureKey</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>encoding</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-str">&quot;buffer&quot;</span> | <span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><ul class="vael-api-throws"><li><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a></code></li><li><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { createSign, generateKeyPairSync } from "node:crypto";
const { privateKey } = generateKeyPairSync("ec", { namedCurve: "P-256" });
const signature = createSign("sha256").update("hello").sign(privateKey);
```

```ts
import { createSign, generateKeyPairSync } from "node:crypto";
const { privateKey } = generateKeyPairSync("ec", { namedCurve: "P-256" });
const signature = createSign("sha256").update("hello").sign(privateKey, "base64");
```

### Verify

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> Verify {
  update(data: <a class="vael-type-link" href="#binarylike">BinaryLike</a>, encoding?: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">this</span>;
  verify(key: <a class="vael-type-link" href="#signaturekey">SignatureKey</a>, signature: <a class="vael-type-link" href="#binarylike">BinaryLike</a>, encoding?: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">boolean</span>;
}</code></pre>

Incremental verifier; `verify()` finalizes the instance.

<div class="vael-api-sublabel">Methods</div>

#### Verify.update

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>update(data: <a class="vael-type-link" href="#binarylike">BinaryLike</a>, encoding?: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">this</span>;</code></pre>

Append message data.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>data</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#binarylike">BinaryLike</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>encoding</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">this</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createVerify } from "node:crypto";
const verifier = createVerify("sha256").update("first").update("second");
```

#### Verify.verify

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span></div>
<pre class="vael-sig"><code>verify(key: <a class="vael-type-link" href="#signaturekey">SignatureKey</a>, signature: <a class="vael-type-link" href="#binarylike">BinaryLike</a>, encoding?: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">boolean</span>;</code></pre>

Check the signature against message data appended so far.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>key</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#signaturekey">SignatureKey</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>signature</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#binarylike">BinaryLike</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>encoding</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { createVerify, generateKeyPairSync, sign } from "node:crypto";
const { privateKey, publicKey } = generateKeyPairSync("ec", { namedCurve: "P-256" });
console.log(createVerify("sha256").update("hello").verify(publicKey, sign("sha256", "hello", privateKey)));
```

### KeyPairOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> KeyPairOptions {
  modulusLength?: <span class="vael-tok-kw">number</span>;
  publicExponent?: <span class="vael-tok-kw">number</span>;
  namedCurve?: <span class="vael-tok-kw">string</span>;
  hashAlgorithm?: <span class="vael-tok-kw">string</span>;
  mgf1HashAlgorithm?: <span class="vael-tok-kw">string</span>;
  saltLength?: <span class="vael-tok-kw">number</span>;
  publicKeyEncoding?: <a class="vael-type-link" href="#keyexportoptions">KeyExportOptions</a>;
  privateKeyEncoding?: <a class="vael-type-link" href="#keyexportoptions">KeyExportOptions</a>;
}</code></pre>

RSA generation accepts 2048–4096 bits; EC generation requires a named curve.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>modulusLength</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>publicExponent</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>namedCurve</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>hashAlgorithm</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>mgf1HashAlgorithm</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>saltLength</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>publicKeyEncoding</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#keyexportoptions">KeyExportOptions</a></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr><tr><td><code>privateKeyEncoding</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#keyexportoptions">KeyExportOptions</a></code></td><td><span class="vael-muted">—</span></td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.0</span></td></tr></tbody></table></div>

## Type Aliases

### DigestEncoding

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> DigestEncoding = <span class="vael-tok-str">&quot;hex&quot;</span> | <span class="vael-tok-str">&quot;base64&quot;</span> | <span class="vael-tok-str">&quot;base64url&quot;</span> | <span class="vael-tok-str">&quot;latin1&quot;</span> | <span class="vael-tok-str">&quot;binary&quot;</span>;</code></pre>

Supported digest output encodings.

### HmacAlgorithm

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> HmacAlgorithm = <span class="vael-tok-str">&quot;sha1&quot;</span> | <span class="vael-tok-str">&quot;sha256&quot;</span> | <span class="vael-tok-str">&quot;sha384&quot;</span> | <span class="vael-tok-str">&quot;sha512&quot;</span> | (<span class="vael-tok-kw">string</span> &amp; {});</code></pre>

HMAC algorithms. SHA-1 is available only for legacy MAC interoperability.

### WebCryptoHmacHash

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> WebCryptoHmacHash = <span class="vael-tok-str">&quot;SHA-1&quot;</span> | <span class="vael-tok-str">&quot;SHA-256&quot;</span> | <span class="vael-tok-str">&quot;SHA-384&quot;</span> | <span class="vael-tok-str">&quot;SHA-512&quot;</span>;</code></pre>

WebCrypto HMAC hashes. SHA-1 HMAC keys have no supported JWK representation.

### BinaryLike

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> BinaryLike = <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a>;</code></pre>

Binary or string input accepted by `Hash`, `Hmac`, and `pbkdf2Sync`.

### WebKeyFormat

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> WebKeyFormat = <span class="vael-tok-str">&quot;raw&quot;</span> | <span class="vael-tok-str">&quot;pkcs8&quot;</span> | <span class="vael-tok-str">&quot;spki&quot;</span> | <span class="vael-tok-str">&quot;jwk&quot;</span>;</code></pre>

Key encodings understood by SubtleCrypto.

### CryptoConstants

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> CryptoConstants = <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#readonlytype" target="_blank" rel="noopener">Readonly</a>&lt;<a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">number</span> | <span class="vael-tok-kw">string</span>&gt;&gt;;</code></pre>

Cryptographic constants exposed on `crypto.constants`.

### JsonWebKey

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> JsonWebKey = <a class="vael-type-link vael-type-ext" href="https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type" target="_blank" rel="noopener">Record</a>&lt;<span class="vael-tok-kw">string</span>, <span class="vael-tok-kw">unknown</span>&gt;;</code></pre>

JWK object with RFC 7517 member names.

### AsymmetricKeyEncoding

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> AsymmetricKeyEncoding = <span class="vael-tok-str">&quot;pkcs1&quot;</span> | <span class="vael-tok-str">&quot;pkcs8&quot;</span> | <span class="vael-tok-str">&quot;spki&quot;</span> | <span class="vael-tok-str">&quot;sec1&quot;</span>;</code></pre>

ASN.1 schema used for PEM or DER.

### AsymmetricKeyInput

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> AsymmetricKeyInput = <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a> | <a class="vael-type-link" href="#keyobject">KeyObject</a> | <a class="vael-type-link" href="#webcryptokey">WebCryptoKey</a> | {
  key: <span class="vael-tok-kw">string</span> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a> | <a class="vael-type-link" href="#keyobject">KeyObject</a> | <a class="vael-type-link" href="#webcryptokey">WebCryptoKey</a> | <a class="vael-type-link" href="#jsonwebkey">JsonWebKey</a>;
  format?: <span class="vael-tok-str">&quot;pem&quot;</span> | <span class="vael-tok-str">&quot;der&quot;</span> | <span class="vael-tok-str">&quot;jwk&quot;</span>;
  <span class="vael-tok-kw">type</span>?: <a class="vael-type-link" href="#asymmetrickeyencoding">AsymmetricKeyEncoding</a>;
};</code></pre>

Key handles and unencrypted PEM, DER or JWK options. DER requires `type`.

### SignatureKey

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> SignatureKey = <a class="vael-type-link" href="#asymmetrickeyinput">AsymmetricKeyInput</a> | (Extract&lt;<a class="vael-type-link" href="#asymmetrickeyinput">AsymmetricKeyInput</a>, { key: <span class="vael-tok-kw">unknown</span> }&gt; &amp; {
  padding?: <span class="vael-tok-kw">number</span>;
  saltLength?: <span class="vael-tok-kw">number</span>;
  dsaEncoding?: <span class="vael-tok-str">&quot;der&quot;</span> | <span class="vael-tok-str">&quot;ieee-p1363&quot;</span>;
});</code></pre>

Signature padding, PSS salt length, and ECDSA signature encoding.

### RsaEncryptionKey

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> RsaEncryptionKey = <a class="vael-type-link" href="#asymmetrickeyinput">AsymmetricKeyInput</a> | (Extract&lt;<a class="vael-type-link" href="#asymmetrickeyinput">AsymmetricKeyInput</a>, { key: <span class="vael-tok-kw">unknown</span> }&gt; &amp; {
  padding?: <span class="vael-tok-kw">number</span>;
  oaepHash?: <span class="vael-tok-kw">string</span>;
  oaepLabel?: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView" target="_blank" rel="noopener">ArrayBufferView</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer" target="_blank" rel="noopener">ArrayBuffer</a>;
});</code></pre>

RSA encryption padding and OAEP digest/label.

### KeyPairType

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> KeyPairType = <span class="vael-tok-str">&quot;rsa&quot;</span> | <span class="vael-tok-str">&quot;rsa-pss&quot;</span> | <span class="vael-tok-str">&quot;ec&quot;</span> | <span class="vael-tok-str">&quot;ed25519&quot;</span> | <span class="vael-tok-str">&quot;x25519&quot;</span>;</code></pre>

Algorithms supported for generating key pairs.

### GeneratedKey

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> GeneratedKey = <a class="vael-type-link" href="#keyobject">KeyObject</a> | <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array" target="_blank" rel="noopener">Uint8Array</a> | <span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#jsonwebkey">JsonWebKey</a>;</code></pre>

Generated key or encoded output when an encoding is requested.

## Constants

### webcrypto

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> webcrypto: <a class="vael-type-link" href="#webcrypto">WebCrypto</a>;</code></pre>

Web Cryptography API interface (`subtle`, `getRandomValues`, `randomUUID`).

### constants

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> constants: <a class="vael-type-link" href="#cryptoconstants">CryptoConstants</a>;</code></pre>

Cryptographic constants map.

## Default Export

### default export

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">default</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.0</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">const</span> _default: {
  <span class="vael-tok-cmt">/** Generate cryptographically strong random bytes. @since 0.0.0-alpha.0 */</span>
  randomBytes: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#randombytes">randomBytes</a>;
  <span class="vael-tok-cmt">/** Generate an RFC 4122/9562 v4 UUID string. @since 0.0.0-alpha.0 */</span>
  randomUUID: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#randomuuid">randomUUID</a>;
  <span class="vael-tok-cmt">/** Create an incremental hash object. @since 0.0.0-alpha.0 */</span>
  createHash: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#createhash">createHash</a>;
  <span class="vael-tok-cmt">/** Create an incremental HMAC object. @since 0.0.0-alpha.0 */</span>
  createHmac: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#createhmac">createHmac</a>;
  <span class="vael-tok-cmt">/** Derive a key using PBKDF2-HMAC. @since 0.0.0-alpha.0 */</span>
  pbkdf2Sync: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#pbkdf2sync">pbkdf2Sync</a>;
  <span class="vael-tok-cmt">/** Compare two equal-length buffers in constant time. @since 0.0.0-alpha.0 */</span>
  timingSafeEqual: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#timingsafeequal">timingSafeEqual</a>;
  <span class="vael-tok-cmt">/** Create a symmetric encryption cipher. @since 0.0.0-alpha.2 */</span>
  createCipheriv: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#createcipheriv">createCipheriv</a>;
  <span class="vael-tok-cmt">/** Create a symmetric decryption decipher. @since 0.0.0-alpha.2 */</span>
  createDecipheriv: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#createdecipheriv">createDecipheriv</a>;
  <span class="vael-tok-cmt">/** Synchronously derive a key using scrypt. @since 0.0.0-alpha.2 */</span>
  scryptSync: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#scryptsync">scryptSync</a>;
  <span class="vael-tok-cmt">/** Asynchronously derive a key using scrypt. @since 0.0.0-alpha.2 */</span>
  scrypt: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#scrypt">scrypt</a>;
  <span class="vael-tok-cmt">/** Synchronously derive a key using HKDF. @since 0.0.0-alpha.2 */</span>
  hkdfSync: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#hkdfsync">hkdfSync</a>;
  <span class="vael-tok-cmt">/** Asynchronously derive a key using HKDF. @since 0.0.0-alpha.2 */</span>
  hkdf: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#hkdf">hkdf</a>;
  <span class="vael-tok-cmt">/** Asynchronously derive a key using PBKDF2-HMAC. @since 0.0.0-alpha.2 */</span>
  pbkdf2: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#pbkdf2">pbkdf2</a>;
  <span class="vael-tok-cmt">/** Compute a one-shot cryptographic hash. @since 0.0.0-alpha.2 */</span>
  hash: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#hash">hash</a>;
  <span class="vael-tok-cmt">/** Generate a uniformly distributed random integer. @since 0.0.0-alpha.2 */</span>
  randomInt: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#randomint">randomInt</a>;
  <span class="vael-tok-cmt">/** Synchronously fill a buffer with random bytes. @since 0.0.0-alpha.2 */</span>
  randomFillSync: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#randomfillsync">randomFillSync</a>;
  <span class="vael-tok-cmt">/** Asynchronously fill a buffer with random bytes. @since 0.0.0-alpha.2 */</span>
  randomFill: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#randomfill">randomFill</a>;
  <span class="vael-tok-cmt">/** List supported hash algorithm names. @since 0.0.0-alpha.2 */</span>
  getHashes: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#gethashes">getHashes</a>;
  <span class="vael-tok-cmt">/** Web Cryptography API interface. @since 0.0.0-alpha.2 */</span>
  <span class="vael-tok-kw">readonly</span> webcrypto: <a class="vael-type-link" href="#webcrypto">WebCrypto</a>;
  <span class="vael-tok-cmt">/** Cryptographic constants. @since 0.0.0-alpha.2 */</span>
  <span class="vael-tok-kw">readonly</span> constants: <a class="vael-type-link" href="#cryptoconstants">CryptoConstants</a>;
  KeyObject: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#keyobject">KeyObject</a>;
  createSecretKey: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#createsecretkey">createSecretKey</a>;
  createPrivateKey: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#createprivatekey">createPrivateKey</a>;
  createPublicKey: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#createpublickey">createPublicKey</a>;
  createSign: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#createsign">createSign</a>;
  createVerify: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#createverify">createVerify</a>;
  sign: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#sign">sign</a>;
  verify: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#verify">verify</a>;
  generateKeyPairSync: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#generatekeypairsync">generateKeyPairSync</a>;
  generateKeyPair: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#generatekeypair">generateKeyPair</a>;
  diffieHellman: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#diffiehellman">diffieHellman</a>;
  publicEncrypt: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#publicencrypt">publicEncrypt</a>;
  privateDecrypt: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#privatedecrypt">privateDecrypt</a>;
};
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">default</span> _default;</code></pre>

Default export object providing all `node:crypto` functions.
