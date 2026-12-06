---
title: "vael:os/dirs"
description: "Cross-platform user directories, XDG Base Directory Specification paths, and `.NET SpecialFolder` resolution."
---

Cross-platform user directories, XDG Base Directory Specification paths, and
`.NET SpecialFolder` resolution.

Available in both `vjs` (`vaeljs`) and `vjs-lite` (`vaeljs-lite`) runtimes.
Resolves standard platform directories on Linux (XDG Base Directory +
`user-dirs.dirs`), macOS (`~/Library/...`), and Windows (Known Folders and
environment fallbacks). Installs no globals.

<div class="vael-api-header-card">
  <div class="vael-api-header-row">
    <span class="vael-api-spec"><code>import ... from "vael:os/dirs"</code></span>
    <div class="vael-api-pills"><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span> <span class="vael-pill vael-pill-v8">vjs (V8)</span> <span class="vael-pill vael-pill-lite">vjs-lite (QuickJS)</span></div>
  </div>
  <div class="vael-api-feature"><strong>Cargo feature:</strong> Always enabled in <code>vaeljs-core</code>; <code>vael-os</code> (default) in <code>vaeljs-lite-core</code></div>

</div>

## Example

```ts
import { configDir, specialFolder, tempDir, xdgDirs } from "vael:os/dirs";

console.log("Temp:", tempDir());
console.log("Config:", configDir());
console.log("Downloads:", specialFolder("Downloads"));
console.log("XDG:", xdgDirs().dataDirs);
```

<div class="vael-api-toc">
<div class="vael-api-toc-title">API Symbols</div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Functions (14)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#homedir"><div class="vael-api-toc-name"><code>homeDir</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Return the current user's home directory, or <code>null</code> if unavailable.</div></a>
<a class="vael-api-toc-item" href="#configdir"><div class="vael-api-toc-name"><code>configDir</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Return the user's configuration directory (<code>$XDG_CONFIG_HOME</code> / <code>~/.config</code> on Linux, <code>~/Library/Application Support</code> on macOS...</div></a>
<a class="vael-api-toc-item" href="#datadir"><div class="vael-api-toc-name"><code>dataDir</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Return the user's roaming data directory (<code>$XDG_DATA_HOME</code> / <code>~/.local/share</code> on Linux, <code>~/Library/Application Support</code> on macOS...</div></a>
<a class="vael-api-toc-item" href="#localdatadir"><div class="vael-api-toc-name"><code>localDataDir</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Return the user's local (non-roaming) data directory (<code>$XDG_DATA_HOME</code> / <code>~/.local/share</code> on Linux, <code>~/Library/Application Support</code> on ma...</div></a>
<a class="vael-api-toc-item" href="#cachedir"><div class="vael-api-toc-name"><code>cacheDir</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Return the user's cache directory (<code>$XDG_CACHE_HOME</code> / <code>~/.cache</code> on Linux, <code>~/Library/Caches</code> on macOS, <code>%LOCALAPPDATA%</code> on Windows), or...</div></a>
<a class="vael-api-toc-item" href="#statedir"><div class="vael-api-toc-name"><code>stateDir</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Return the user's state directory (<code>$XDG_STATE_HOME</code> / <code>~/.local/state</code> on Linux, <code>null</code> on macOS and Windows).</div></a>
<a class="vael-api-toc-item" href="#runtimedir"><div class="vael-api-toc-name"><code>runtimeDir</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Return the user's XDG runtime directory (<code>$XDG_RUNTIME_DIR</code> on Linux when set to a valid absolute path; <code>null</code> otherwise).</div></a>
<a class="vael-api-toc-item" href="#tempdir"><div class="vael-api-toc-name"><code>tempDir</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Return the host temporary files directory.</div></a>
<a class="vael-api-toc-item" href="#desktopdir"><div class="vael-api-toc-name"><code>desktopDir</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Return the user's Desktop directory, or <code>null</code> if unavailable.</div></a>
<a class="vael-api-toc-item" href="#documentsdir"><div class="vael-api-toc-name"><code>documentsDir</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Return the user's Documents directory, or <code>null</code> if unavailable.</div></a>
<a class="vael-api-toc-item" href="#downloadsdir"><div class="vael-api-toc-name"><code>downloadsDir</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Return the user's Downloads directory, or <code>null</code> if unavailable.</div></a>
<a class="vael-api-toc-item" href="#picturesdir"><div class="vael-api-toc-name"><code>picturesDir</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Return the user's Pictures directory, or <code>null</code> if unavailable.</div></a>
<a class="vael-api-toc-item" href="#xdgdirs"><div class="vael-api-toc-name"><code>xdgDirs</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Return the frozen <code>XdgDirs</code> snapshot of XDG Base Directory paths for the current host.</div></a>
<a class="vael-api-toc-item" href="#specialfolder"><div class="vael-api-toc-name"><code>specialFolder</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Resolve a <code>.NET System.Environment.SpecialFolder</code> directory path on the current host.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Interfaces (1)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#xdgdirs-1"><div class="vael-api-toc-name"><code>XdgDirs</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc">Frozen XDG Base Directory Specification paths returned by <code>xdgDirs()</code>.</div></a>
</div></div>
<div class="vael-api-toc-group">
<div class="vael-api-toc-cat">Type Aliases (1)</div>
<div class="vael-api-toc-grid">
<a class="vael-api-toc-item" href="#specialfolder-1"><div class="vael-api-toc-name"><code>SpecialFolder</code><span class="vael-api-toc-badges"><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></span></div><div class="vael-api-toc-desc"><code>.NET System.Environment.SpecialFolder</code> directory identifiers accepted by <code>specialFolder()</code>.</div></a>
</div></div>
</div>

## Functions

### homeDir

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> homeDir(): <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;</code></pre>

Return the current user's home directory, or `null` if unavailable.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span></code> — Absolute home directory path, or <code>null</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when any argument is supplied.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { homeDir } from "vael:os/dirs";

console.log(homeDir());
```

### configDir

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> configDir(): <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;</code></pre>

Return the user's configuration directory (`$XDG_CONFIG_HOME` /
`~/.config` on Linux, `~/Library/Application Support` on macOS,
`%APPDATA%` on Windows), or `null` if unavailable.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span></code> — Configuration directory path, or <code>null</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when any argument is supplied.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { configDir } from "vael:os/dirs";

console.log(configDir());
```

### dataDir

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> dataDir(): <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;</code></pre>

Return the user's roaming data directory (`$XDG_DATA_HOME` /
`~/.local/share` on Linux, `~/Library/Application Support` on macOS,
`%APPDATA%` on Windows), or `null` if unavailable.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span></code> — Data directory path, or <code>null</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when any argument is supplied.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { dataDir } from "vael:os/dirs";

console.log(dataDir());
```

### localDataDir

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> localDataDir(): <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;</code></pre>

Return the user's local (non-roaming) data directory (`$XDG_DATA_HOME` /
`~/.local/share` on Linux, `~/Library/Application Support` on macOS,
`%LOCALAPPDATA%` on Windows), or `null` if unavailable.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span></code> — Local data directory path, or <code>null</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when any argument is supplied.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { localDataDir } from "vael:os/dirs";

console.log(localDataDir());
```

### cacheDir

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> cacheDir(): <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;</code></pre>

Return the user's cache directory (`$XDG_CACHE_HOME` / `~/.cache` on
Linux, `~/Library/Caches` on macOS, `%LOCALAPPDATA%` on Windows), or
`null` if unavailable.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span></code> — Cache directory path, or <code>null</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when any argument is supplied.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { cacheDir } from "vael:os/dirs";

console.log(cacheDir());
```

### stateDir

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> stateDir(): <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;</code></pre>

Return the user's state directory (`$XDG_STATE_HOME` / `~/.local/state`
on Linux, `null` on macOS and Windows).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span></code> — State directory path, or <code>null</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when any argument is supplied.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { stateDir } from "vael:os/dirs";

console.log(stateDir());
```

### runtimeDir

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> runtimeDir(): <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;</code></pre>

Return the user's XDG runtime directory (`$XDG_RUNTIME_DIR` on Linux when
set to a valid absolute path; `null` otherwise).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span></code> — Runtime directory path, or <code>null</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when any argument is supplied.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { runtimeDir } from "vael:os/dirs";

console.log(runtimeDir());
```

### tempDir

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> tempDir(): <span class="vael-tok-kw">string</span>;</code></pre>

Return the host temporary files directory.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span></code> — Non-empty temporary directory path.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when any argument is supplied.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { tempDir } from "vael:os/dirs";

console.log(tempDir());
```

### desktopDir

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> desktopDir(): <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;</code></pre>

Return the user's Desktop directory, or `null` if unavailable.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span></code> — Desktop directory path, or <code>null</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when any argument is supplied.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { desktopDir } from "vael:os/dirs";

console.log(desktopDir());
```

### documentsDir

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> documentsDir(): <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;</code></pre>

Return the user's Documents directory, or `null` if unavailable.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span></code> — Documents directory path, or <code>null</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when any argument is supplied.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { documentsDir } from "vael:os/dirs";

console.log(documentsDir());
```

### downloadsDir

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> downloadsDir(): <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;</code></pre>

Return the user's Downloads directory, or `null` if unavailable.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span></code> — Downloads directory path, or <code>null</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when any argument is supplied.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { downloadsDir } from "vael:os/dirs";

console.log(downloadsDir());
```

### picturesDir

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> picturesDir(): <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;</code></pre>

Return the user's Pictures directory, or `null` if unavailable.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span></code> — Pictures directory path, or <code>null</code>.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when any argument is supplied.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { picturesDir } from "vael:os/dirs";

console.log(picturesDir());
```

### xdgDirs

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> xdgDirs(): <a class="vael-type-link" href="#xdgdirs-1">XdgDirs</a>;</code></pre>

Return the frozen `XdgDirs` snapshot of XDG Base Directory paths for the
current host.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><a class="vael-type-link" href="#xdgdirs-1">XdgDirs</a></code> — Frozen <code>XdgDirs</code> object with frozen <code>dataDirs</code> and <code>configDirs</code> arrays.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when any argument is supplied.</li></ul></div>

<div class="vael-api-sublabel">Example</div>

```ts
import { xdgDirs } from "vael:os/dirs";

const xdg = xdgDirs();
console.log(xdg.configHome, xdg.dataDirs);
```

### specialFolder

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">function</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">function</span> specialFolder(folder: <a class="vael-type-link" href="#specialfolder-1">SpecialFolder</a>): <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;</code></pre>

Resolve a `.NET System.Environment.SpecialFolder` directory path on the
current host.

Accepts canonical PascalCase names as well as case-insensitive, camelCase,
kebab-case, and snake_case equivalents of the 18 `SpecialFolder` variants.
Unknown folder names throw `TypeError`.

<div class="vael-api-subblock"><div class="vael-api-sublabel">Parameters</div><table class="vael-api-table"><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><code>folder</code></td><td><code class="vael-type-inline"><a class="vael-type-link" href="#specialfolder-1">SpecialFolder</a></code></td><td><code>.NET SpecialFolder</code> name (such as <code>&quot;ApplicationData&quot;</code> or <code>&quot;Temp&quot;</code>).</td></tr></tbody></table></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Returns</div><div class="vael-api-return"><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span></code> — Resolved directory path, or <code>null</code> when that folder is not applicable on the host OS.</div></div>

<div class="vael-api-subblock"><div class="vael-api-sublabel">Exceptions</div><ul class="vael-api-throws"><li><code>TypeError</code> — when <code>folder</code> is not a string or not a recognized <code>SpecialFolder</code> name.</li></ul></div>

<div class="vael-api-sublabel">Examples</div>

```ts
import { specialFolder } from "vael:os/dirs";

const tmp = specialFolder("Temp");
console.log(tmp);
```

```ts
import { specialFolder } from "vael:os/dirs";

const appData = specialFolder("ApplicationData");
console.log(appData ?? "unavailable");
```

## Interfaces

### XdgDirs

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">interface</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">interface</span> XdgDirs {
  <span class="vael-tok-kw">readonly</span> configHome: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;
  <span class="vael-tok-kw">readonly</span> dataHome: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;
  <span class="vael-tok-kw">readonly</span> cacheHome: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;
  <span class="vael-tok-kw">readonly</span> stateHome: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;
  <span class="vael-tok-kw">readonly</span> runtimeDir: <span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span>;
  <span class="vael-tok-kw">readonly</span> dataDirs: <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[];
  <span class="vael-tok-kw">readonly</span> configDirs: <span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[];
}</code></pre>

Frozen XDG Base Directory Specification paths returned by `xdgDirs()`.

On Linux and Unix, relative paths in `XDG_*` variables are ignored and fall
back to XDG specification defaults (`$HOME/.config`, `$HOME/.local/share`,
`$HOME/.cache`, `$HOME/.local/state`, `["/usr/local/share", "/usr/share"]`,
`["/etc/xdg"]`, and `runtimeDir = null` unless `$XDG_RUNTIME_DIR` is a
valid absolute path).

<div class="vael-api-subblock"><div class="vael-api-sublabel">Properties</div><table class="vael-api-table"><thead><tr><th>Property</th><th>Type</th><th>Description</th><th>Since</th></tr></thead><tbody><tr><td><code>configHome</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span></code></td><td><code>$XDG_CONFIG_HOME</code> or <code>$HOME/.config</code> (platform fallback on non-Linux), or <code>null</code> if unavailable.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>dataHome</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span></code></td><td><code>$XDG_DATA_HOME</code> or <code>$HOME/.local/share</code> (platform fallback on non-Linux), or <code>null</code> if unavailable.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>cacheHome</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span></code></td><td><code>$XDG_CACHE_HOME</code> or <code>$HOME/.cache</code> (platform fallback on non-Linux), or <code>null</code> if unavailable.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>stateHome</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span></code></td><td><code>$XDG_STATE_HOME</code> or <code>$HOME/.local/state</code> (or <code>null</code> when unavailable).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>runtimeDir</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">string</span> | <span class="vael-tok-kw">null</span></code></td><td><code>$XDG_RUNTIME_DIR</code> when set to a valid absolute path; otherwise <code>null</code>.</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>dataDirs</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[]</code></td><td>Frozen preference-ordered array of base data directories parsed from <code>$XDG_DATA_DIRS</code> (defaults to <code>[&quot;/usr/local/share&quot;, &quot;/usr/share&quot;]</code> on Linux/Unix, <code>[]</code> on Windows).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr><tr><td><code>configDirs</code> <span class="vael-pill vael-pill-opt">readonly</span></td><td><code class="vael-type-inline"><span class="vael-tok-kw">readonly</span> <span class="vael-tok-kw">string</span>[]</code></td><td>Frozen preference-ordered array of base configuration directories parsed from <code>$XDG_CONFIG_DIRS</code> (defaults to <code>[&quot;/etc/xdg&quot;]</code> on Linux/Unix, <code>[]</code> on Windows).</td><td><span class="vael-pill vael-pill-since">v0.0.0-alpha.2</span></td></tr></tbody></table></div>

## Type Aliases

### SpecialFolder

<div class="vael-api-meta"><span class="vael-pill vael-pill-kind">type</span><span class="vael-pill vael-pill-since">Since v0.0.0-alpha.2</span><span class="vael-pill vael-pill-both">vjs &amp; vjs-lite</span></div>
<pre class="vael-sig"><code><span class="vael-tok-kw">export</span> <span class="vael-tok-kw">type</span> SpecialFolder =
  | <span class="vael-tok-str">&quot;UserProfile&quot;</span>
  | <span class="vael-tok-str">&quot;ApplicationData&quot;</span>
  | <span class="vael-tok-str">&quot;LocalApplicationData&quot;</span>
  | <span class="vael-tok-str">&quot;CommonApplicationData&quot;</span>
  | <span class="vael-tok-str">&quot;Desktop&quot;</span>
  | <span class="vael-tok-str">&quot;MyDocuments&quot;</span>
  | <span class="vael-tok-str">&quot;Personal&quot;</span>
  | <span class="vael-tok-str">&quot;Downloads&quot;</span>
  | <span class="vael-tok-str">&quot;MyPictures&quot;</span>
  | <span class="vael-tok-str">&quot;MyMusic&quot;</span>
  | <span class="vael-tok-str">&quot;MyVideos&quot;</span>
  | <span class="vael-tok-str">&quot;Templates&quot;</span>
  | <span class="vael-tok-str">&quot;Fonts&quot;</span>
  | <span class="vael-tok-str">&quot;ProgramFiles&quot;</span>
  | <span class="vael-tok-str">&quot;ProgramFilesX86&quot;</span>
  | <span class="vael-tok-str">&quot;System&quot;</span>
  | <span class="vael-tok-str">&quot;Windows&quot;</span>
  | <span class="vael-tok-str">&quot;Temp&quot;</span>;</code></pre>

`.NET System.Environment.SpecialFolder` directory identifiers accepted by
`specialFolder()`.
