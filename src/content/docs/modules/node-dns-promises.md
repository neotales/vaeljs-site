---
title: "node:dns/promises"
description: "Node-compatible promise-based DNS resolution and `Resolver` APIs (`node:dns/promises`)."
---

Node-compatible promise-based DNS resolution and `Resolver` APIs
(`node:dns/promises`).

Available in `vjs` only (not available in `vjs-lite`). Enabled by default
unless `--no-node-compat` is passed.

<div class="vael-api-header-card">
  <div class="vael-api-header-row">
    <span class="vael-api-spec"><code>import ... from "node:dns/promises"</code></span>
    <div class="vael-api-pills"><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span> <span class="vael-pill vael-pill-v8">vjs (V8)</span></div>
  </div>
  <div class="vael-api-feature"><strong>Cargo feature:</strong> <code>node-compat</code> (enabled by default in <code>vjs</code>; absent in <code>vjs-lite</code>; disable with <code>--no-node-compat</code>)</div>

</div>

## Example

```ts
import { lookup, resolve4 } from "node:dns/promises";

const entry = await lookup("localhost");
console.log(entry.address, entry.family);
```

<div class="vael-api-toc">
<div class="vael-api-toc-title">API Symbols</div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Functions (19)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#getdefaultresultorder"><div class="vael-api-toc-name"><code>getDefaultResultOrder</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Return the default result ordering used by <code>lookup()</code>.</div></a>
<a class="vael-api-toc-item" href="#setdefaultresultorder"><div class="vael-api-toc-name"><code>setDefaultResultOrder</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Set the default result ordering used by <code>lookup()</code>.</div></a>
<a class="vael-api-toc-item" href="#getservers"><div class="vael-api-toc-name"><code>getServers</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Return the array of configured DNS server IP strings.</div></a>
<a class="vael-api-toc-item" href="#setservers"><div class="vael-api-toc-name"><code>setServers</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Replace the array of configured DNS server IP strings.</div></a>
<a class="vael-api-toc-item" href="#lookup"><div class="vael-api-toc-name"><code>lookup</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Resolve <code>hostname</code> into all matching addresses via OS <code>getaddrinfo</code>.</div></a>
<a class="vael-api-toc-item" href="#lookupservice"><div class="vael-api-toc-name"><code>lookupService</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Reverse-resolve <code>(address, port)</code> to <code>{ hostname, service }</code> via OS <code>getnameinfo</code>.</div></a>
<a class="vael-api-toc-item" href="#resolve"><div class="vael-api-toc-name"><code>resolve</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Resolve DNS records of <code>rrtype</code> (default <code>&quot;A&quot;</code>) for <code>hostname</code>.</div></a>
<a class="vael-api-toc-item" href="#resolve4"><div class="vael-api-toc-name"><code>resolve4</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Resolve IPv4 (<code>A</code>) records for <code>hostname</code>.</div></a>
<a class="vael-api-toc-item" href="#resolve6"><div class="vael-api-toc-name"><code>resolve6</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Resolve IPv6 (<code>AAAA</code>) records for <code>hostname</code>.</div></a>
<a class="vael-api-toc-item" href="#resolveany"><div class="vael-api-toc-name"><code>resolveAny</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Resolve <code>ANY</code> records for <code>hostname</code>.</div></a>
<a class="vael-api-toc-item" href="#resolvecname"><div class="vael-api-toc-name"><code>resolveCname</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Resolve <code>CNAME</code> records for <code>hostname</code>.</div></a>
<a class="vael-api-toc-item" href="#resolvemx"><div class="vael-api-toc-name"><code>resolveMx</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Resolve <code>MX</code> records for <code>hostname</code>.</div></a>
<a class="vael-api-toc-item" href="#resolvenaptr"><div class="vael-api-toc-name"><code>resolveNaptr</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Resolve <code>NAPTR</code> records for <code>hostname</code>.</div></a>
<a class="vael-api-toc-item" href="#resolvens"><div class="vael-api-toc-name"><code>resolveNs</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Resolve <code>NS</code> records for <code>hostname</code>.</div></a>
<a class="vael-api-toc-item" href="#resolveptr"><div class="vael-api-toc-name"><code>resolvePtr</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Resolve <code>PTR</code> records for <code>hostname</code>.</div></a>
<a class="vael-api-toc-item" href="#resolvesoa"><div class="vael-api-toc-name"><code>resolveSoa</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Resolve <code>SOA</code> record for <code>hostname</code>.</div></a>
<a class="vael-api-toc-item" href="#resolvesrv"><div class="vael-api-toc-name"><code>resolveSrv</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Resolve <code>SRV</code> records for <code>hostname</code>.</div></a>
<a class="vael-api-toc-item" href="#resolvetxt"><div class="vael-api-toc-name"><code>resolveTxt</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Resolve <code>TXT</code> records for <code>hostname</code>.</div></a>
<a class="vael-api-toc-item" href="#reverse"><div class="vael-api-toc-name"><code>reverse</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Reverse-resolve IP address <code>ip</code> to hostnames.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Classes (1)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#resolver"><div class="vael-api-toc-name"><code>Resolver</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Independent promise-based DNS resolver instance.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Constants (28)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#addrconfig"><div class="vael-api-toc-name"><code>ADDRCONFIG</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc"><code>getaddrinfo</code> hint flag limiting results to configured address families.</div></a>
<a class="vael-api-toc-item" href="#all"><div class="vael-api-toc-name"><code>ALL</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc"><code>getaddrinfo</code> hint flag returning both IPv4-mapped and IPv6 addresses.</div></a>
<a class="vael-api-toc-item" href="#v4mapped"><div class="vael-api-toc-name"><code>V4MAPPED</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc"><code>getaddrinfo</code> hint flag returning IPv4-mapped IPv6 addresses when no native IPv6 exists.</div></a>
<a class="vael-api-toc-item" href="#badfamily"><div class="vael-api-toc-name"><code>BADFAMILY</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">DNS error code: address family not supported.</div></a>
<a class="vael-api-toc-item" href="#badflags"><div class="vael-api-toc-name"><code>BADFLAGS</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">DNS error code: invalid flags passed to query.</div></a>
<a class="vael-api-toc-item" href="#badhints"><div class="vael-api-toc-name"><code>BADHINTS</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">DNS error code: invalid hints value.</div></a>
<a class="vael-api-toc-item" href="#badname"><div class="vael-api-toc-name"><code>BADNAME</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">DNS error code: malformed hostname.</div></a>
<a class="vael-api-toc-item" href="#badquery"><div class="vael-api-toc-name"><code>BADQUERY</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">DNS error code: malformed DNS query.</div></a>
<a class="vael-api-toc-item" href="#badresp"><div class="vael-api-toc-name"><code>BADRESP</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">DNS error code: malformed DNS reply.</div></a>
<a class="vael-api-toc-item" href="#badstr"><div class="vael-api-toc-name"><code>BADSTR</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">DNS error code: malformed IP string.</div></a>
<a class="vael-api-toc-item" href="#cancelled"><div class="vael-api-toc-name"><code>CANCELLED</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">DNS error code: query cancelled.</div></a>
<a class="vael-api-toc-item" href="#connrefused"><div class="vael-api-toc-name"><code>CONNREFUSED</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">DNS error code: could not contact DNS servers.</div></a>
<a class="vael-api-toc-item" href="#destruction"><div class="vael-api-toc-name"><code>DESTRUCTION</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">DNS error code: channel is being destroyed.</div></a>
<a class="vael-api-toc-item" href="#eof"><div class="vael-api-toc-name"><code>EOF</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">DNS error code: end of file.</div></a>
<a class="vael-api-toc-item" href="#file"><div class="vael-api-toc-name"><code>FILE</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">DNS error code: error reading configuration file.</div></a>
<a class="vael-api-toc-item" href="#formerr"><div class="vael-api-toc-name"><code>FORMERR</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">DNS error code: DNS server reports query format error.</div></a>
<a class="vael-api-toc-item" href="#loadiphlpapi"><div class="vael-api-toc-name"><code>LOADIPHLPAPI</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">DNS error code: error loading <code>iphlpapi.dll</code> on Windows.</div></a>
<a class="vael-api-toc-item" href="#nodata"><div class="vael-api-toc-name"><code>NODATA</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">DNS error code: DNS server returned no data.</div></a>
<a class="vael-api-toc-item" href="#nomem"><div class="vael-api-toc-name"><code>NOMEM</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">DNS error code: out of memory.</div></a>
<a class="vael-api-toc-item" href="#noname"><div class="vael-api-toc-name"><code>NONAME</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">DNS error code: non-existent host name.</div></a>
<a class="vael-api-toc-item" href="#notfound"><div class="vael-api-toc-name"><code>NOTFOUND</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">DNS error code: domain name not found (<code>ENOTFOUND</code>).</div></a>
<a class="vael-api-toc-item" href="#notimp"><div class="vael-api-toc-name"><code>NOTIMP</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">DNS error code: DNS server does not implement requested operation.</div></a>
<a class="vael-api-toc-item" href="#notinitialized"><div class="vael-api-toc-name"><code>NOTINITIALIZED</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">DNS error code: resolver library not initialized.</div></a>
<a class="vael-api-toc-item" href="#refused"><div class="vael-api-toc-name"><code>REFUSED</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">DNS error code: DNS server refused query.</div></a>
<a class="vael-api-toc-item" href="#servfail"><div class="vael-api-toc-name"><code>SERVFAIL</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">DNS error code: DNS server returned general failure.</div></a>
<a class="vael-api-toc-item" href="#timeout"><div class="vael-api-toc-name"><code>TIMEOUT</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">DNS error code: timeout contacting DNS servers.</div></a>
<a class="vael-api-toc-item" href="#addrgetnetworkparams"><div class="vael-api-toc-name"><code>ADDRGETNETWORKPARAMS</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">DNS error code: error finding network parameters on Windows.</div></a>
<a class="vael-api-toc-item" href="#promises"><div class="vael-api-toc-name"><code>promises</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Self-reference to the <code>node:dns/promises</code> namespace.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Default Export (1)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#default-export-1"><div class="vael-api-toc-name"><code>default export</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Default export object providing the <code>node:dns/promises</code> API.</div></a>
</div></div>
</div>

## Functions

### getDefaultResultOrder

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> getDefaultResultOrder(): import(<span class="vael-tok-str">&quot;node:dns&quot;</span>).ResultOrder;</code></pre>

Return the default result ordering used by `lookup()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline">import(<span class="vael-tok-str">&quot;node:dns&quot;</span>).ResultOrder</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { getDefaultResultOrder } from "node:dns/promises";

console.log(getDefaultResultOrder());
```

### setDefaultResultOrder

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> setDefaultResultOrder(order: import(<span class="vael-tok-str">&quot;node:dns&quot;</span>).ResultOrder): <span class="vael-tok-kw">void</span>;</code></pre>

Set the default result ordering used by `lookup()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>order</code></td><td><code class="vael-type-inline">import(<span class="vael-tok-str">&quot;node:dns&quot;</span>).ResultOrder</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { setDefaultResultOrder } from "node:dns/promises";

setDefaultResultOrder("verbatim");
```

### getServers

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> getServers(): <span class="vael-tok-kw">string</span>[];</code></pre>

Return the array of configured DNS server IP strings.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span>[]</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { getServers } from "node:dns/promises";

console.log(getServers());
```

### setServers

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> setServers(servers: <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[]): <span class="vael-tok-kw">void</span>;</code></pre>

Replace the array of configured DNS server IP strings.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>servers</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[]</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { setServers } from "node:dns/promises";

setServers(["1.1.1.1", "8.8.8.8"]);
```

### lookup

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> lookup(
  hostname: <span class="vael-tok-kw">string</span>,
  options: import(<span class="vael-tok-str">&quot;node:dns&quot;</span>).LookupOptions &amp; { all: <span class="vael-tok-kw">true</span> },
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;import(<span class="vael-tok-str">&quot;node:dns&quot;</span>).LookupAddress[]&gt;;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> lookup(
  hostname: <span class="vael-tok-kw">string</span>,
  options?: <span class="vael-tok-kw">number</span> | import(<span class="vael-tok-str">&quot;node:dns&quot;</span>).LookupOptions,
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;import(<span class="vael-tok-str">&quot;node:dns&quot;</span>).LookupAddress&gt;;</code></pre>

Resolve `hostname` into all matching addresses via OS `getaddrinfo`.

Resolve `hostname` into the first matching `{ address, family }` via OS `getaddrinfo`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>hostname</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Hostname or IP literal.</td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">import(<span class="vael-tok-str">&quot;node:dns&quot;</span>).LookupOptions &amp; { all: <span class="vael-tok-kw">true</span> } | <span class="vael-tok-kw">number</span> | import(<span class="vael-tok-str">&quot;node:dns&quot;</span>).LookupOptions</code></td><td>Lookup options with <code>all: true</code>.<br><br>Optional family integer or <code>LookupOptions</code>.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><ul class="vael-api-throws"><li><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;import(<span class="vael-tok-str">&quot;node:dns&quot;</span>).LookupAddress[]&gt;</code> — Promise resolving to an array of <code>LookupAddress</code> objects.</li><li><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;import(<span class="vael-tok-str">&quot;node:dns&quot;</span>).LookupAddress&gt;</code> — Promise resolving to a <code>LookupAddress</code>.</li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { lookup } from "node:dns/promises";

const addresses = await lookup("localhost", { all: true });
console.log(addresses);
```

```ts
import { lookup } from "node:dns/promises";

const { address, family } = await lookup("localhost", 4);
console.log(address, family);
```

### lookupService

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> lookupService(
  address: <span class="vael-tok-kw">string</span>,
  port: <span class="vael-tok-kw">number</span>,
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;{ hostname: <span class="vael-tok-kw">string</span>; service: <span class="vael-tok-kw">string</span> }&gt;;</code></pre>

Reverse-resolve `(address, port)` to `{ hostname, service }` via OS `getnameinfo`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>address</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>IPv4 or IPv6 address string.</td></tr><tr><td><code>port</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Numeric port (<code>0..=65535</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;{ hostname: <span class="vael-tok-kw">string</span>; service: <span class="vael-tok-kw">string</span> }&gt;</code> — Promise resolving to <code>{ hostname, service }</code>.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { lookupService } from "node:dns/promises";

const info = await lookupService("127.0.0.1", 80);
console.log(info.hostname, info.service);
```

### resolve

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> resolve(hostname: <span class="vael-tok-kw">string</span>, rrtype?: <span class="vael-tok-kw">string</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;;</code></pre>

Resolve DNS records of `rrtype` (default `"A"`) for `hostname`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>hostname</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>rrtype</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;</code></div></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { resolve } from "node:dns/promises";

console.log(await resolve("example.com"));
```

```ts
import { resolve } from "node:dns/promises";

console.log(await resolve("example.com", "TXT"));
```

### resolve4

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> resolve4(hostname: <span class="vael-tok-kw">string</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span>[]&gt;;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> resolve4(
  hostname: <span class="vael-tok-kw">string</span>,
  options: import(<span class="vael-tok-str">&quot;node:dns&quot;</span>).ResolveOptions &amp; { ttl: <span class="vael-tok-kw">true</span> },
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;import(<span class="vael-tok-str">&quot;node:dns&quot;</span>).RecordWithTtl[]&gt;;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> resolve4(
  hostname: <span class="vael-tok-kw">string</span>,
  options?: import(<span class="vael-tok-str">&quot;node:dns&quot;</span>).ResolveOptions,
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span>[] | import(<span class="vael-tok-str">&quot;node:dns&quot;</span>).RecordWithTtl[]&gt;;</code></pre>

Resolve IPv4 (`A`) records for `hostname`.

Resolve IPv4 (`A`) records with TTL metadata when `options.ttl` is `true`.

Resolve IPv4 (`A`) records with options for `hostname`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>hostname</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">import(<span class="vael-tok-str">&quot;node:dns&quot;</span>).ResolveOptions &amp; { ttl: <span class="vael-tok-kw">true</span> } | import(<span class="vael-tok-str">&quot;node:dns&quot;</span>).ResolveOptions</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><ul class="vael-api-throws"><li><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span>[]&gt;</code></li><li><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;import(<span class="vael-tok-str">&quot;node:dns&quot;</span>).RecordWithTtl[]&gt;</code></li><li><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span>[] | import(<span class="vael-tok-str">&quot;node:dns&quot;</span>).RecordWithTtl[]&gt;</code></li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { resolve4 } from "node:dns/promises";

console.log(await resolve4("example.com"));
```

```ts
import { resolve4 } from "node:dns/promises";

console.log(await resolve4("example.com", { ttl: true }));
```

### resolve6

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> resolve6(hostname: <span class="vael-tok-kw">string</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span>[]&gt;;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> resolve6(
  hostname: <span class="vael-tok-kw">string</span>,
  options: import(<span class="vael-tok-str">&quot;node:dns&quot;</span>).ResolveOptions &amp; { ttl: <span class="vael-tok-kw">true</span> },
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;import(<span class="vael-tok-str">&quot;node:dns&quot;</span>).RecordWithTtl[]&gt;;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> resolve6(
  hostname: <span class="vael-tok-kw">string</span>,
  options?: import(<span class="vael-tok-str">&quot;node:dns&quot;</span>).ResolveOptions,
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span>[] | import(<span class="vael-tok-str">&quot;node:dns&quot;</span>).RecordWithTtl[]&gt;;</code></pre>

Resolve IPv6 (`AAAA`) records for `hostname`.

Resolve IPv6 (`AAAA`) records with TTL metadata when `options.ttl` is `true`.

Resolve IPv6 (`AAAA`) records with options for `hostname`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>hostname</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">import(<span class="vael-tok-str">&quot;node:dns&quot;</span>).ResolveOptions &amp; { ttl: <span class="vael-tok-kw">true</span> } | import(<span class="vael-tok-str">&quot;node:dns&quot;</span>).ResolveOptions</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><ul class="vael-api-throws"><li><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span>[]&gt;</code></li><li><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;import(<span class="vael-tok-str">&quot;node:dns&quot;</span>).RecordWithTtl[]&gt;</code></li><li><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span>[] | import(<span class="vael-tok-str">&quot;node:dns&quot;</span>).RecordWithTtl[]&gt;</code></li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { resolve6 } from "node:dns/promises";

console.log(await resolve6("example.com"));
```

```ts
import { resolve6 } from "node:dns/promises";

console.log(await resolve6("example.com", { ttl: true }));
```

### resolveAny

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> resolveAny(hostname: <span class="vael-tok-kw">string</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;import(<span class="vael-tok-str">&quot;node:dns&quot;</span>).AnyRecord[]&gt;;</code></pre>

Resolve `ANY` records for `hostname`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>hostname</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;import(<span class="vael-tok-str">&quot;node:dns&quot;</span>).AnyRecord[]&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { resolveAny } from "node:dns/promises";

console.log(await resolveAny("example.com"));
```

### resolveCname

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> resolveCname(hostname: <span class="vael-tok-kw">string</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span>[]&gt;;</code></pre>

Resolve `CNAME` records for `hostname`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>hostname</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span>[]&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { resolveCname } from "node:dns/promises";

console.log(await resolveCname("www.example.com"));
```

### resolveMx

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> resolveMx(hostname: <span class="vael-tok-kw">string</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;import(<span class="vael-tok-str">&quot;node:dns&quot;</span>).MxRecord[]&gt;;</code></pre>

Resolve `MX` records for `hostname`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>hostname</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;import(<span class="vael-tok-str">&quot;node:dns&quot;</span>).MxRecord[]&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { resolveMx } from "node:dns/promises";

console.log(await resolveMx("example.com"));
```

### resolveNaptr

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> resolveNaptr(hostname: <span class="vael-tok-kw">string</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;import(<span class="vael-tok-str">&quot;node:dns&quot;</span>).NaptrRecord[]&gt;;</code></pre>

Resolve `NAPTR` records for `hostname`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>hostname</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;import(<span class="vael-tok-str">&quot;node:dns&quot;</span>).NaptrRecord[]&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { resolveNaptr } from "node:dns/promises";

console.log(await resolveNaptr("example.com"));
```

### resolveNs

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> resolveNs(hostname: <span class="vael-tok-kw">string</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span>[]&gt;;</code></pre>

Resolve `NS` records for `hostname`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>hostname</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span>[]&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { resolveNs } from "node:dns/promises";

console.log(await resolveNs("example.com"));
```

### resolvePtr

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> resolvePtr(hostname: <span class="vael-tok-kw">string</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span>[]&gt;;</code></pre>

Resolve `PTR` records for `hostname`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>hostname</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span>[]&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { resolvePtr } from "node:dns/promises";

console.log(await resolvePtr("1.0.0.127.in-addr.arpa"));
```

### resolveSoa

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> resolveSoa(hostname: <span class="vael-tok-kw">string</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;import(<span class="vael-tok-str">&quot;node:dns&quot;</span>).SoaRecord&gt;;</code></pre>

Resolve `SOA` record for `hostname`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>hostname</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;import(<span class="vael-tok-str">&quot;node:dns&quot;</span>).SoaRecord&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { resolveSoa } from "node:dns/promises";

const soa = await resolveSoa("example.com");
console.log(soa.nsname, soa.serial);
```

### resolveSrv

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> resolveSrv(hostname: <span class="vael-tok-kw">string</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;import(<span class="vael-tok-str">&quot;node:dns&quot;</span>).SrvRecord[]&gt;;</code></pre>

Resolve `SRV` records for `hostname`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>hostname</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;import(<span class="vael-tok-str">&quot;node:dns&quot;</span>).SrvRecord[]&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { resolveSrv } from "node:dns/promises";

console.log(await resolveSrv("_xmpp._tcp.example.com"));
```

### resolveTxt

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> resolveTxt(hostname: <span class="vael-tok-kw">string</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span>[][]&gt;;</code></pre>

Resolve `TXT` records for `hostname`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>hostname</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span>[][]&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { resolveTxt } from "node:dns/promises";

console.log(await resolveTxt("example.com"));
```

### reverse

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> reverse(ip: <span class="vael-tok-kw">string</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span>[]&gt;;</code></pre>

Reverse-resolve IP address `ip` to hostnames.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>ip</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span>[]&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { reverse } from "node:dns/promises";

console.log(await reverse("127.0.0.1"));
```

## Classes

### Resolver

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> Resolver {
  <span class="vael-tok-kw">constructor</span>(options?: import(<span class="vael-tok-str">&quot;node:dns&quot;</span>).ResolverOptions);
  cancel(): <span class="vael-tok-kw">void</span>;
  getServers(): <span class="vael-tok-kw">string</span>[];
  setServers(servers: <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[]): <span class="vael-tok-kw">void</span>;
  setLocalAddress(ipv4?: <span class="vael-tok-kw">string</span>, ipv6?: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">void</span>;
  resolve(hostname: <span class="vael-tok-kw">string</span>, rrtype?: <span class="vael-tok-kw">string</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;;
  resolve4(hostname: <span class="vael-tok-kw">string</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span>[]&gt;;
  resolve4(
      hostname: <span class="vael-tok-kw">string</span>,
      options: import(<span class="vael-tok-str">&quot;node:dns&quot;</span>).ResolveOptions &amp; { ttl: <span class="vael-tok-kw">true</span> },
    ): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;import(<span class="vael-tok-str">&quot;node:dns&quot;</span>).RecordWithTtl[]&gt;;
  resolve4(
      hostname: <span class="vael-tok-kw">string</span>,
      options?: import(<span class="vael-tok-str">&quot;node:dns&quot;</span>).ResolveOptions,
    ): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span>[] | import(<span class="vael-tok-str">&quot;node:dns&quot;</span>).RecordWithTtl[]&gt;;
  resolve6(hostname: <span class="vael-tok-kw">string</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span>[]&gt;;
  resolve6(
      hostname: <span class="vael-tok-kw">string</span>,
      options: import(<span class="vael-tok-str">&quot;node:dns&quot;</span>).ResolveOptions &amp; { ttl: <span class="vael-tok-kw">true</span> },
    ): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;import(<span class="vael-tok-str">&quot;node:dns&quot;</span>).RecordWithTtl[]&gt;;
  resolve6(
      hostname: <span class="vael-tok-kw">string</span>,
      options?: import(<span class="vael-tok-str">&quot;node:dns&quot;</span>).ResolveOptions,
    ): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span>[] | import(<span class="vael-tok-str">&quot;node:dns&quot;</span>).RecordWithTtl[]&gt;;
  resolveAny(hostname: <span class="vael-tok-kw">string</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;import(<span class="vael-tok-str">&quot;node:dns&quot;</span>).AnyRecord[]&gt;;
  resolveCname(hostname: <span class="vael-tok-kw">string</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span>[]&gt;;
  resolveMx(hostname: <span class="vael-tok-kw">string</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;import(<span class="vael-tok-str">&quot;node:dns&quot;</span>).MxRecord[]&gt;;
  resolveNaptr(hostname: <span class="vael-tok-kw">string</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;import(<span class="vael-tok-str">&quot;node:dns&quot;</span>).NaptrRecord[]&gt;;
  resolveNs(hostname: <span class="vael-tok-kw">string</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span>[]&gt;;
  resolvePtr(hostname: <span class="vael-tok-kw">string</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span>[]&gt;;
  resolveSoa(hostname: <span class="vael-tok-kw">string</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;import(<span class="vael-tok-str">&quot;node:dns&quot;</span>).SoaRecord&gt;;
  resolveSrv(hostname: <span class="vael-tok-kw">string</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;import(<span class="vael-tok-str">&quot;node:dns&quot;</span>).SrvRecord[]&gt;;
  resolveTxt(hostname: <span class="vael-tok-kw">string</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span>[][]&gt;;
  reverse(ip: <span class="vael-tok-kw">string</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span>[]&gt;;
}</code></pre>

Independent promise-based DNS resolver instance.

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code><span class="vael-tok-kw">constructor</span>(options?: import(<span class="vael-tok-str">&quot;node:dns&quot;</span>).ResolverOptions);</code></pre>

Construct a promise-based DNS `Resolver`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">import(<span class="vael-tok-str">&quot;node:dns&quot;</span>).ResolverOptions</code></td><td>Optional timeout and retry configuration.</td></tr></tbody></table></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Resolver } from "node:dns/promises";

const resolver = new Resolver({ timeout: 2000, tries: 2 });
resolver.setServers(["1.1.1.1"]);
```

<div class="vael-api-sublabel">Methods</div>

#### Resolver.cancel

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>cancel(): <span class="vael-tok-kw">void</span>;</code></pre>

Cancel all outstanding DNS queries on this resolver.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Resolver } from "node:dns/promises";

const resolver = new Resolver();
const query = resolver.resolve4("example.com").catch(() => []);
resolver.cancel();
await query;
```

#### Resolver.getServers

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>getServers(): <span class="vael-tok-kw">string</span>[];</code></pre>

Return the list of configured DNS server IP addresses.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span>[]</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Resolver } from "node:dns/promises";

const resolver = new Resolver();
console.log(resolver.getServers());
```

#### Resolver.setServers

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>setServers(servers: <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[]): <span class="vael-tok-kw">void</span>;</code></pre>

Set the DNS server IP addresses used by this resolver.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>servers</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[]</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Resolver } from "node:dns/promises";

const resolver = new Resolver();
resolver.setServers(["8.8.8.8", "1.1.1.1"]);
```

#### Resolver.setLocalAddress

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>setLocalAddress(ipv4?: <span class="vael-tok-kw">string</span>, ipv6?: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Set local source IPv4/IPv6 addresses for outgoing DNS queries.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>ipv4</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>ipv6</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Resolver } from "node:dns/promises";

const resolver = new Resolver();
resolver.setLocalAddress("0.0.0.0");
```

#### Resolver.resolve

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>resolve(hostname: <span class="vael-tok-kw">string</span>, rrtype?: <span class="vael-tok-kw">string</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;;</code></pre>

Resolve DNS records of `rrtype` (default `"A"`) for `hostname`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>hostname</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>rrtype</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">unknown</span>&gt;</code></div></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { Resolver } from "node:dns/promises";

const resolver = new Resolver();
console.log(await resolver.resolve("example.com"));
```

```ts
import { Resolver } from "node:dns/promises";

const resolver = new Resolver();
console.log(await resolver.resolve("example.com", "MX"));
```

#### Resolver.resolve4

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>resolve4(hostname: <span class="vael-tok-kw">string</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span>[]&gt;;
resolve4(
  hostname: <span class="vael-tok-kw">string</span>,
  options: import(<span class="vael-tok-str">&quot;node:dns&quot;</span>).ResolveOptions &amp; { ttl: <span class="vael-tok-kw">true</span> },
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;import(<span class="vael-tok-str">&quot;node:dns&quot;</span>).RecordWithTtl[]&gt;;
resolve4(
  hostname: <span class="vael-tok-kw">string</span>,
  options?: import(<span class="vael-tok-str">&quot;node:dns&quot;</span>).ResolveOptions,
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span>[] | import(<span class="vael-tok-str">&quot;node:dns&quot;</span>).RecordWithTtl[]&gt;;</code></pre>

Resolve IPv4 (`A`) records for `hostname`.

Resolve IPv4 (`A`) records with TTL metadata when `options.ttl` is `true`.

Resolve IPv4 (`A`) records with options for `hostname`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>hostname</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">import(<span class="vael-tok-str">&quot;node:dns&quot;</span>).ResolveOptions &amp; { ttl: <span class="vael-tok-kw">true</span> } | import(<span class="vael-tok-str">&quot;node:dns&quot;</span>).ResolveOptions</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><ul class="vael-api-throws"><li><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span>[]&gt;</code></li><li><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;import(<span class="vael-tok-str">&quot;node:dns&quot;</span>).RecordWithTtl[]&gt;</code></li><li><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span>[] | import(<span class="vael-tok-str">&quot;node:dns&quot;</span>).RecordWithTtl[]&gt;</code></li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { Resolver } from "node:dns/promises";

const resolver = new Resolver();
const ips = await resolver.resolve4("example.com");
console.log(ips);
```

```ts
import { Resolver } from "node:dns/promises";

const resolver = new Resolver();
const records = await resolver.resolve4("example.com", { ttl: true });
console.log(records);
```

#### Resolver.resolve6

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>resolve6(hostname: <span class="vael-tok-kw">string</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span>[]&gt;;
resolve6(
  hostname: <span class="vael-tok-kw">string</span>,
  options: import(<span class="vael-tok-str">&quot;node:dns&quot;</span>).ResolveOptions &amp; { ttl: <span class="vael-tok-kw">true</span> },
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;import(<span class="vael-tok-str">&quot;node:dns&quot;</span>).RecordWithTtl[]&gt;;
resolve6(
  hostname: <span class="vael-tok-kw">string</span>,
  options?: import(<span class="vael-tok-str">&quot;node:dns&quot;</span>).ResolveOptions,
): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span>[] | import(<span class="vael-tok-str">&quot;node:dns&quot;</span>).RecordWithTtl[]&gt;;</code></pre>

Resolve IPv6 (`AAAA`) records for `hostname`.

Resolve IPv6 (`AAAA`) records with TTL metadata when `options.ttl` is `true`.

Resolve IPv6 (`AAAA`) records with options for `hostname`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>hostname</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline">import(<span class="vael-tok-str">&quot;node:dns&quot;</span>).ResolveOptions &amp; { ttl: <span class="vael-tok-kw">true</span> } | import(<span class="vael-tok-str">&quot;node:dns&quot;</span>).ResolveOptions</code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><ul class="vael-api-throws"><li><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span>[]&gt;</code></li><li><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;import(<span class="vael-tok-str">&quot;node:dns&quot;</span>).RecordWithTtl[]&gt;</code></li><li><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span>[] | import(<span class="vael-tok-str">&quot;node:dns&quot;</span>).RecordWithTtl[]&gt;</code></li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { Resolver } from "node:dns/promises";

const resolver = new Resolver();
const ips = await resolver.resolve6("example.com");
console.log(ips);
```

```ts
import { Resolver } from "node:dns/promises";

const resolver = new Resolver();
const records = await resolver.resolve6("example.com", { ttl: true });
console.log(records);
```

#### Resolver.resolveAny

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>resolveAny(hostname: <span class="vael-tok-kw">string</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;import(<span class="vael-tok-str">&quot;node:dns&quot;</span>).AnyRecord[]&gt;;</code></pre>

Resolve `ANY` records for `hostname`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>hostname</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;import(<span class="vael-tok-str">&quot;node:dns&quot;</span>).AnyRecord[]&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Resolver } from "node:dns/promises";

const resolver = new Resolver();
console.log(await resolver.resolveAny("example.com"));
```

#### Resolver.resolveCname

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>resolveCname(hostname: <span class="vael-tok-kw">string</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span>[]&gt;;</code></pre>

Resolve `CNAME` records for `hostname`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>hostname</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span>[]&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Resolver } from "node:dns/promises";

const resolver = new Resolver();
console.log(await resolver.resolveCname("www.example.com"));
```

#### Resolver.resolveMx

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>resolveMx(hostname: <span class="vael-tok-kw">string</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;import(<span class="vael-tok-str">&quot;node:dns&quot;</span>).MxRecord[]&gt;;</code></pre>

Resolve `MX` records for `hostname`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>hostname</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;import(<span class="vael-tok-str">&quot;node:dns&quot;</span>).MxRecord[]&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Resolver } from "node:dns/promises";

const resolver = new Resolver();
console.log(await resolver.resolveMx("example.com"));
```

#### Resolver.resolveNaptr

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>resolveNaptr(hostname: <span class="vael-tok-kw">string</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;import(<span class="vael-tok-str">&quot;node:dns&quot;</span>).NaptrRecord[]&gt;;</code></pre>

Resolve `NAPTR` records for `hostname`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>hostname</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;import(<span class="vael-tok-str">&quot;node:dns&quot;</span>).NaptrRecord[]&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Resolver } from "node:dns/promises";

const resolver = new Resolver();
console.log(await resolver.resolveNaptr("example.com"));
```

#### Resolver.resolveNs

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>resolveNs(hostname: <span class="vael-tok-kw">string</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span>[]&gt;;</code></pre>

Resolve `NS` records for `hostname`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>hostname</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span>[]&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Resolver } from "node:dns/promises";

const resolver = new Resolver();
console.log(await resolver.resolveNs("example.com"));
```

#### Resolver.resolvePtr

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>resolvePtr(hostname: <span class="vael-tok-kw">string</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span>[]&gt;;</code></pre>

Resolve `PTR` records for `hostname`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>hostname</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span>[]&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Resolver } from "node:dns/promises";

const resolver = new Resolver();
console.log(await resolver.resolvePtr("1.0.0.127.in-addr.arpa"));
```

#### Resolver.resolveSoa

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>resolveSoa(hostname: <span class="vael-tok-kw">string</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;import(<span class="vael-tok-str">&quot;node:dns&quot;</span>).SoaRecord&gt;;</code></pre>

Resolve `SOA` record for `hostname`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>hostname</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;import(<span class="vael-tok-str">&quot;node:dns&quot;</span>).SoaRecord&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Resolver } from "node:dns/promises";

const resolver = new Resolver();
const soa = await resolver.resolveSoa("example.com");
console.log(soa.nsname, soa.serial);
```

#### Resolver.resolveSrv

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>resolveSrv(hostname: <span class="vael-tok-kw">string</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;import(<span class="vael-tok-str">&quot;node:dns&quot;</span>).SrvRecord[]&gt;;</code></pre>

Resolve `SRV` records for `hostname`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>hostname</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;import(<span class="vael-tok-str">&quot;node:dns&quot;</span>).SrvRecord[]&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Resolver } from "node:dns/promises";

const resolver = new Resolver();
console.log(await resolver.resolveSrv("_xmpp._tcp.example.com"));
```

#### Resolver.resolveTxt

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>resolveTxt(hostname: <span class="vael-tok-kw">string</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span>[][]&gt;;</code></pre>

Resolve `TXT` records for `hostname`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>hostname</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span>[][]&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Resolver } from "node:dns/promises";

const resolver = new Resolver();
console.log(await resolver.resolveTxt("example.com"));
```

#### Resolver.reverse

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>reverse(ip: <span class="vael-tok-kw">string</span>): <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span>[]&gt;;</code></pre>

Reverse-resolve IP address `ip` to hostnames.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>ip</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise" target="_blank" rel="noopener">Promise</a>&lt;<span class="vael-tok-kw">string</span>[]&gt;</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Resolver } from "node:dns/promises";

const resolver = new Resolver();
console.log(await resolver.reverse("127.0.0.1"));
```

## Constants

### ADDRCONFIG

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> ADDRCONFIG: <span class="vael-tok-kw">number</span>;</code></pre>

`getaddrinfo` hint flag limiting results to configured address families.

### ALL

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> ALL: <span class="vael-tok-kw">number</span>;</code></pre>

`getaddrinfo` hint flag returning both IPv4-mapped and IPv6 addresses.

### V4MAPPED

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> V4MAPPED: <span class="vael-tok-kw">number</span>;</code></pre>

`getaddrinfo` hint flag returning IPv4-mapped IPv6 addresses when no native IPv6 exists.

### BADFAMILY

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> BADFAMILY: <span class="vael-tok-kw">string</span>;</code></pre>

DNS error code: address family not supported.

### BADFLAGS

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> BADFLAGS: <span class="vael-tok-kw">string</span>;</code></pre>

DNS error code: invalid flags passed to query.

### BADHINTS

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> BADHINTS: <span class="vael-tok-kw">string</span>;</code></pre>

DNS error code: invalid hints value.

### BADNAME

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> BADNAME: <span class="vael-tok-kw">string</span>;</code></pre>

DNS error code: malformed hostname.

### BADQUERY

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> BADQUERY: <span class="vael-tok-kw">string</span>;</code></pre>

DNS error code: malformed DNS query.

### BADRESP

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> BADRESP: <span class="vael-tok-kw">string</span>;</code></pre>

DNS error code: malformed DNS reply.

### BADSTR

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> BADSTR: <span class="vael-tok-kw">string</span>;</code></pre>

DNS error code: malformed IP string.

### CANCELLED

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> CANCELLED: <span class="vael-tok-kw">string</span>;</code></pre>

DNS error code: query cancelled.

### CONNREFUSED

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> CONNREFUSED: <span class="vael-tok-kw">string</span>;</code></pre>

DNS error code: could not contact DNS servers.

### DESTRUCTION

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> DESTRUCTION: <span class="vael-tok-kw">string</span>;</code></pre>

DNS error code: channel is being destroyed.

### EOF

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> EOF: <span class="vael-tok-kw">string</span>;</code></pre>

DNS error code: end of file.

### FILE

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> FILE: <span class="vael-tok-kw">string</span>;</code></pre>

DNS error code: error reading configuration file.

### FORMERR

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> FORMERR: <span class="vael-tok-kw">string</span>;</code></pre>

DNS error code: DNS server reports query format error.

### LOADIPHLPAPI

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> LOADIPHLPAPI: <span class="vael-tok-kw">string</span>;</code></pre>

DNS error code: error loading `iphlpapi.dll` on Windows.

### NODATA

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> NODATA: <span class="vael-tok-kw">string</span>;</code></pre>

DNS error code: DNS server returned no data.

### NOMEM

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> NOMEM: <span class="vael-tok-kw">string</span>;</code></pre>

DNS error code: out of memory.

### NONAME

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> NONAME: <span class="vael-tok-kw">string</span>;</code></pre>

DNS error code: non-existent host name.

### NOTFOUND

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> NOTFOUND: <span class="vael-tok-kw">string</span>;</code></pre>

DNS error code: domain name not found (`ENOTFOUND`).

### NOTIMP

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> NOTIMP: <span class="vael-tok-kw">string</span>;</code></pre>

DNS error code: DNS server does not implement requested operation.

### NOTINITIALIZED

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> NOTINITIALIZED: <span class="vael-tok-kw">string</span>;</code></pre>

DNS error code: resolver library not initialized.

### REFUSED

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> REFUSED: <span class="vael-tok-kw">string</span>;</code></pre>

DNS error code: DNS server refused query.

### SERVFAIL

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> SERVFAIL: <span class="vael-tok-kw">string</span>;</code></pre>

DNS error code: DNS server returned general failure.

### TIMEOUT

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> TIMEOUT: <span class="vael-tok-kw">string</span>;</code></pre>

DNS error code: timeout contacting DNS servers.

### ADDRGETNETWORKPARAMS

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> ADDRGETNETWORKPARAMS: <span class="vael-tok-kw">string</span>;</code></pre>

DNS error code: error finding network parameters on Windows.

### promises

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">const</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> promises: import(<span class="vael-tok-str">&quot;node:dns&quot;</span>).DnsPromises;</code></pre>

Self-reference to the `node:dns/promises` namespace.

## Default Export

### default export

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">default</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">const</span> _default: {
  <span class="vael-tok-cmt">/** Lookup hint constant `ADDRCONFIG`. @since 0.0.0-alpha.2 */</span>
  <span class="vael-tok-kw">readonly</span> ADDRCONFIG: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-cmt">/** Lookup hint constant `ALL`. @since 0.0.0-alpha.2 */</span>
  <span class="vael-tok-kw">readonly</span> ALL: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-cmt">/** Error constant `BADFAMILY`. @since 0.0.0-alpha.2 */</span>
  <span class="vael-tok-kw">readonly</span> BADFAMILY: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-cmt">/** Error constant `BADFLAGS`. @since 0.0.0-alpha.2 */</span>
  <span class="vael-tok-kw">readonly</span> BADFLAGS: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-cmt">/** Error constant `BADHINTS`. @since 0.0.0-alpha.2 */</span>
  <span class="vael-tok-kw">readonly</span> BADHINTS: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-cmt">/** Error constant `BADNAME`. @since 0.0.0-alpha.2 */</span>
  <span class="vael-tok-kw">readonly</span> BADNAME: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-cmt">/** Error constant `BADQUERY`. @since 0.0.0-alpha.2 */</span>
  <span class="vael-tok-kw">readonly</span> BADQUERY: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-cmt">/** Error constant `BADRESP`. @since 0.0.0-alpha.2 */</span>
  <span class="vael-tok-kw">readonly</span> BADRESP: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-cmt">/** Error constant `BADSTR`. @since 0.0.0-alpha.2 */</span>
  <span class="vael-tok-kw">readonly</span> BADSTR: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-cmt">/** Error constant `CANCELLED`. @since 0.0.0-alpha.2 */</span>
  <span class="vael-tok-kw">readonly</span> CANCELLED: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-cmt">/** Error constant `CONNREFUSED`. @since 0.0.0-alpha.2 */</span>
  <span class="vael-tok-kw">readonly</span> CONNREFUSED: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-cmt">/** Error constant `DESTRUCTION`. @since 0.0.0-alpha.2 */</span>
  <span class="vael-tok-kw">readonly</span> DESTRUCTION: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-cmt">/** Error constant `EOF`. @since 0.0.0-alpha.2 */</span>
  <span class="vael-tok-kw">readonly</span> EOF: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-cmt">/** Error constant `FILE`. @since 0.0.0-alpha.2 */</span>
  <span class="vael-tok-kw">readonly</span> FILE: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-cmt">/** Error constant `FORMERR`. @since 0.0.0-alpha.2 */</span>
  <span class="vael-tok-kw">readonly</span> FORMERR: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-cmt">/** Error constant `LOADIPHLPAPI`. @since 0.0.0-alpha.2 */</span>
  <span class="vael-tok-kw">readonly</span> LOADIPHLPAPI: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-cmt">/** Error constant `NODATA`. @since 0.0.0-alpha.2 */</span>
  <span class="vael-tok-kw">readonly</span> NODATA: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-cmt">/** Error constant `NOMEM`. @since 0.0.0-alpha.2 */</span>
  <span class="vael-tok-kw">readonly</span> NOMEM: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-cmt">/** Error constant `NONAME`. @since 0.0.0-alpha.2 */</span>
  <span class="vael-tok-kw">readonly</span> NONAME: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-cmt">/** Error constant `NOTFOUND`. @since 0.0.0-alpha.2 */</span>
  <span class="vael-tok-kw">readonly</span> NOTFOUND: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-cmt">/** Error constant `NOTIMP`. @since 0.0.0-alpha.2 */</span>
  <span class="vael-tok-kw">readonly</span> NOTIMP: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-cmt">/** Error constant `NOTINITIALIZED`. @since 0.0.0-alpha.2 */</span>
  <span class="vael-tok-kw">readonly</span> NOTINITIALIZED: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-cmt">/** Error constant `REFUSED`. @since 0.0.0-alpha.2 */</span>
  <span class="vael-tok-kw">readonly</span> REFUSED: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-cmt">/** `Resolver` constructor. @since 0.0.0-alpha.2 */</span>
  Resolver: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#resolver">Resolver</a>;
  <span class="vael-tok-cmt">/** Error constant `SERVFAIL`. @since 0.0.0-alpha.2 */</span>
  <span class="vael-tok-kw">readonly</span> SERVFAIL: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-cmt">/** Error constant `TIMEOUT`. @since 0.0.0-alpha.2 */</span>
  <span class="vael-tok-kw">readonly</span> TIMEOUT: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-cmt">/** Lookup hint constant `V4MAPPED`. @since 0.0.0-alpha.2 */</span>
  <span class="vael-tok-kw">readonly</span> V4MAPPED: <span class="vael-tok-kw">number</span>;
  <span class="vael-tok-cmt">/** Error constant `ADDRGETNETWORKPARAMS`. @since 0.0.0-alpha.2 */</span>
  <span class="vael-tok-kw">readonly</span> ADDRGETNETWORKPARAMS: <span class="vael-tok-kw">string</span>;
  <span class="vael-tok-cmt">/** Get default `lookup()` result order. @since 0.0.0-alpha.2 */</span>
  getDefaultResultOrder: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#getdefaultresultorder">getDefaultResultOrder</a>;
  <span class="vael-tok-cmt">/** Get configured DNS servers. @since 0.0.0-alpha.2 */</span>
  getServers: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#getservers">getServers</a>;
  <span class="vael-tok-cmt">/** Resolve hostname via OS `getaddrinfo`. @since 0.0.0-alpha.2 */</span>
  lookup: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#lookup">lookup</a>;
  <span class="vael-tok-cmt">/** Reverse-resolve address and port via OS `getnameinfo`. @since 0.0.0-alpha.2 */</span>
  lookupService: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#lookupservice">lookupService</a>;
  <span class="vael-tok-cmt">/** Self-reference to `node:dns/promises`. @since 0.0.0-alpha.2 */</span>
  <span class="vael-tok-kw">readonly</span> promises: import(<span class="vael-tok-str">&quot;node:dns&quot;</span>).DnsPromises;
  <span class="vael-tok-cmt">/** Resolve DNS records by type. @since 0.0.0-alpha.2 */</span>
  resolve: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#resolve">resolve</a>;
  <span class="vael-tok-cmt">/** Resolve IPv4 (`A`) records. @since 0.0.0-alpha.2 */</span>
  resolve4: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#resolve4">resolve4</a>;
  <span class="vael-tok-cmt">/** Resolve IPv6 (`AAAA`) records. @since 0.0.0-alpha.2 */</span>
  resolve6: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#resolve6">resolve6</a>;
  <span class="vael-tok-cmt">/** Resolve `ANY` records. @since 0.0.0-alpha.2 */</span>
  resolveAny: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#resolveany">resolveAny</a>;
  <span class="vael-tok-cmt">/** Resolve `CNAME` records. @since 0.0.0-alpha.2 */</span>
  resolveCname: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#resolvecname">resolveCname</a>;
  <span class="vael-tok-cmt">/** Resolve `MX` records. @since 0.0.0-alpha.2 */</span>
  resolveMx: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#resolvemx">resolveMx</a>;
  <span class="vael-tok-cmt">/** Resolve `NAPTR` records. @since 0.0.0-alpha.2 */</span>
  resolveNaptr: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#resolvenaptr">resolveNaptr</a>;
  <span class="vael-tok-cmt">/** Resolve `NS` records. @since 0.0.0-alpha.2 */</span>
  resolveNs: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#resolvens">resolveNs</a>;
  <span class="vael-tok-cmt">/** Resolve `PTR` records. @since 0.0.0-alpha.2 */</span>
  resolvePtr: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#resolveptr">resolvePtr</a>;
  <span class="vael-tok-cmt">/** Resolve `SOA` record. @since 0.0.0-alpha.2 */</span>
  resolveSoa: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#resolvesoa">resolveSoa</a>;
  <span class="vael-tok-cmt">/** Resolve `SRV` records. @since 0.0.0-alpha.2 */</span>
  resolveSrv: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#resolvesrv">resolveSrv</a>;
  <span class="vael-tok-cmt">/** Resolve `TXT` records. @since 0.0.0-alpha.2 */</span>
  resolveTxt: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#resolvetxt">resolveTxt</a>;
  <span class="vael-tok-cmt">/** Reverse-resolve IP address to hostnames. @since 0.0.0-alpha.2 */</span>
  reverse: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#reverse">reverse</a>;
  <span class="vael-tok-cmt">/** Set default `lookup()` result order. @since 0.0.0-alpha.2 */</span>
  setDefaultResultOrder: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#setdefaultresultorder">setDefaultResultOrder</a>;
  <span class="vael-tok-cmt">/** Configure DNS servers. @since 0.0.0-alpha.2 */</span>
  setServers: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#setservers">setServers</a>;
};
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">default</span> _default;</code></pre>

Default export object providing the `node:dns/promises` API.
