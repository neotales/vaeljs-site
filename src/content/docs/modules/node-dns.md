---
title: "node:dns"
description: "Node-compatible DNS name resolution and `Resolver` APIs (`node:dns`)."
---

Node-compatible DNS name resolution and `Resolver` APIs (`node:dns`).

Available in `vjs` only (not available in `vjs-lite`). Enabled by default
unless `--no-node-compat` is passed.

<div class="vael-api-header-card">
  <div class="vael-api-header-row">
    <span class="vael-api-spec"><code>import ... from "node:dns"</code></span>
    <div class="vael-api-pills"><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span> <span class="vael-pill vael-pill-v8">vjs (V8)</span></div>
  </div>
  <div class="vael-api-feature"><strong>Cargo feature:</strong> <code>node-compat</code> (enabled by default in <code>vjs</code>; absent in <code>vjs-lite</code>; disable with <code>--no-node-compat</code>)</div>

</div>

## Example

```ts
import { lookup, promises as dnsPromises } from "node:dns";

lookup("localhost", (err, address, family) => {
  console.log(err, address, family);
});
const res = await dnsPromises.lookup("localhost");
console.log(res.address, res.family);
```

<div class="vael-api-toc">
<div class="vael-api-toc-title">API Symbols</div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Functions (19)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#getdefaultresultorder"><div class="vael-api-toc-name"><code>getDefaultResultOrder</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Return the default result ordering used by <code>dns.lookup()</code> (<code>&quot;verbatim&quot;</code>, <code>&quot;ipv4first&quot;</code>, or <code>&quot;ipv6first&quot;</code>).</div></a>
<a class="vael-api-toc-item" href="#setdefaultresultorder"><div class="vael-api-toc-name"><code>setDefaultResultOrder</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Set the default result ordering used by <code>dns.lookup()</code>.</div></a>
<a class="vael-api-toc-item" href="#getservers"><div class="vael-api-toc-name"><code>getServers</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Return the array of IP address strings currently configured for DNS resolution.</div></a>
<a class="vael-api-toc-item" href="#setservers"><div class="vael-api-toc-name"><code>setServers</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Replace the array of DNS server IP addresses used by default queries.</div></a>
<a class="vael-api-toc-item" href="#lookup"><div class="vael-api-toc-name"><code>lookup</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Resolve <code>hostname</code> into the first found A (IPv4) or AAAA (IPv6) record via <code>getaddrinfo</code>.</div></a>
<a class="vael-api-toc-item" href="#lookupservice"><div class="vael-api-toc-name"><code>lookupService</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Resolve <code>(address, port)</code> into a hostname and service name via <code>getnameinfo</code>.</div></a>
<a class="vael-api-toc-item" href="#resolve"><div class="vael-api-toc-name"><code>resolve</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Resolve DNS records of <code>rrtype</code> (default <code>&quot;A&quot;</code>) for <code>hostname</code>.</div></a>
<a class="vael-api-toc-item" href="#resolve4"><div class="vael-api-toc-name"><code>resolve4</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Resolve IPv4 (<code>A</code>) records for <code>hostname</code>.</div></a>
<a class="vael-api-toc-item" href="#resolve6"><div class="vael-api-toc-name"><code>resolve6</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Resolve IPv6 (<code>AAAA</code>) records for <code>hostname</code>.</div></a>
<a class="vael-api-toc-item" href="#resolveany"><div class="vael-api-toc-name"><code>resolveAny</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Resolve all available (<code>ANY</code>) records for <code>hostname</code>.</div></a>
<a class="vael-api-toc-item" href="#resolvecname"><div class="vael-api-toc-name"><code>resolveCname</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Resolve <code>CNAME</code> records for <code>hostname</code>.</div></a>
<a class="vael-api-toc-item" href="#resolvemx"><div class="vael-api-toc-name"><code>resolveMx</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Resolve <code>MX</code> records for <code>hostname</code>.</div></a>
<a class="vael-api-toc-item" href="#resolvenaptr"><div class="vael-api-toc-name"><code>resolveNaptr</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Resolve <code>NAPTR</code> records for <code>hostname</code>.</div></a>
<a class="vael-api-toc-item" href="#resolvens"><div class="vael-api-toc-name"><code>resolveNs</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Resolve <code>NS</code> records for <code>hostname</code>.</div></a>
<a class="vael-api-toc-item" href="#resolveptr"><div class="vael-api-toc-name"><code>resolvePtr</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Resolve <code>PTR</code> records for <code>hostname</code>.</div></a>
<a class="vael-api-toc-item" href="#resolvesoa"><div class="vael-api-toc-name"><code>resolveSoa</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Resolve the <code>SOA</code> record for <code>hostname</code>.</div></a>
<a class="vael-api-toc-item" href="#resolvesrv"><div class="vael-api-toc-name"><code>resolveSrv</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Resolve <code>SRV</code> records for <code>hostname</code>.</div></a>
<a class="vael-api-toc-item" href="#resolvetxt"><div class="vael-api-toc-name"><code>resolveTxt</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Resolve <code>TXT</code> records for <code>hostname</code>.</div></a>
<a class="vael-api-toc-item" href="#reverse"><div class="vael-api-toc-name"><code>reverse</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Reverse-resolve IP address <code>ip</code> to hostnames.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Classes (1)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#resolver"><div class="vael-api-toc-name"><code>Resolver</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Independent callback-based DNS resolver instance.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Interfaces (10)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#lookupaddress"><div class="vael-api-toc-name"><code>LookupAddress</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Resolved IP address entry returned by <code>lookup(..., { all: true })</code>.</div></a>
<a class="vael-api-toc-item" href="#lookupoptions"><div class="vael-api-toc-name"><code>LookupOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Options accepted by <code>dns.lookup()</code>.</div></a>
<a class="vael-api-toc-item" href="#resolveoptions"><div class="vael-api-toc-name"><code>ResolveOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Options accepted by <code>resolve4()</code> and <code>resolve6()</code>.</div></a>
<a class="vael-api-toc-item" href="#recordwithttl"><div class="vael-api-toc-name"><code>RecordWithTtl</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Address record with TTL returned when <code>{ ttl: true }</code> is passed to <code>resolve4()</code> / <code>resolve6()</code>.</div></a>
<a class="vael-api-toc-item" href="#mxrecord"><div class="vael-api-toc-name"><code>MxRecord</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">MX mail-exchange record returned by <code>resolveMx()</code>.</div></a>
<a class="vael-api-toc-item" href="#naptrrecord"><div class="vael-api-toc-name"><code>NaptrRecord</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">NAPTR record returned by <code>resolveNaptr()</code>.</div></a>
<a class="vael-api-toc-item" href="#soarecord"><div class="vael-api-toc-name"><code>SoaRecord</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">SOA start-of-authority record returned by <code>resolveSoa()</code>.</div></a>
<a class="vael-api-toc-item" href="#srvrecord"><div class="vael-api-toc-name"><code>SrvRecord</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">SRV service-location record returned by <code>resolveSrv()</code>.</div></a>
<a class="vael-api-toc-item" href="#resolveroptions"><div class="vael-api-toc-name"><code>ResolverOptions</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Options accepted by <code>new Resolver(options)</code>.</div></a>
<a class="vael-api-toc-item" href="#dnspromises"><div class="vael-api-toc-name"><code>DnsPromises</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Promise-based DNS API surface (<code>node:dns/promises</code>).</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Type Aliases (2)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#resultorder"><div class="vael-api-toc-name"><code>ResultOrder</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">DNS address ordering preference accepted by <code>setDefaultResultOrder()</code> and <code>lookup()</code>.</div></a>
<a class="vael-api-toc-item" href="#anyrecord"><div class="vael-api-toc-name"><code>AnyRecord</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Union of typed DNS records returned by <code>resolveAny()</code>.</div></a>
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
<a class="vael-api-toc-item" href="#promises"><div class="vael-api-toc-name"><code>promises</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Promise-based DNS API (<code>node:dns/promises</code>).</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Default Export (1)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#default-export-1"><div class="vael-api-toc-name"><code>default export</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-v8">vjs only</span><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Default export object providing the <code>node:dns</code> API.</div></a>
</div></div>
</div>

## Functions

### getDefaultResultOrder

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> getDefaultResultOrder(): <a class="vael-type-link" href="#resultorder">ResultOrder</a>;</code></pre>

Return the default result ordering used by `dns.lookup()` (`"verbatim"`,
`"ipv4first"`, or `"ipv6first"`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#resultorder">ResultOrder</a></code> — Current default <code>ResultOrder</code>.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { getDefaultResultOrder } from "node:dns";

console.log(getDefaultResultOrder());
```

### setDefaultResultOrder

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> setDefaultResultOrder(order: <a class="vael-type-link" href="#resultorder">ResultOrder</a>): <span class="vael-tok-kw">void</span>;</code></pre>

Set the default result ordering used by `dns.lookup()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>order</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#resultorder">ResultOrder</a></code></td><td><code>&quot;ipv4first&quot;</code>, <code>&quot;ipv6first&quot;</code>, or <code>&quot;verbatim&quot;</code>.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { setDefaultResultOrder } from "node:dns";

setDefaultResultOrder("ipv4first");
```

### getServers

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> getServers(): <span class="vael-tok-kw">string</span>[];</code></pre>

Return the array of IP address strings currently configured for DNS resolution.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span>[]</code> — Array of DNS server IP strings.</div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { getServers } from "node:dns";

console.log(getServers());
```

### setServers

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> setServers(servers: <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[]): <span class="vael-tok-kw">void</span>;</code></pre>

Replace the array of DNS server IP addresses used by default queries.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>servers</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[]</code></td><td>Array of IPv4 or IPv6 server strings (with optional <code>:port</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { setServers } from "node:dns";

setServers(["1.1.1.1", "8.8.8.8"]);
```

### lookup

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> lookup(
  hostname: <span class="vael-tok-kw">string</span>,
  callback: (err: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, address: <span class="vael-tok-kw">string</span>, family: <span class="vael-tok-kw">number</span>) =&gt; <span class="vael-tok-kw">void</span>,
): <span class="vael-tok-kw">void</span>;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> lookup(
  hostname: <span class="vael-tok-kw">string</span>,
  family: <span class="vael-tok-kw">number</span>,
  callback: (err: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, address: <span class="vael-tok-kw">string</span>, family: <span class="vael-tok-kw">number</span>) =&gt; <span class="vael-tok-kw">void</span>,
): <span class="vael-tok-kw">void</span>;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> lookup(
  hostname: <span class="vael-tok-kw">string</span>,
  options: <a class="vael-type-link" href="#lookupoptions">LookupOptions</a> &amp; { all: <span class="vael-tok-kw">true</span> },
  callback: (err: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, addresses: <a class="vael-type-link" href="#lookupaddress">LookupAddress</a>[]) =&gt; <span class="vael-tok-kw">void</span>,
): <span class="vael-tok-kw">void</span>;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> lookup(
  hostname: <span class="vael-tok-kw">string</span>,
  options: <a class="vael-type-link" href="#lookupoptions">LookupOptions</a>,
  callback: (err: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, address: <span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#lookupaddress">LookupAddress</a>[], family?: <span class="vael-tok-kw">number</span>) =&gt; <span class="vael-tok-kw">void</span>,
): <span class="vael-tok-kw">void</span>;</code></pre>

Resolve `hostname` into the first found A (IPv4) or AAAA (IPv6) record via `getaddrinfo`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>lookup(hostname, callback)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>hostname</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Hostname or IP literal to resolve.</td></tr><tr><td><code>callback</code></td><td><code class="vael-type-inline">(err: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, address: <span class="vael-tok-kw">string</span>, family: <span class="vael-tok-kw">number</span>) =&gt; <span class="vael-tok-kw">void</span></code></td><td>Callback invoked with <code>(err, address, family)</code>.</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>lookup(hostname, family, callback)</code></div><p>Resolve <code>hostname</code> with <code>family</code> integer constraint.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>hostname</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Hostname or IP literal to resolve.</td></tr><tr><td><code>family</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Address family (<code>0</code>, <code>4</code>, or <code>6</code>).</td></tr><tr><td><code>callback</code></td><td><code class="vael-type-inline">(err: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, address: <span class="vael-tok-kw">string</span>, family: <span class="vael-tok-kw">number</span>) =&gt; <span class="vael-tok-kw">void</span></code></td><td>Callback invoked with <code>(err, address, family)</code>.</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 3 — <code>lookup(hostname, options, callback)</code></div><p>Resolve <code>hostname</code> returning all matching <code>LookupAddress</code> records.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>hostname</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Hostname or IP literal to resolve.</td></tr><tr><td><code>options</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#lookupoptions">LookupOptions</a> &amp; { all: <span class="vael-tok-kw">true</span> }</code></td><td>Lookup options with <code>all: true</code>.</td></tr><tr><td><code>callback</code></td><td><code class="vael-type-inline">(err: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, addresses: <a class="vael-type-link" href="#lookupaddress">LookupAddress</a>[]) =&gt; <span class="vael-tok-kw">void</span></code></td><td>Callback invoked with <code>(err, addresses)</code>.</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 4 — <code>lookup(hostname, options, callback)</code></div><p>Resolve <code>hostname</code> with explicit <code>LookupOptions</code>.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>hostname</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Hostname or IP literal to resolve.</td></tr><tr><td><code>options</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#lookupoptions">LookupOptions</a></code></td><td>Lookup options.</td></tr><tr><td><code>callback</code></td><td><code class="vael-type-inline">(err: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, address: <span class="vael-tok-kw">string</span> | <a class="vael-type-link" href="#lookupaddress">LookupAddress</a>[], family?: <span class="vael-tok-kw">number</span>) =&gt; <span class="vael-tok-kw">void</span></code></td><td>Callback invoked with <code>(err, addressOrList, family)</code>.</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { lookup } from "node:dns";

lookup("localhost", (err, address, family) => {
  if (!err) console.log(address, family);
});
```

```ts
import { lookup } from "node:dns";

lookup("localhost", 4, (err, address, family) => {
  if (!err) console.log(address, family);
});
```

```ts
import { lookup } from "node:dns";

lookup("localhost", { all: true }, (err, addresses) => {
  if (!err) console.log(addresses);
});
```

### lookupService

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> lookupService(
  address: <span class="vael-tok-kw">string</span>,
  port: <span class="vael-tok-kw">number</span>,
  callback: (err: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, hostname: <span class="vael-tok-kw">string</span>, service: <span class="vael-tok-kw">string</span>) =&gt; <span class="vael-tok-kw">void</span>,
): <span class="vael-tok-kw">void</span>;</code></pre>

Resolve `(address, port)` into a hostname and service name via `getnameinfo`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>address</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>IPv4 or IPv6 address string.</td></tr><tr><td><code>port</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Numeric port (<code>0..=65535</code>).</td></tr><tr><td><code>callback</code></td><td><code class="vael-type-inline">(err: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, hostname: <span class="vael-tok-kw">string</span>, service: <span class="vael-tok-kw">string</span>) =&gt; <span class="vael-tok-kw">void</span></code></td><td>Callback invoked with <code>(err, hostname, service)</code>.</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { lookupService } from "node:dns";

lookupService("127.0.0.1", 80, (err, hostname, service) => {
  if (!err) console.log(hostname, service);
});
```

### resolve

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> resolve(
  hostname: <span class="vael-tok-kw">string</span>,
  callback: (err: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, addresses: <span class="vael-tok-kw">string</span>[]) =&gt; <span class="vael-tok-kw">void</span>,
): <span class="vael-tok-kw">void</span>;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> resolve(
  hostname: <span class="vael-tok-kw">string</span>,
  rrtype: <span class="vael-tok-kw">string</span>,
  callback: (err: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, addresses: <span class="vael-tok-kw">unknown</span>) =&gt; <span class="vael-tok-kw">void</span>,
): <span class="vael-tok-kw">void</span>;</code></pre>

Resolve DNS records of `rrtype` (default `"A"`) for `hostname`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>resolve(hostname, callback)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>hostname</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Domain name to query.</td></tr><tr><td><code>callback</code></td><td><code class="vael-type-inline">(err: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, addresses: <span class="vael-tok-kw">string</span>[]) =&gt; <span class="vael-tok-kw">void</span></code></td><td>Callback invoked with <code>(err, addresses)</code>.</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>resolve(hostname, rrtype, callback)</code></div><p>Resolve DNS records of explicit <code>rrtype</code> for <code>hostname</code>.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>hostname</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Domain name to query.</td></tr><tr><td><code>rrtype</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>DNS resource record type (<code>&quot;A&quot;</code>, <code>&quot;AAAA&quot;</code>, <code>&quot;MX&quot;</code>, <code>&quot;TXT&quot;</code>, etc.).</td></tr><tr><td><code>callback</code></td><td><code class="vael-type-inline">(err: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, addresses: <span class="vael-tok-kw">unknown</span>) =&gt; <span class="vael-tok-kw">void</span></code></td><td>Callback invoked with <code>(err, addresses)</code>.</td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { resolve } from "node:dns";

resolve("example.com", (err, addresses) => {
  if (!err) console.log(addresses);
});
```

```ts
import { resolve } from "node:dns";

resolve("example.com", "TXT", (err, records) => {
  if (!err) console.log(records);
});
```

### resolve4

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> resolve4(
  hostname: <span class="vael-tok-kw">string</span>,
  callback: (err: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, addresses: <span class="vael-tok-kw">string</span>[]) =&gt; <span class="vael-tok-kw">void</span>,
): <span class="vael-tok-kw">void</span>;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> resolve4(
  hostname: <span class="vael-tok-kw">string</span>,
  options: <a class="vael-type-link" href="#resolveoptions">ResolveOptions</a>,
  callback: (err: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, addresses: <span class="vael-tok-kw">string</span>[] | <a class="vael-type-link" href="#recordwithttl">RecordWithTtl</a>[]) =&gt; <span class="vael-tok-kw">void</span>,
): <span class="vael-tok-kw">void</span>;</code></pre>

Resolve IPv4 (`A`) records for `hostname`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>resolve4(hostname, callback)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>hostname</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>callback</code></td><td><code class="vael-type-inline">(err: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, addresses: <span class="vael-tok-kw">string</span>[]) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>resolve4(hostname, options, callback)</code></div><p>Resolve IPv4 (<code>A</code>) records with options for <code>hostname</code>.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>hostname</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#resolveoptions">ResolveOptions</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>callback</code></td><td><code class="vael-type-inline">(err: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, addresses: <span class="vael-tok-kw">string</span>[] | <a class="vael-type-link" href="#recordwithttl">RecordWithTtl</a>[]) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { resolve4 } from "node:dns";

resolve4("example.com", (err, addresses) => {
  if (!err) console.log(addresses);
});
```

```ts
import { resolve4 } from "node:dns";

resolve4("example.com", { ttl: true }, (err, records) => {
  if (!err) console.log(records);
});
```

### resolve6

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> resolve6(
  hostname: <span class="vael-tok-kw">string</span>,
  callback: (err: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, addresses: <span class="vael-tok-kw">string</span>[]) =&gt; <span class="vael-tok-kw">void</span>,
): <span class="vael-tok-kw">void</span>;
<span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> resolve6(
  hostname: <span class="vael-tok-kw">string</span>,
  options: <a class="vael-type-link" href="#resolveoptions">ResolveOptions</a>,
  callback: (err: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, addresses: <span class="vael-tok-kw">string</span>[] | <a class="vael-type-link" href="#recordwithttl">RecordWithTtl</a>[]) =&gt; <span class="vael-tok-kw">void</span>,
): <span class="vael-tok-kw">void</span>;</code></pre>

Resolve IPv6 (`AAAA`) records for `hostname`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>resolve6(hostname, callback)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>hostname</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>callback</code></td><td><code class="vael-type-inline">(err: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, addresses: <span class="vael-tok-kw">string</span>[]) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>resolve6(hostname, options, callback)</code></div><p>Resolve IPv6 (<code>AAAA</code>) records with options for <code>hostname</code>.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>hostname</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#resolveoptions">ResolveOptions</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>callback</code></td><td><code class="vael-type-inline">(err: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, addresses: <span class="vael-tok-kw">string</span>[] | <a class="vael-type-link" href="#recordwithttl">RecordWithTtl</a>[]) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { resolve6 } from "node:dns";

resolve6("example.com", (err, addresses) => {
  if (!err) console.log(addresses);
});
```

```ts
import { resolve6 } from "node:dns";

resolve6("example.com", { ttl: true }, (err, records) => {
  if (!err) console.log(records);
});
```

### resolveAny

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> resolveAny(
  hostname: <span class="vael-tok-kw">string</span>,
  callback: (err: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, addresses: <a class="vael-type-link" href="#anyrecord">AnyRecord</a>[]) =&gt; <span class="vael-tok-kw">void</span>,
): <span class="vael-tok-kw">void</span>;</code></pre>

Resolve all available (`ANY`) records for `hostname`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>hostname</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>callback</code></td><td><code class="vael-type-inline">(err: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, addresses: <a class="vael-type-link" href="#anyrecord">AnyRecord</a>[]) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { resolveAny } from "node:dns";

resolveAny("example.com", (err, records) => {
  if (!err) console.log(records);
});
```

### resolveCname

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> resolveCname(
  hostname: <span class="vael-tok-kw">string</span>,
  callback: (err: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, addresses: <span class="vael-tok-kw">string</span>[]) =&gt; <span class="vael-tok-kw">void</span>,
): <span class="vael-tok-kw">void</span>;</code></pre>

Resolve `CNAME` records for `hostname`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>hostname</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>callback</code></td><td><code class="vael-type-inline">(err: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, addresses: <span class="vael-tok-kw">string</span>[]) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { resolveCname } from "node:dns";

resolveCname("www.example.com", (err, aliases) => {
  if (!err) console.log(aliases);
});
```

### resolveMx

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> resolveMx(
  hostname: <span class="vael-tok-kw">string</span>,
  callback: (err: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, addresses: <a class="vael-type-link" href="#mxrecord">MxRecord</a>[]) =&gt; <span class="vael-tok-kw">void</span>,
): <span class="vael-tok-kw">void</span>;</code></pre>

Resolve `MX` records for `hostname`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>hostname</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>callback</code></td><td><code class="vael-type-inline">(err: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, addresses: <a class="vael-type-link" href="#mxrecord">MxRecord</a>[]) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { resolveMx } from "node:dns";

resolveMx("example.com", (err, records) => {
  if (!err) console.log(records);
});
```

### resolveNaptr

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> resolveNaptr(
  hostname: <span class="vael-tok-kw">string</span>,
  callback: (err: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, addresses: <a class="vael-type-link" href="#naptrrecord">NaptrRecord</a>[]) =&gt; <span class="vael-tok-kw">void</span>,
): <span class="vael-tok-kw">void</span>;</code></pre>

Resolve `NAPTR` records for `hostname`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>hostname</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>callback</code></td><td><code class="vael-type-inline">(err: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, addresses: <a class="vael-type-link" href="#naptrrecord">NaptrRecord</a>[]) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { resolveNaptr } from "node:dns";

resolveNaptr("example.com", (err, records) => {
  if (!err) console.log(records);
});
```

### resolveNs

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> resolveNs(
  hostname: <span class="vael-tok-kw">string</span>,
  callback: (err: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, addresses: <span class="vael-tok-kw">string</span>[]) =&gt; <span class="vael-tok-kw">void</span>,
): <span class="vael-tok-kw">void</span>;</code></pre>

Resolve `NS` records for `hostname`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>hostname</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>callback</code></td><td><code class="vael-type-inline">(err: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, addresses: <span class="vael-tok-kw">string</span>[]) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { resolveNs } from "node:dns";

resolveNs("example.com", (err, nameservers) => {
  if (!err) console.log(nameservers);
});
```

### resolvePtr

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> resolvePtr(
  hostname: <span class="vael-tok-kw">string</span>,
  callback: (err: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, addresses: <span class="vael-tok-kw">string</span>[]) =&gt; <span class="vael-tok-kw">void</span>,
): <span class="vael-tok-kw">void</span>;</code></pre>

Resolve `PTR` records for `hostname`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>hostname</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>callback</code></td><td><code class="vael-type-inline">(err: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, addresses: <span class="vael-tok-kw">string</span>[]) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { resolvePtr } from "node:dns";

resolvePtr("1.0.0.127.in-addr.arpa", (err, names) => {
  if (!err) console.log(names);
});
```

### resolveSoa

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> resolveSoa(
  hostname: <span class="vael-tok-kw">string</span>,
  callback: (err: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, address: <a class="vael-type-link" href="#soarecord">SoaRecord</a>) =&gt; <span class="vael-tok-kw">void</span>,
): <span class="vael-tok-kw">void</span>;</code></pre>

Resolve the `SOA` record for `hostname`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>hostname</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>callback</code></td><td><code class="vael-type-inline">(err: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, address: <a class="vael-type-link" href="#soarecord">SoaRecord</a>) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { resolveSoa } from "node:dns";

resolveSoa("example.com", (err, soa) => {
  if (!err) console.log(soa.nsname, soa.serial);
});
```

### resolveSrv

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> resolveSrv(
  hostname: <span class="vael-tok-kw">string</span>,
  callback: (err: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, addresses: <a class="vael-type-link" href="#srvrecord">SrvRecord</a>[]) =&gt; <span class="vael-tok-kw">void</span>,
): <span class="vael-tok-kw">void</span>;</code></pre>

Resolve `SRV` records for `hostname`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>hostname</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>callback</code></td><td><code class="vael-type-inline">(err: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, addresses: <a class="vael-type-link" href="#srvrecord">SrvRecord</a>[]) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { resolveSrv } from "node:dns";

resolveSrv("_xmpp._tcp.example.com", (err, records) => {
  if (!err) console.log(records);
});
```

### resolveTxt

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> resolveTxt(
  hostname: <span class="vael-tok-kw">string</span>,
  callback: (err: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, addresses: <span class="vael-tok-kw">string</span>[][]) =&gt; <span class="vael-tok-kw">void</span>,
): <span class="vael-tok-kw">void</span>;</code></pre>

Resolve `TXT` records for `hostname`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>hostname</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>callback</code></td><td><code class="vael-type-inline">(err: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, addresses: <span class="vael-tok-kw">string</span>[][]) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { resolveTxt } from "node:dns";

resolveTxt("example.com", (err, records) => {
  if (!err) console.log(records);
});
```

### reverse

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> reverse(
  ip: <span class="vael-tok-kw">string</span>,
  callback: (err: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, hostnames: <span class="vael-tok-kw">string</span>[]) =&gt; <span class="vael-tok-kw">void</span>,
): <span class="vael-tok-kw">void</span>;</code></pre>

Reverse-resolve IP address `ip` to hostnames.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>ip</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>callback</code></td><td><code class="vael-type-inline">(err: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, hostnames: <span class="vael-tok-kw">string</span>[]) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { reverse } from "node:dns";

reverse("127.0.0.1", (err, hostnames) => {
  if (!err) console.log(hostnames);
});
```

## Classes

### Resolver

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">class</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">class</span> Resolver {
  <span class="vael-tok-kw">constructor</span>(options?: <a class="vael-type-link" href="#resolveroptions">ResolverOptions</a>);
  cancel(): <span class="vael-tok-kw">void</span>;
  getServers(): <span class="vael-tok-kw">string</span>[];
  setServers(servers: <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[]): <span class="vael-tok-kw">void</span>;
  setLocalAddress(ipv4?: <span class="vael-tok-kw">string</span>, ipv6?: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">void</span>;
  resolve(hostname: <span class="vael-tok-kw">string</span>, callback: (err: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, addresses: <span class="vael-tok-kw">string</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">void</span>;
  resolve(
      hostname: <span class="vael-tok-kw">string</span>,
      rrtype: <span class="vael-tok-kw">string</span>,
      callback: (err: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, addresses: <span class="vael-tok-kw">unknown</span>) =&gt; <span class="vael-tok-kw">void</span>,
    ): <span class="vael-tok-kw">void</span>;
  resolve4(hostname: <span class="vael-tok-kw">string</span>, callback: (err: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, addresses: <span class="vael-tok-kw">string</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">void</span>;
  resolve4(
      hostname: <span class="vael-tok-kw">string</span>,
      options: <a class="vael-type-link" href="#resolveoptions">ResolveOptions</a>,
      callback: (err: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, addresses: <span class="vael-tok-kw">string</span>[] | <a class="vael-type-link" href="#recordwithttl">RecordWithTtl</a>[]) =&gt; <span class="vael-tok-kw">void</span>,
    ): <span class="vael-tok-kw">void</span>;
  resolve6(hostname: <span class="vael-tok-kw">string</span>, callback: (err: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, addresses: <span class="vael-tok-kw">string</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">void</span>;
  resolve6(
      hostname: <span class="vael-tok-kw">string</span>,
      options: <a class="vael-type-link" href="#resolveoptions">ResolveOptions</a>,
      callback: (err: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, addresses: <span class="vael-tok-kw">string</span>[] | <a class="vael-type-link" href="#recordwithttl">RecordWithTtl</a>[]) =&gt; <span class="vael-tok-kw">void</span>,
    ): <span class="vael-tok-kw">void</span>;
  resolveAny(hostname: <span class="vael-tok-kw">string</span>, callback: (err: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, addresses: <a class="vael-type-link" href="#anyrecord">AnyRecord</a>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">void</span>;
  resolveCname(hostname: <span class="vael-tok-kw">string</span>, callback: (err: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, addresses: <span class="vael-tok-kw">string</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">void</span>;
  resolveMx(hostname: <span class="vael-tok-kw">string</span>, callback: (err: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, addresses: <a class="vael-type-link" href="#mxrecord">MxRecord</a>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">void</span>;
  resolveNaptr(
      hostname: <span class="vael-tok-kw">string</span>,
      callback: (err: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, addresses: <a class="vael-type-link" href="#naptrrecord">NaptrRecord</a>[]) =&gt; <span class="vael-tok-kw">void</span>,
    ): <span class="vael-tok-kw">void</span>;
  resolveNs(hostname: <span class="vael-tok-kw">string</span>, callback: (err: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, addresses: <span class="vael-tok-kw">string</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">void</span>;
  resolvePtr(hostname: <span class="vael-tok-kw">string</span>, callback: (err: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, addresses: <span class="vael-tok-kw">string</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">void</span>;
  resolveSoa(hostname: <span class="vael-tok-kw">string</span>, callback: (err: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, address: <a class="vael-type-link" href="#soarecord">SoaRecord</a>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">void</span>;
  resolveSrv(hostname: <span class="vael-tok-kw">string</span>, callback: (err: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, addresses: <a class="vael-type-link" href="#srvrecord">SrvRecord</a>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">void</span>;
  resolveTxt(hostname: <span class="vael-tok-kw">string</span>, callback: (err: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, addresses: <span class="vael-tok-kw">string</span>[][]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">void</span>;
  reverse(ip: <span class="vael-tok-kw">string</span>, callback: (err: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, hostnames: <span class="vael-tok-kw">string</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">void</span>;
}</code></pre>

Independent callback-based DNS resolver instance.

<div class="vael-api-sublabel">Constructor</div>
<pre class="vael-sig"><code><span class="vael-tok-kw">constructor</span>(options?: <a class="vael-type-link" href="#resolveroptions">ResolverOptions</a>);</code></pre>

Construct a new DNS `Resolver`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>options</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#resolveroptions">ResolverOptions</a></code></td><td>Optional timeout and retry configuration.</td></tr></tbody></table></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Resolver } from "node:dns";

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
import { Resolver } from "node:dns";

const resolver = new Resolver();
resolver.resolve4("example.com", (err) => console.log(err?.message));
resolver.cancel();
```

#### Resolver.getServers

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>getServers(): <span class="vael-tok-kw">string</span>[];</code></pre>

Return the list of configured DNS server IP addresses.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span>[]</code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Resolver } from "node:dns";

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
import { Resolver } from "node:dns";

const resolver = new Resolver();
resolver.setServers(["8.8.8.8", "[2001:4860:4860::8888]"]);
```

#### Resolver.setLocalAddress

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>setLocalAddress(ipv4?: <span class="vael-tok-kw">string</span>, ipv6?: <span class="vael-tok-kw">string</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Set local source IPv4/IPv6 addresses for outgoing DNS queries.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>ipv4</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>ipv6</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Resolver } from "node:dns";

const resolver = new Resolver();
resolver.setLocalAddress("0.0.0.0");
```

#### Resolver.resolve

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>resolve(hostname: <span class="vael-tok-kw">string</span>, callback: (err: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, addresses: <span class="vael-tok-kw">string</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">void</span>;
resolve(
  hostname: <span class="vael-tok-kw">string</span>,
  rrtype: <span class="vael-tok-kw">string</span>,
  callback: (err: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, addresses: <span class="vael-tok-kw">unknown</span>) =&gt; <span class="vael-tok-kw">void</span>,
): <span class="vael-tok-kw">void</span>;</code></pre>

Resolve DNS records of `rrtype` (default `"A"`) for `hostname`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>resolve(hostname, callback)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>hostname</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>callback</code></td><td><code class="vael-type-inline">(err: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, addresses: <span class="vael-tok-kw">string</span>[]) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>resolve(hostname, rrtype, callback)</code></div><p>Resolve DNS records of explicit <code>rrtype</code> for <code>hostname</code>.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>hostname</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>rrtype</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>callback</code></td><td><code class="vael-type-inline">(err: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, addresses: <span class="vael-tok-kw">unknown</span>) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { Resolver } from "node:dns";

const resolver = new Resolver();
resolver.resolve("example.com", (err, addresses) => {
  if (!err) console.log(addresses);
});
```

```ts
import { Resolver } from "node:dns";

const resolver = new Resolver();
resolver.resolve("example.com", "MX", (err, records) => {
  if (!err) console.log(records);
});
```

#### Resolver.resolve4

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>resolve4(hostname: <span class="vael-tok-kw">string</span>, callback: (err: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, addresses: <span class="vael-tok-kw">string</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">void</span>;
resolve4(
  hostname: <span class="vael-tok-kw">string</span>,
  options: <a class="vael-type-link" href="#resolveoptions">ResolveOptions</a>,
  callback: (err: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, addresses: <span class="vael-tok-kw">string</span>[] | <a class="vael-type-link" href="#recordwithttl">RecordWithTtl</a>[]) =&gt; <span class="vael-tok-kw">void</span>,
): <span class="vael-tok-kw">void</span>;</code></pre>

Resolve IPv4 (`A`) records for `hostname`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>resolve4(hostname, callback)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>hostname</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>callback</code></td><td><code class="vael-type-inline">(err: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, addresses: <span class="vael-tok-kw">string</span>[]) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>resolve4(hostname, options, callback)</code></div><p>Resolve IPv4 (<code>A</code>) records with options for <code>hostname</code>.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>hostname</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#resolveoptions">ResolveOptions</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>callback</code></td><td><code class="vael-type-inline">(err: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, addresses: <span class="vael-tok-kw">string</span>[] | <a class="vael-type-link" href="#recordwithttl">RecordWithTtl</a>[]) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { Resolver } from "node:dns";

const resolver = new Resolver();
resolver.resolve4("example.com", (err, addresses) => {
  if (!err) console.log(addresses);
});
```

```ts
import { Resolver } from "node:dns";

const resolver = new Resolver();
resolver.resolve4("example.com", { ttl: true }, (err, records) => {
  if (!err) console.log(records);
});
```

#### Resolver.resolve6

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>resolve6(hostname: <span class="vael-tok-kw">string</span>, callback: (err: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, addresses: <span class="vael-tok-kw">string</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">void</span>;
resolve6(
  hostname: <span class="vael-tok-kw">string</span>,
  options: <a class="vael-type-link" href="#resolveoptions">ResolveOptions</a>,
  callback: (err: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, addresses: <span class="vael-tok-kw">string</span>[] | <a class="vael-type-link" href="#recordwithttl">RecordWithTtl</a>[]) =&gt; <span class="vael-tok-kw">void</span>,
): <span class="vael-tok-kw">void</span>;</code></pre>

Resolve IPv6 (`AAAA`) records for `hostname`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 1 — <code>resolve6(hostname, callback)</code></div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>hostname</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>callback</code></td><td><code class="vael-type-inline">(err: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, addresses: <span class="vael-tok-kw">string</span>[]) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Overload 2 — <code>resolve6(hostname, options, callback)</code></div><p>Resolve IPv6 (<code>AAAA</code>) records with options for <code>hostname</code>.</p><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>hostname</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>options</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#resolveoptions">ResolveOptions</a></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>callback</code></td><td><code class="vael-type-inline">(err: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, addresses: <span class="vael-tok-kw">string</span>[] | <a class="vael-type-link" href="#recordwithttl">RecordWithTtl</a>[]) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { Resolver } from "node:dns";

const resolver = new Resolver();
resolver.resolve6("example.com", (err, addresses) => {
  if (!err) console.log(addresses);
});
```

```ts
import { Resolver } from "node:dns";

const resolver = new Resolver();
resolver.resolve6("example.com", { ttl: true }, (err, records) => {
  if (!err) console.log(records);
});
```

#### Resolver.resolveAny

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>resolveAny(hostname: <span class="vael-tok-kw">string</span>, callback: (err: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, addresses: <a class="vael-type-link" href="#anyrecord">AnyRecord</a>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Resolve all available DNS records (`ANY`) for `hostname`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>hostname</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>callback</code></td><td><code class="vael-type-inline">(err: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, addresses: <a class="vael-type-link" href="#anyrecord">AnyRecord</a>[]) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Resolver } from "node:dns";

const resolver = new Resolver();
resolver.resolveAny("example.com", (err, records) => {
  if (!err) console.log(records);
});
```

#### Resolver.resolveCname

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>resolveCname(hostname: <span class="vael-tok-kw">string</span>, callback: (err: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, addresses: <span class="vael-tok-kw">string</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Resolve `CNAME` records for `hostname`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>hostname</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>callback</code></td><td><code class="vael-type-inline">(err: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, addresses: <span class="vael-tok-kw">string</span>[]) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Resolver } from "node:dns";

const resolver = new Resolver();
resolver.resolveCname("www.example.com", (err, aliases) => {
  if (!err) console.log(aliases);
});
```

#### Resolver.resolveMx

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>resolveMx(hostname: <span class="vael-tok-kw">string</span>, callback: (err: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, addresses: <a class="vael-type-link" href="#mxrecord">MxRecord</a>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Resolve `MX` records for `hostname`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>hostname</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>callback</code></td><td><code class="vael-type-inline">(err: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, addresses: <a class="vael-type-link" href="#mxrecord">MxRecord</a>[]) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Resolver } from "node:dns";

const resolver = new Resolver();
resolver.resolveMx("example.com", (err, records) => {
  if (!err) console.log(records);
});
```

#### Resolver.resolveNaptr

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>resolveNaptr(
  hostname: <span class="vael-tok-kw">string</span>,
  callback: (err: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, addresses: <a class="vael-type-link" href="#naptrrecord">NaptrRecord</a>[]) =&gt; <span class="vael-tok-kw">void</span>,
): <span class="vael-tok-kw">void</span>;</code></pre>

Resolve `NAPTR` records for `hostname`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>hostname</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>callback</code></td><td><code class="vael-type-inline">(err: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, addresses: <a class="vael-type-link" href="#naptrrecord">NaptrRecord</a>[]) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Resolver } from "node:dns";

const resolver = new Resolver();
resolver.resolveNaptr("example.com", (err, records) => {
  if (!err) console.log(records);
});
```

#### Resolver.resolveNs

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>resolveNs(hostname: <span class="vael-tok-kw">string</span>, callback: (err: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, addresses: <span class="vael-tok-kw">string</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Resolve `NS` records for `hostname`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>hostname</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>callback</code></td><td><code class="vael-type-inline">(err: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, addresses: <span class="vael-tok-kw">string</span>[]) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Resolver } from "node:dns";

const resolver = new Resolver();
resolver.resolveNs("example.com", (err, nameservers) => {
  if (!err) console.log(nameservers);
});
```

#### Resolver.resolvePtr

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>resolvePtr(hostname: <span class="vael-tok-kw">string</span>, callback: (err: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, addresses: <span class="vael-tok-kw">string</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Resolve `PTR` records for `hostname`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>hostname</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>callback</code></td><td><code class="vael-type-inline">(err: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, addresses: <span class="vael-tok-kw">string</span>[]) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Resolver } from "node:dns";

const resolver = new Resolver();
resolver.resolvePtr("1.0.0.127.in-addr.arpa", (err, names) => {
  if (!err) console.log(names);
});
```

#### Resolver.resolveSoa

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>resolveSoa(hostname: <span class="vael-tok-kw">string</span>, callback: (err: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, address: <a class="vael-type-link" href="#soarecord">SoaRecord</a>) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Resolve `SOA` record for `hostname`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>hostname</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>callback</code></td><td><code class="vael-type-inline">(err: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, address: <a class="vael-type-link" href="#soarecord">SoaRecord</a>) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Resolver } from "node:dns";

const resolver = new Resolver();
resolver.resolveSoa("example.com", (err, soa) => {
  if (!err) console.log(soa.nsname, soa.serial);
});
```

#### Resolver.resolveSrv

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>resolveSrv(hostname: <span class="vael-tok-kw">string</span>, callback: (err: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, addresses: <a class="vael-type-link" href="#srvrecord">SrvRecord</a>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Resolve `SRV` records for `hostname`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>hostname</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>callback</code></td><td><code class="vael-type-inline">(err: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, addresses: <a class="vael-type-link" href="#srvrecord">SrvRecord</a>[]) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Resolver } from "node:dns";

const resolver = new Resolver();
resolver.resolveSrv("_xmpp._tcp.example.com", (err, records) => {
  if (!err) console.log(records);
});
```

#### Resolver.resolveTxt

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>resolveTxt(hostname: <span class="vael-tok-kw">string</span>, callback: (err: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, addresses: <span class="vael-tok-kw">string</span>[][]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Resolve `TXT` records for `hostname`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>hostname</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>callback</code></td><td><code class="vael-type-inline">(err: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, addresses: <span class="vael-tok-kw">string</span>[][]) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Resolver } from "node:dns";

const resolver = new Resolver();
resolver.resolveTxt("example.com", (err, records) => {
  if (!err) console.log(records);
});
```

#### Resolver.reverse

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">method</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span></div>
<pre class="vael-sig"><code>reverse(ip: <span class="vael-tok-kw">string</span>, callback: (err: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, hostnames: <span class="vael-tok-kw">string</span>[]) =&gt; <span class="vael-tok-kw">void</span>): <span class="vael-tok-kw">void</span>;</code></pre>

Reverse-resolve IP address `ip` to hostnames.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>ip</code></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td><span class="vael-muted">—</span></td></tr><tr><td><code>callback</code></td><td><code class="vael-type-inline">(err: <a class="vael-type-link vael-type-ext" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error" target="_blank" rel="noopener">Error</a> | <span class="vael-tok-kw">null</span>, hostnames: <span class="vael-tok-kw">string</span>[]) =&gt; <span class="vael-tok-kw">void</span></code></td><td><span class="vael-muted">—</span></td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">void</span></code></div></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { Resolver } from "node:dns";

const resolver = new Resolver();
resolver.reverse("127.0.0.1", (err, hostnames) => {
  if (!err) console.log(hostnames);
});
```

## Interfaces

### LookupAddress

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> LookupAddress {
  address: <span class="vael-tok-kw">string</span>;
  family: <span class="vael-tok-kw">number</span>;
}</code></pre>

Resolved IP address entry returned by `lookup(..., { all: true })`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>address</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>IPv4 or IPv6 address string.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>family</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Address family (<code>4</code> or <code>6</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

### LookupOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> LookupOptions {
  family?: <span class="vael-tok-kw">number</span> | <span class="vael-tok-str">&quot;IPv4&quot;</span> | <span class="vael-tok-str">&quot;IPv6&quot;</span>;
  hints?: <span class="vael-tok-kw">number</span>;
  all?: <span class="vael-tok-kw">boolean</span>;
  order?: <a class="vael-type-link" href="#resultorder">ResultOrder</a>;
  verbatim?: <span class="vael-tok-kw">boolean</span>;
}</code></pre>

Options accepted by `dns.lookup()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>family</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span> | <span class="vael-tok-str">&quot;IPv4&quot;</span> | <span class="vael-tok-str">&quot;IPv6&quot;</span></code></td><td>Address family constraint (<code>0</code>, <code>4</code>, <code>6</code>, <code>&quot;IPv4&quot;</code>, or <code>&quot;IPv6&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>hints</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td><code>getaddrinfo</code> hint flags (<code>ADDRCONFIG</code>, <code>V4MAPPED</code>, <code>ALL</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>all</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Return an array of all resolved addresses when <code>true</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>order</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#resultorder">ResultOrder</a></code></td><td>Address sorting order (<code>&quot;ipv4first&quot;</code>, <code>&quot;ipv6first&quot;</code>, <code>&quot;verbatim&quot;</code>).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>verbatim</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Support legacy verbatim boolean flag.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

### ResolveOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> ResolveOptions {
  ttl?: <span class="vael-tok-kw">boolean</span>;
}</code></pre>

Options accepted by `resolve4()` and `resolve6()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>ttl</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">boolean</span></code></td><td>Include record TTL values when <code>true</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

### RecordWithTtl

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> RecordWithTtl {
  address: <span class="vael-tok-kw">string</span>;
  ttl: <span class="vael-tok-kw">number</span>;
}</code></pre>

Address record with TTL returned when `{ ttl: true }` is passed to `resolve4()` / `resolve6()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>address</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Resolved IP address string.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>ttl</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Time-to-live in seconds.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

### MxRecord

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> MxRecord {
  priority: <span class="vael-tok-kw">number</span>;
  exchange: <span class="vael-tok-kw">string</span>;
}</code></pre>

MX mail-exchange record returned by `resolveMx()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>priority</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Mail exchange preference priority.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>exchange</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Mail server hostname.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

### NaptrRecord

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> NaptrRecord {
  flags: <span class="vael-tok-kw">string</span>;
  service: <span class="vael-tok-kw">string</span>;
  regexp: <span class="vael-tok-kw">string</span>;
  replacement: <span class="vael-tok-kw">string</span>;
  order: <span class="vael-tok-kw">number</span>;
  preference: <span class="vael-tok-kw">number</span>;
}</code></pre>

NAPTR record returned by `resolveNaptr()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>flags</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Flags string.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>service</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Service string.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>regexp</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Regular expression substitution string.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>replacement</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Replacement domain name.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>order</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Rule order value.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>preference</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Rule preference value.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

### SoaRecord

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> SoaRecord {
  nsname: <span class="vael-tok-kw">string</span>;
  hostmaster: <span class="vael-tok-kw">string</span>;
  serial: <span class="vael-tok-kw">number</span>;
  refresh: <span class="vael-tok-kw">number</span>;
  retry: <span class="vael-tok-kw">number</span>;
  expire: <span class="vael-tok-kw">number</span>;
  minttl: <span class="vael-tok-kw">number</span>;
}</code></pre>

SOA start-of-authority record returned by `resolveSoa()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>nsname</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Primary name server.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>hostmaster</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Hostmaster email address in DNS notation.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>serial</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Zone serial number.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>refresh</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Refresh interval in seconds.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>retry</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Retry interval in seconds.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>expire</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Expiration interval in seconds.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>minttl</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Minimum TTL in seconds.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

### SrvRecord

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> SrvRecord {
  priority: <span class="vael-tok-kw">number</span>;
  weight: <span class="vael-tok-kw">number</span>;
  port: <span class="vael-tok-kw">number</span>;
  name: <span class="vael-tok-kw">string</span>;
}</code></pre>

SRV service-location record returned by `resolveSrv()`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>priority</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Priority of the target host.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>weight</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Relative weight for records with equal priority.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>port</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Target TCP or UDP port.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>name</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code></td><td>Target hostname.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

### ResolverOptions

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> ResolverOptions {
  timeout?: <span class="vael-tok-kw">number</span>;
  tries?: <span class="vael-tok-kw">number</span>;
  maxTimeout?: <span class="vael-tok-kw">number</span>;
}</code></pre>

Options accepted by `new Resolver(options)`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>timeout</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Query timeout in milliseconds (<code>-1</code> for default).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>tries</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Maximum retry attempts per DNS query.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>maxTimeout</code> <span class="vael-pill vael-pill-opt">optional</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">number</span></code></td><td>Maximum UDP payload size in bytes.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

### DnsPromises

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> DnsPromises {
  Resolver: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:dns/promises&quot;</span>).Resolver;
  lookup: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:dns/promises&quot;</span>).lookup;
  lookupService: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:dns/promises&quot;</span>).lookupService;
  resolve: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:dns/promises&quot;</span>).resolve;
  resolve4: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:dns/promises&quot;</span>).resolve4;
  resolve6: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:dns/promises&quot;</span>).resolve6;
  resolveAny: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:dns/promises&quot;</span>).resolveAny;
  resolveCname: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:dns/promises&quot;</span>).resolveCname;
  resolveMx: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:dns/promises&quot;</span>).resolveMx;
  resolveNaptr: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:dns/promises&quot;</span>).resolveNaptr;
  resolveNs: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:dns/promises&quot;</span>).resolveNs;
  resolvePtr: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:dns/promises&quot;</span>).resolvePtr;
  resolveSoa: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:dns/promises&quot;</span>).resolveSoa;
  resolveSrv: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:dns/promises&quot;</span>).resolveSrv;
  resolveTxt: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:dns/promises&quot;</span>).resolveTxt;
  reverse: <span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:dns/promises&quot;</span>).reverse;
  getServers: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#getservers">getServers</a>;
  setServers: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#setservers">setServers</a>;
  getDefaultResultOrder: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#getdefaultresultorder">getDefaultResultOrder</a>;
  setDefaultResultOrder: <span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#setdefaultresultorder">setDefaultResultOrder</a>;
}</code></pre>

Promise-based DNS API surface (`node:dns/promises`).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>Resolver</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:dns/promises&quot;</span>).Resolver</code></td><td>Promise-based <code>Resolver</code> constructor.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>lookup</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:dns/promises&quot;</span>).lookup</code></td><td>Resolve <code>hostname</code> using OS <code>getaddrinfo</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>lookupService</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:dns/promises&quot;</span>).lookupService</code></td><td>Reverse-resolve <code>(address, port)</code> to <code>{ hostname, service }</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>resolve</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:dns/promises&quot;</span>).resolve</code></td><td>Resolve DNS records of <code>rrtype</code> for <code>hostname</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>resolve4</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:dns/promises&quot;</span>).resolve4</code></td><td>Resolve IPv4 (<code>A</code>) records.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>resolve6</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:dns/promises&quot;</span>).resolve6</code></td><td>Resolve IPv6 (<code>AAAA</code>) records.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>resolveAny</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:dns/promises&quot;</span>).resolveAny</code></td><td>Resolve <code>ANY</code> records.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>resolveCname</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:dns/promises&quot;</span>).resolveCname</code></td><td>Resolve <code>CNAME</code> records.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>resolveMx</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:dns/promises&quot;</span>).resolveMx</code></td><td>Resolve <code>MX</code> records.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>resolveNaptr</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:dns/promises&quot;</span>).resolveNaptr</code></td><td>Resolve <code>NAPTR</code> records.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>resolveNs</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:dns/promises&quot;</span>).resolveNs</code></td><td>Resolve <code>NS</code> records.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>resolvePtr</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:dns/promises&quot;</span>).resolvePtr</code></td><td>Resolve <code>PTR</code> records.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>resolveSoa</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:dns/promises&quot;</span>).resolveSoa</code></td><td>Resolve <code>SOA</code> record.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>resolveSrv</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:dns/promises&quot;</span>).resolveSrv</code></td><td>Resolve <code>SRV</code> records.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>resolveTxt</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:dns/promises&quot;</span>).resolveTxt</code></td><td>Resolve <code>TXT</code> records.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>reverse</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> import(<span class="vael-tok-str">&quot;node:dns/promises&quot;</span>).reverse</code></td><td>Reverse-resolve an IP address to hostnames.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>getServers</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#getservers">getServers</a></code></td><td>Return configured DNS servers.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>setServers</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#setservers">setServers</a></code></td><td>Configure DNS servers.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>getDefaultResultOrder</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#getdefaultresultorder">getDefaultResultOrder</a></code></td><td>Return default <code>lookup()</code> result order.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>setDefaultResultOrder</code> </td><td><code class="vael-type-inline"><span class="vael-tok-kw">typeof</span> <a class="vael-type-link" href="#setdefaultresultorder">setDefaultResultOrder</a></code></td><td>Set default <code>lookup()</code> result order.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

## Type Aliases

### ResultOrder

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> ResultOrder = <span class="vael-tok-str">&quot;ipv4first&quot;</span> | <span class="vael-tok-str">&quot;ipv6first&quot;</span> | <span class="vael-tok-str">&quot;verbatim&quot;</span>;</code></pre>

DNS address ordering preference accepted by `setDefaultResultOrder()` and `lookup()`.

### AnyRecord

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-v8">vjs only</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> AnyRecord =
  | ({ <span class="vael-tok-kw">type</span>: <span class="vael-tok-str">&quot;A&quot;</span> | <span class="vael-tok-str">&quot;AAAA&quot;</span> } &amp; <a class="vael-type-link" href="#recordwithttl">RecordWithTtl</a>)
  | ({ <span class="vael-tok-kw">type</span>: <span class="vael-tok-str">&quot;MX&quot;</span> } &amp; <a class="vael-type-link" href="#mxrecord">MxRecord</a>)
  | ({ <span class="vael-tok-kw">type</span>: <span class="vael-tok-str">&quot;NAPTR&quot;</span> } &amp; <a class="vael-type-link" href="#naptrrecord">NaptrRecord</a>)
  | ({ <span class="vael-tok-kw">type</span>: <span class="vael-tok-str">&quot;SOA&quot;</span> } &amp; <a class="vael-type-link" href="#soarecord">SoaRecord</a>)
  | ({ <span class="vael-tok-kw">type</span>: <span class="vael-tok-str">&quot;SRV&quot;</span> } &amp; <a class="vael-type-link" href="#srvrecord">SrvRecord</a>)
  | { <span class="vael-tok-kw">type</span>: <span class="vael-tok-str">&quot;TXT&quot;</span>; entries: <span class="vael-tok-kw">string</span>[] }
  | { <span class="vael-tok-kw">type</span>: <span class="vael-tok-str">&quot;NS&quot;</span> | <span class="vael-tok-str">&quot;PTR&quot;</span> | <span class="vael-tok-str">&quot;CNAME&quot;</span>; value: <span class="vael-tok-kw">string</span> };</code></pre>

Union of typed DNS records returned by `resolveAny()`.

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
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">const</span> promises: <a class="vael-type-link" href="#dnspromises">DnsPromises</a>;</code></pre>

Promise-based DNS API (`node:dns/promises`).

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
  <span class="vael-tok-cmt">/** Promise-based DNS API (`node:dns/promises`). @since 0.0.0-alpha.2 */</span>
  <span class="vael-tok-kw">readonly</span> promises: <a class="vael-type-link" href="#dnspromises">DnsPromises</a>;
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

Default export object providing the `node:dns` API.
